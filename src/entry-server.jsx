import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router";
import App from "./App.jsx";

export function render(url) {
  return renderToString(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  );
}
