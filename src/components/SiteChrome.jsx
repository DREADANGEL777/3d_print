import { useState } from "react";
import { SITE, navPages } from "../site.js";

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container header-inner">
    <a className="brand" href="/"><span className="brand-mark">◈</span> Fergoti</a>
    <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? "Закрити меню" : "Відкрити меню"} onClick={() => setOpen(value => !value)}><span /><span /><span /></button>
    <nav id="main-navigation" className={`main-nav${open ? " is-open" : ""}`} aria-label="Основна навігація"><a href="/3d-druk-poslugy/" onClick={() => setOpen(false)}>Послуги</a><a href="/3d-druk/" onClick={() => setOpen(false)}>3D-друк</a><a href="/3d-modeliuvannia/" onClick={() => setOpen(false)}>Моделювання</a><a href="/blog/" onClick={() => setOpen(false)}>Блог</a><a href="/#contacts" onClick={() => setOpen(false)}>Контакти</a></nav>
    <a className="button button-small" href="/#contacts">Замовити</a>
  </div></header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-grid"><div><a className="brand" href="/">◈ Fergoti</a><p>3D-друк, моделювання та сканування для реальних задач.</p></div><div><strong>Навігація</strong>{navPages.slice(0, 4).map((item) => <a key={item.page} href={`/${item.slug}/`}>{item.h1}</a>)}<a href="/blog/">Блог про 3D-друк</a></div><div><strong>Зв’язок</strong><a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a><a href={`mailto:${SITE.email}`}>{SITE.email}</a><span>{SITE.city}</span></div></div><div className="container footer-bottom">© {new Date().getFullYear()} Fergoti. 3D-друк на замовлення.</div></footer>;
}

export function Layout({ children }) { return <><a className="skip-link" href="#main-content">До основного контенту</a><Header />{children}<Footer /></>; }

