// JSON-LD builders. Document.jsx wraps the result in one @graph.
import { SITE, SITE_URL } from "./site.js";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const abs = (path) => `${SITE_URL}${path}`;

export function organization() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    url: `${SITE_URL}/`,
    logo: abs("/web-app-manifest-512x512.png"),
    telephone: SITE.phone,
    email: SITE.email,
    areaServed: { "@type": "Country", name: SITE.area },
  };
}

export function website() {
  return { "@type": "WebSite", "@id": SITE_ID, url: `${SITE_URL}/`, name: SITE.name, inLanguage: SITE.lang, publisher: { "@id": ORG_ID } };
}

export function webPage({ path, title, description }) {
  return { "@type": "WebPage", "@id": `${abs(path)}#webpage`, url: abs(path), name: title, description, inLanguage: SITE.lang, isPartOf: { "@id": SITE_ID } };
}

// trail: [{ name, path }] from the home page to the current page.
export function breadcrumbs(trail) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: abs(item.path) })),
  };
}

export function faqPage(items) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

export function service({ path, name, description }) {
  return { "@type": "Service", "@id": `${abs(path)}#service`, name, description, url: abs(path), provider: { "@id": ORG_ID }, areaServed: { "@type": "Country", name: SITE.area } };
}

export function article({ path, title, description, image, published, updated }) {
  return {
    "@type": "Article",
    headline: title,
    description,
    image: abs(image),
    datePublished: published,
    dateModified: updated || published,
    mainEntityOfPage: abs(path),
    inLanguage: SITE.lang,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function homeSchema({ path, title, description, faqItems, extra = [] }) {
  const nodes = [organization(), website(), webPage({ path, title, description })];
  if (faqItems?.length) nodes.push(faqPage(faqItems));
  return [...nodes, ...extra];
}

// Inner pages: WebPage + BreadcrumbList (+ FAQPage, + extra nodes such as Service or Article).
export function innerPageSchema({ path, title, description, trail, faqItems, extra = [] }) {
  const nodes = [organization(), website(), webPage({ path, title, description }), breadcrumbs([{ name: "Головна", path: "/" }, ...trail])];
  if (faqItems?.length) nodes.push(faqPage(faqItems));
  return [...nodes, ...extra];
}
