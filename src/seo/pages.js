import { artist, artworks, contact, formatDimensions, getArtwork, heroSlug } from "../data/catalog.js";
import { priceDisclaimer } from "../data/exchange.js";
import { absoluteUrl, localizePath } from "./paths.js";
import { formatQuotedPrice } from "./prices.js";

const HERO_IMAGE = "/images/artworks/19211785.jpg";

function clip(text, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

function technique(work, lang) {
  const labels = {
    pl: {
      "oil-linen": "olej na płótnie lnianym",
      "oil-canvas": "olej na płótnie",
      "oil-cardboard": "olej na tekturze",
      "oil-acrylic-cardboard": "olej i akryl na tekturze",
      "oil-charcoal-cardboard": "olej i węgiel na tekturze",
      "oil-wood": "olej na drewnie",
    },
    en: {
      "oil-linen": "oil on linen canvas",
      "oil-canvas": "oil on canvas",
      "oil-cardboard": "oil on cardboard",
      "oil-acrylic-cardboard": "oil and acrylic on cardboard",
      "oil-charcoal-cardboard": "oil and charcoal on cardboard",
      "oil-wood": "oil on wood",
    },
  };
  return labels[lang][work.technique] || work.medium;
}

function person() {
  return {
    "@type": "Person",
    name: artist.name,
    birthDate: String(artist.born),
    nationality: "Polish",
    url: artist.artmajeur,
    homeLocation: {
      "@type": "Place",
      name: "Jawiszowice, Poland",
    },
  };
}

function galleryNode() {
  return {
    "@type": ["ArtGallery", "LocalBusiness"],
    "@id": `${absoluteUrl("/")}#gallery`,
    name: "AmberFlow",
    url: absoluteUrl("/"),
    image: absoluteUrl(HERO_IMAGE),
    email: contact.email,
    telephone: "+48531199868",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ul. Osiedle Paderewskiego 14",
      addressLocality: "Jawiszowice",
      addressCountry: "PL",
    },
    founder: person(),
  };
}

function offerFor(work) {
  const availability = {
    available: "https://schema.org/InStock",
    sold: "https://schema.org/SoldOut",
    inquiry: "https://schema.org/LimitedAvailability",
  }[work.availability];
  const offer = {
    "@type": "Offer",
    url: absoluteUrl(`/prace/${work.slug}`),
    availability,
    seller: { "@id": `${absoluteUrl("/")}#gallery` },
    priceCurrency: "USD",
  };
  if (work.priceUsd != null) offer.price = work.priceUsd;
  return offer;
}

function artworkNode(work, lang) {
  const node = {
    "@type": "VisualArtwork",
    name: work.title,
    artform: "Painting",
    artMedium: work.medium,
    dateCreated: String(work.year),
    image: absoluteUrl(work.image),
    creator: person(),
    url: absoluteUrl(`/prace/${work.slug}`),
    offers: offerFor(work),
  };
  if (work.description) node.description = clip(work.description, 300);
  if (work.heightCm && work.widthCm) {
    node.height = { "@type": "QuantitativeValue", value: work.heightCm, unitCode: "CMT" };
    node.width = { "@type": "QuantitativeValue", value: work.widthCm, unitCode: "CMT" };
  }
  node.inLanguage = lang === "pl" ? "pl-PL" : "en-US";
  return node;
}

export function describePage({ page, lang, work, slug }) {
  const painting = work || (slug ? getArtwork(slug) : null);
  const copy = lang === "pl" ? plCopy(page, painting) : enCopy(page, painting);
  const path = copy.path;
  const image = copy.image || HERO_IMAGE;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [galleryNode(), ...(copy.extra || [])],
  };
  return {
    title: copy.title,
    description: clip(copy.description),
    path,
    image: absoluteUrl(image),
    preload: copy.preload || null,
    noindex: Boolean(copy.noindex),
    jsonLd,
  };
}

function plCopy(page, work) {
  if (page === "artwork" && work) {
    const price = formatQuotedPrice(work.priceUsd, "pl") || "cena na zapytanie";
    return {
      path: `/prace/${work.slug}`,
      image: work.image,
      title: `${work.title} (${work.year}) — obraz na sprzedaż | AmberFlow`,
      description: `${work.title}, ${work.year}, ${technique(work, "pl")}, ${formatDimensions(work, "pl")}. ${price}. Obraz olejny Weroniki Ambrożkiewicz-Mosler, malarstwo współczesne, Jawiszowice.`,
      extra: [artworkNode(work, "pl"), breadcrumb(work, "pl")],
    };
  }
  if (page === "gallery") {
    return {
      path: "/prace",
      title: "Obrazy na sprzedaż — malarstwo współczesne | AmberFlow",
      description: "Obrazy olejne na sprzedaż Weroniki Ambrożkiewicz-Mosler. Malarstwo współczesne z Jawiszowic: technika, wymiary, cena w złotych i w USD, dostępność.",
    };
  }
  if (page === "about") {
    return {
      path: "/o-artystce",
      title: "Weronika Ambrożkiewicz-Mosler — malarka współczesna | AmberFlow",
      description: "Weronika Ambrożkiewicz-Mosler, ur. 1988, malarka olejna z Jawiszowic. Szkoła sztuk pięknych w Katowicach. Malarstwo współczesne na sprzedaż w galerii AmberFlow.",
      extra: [person()],
    };
  }
  if (page === "contact") {
    return {
      path: "/kontakt",
      title: "Kup obraz — kontakt, Jawiszowice | AmberFlow",
      description: "Zapytanie o zakup obrazu Weroniki Ambrożkiewicz-Mosler. AmberFlow, Jawiszowice, ul. Osiedle Paderewskiego 14. amberflow@proton.me, 531 199 868.",
    };
  }
  if (page === "notfound") {
    return {
      path: "/404",
      title: "Nie znaleziono strony | AmberFlow",
      description: "Ta strona nie istnieje. Zobacz obrazy na sprzedaż w galerii AmberFlow.",
      noindex: true,
    };
  }
  const hero = getArtwork(heroSlug);
  return {
    path: "/",
    image: hero.image,
    preload: hero.image.replace(/\.jpg$/, ".avif"),
    title: "Obrazy na sprzedaż — Weronika Ambrożkiewicz-Mosler | AmberFlow",
    description: "Malarstwo współczesne Weroniki Ambrożkiewicz-Mosler. Obrazy olejne na sprzedaż z pracowni w Jawiszowicach. Oryginały, ceny w złotych i w USD.",
  };
}

function enCopy(page, work) {
  if (page === "artwork" && work) {
    const price = formatQuotedPrice(work.priceUsd, "en") || "price on request";
    return {
      path: `/prace/${work.slug}`,
      image: work.image,
      title: `${work.title} (${work.year}) — painting for sale | AmberFlow`,
      description: `${work.title}, ${work.year}, ${technique(work, "en")}, ${formatDimensions(work, "en")}. ${price}. Contemporary oil painting by Weronika Ambrożkiewicz-Mosler, Jawiszowice.`,
      extra: [artworkNode(work, "en"), breadcrumb(work, "en")],
    };
  }
  if (page === "gallery") {
    return {
      path: "/prace",
      title: "Paintings for sale — contemporary art | AmberFlow",
      description: "Oil paintings for sale by Weronika Ambrożkiewicz-Mosler. Contemporary painting from Jawiszowice: medium, size, USD and PLN prices, availability.",
    };
  }
  if (page === "about") {
    return {
      path: "/o-artystce",
      title: "Weronika Ambrożkiewicz-Mosler — contemporary painter | AmberFlow",
      description: "Weronika Ambrożkiewicz-Mosler, born 1988, oil painter in Jawiszowice, Poland. Contemporary paintings for sale at AmberFlow.",
      extra: [person()],
    };
  }
  if (page === "contact") {
    return {
      path: "/kontakt",
      title: "Buy a painting — contact | AmberFlow",
      description: "Enquire about a painting by Weronika Ambrożkiewicz-Mosler. AmberFlow, Jawiszowice, Poland. amberflow@proton.me.",
    };
  }
  if (page === "notfound") {
    return {
      path: "/404",
      title: "Page not found | AmberFlow",
      description: "This page does not exist. See paintings for sale at AmberFlow.",
      noindex: true,
    };
  }
  const hero = getArtwork(heroSlug);
  return {
    path: "/",
    image: hero.image,
    preload: hero.image.replace(/\.jpg$/, ".avif"),
    title: "Paintings for sale — Weronika Ambrożkiewicz-Mosler | AmberFlow",
    description: "Contemporary oil paintings by Weronika Ambrożkiewicz-Mosler, for sale from her studio in Jawiszowice, Poland. Prices in USD and Polish złoty.",
  };
}

function breadcrumb(work, lang) {
  const home = lang === "pl" ? "Start" : "Home";
  const works = lang === "pl" ? "Obrazy na sprzedaż" : "Paintings for sale";
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: home, item: absoluteUrl(localizePath("/", lang)) },
      { "@type": "ListItem", position: 2, name: works, item: absoluteUrl(localizePath("/prace", lang)) },
      { "@type": "ListItem", position: 3, name: work.title, item: absoluteUrl(localizePath(`/prace/${work.slug}`, lang)) },
    ],
  };
}

export function staticMain({ page, lang, work }) {
  const meta = describePage({ page, lang, work });
  const href = (path) => localizePath(path, lang);
  const esc = (value) => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  if (page === "artwork" && work) {
    const price = formatQuotedPrice(work.priceUsd, lang) || (lang === "pl" ? "Zapytaj o cenę" : "Ask for the price");
    return `<article><p><a href="${href("/prace")}">${lang === "pl" ? "Obrazy na sprzedaż" : "Paintings for sale"}</a></p><h1>${esc(work.title)}</h1><p>${esc(artist.name)}, ${work.year}. ${esc(technique(work, lang))}. ${esc(formatDimensions(work, lang))}.</p><p>${esc(price)}</p><p>${esc(priceDisclaimer(lang))}</p>${work.description ? `<p>${esc(work.description)}</p>` : ""}<p><a href="${href(`/kontakt`)}?praca=${esc(work.slug)}">${lang === "pl" ? "Zapytaj o ten obraz" : "Enquire about this painting"}</a> · <a href="${esc(work.sourceUrl)}">ArtMajeur</a></p></article>`;
  }
  if (page === "gallery") {
    const items = artworks.map((item) => {
      const price = formatQuotedPrice(item.priceUsd, lang) || (lang === "pl" ? "Zapytaj o cenę" : "Ask for the price");
      return `<li><a href="${href(`/prace/${item.slug}`)}">${esc(item.title)}</a> — ${esc(price)}</li>`;
    }).join("");
    return `<article><h1>${lang === "pl" ? "Obrazy na sprzedaż" : "Paintings for sale"}</h1><p>${esc(meta.description)}</p><p>${esc(priceDisclaimer(lang))}</p><ul>${items}</ul></article>`;
  }
  if (page === "about") {
    return `<article><h1>${esc(artist.name)}</h1><p>${esc(meta.description)}</p><p><a href="${href("/prace")}">${lang === "pl" ? "Zobacz obrazy" : "See the paintings"}</a></p></article>`;
  }
  if (page === "contact") {
    return `<article><h1>${lang === "pl" ? "Kontakt i zakup" : "Contact and purchase"}</h1><p>${esc(meta.description)}</p><p>${esc(contact.address)} · <a href="mailto:${contact.email}">${contact.email}</a> · ${contact.phone}</p></article>`;
  }
  if (page === "notfound") {
    return `<article><h1>${lang === "pl" ? "Nie znaleziono strony" : "Page not found"}</h1><p><a href="${href("/prace")}">${lang === "pl" ? "Obrazy na sprzedaż" : "Paintings for sale"}</a></p></article>`;
  }
  const hero = getArtwork(heroSlug);
  const price = formatQuotedPrice(hero.priceUsd, lang);
  return `<article><p>${lang === "pl" ? "Malarstwo współczesne · Jawiszowice" : "Contemporary painting · Jawiszowice"}</p><h1>${esc(artist.name)}</h1><p>${esc(meta.description)}</p><p><a href="${href(`/prace/${hero.slug}`)}">${esc(hero.title)}</a> — ${esc(price)}</p><p><a href="${href("/prace")}">${lang === "pl" ? "Wszystkie obrazy na sprzedaż" : "All paintings for sale"}</a> · <a href="${href("/o-artystce")}">${lang === "pl" ? "O artystce" : "The artist"}</a> · <a href="${href("/kontakt")}">${lang === "pl" ? "Kontakt" : "Contact"}</a></p></article>`;
}

export { priceDisclaimer };
