import { SITE } from "../site.js";

function jsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function Document({ meta, children, keywords = [], page }) {
  const canonical = `${SITE.url}/${meta.slug ? `${meta.slug}/` : ""}`;
  const description = meta.description || meta.intro;
  const schemas = [
    { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url, telephone: SITE.phone },
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": `${SITE.url}/#organization` } },
    { "@type": "WebPage", url: canonical, name: meta.title, description, isPartOf: { "@id": `${SITE.url}/#website` } },
  ];
  if (page) {
    schemas.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Головна", item: `${SITE.url}/` }, { "@type": "ListItem", position: 2, name: meta.h1, item: canonical }] });
  }
  return <html lang="uk"><head>
    <meta charSet="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{meta.title}</title><meta name="description" content={description} /><meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href={canonical} /><link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <meta property="og:type" content="website" /><meta property="og:locale" content="uk_UA" /><meta property="og:site_name" content={SITE.name} />
    <meta property="og:title" content={meta.title} /><meta property="og:description" content={description} /><meta property="og:url" content={canonical} /><meta property="og:image" content={`${SITE.url}/preview.webp`} />
    <meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={meta.title} /><meta name="twitter:description" content={description} />
    <link rel="stylesheet" href="/assets/index.css" />
    <script type="application/ld+json">{jsonLd({ "@context": "https://schema.org", "@graph": schemas })}</script>
  </head><body><div id="root">{children}</div><script type="module" src="/assets/index.js"></script></body></html>;
}

