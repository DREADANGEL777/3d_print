// The page shell: <html>, the whole <head>, header with mobile menu, footer.
import { SITE, SITE_URL, NAV, FOOTER_GROUPS, pageLink } from "../site.js";

// Replaced with raw HTML after rendering (React can't render inline onload).
export const FONT_MARKER = '<meta name="x-font-stylesheet"/>';
export const FONT_URL = "https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap";

function jsonLd(nodes) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="/" aria-label="Fergoti — на головну">
          <span className="brand-mark" aria-hidden="true">◈</span> Fergoti
        </a>
        {/* Hidden until script.js shows it: never a button that does nothing without JS. */}
        <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="main-navigation" aria-label="Відкрити меню" data-menu-btn hidden>
          <span /><span /><span />
        </button>
        <nav id="main-navigation" className="main-nav" aria-label="Основна навігація" data-menu>
          {NAV.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="button button-small" href="/#contacts">Замовити</a>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="brand" href="/"><span className="brand-mark" aria-hidden="true">◈</span> Fergoti</a>
          <p>{pageLink("/").blurb}</p>
        </div>
        {FOOTER_GROUPS.map((group) => (
          <div key={group.title}>
            <strong>{group.title}</strong>
            {group.paths.map((path) => <a key={path} href={path}>{pageLink(path).label}</a>)}
          </div>
        ))}
        <div>
          <strong>Зв’язок</strong>
          <a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <span>{SITE.hours}</span>
          <span>{SITE.area}</span>
        </div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} Fergoti. 3D-друк на замовлення.</div>
    </footer>
  );
}

export default function Document({ meta, assets, children }) {
  const canonical = meta.path ? `${SITE_URL}${meta.path}` : null;
  const image = meta.image || SITE.ogImage;
  const ogTitle = meta.ogTitle || meta.title;
  return (
    <html lang={SITE.lang}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta name="robots" content={meta.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"} />
        {canonical && <link rel="canonical" href={canonical} />}
        <meta name="theme-color" content={SITE.themeColor} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon-96x96.png" sizes="96x96" type="image/png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />

        <meta property="og:type" content={meta.ogType || "website"} />
        <meta property="og:locale" content={SITE.locale} />
        <meta property="og:site_name" content={SITE.name} />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={meta.description} />
        {canonical && <meta property="og:url" content={canonical} />}
        <meta property="og:image" content={`${SITE_URL}${image.src}`} />
        <meta property="og:image:width" content={String(image.w)} />
        <meta property="og:image:height" content={String(image.h)} />
        <meta property="og:image:alt" content={image.alt || ogTitle} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={`${SITE_URL}${image.src}`} />

        {meta.preloadImage && <link rel="preload" as="image" href={meta.preloadImage} fetchPriority="high" />}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <meta name="x-font-stylesheet" />
        {assets.css.map((href) => <link key={href} rel="stylesheet" href={href} />)}
        {/* Lets CSS hide JS-only states (reveal, mobile menu) only when the script will run. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
        {assets.js.map((src) => <script key={src} type="module" src={src} />)}
        {meta.schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(meta.schema) }} />}
      </head>
      <body>
        <a className="skip-link" href="#main-content">До основного контенту</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <button className="to-top" type="button" aria-label="Нагору" data-to-top hidden>↑</button>
      </body>
    </html>
  );
}
