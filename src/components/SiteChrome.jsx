import { SITE, navPages } from "../site.js";

export function Header() {
  return <header className="site-header"><div className="container header-inner">
    <a className="brand" href="/"><span className="brand-mark">◈</span> Fergoti</a>
    <nav className="main-nav" aria-label="Основна навігація"><a href="/#services">Послуги</a><a href="/3d-druk/">3D-друк</a><a href="/3d-modeliuvannia/">Моделювання</a><a href="/#contacts">Контакти</a></nav>
    <a className="button button-small" href="/#contacts">Замовити</a>
  </div></header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-grid"><div><a className="brand" href="/">◈ Fergoti</a><p>3D-друк, моделювання та сканування для реальних задач.</p></div><div><strong>Навігація</strong>{navPages.slice(0, 4).map((item) => <a key={item.page} href={`/${item.slug}/`}>{item.h1}</a>)}</div><div><strong>Зв’язок</strong><a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a><a href={`mailto:${SITE.email}`}>{SITE.email}</a><span>{SITE.city}</span></div></div><div className="container footer-bottom">© {new Date().getFullYear()} Fergoti. 3D-друк на замовлення.</div></footer>;
}

export function Layout({ children }) { return <><Header />{children}<Footer /></>; }

