import { policies } from "../content/policies.js";
import { artist, artworks, contact, formatDimensions, getArtwork, heroSlug, sortArtworks } from "../data/catalog.js";
import { usdToPln } from "../data/exchange.js";
import { imageSizes, lcpPreload } from "../data/imageSources.js";
import { artworkDescriptionText } from "../data/descriptionsEn.js";
import { absoluteUrl, localizePath } from "./paths.js";
import { formatQuotedPrice } from "./prices.js";

const HERO_IMAGE = "/images/artworks/19211785.jpg";

const POLICY_PATH = {
  shipping: "/wysylka",
  returns: "/zwroty",
  privacy: "/polityka-prywatnosci",
};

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

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: contact.streetAddress,
    postalCode: contact.postalCode,
    addressLocality: contact.locality,
    addressCountry: contact.country,
  };
}

function person(lang) {
  return {
    "@type": "Person",
    "@id": `${absoluteUrl("/")}#weronika`,
    name: artist.name,
    birthDate: String(artist.born),
    nationality: "Polish",
    url: absoluteUrl(localizePath("/o-artystce", lang)),
    image: absoluteUrl(artist.portrait.src),
    sameAs: [artist.artmajeur, artist.artfinder, contact.instagram],
    homeLocation: {
      "@type": "Place",
      name: "Jawiszowice, Poland",
      address: postalAddress(),
    },
  };
}

function galleryNode(lang) {
  return {
    "@type": ["ArtGallery", "LocalBusiness"],
    "@id": `${absoluteUrl("/")}#gallery`,
    name: "AmberFlow",
    url: absoluteUrl("/"),
    image: absoluteUrl(HERO_IMAGE),
    email: contact.email,
    telephone: "+48531199868",
    address: postalAddress(),
    founder: person(lang),
  };
}

function offerMoney(work, lang) {
  if (work.priceUsd == null) return null;
  // Polish pages lead with the rounded złoty amount. English pages lead with USD.
  if (lang === "pl") return { priceCurrency: "PLN", price: String(usdToPln(work.priceUsd)) };
  return { priceCurrency: "USD", price: work.priceUsd.toFixed(2) };
}

function returnPolicy(lang) {
  return {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "PL",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 14,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
    merchantReturnLink: absoluteUrl(localizePath("/zwroty", lang)),
  };
}

function shippingDetails(lang) {
  return {
    "@type": "OfferShippingDetails",
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: "PL",
    },
    shippingSettingsLink: absoluteUrl(localizePath("/wysylka", lang)),
  };
}

function offerFor(work, lang) {
  const availability = {
    available: "https://schema.org/InStock",
    sold: "https://schema.org/SoldOut",
    inquiry: "https://schema.org/LimitedAvailability",
  }[work.availability];
  const offer = {
    "@type": "Offer",
    url: absoluteUrl(localizePath(`/prace/${work.slug}`, lang)),
    availability,
    itemCondition: "https://schema.org/NewCondition",
    image: absoluteUrl(work.image),
    seller: { "@id": `${absoluteUrl("/")}#gallery` },
    hasMerchantReturnPolicy: returnPolicy(lang),
    shippingDetails: shippingDetails(lang),
  };
  const money = offerMoney(work, lang);
  // Google requires price and priceCurrency on every Offer; sold or
  // on-request works have no price, so they get no Offer at all.
  if (!money) return null;
  Object.assign(offer, money);
  return offer;
}

function artworkDescription(work, lang) {
  const text = artworkDescriptionText(work, lang);
  if (text) return text.replace(/\s+/g, " ").trim();
  const parts = [work.title, String(work.year), technique(work, lang), formatDimensions(work, lang)];
  const price = formatQuotedPrice(work.priceUsd, lang);
  if (price) parts.push(price);
  return parts.join(", ");
}

function artworkNode(work, lang) {
  const node = {
    "@type": "VisualArtwork",
    name: work.title,
    artform: "Painting",
    artMedium: work.medium,
    dateCreated: String(work.year),
    image: absoluteUrl(work.image),
    description: artworkDescription(work, lang),
    creator: person(lang),
    url: absoluteUrl(localizePath(`/prace/${work.slug}`, lang)),
  };
  const artworkOffer = offerFor(work, lang);
  if (artworkOffer) node.offers = artworkOffer;
  if (work.heightCm && work.widthCm) {
    node.height = { "@type": "QuantitativeValue", value: work.heightCm, unitCode: "CMT" };
    node.width = { "@type": "QuantitativeValue", value: work.widthCm, unitCode: "CMT" };
  }
  node.inLanguage = lang === "pl" ? "pl-PL" : "en-US";
  return node;
}

function productNode(work, lang) {
  const offers = offerFor(work, lang);
  // A Product without an offer, review or rating is invalid for Google's
  // product snippets, so unpriced works are described only as VisualArtwork.
  if (!offers) return null;
  return {
    "@type": "Product",
    "@id": `${absoluteUrl(localizePath(`/prace/${work.slug}`, lang))}#product`,
    name: work.title,
    image: absoluteUrl(work.image),
    description: artworkDescription(work, lang),
    sku: work.id,
    brand: { "@type": "Brand", name: "AmberFlow" },
    category: work.medium,
    offers,
  };
}

function policyFields(page, lang) {
  const path = POLICY_PATH[page];
  if (!path) return null;
  const copy = policies[lang][page];
  return {
    path,
    title: copy.metaTitle,
    description: copy.metaDescription,
    extra: [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl(localizePath(path, lang))}#webpage`,
        url: absoluteUrl(localizePath(path, lang)),
        name: copy.title,
        isPartOf: { "@id": `${absoluteUrl("/")}#gallery` },
        inLanguage: lang === "pl" ? "pl-PL" : "en-US",
      },
    ],
  };
}

export function describePage({ page, lang, work, slug }) {
  const painting = work || (slug ? getArtwork(slug) : null);
  const copy = lang === "pl" ? plCopy(page, painting) : enCopy(page, painting);
  const path = copy.path;
  const image = copy.image || HERO_IMAGE;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [galleryNode(lang), ...(copy.extra || [])],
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
  const policy = policyFields(page, "pl");
  if (policy) return policy;
  if (page === "artwork" && work) {
    const price = formatQuotedPrice(work.priceUsd, "pl") || "cena na zapytanie";
    return {
      path: `/prace/${work.slug}`,
      image: work.image,
      preload: lcpPreload(work, imageSizes.detail),
      title: `${work.title} (${work.year}) — obraz na sprzedaż | AmberFlow`,
      description: `${work.title}, ${work.year}, ${technique(work, "pl")}, ${formatDimensions(work, "pl")}. ${price}. Obraz olejny Weroniki Ambrożkiewicz-Mosler, malarstwo współczesne, Jawiszowice.`,
      extra: [artworkNode(work, "pl"), productNode(work, "pl"), breadcrumb(work, "pl")].filter(Boolean),
    };
  }
  if (page === "gallery") {
    const first = sortArtworks(artworks)[0];
    return {
      path: "/prace",
      preload: lcpPreload(first, imageSizes.card),
      title: "Obrazy na sprzedaż — malarstwo współczesne | AmberFlow",
      description: "Obrazy olejne na sprzedaż Weroniki Ambrożkiewicz-Mosler. Malarstwo współczesne z Jawiszowic: technika, wymiary, cena w złotych i w USD, dostępność.",
    };
  }
  if (page === "about") {
    return {
      path: "/o-artystce",
      title: "Weronika Ambrożkiewicz-Mosler — malarka współczesna | AmberFlow",
      description: "Weronika Ambrożkiewicz-Mosler, ur. 1988, malarka olejna z Jawiszowic. Szkoła sztuk pięknych w Katowicach. Malarstwo współczesne na sprzedaż w galerii AmberFlow.",
      extra: [person("pl")],
    };
  }
  if (page === "contact") {
    return {
      path: "/kontakt",
      title: "Kup obraz — kontakt, Jawiszowice | AmberFlow",
      description: `Zakup obrazu u Weroniki Ambrożkiewicz-Mosler. Pracownia: ${contact.address}. ${contact.email}.`,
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
    preload: lcpPreload(hero, imageSizes.hero),
    title: "Obrazy na sprzedaż — Weronika Ambrożkiewicz-Mosler | AmberFlow",
    description: "Malarstwo współczesne Weroniki Ambrożkiewicz-Mosler. Obrazy olejne na sprzedaż z pracowni w Jawiszowicach. Oryginały, ceny w złotych i w USD.",
  };
}

function enCopy(page, work) {
  const policy = policyFields(page, "en");
  if (policy) return policy;
  if (page === "artwork" && work) {
    const price = formatQuotedPrice(work.priceUsd, "en") || "price on request";
    return {
      path: `/prace/${work.slug}`,
      image: work.image,
      preload: lcpPreload(work, imageSizes.detail),
      title: `${work.title} (${work.year}) — painting for sale | AmberFlow`,
      description: `${work.title}, ${work.year}, ${technique(work, "en")}, ${formatDimensions(work, "en")}. ${price}. Contemporary oil painting by Weronika Ambrożkiewicz-Mosler, Jawiszowice.`,
      extra: [artworkNode(work, "en"), productNode(work, "en"), breadcrumb(work, "en")].filter(Boolean),
    };
  }
  if (page === "gallery") {
    const first = sortArtworks(artworks)[0];
    return {
      path: "/prace",
      preload: lcpPreload(first, imageSizes.card),
      title: "Paintings for sale — contemporary art | AmberFlow",
      description: "Oil paintings for sale by Weronika Ambrożkiewicz-Mosler. Contemporary painting from Jawiszowice: medium, size, USD and PLN prices, availability.",
    };
  }
  if (page === "about") {
    return {
      path: "/o-artystce",
      title: "Weronika Ambrożkiewicz-Mosler — contemporary painter | AmberFlow",
      description: "Weronika Ambrożkiewicz-Mosler, born 1988, oil painter in Jawiszowice, Poland. Contemporary paintings for sale at AmberFlow.",
      extra: [person("en")],
    };
  }
  if (page === "contact") {
    return {
      path: "/kontakt",
      title: "Buy a painting — contact | AmberFlow",
      description: `Enquire about a painting by Weronika Ambrożkiewicz-Mosler. Studio: ${contact.address}, Poland.`,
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
    preload: lcpPreload(hero, imageSizes.hero),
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
