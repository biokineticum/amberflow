import { spawn } from "node:child_process";
import fs from "node:fs";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

// Fails the build check when client JS throws (pageerror) or leaves #root empty.
const host = "127.0.0.1";
const port = Number(process.env.SMOKE_PORT || 4173);
const base = `http://${host}:${port}`;

const pages = [
  { path: "/", heading: "Wybrane obrazy" },
  { path: "/prace", heading: "Obrazy na sprzedaż", level: 1 },
  { path: "/en", heading: "Selected works" },
  { path: "/prace/birth-of-a-galaxy", heading: "Birth of a Galaxy", level: 1 },
];

if (!fs.existsSync("dist/index.html")) {
  console.error("dist/index.html is missing. Run npm run build first.");
  process.exit(1);
}

function startPreview() {
  const child = spawn(
    process.execPath,
    ["node_modules/vite/bin/vite.js", "preview", "--host", host, "--port", String(port), "--strictPort"],
    { stdio: ["ignore", "pipe", "pipe"] },
  );
  let log = "";
  const collect = (chunk) => {
    log += chunk.toString();
  };
  child.stdout.on("data", collect);
  child.stderr.on("data", collect);
  child.output = () => log;
  return child;
}

async function waitForServer(child) {
  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline) {
    if (child.exitCode != null) {
      throw new Error(`vite preview exited ${child.exitCode}\n${child.output()}`);
    }
    try {
      const response = await fetch(base);
      if (response.ok || response.status === 404) return;
    } catch {
      // Preview is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`vite preview did not start\n${child.output()}`);
}

async function stopPreview(child) {
  if (child.exitCode != null) return;
  child.kill("SIGTERM");
  await new Promise((resolve) => {
    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      resolve();
    }, 3_000);
    child.once("exit", () => {
      clearTimeout(timer);
      resolve();
    });
  });
}

async function launchBrowser() {
  const args = ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"];
  if (process.env.CHROME_PATH) {
    return chromium.launch({ executablePath: process.env.CHROME_PATH, args });
  }
  try {
    return await chromium.launch({ channel: "chrome", args });
  } catch (error) {
    const firstLine = String(error?.message || error).split("\n")[0];
    console.log(`System Chrome unavailable (${firstLine}). Using Playwright Chromium.`);
    return chromium.launch({ args });
  }
}

async function checkPage(browser, spec) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const pageErrors = [];
  const consoleErrors = [];
  page.on("pageerror", (error) => {
    pageErrors.push(error instanceof Error ? error.stack || error.message : String(error));
  });
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });

  const url = new URL(spec.path, base).href;
  const response = await page.goto(url, { waitUntil: "load", timeout: 20_000 });
  const heading = page.getByRole("heading", {
    name: spec.heading,
    ...(spec.level ? { level: spec.level } : {}),
  });
  const consentLabel = spec.path === "/en" || spec.path.startsWith("/en/") ? "Accept" : "Akceptuję";
  // The banner is rendered only after the client effect runs, so prerendered HTML alone cannot pass.
  const consent = page.getByRole("button", { name: consentLabel });
  let headingVisible = false;
  let consentVisible = false;
  try {
    await heading.first().waitFor({ state: "visible", timeout: 10_000 });
    headingVisible = true;
    await consent.waitFor({ state: "visible", timeout: 10_000 });
    consentVisible = true;
  } catch {
    headingVisible = await heading.first().isVisible().catch(() => false);
    consentVisible = await consent.isVisible().catch(() => false);
  }

  const htmlLength = await page.locator("#root").evaluate((element) => element.innerHTML.trim().length);

  if (process.env.SMOKE_SCREENSHOT_DIR) {
    await mkdir(process.env.SMOKE_SCREENSHOT_DIR, { recursive: true });
    const name = spec.path === "/" ? "home" : spec.path.slice(1).replaceAll("/", "-");
    await page.screenshot({
      path: `${process.env.SMOKE_SCREENSHOT_DIR}/smoke-${name}.png`,
    });
  }

  await page.close();

  const problems = [];
  const status = response?.status() ?? 0;
  if (status >= 400) problems.push(`HTTP ${status}`);
  if (!htmlLength) problems.push("#root is empty after JS");
  if (!headingVisible) problems.push(`heading not visible: ${spec.heading}`);
  if (!consentVisible) problems.push(`consent banner not visible: ${consentLabel}`);
  if (pageErrors.length) problems.push(`pageerror:\n${pageErrors.join("\n")}`);
  if (consoleErrors.length) problems.push(`console error:\n${consoleErrors.join("\n")}`);
  if (problems.length) throw new Error(`${url}\n${problems.join("\n")}`);
  console.log(`ok ${url} (#root ${htmlLength} chars)`);
}

const preview = startPreview();
let failed = false;
try {
  await waitForServer(preview);
  const browser = await launchBrowser();
  try {
    for (const spec of pages) await checkPage(browser, spec);
  } finally {
    await browser.close();
  }
  console.log("Smoke passed.");
} catch (error) {
  failed = true;
  console.error(error instanceof Error ? error.message : error);
} finally {
  await stopPreview(preview);
}
if (failed) process.exit(1);
