// One place for site-wide facts and the page registry.
// PAGES feeds the footer, "related pages" blocks and in-page link lists, so a
// page's link text and blurb are the same everywhere.

export const SITE_URL = "https://fergoti.shop";

export const SITE = {
  name: "Fergoti",
  url: SITE_URL,
  lang: "uk",
  locale: "uk_UA",
  phone: "+380687918319",
  phoneLabel: "+38 (068) 791-83-19",
  email: "3dprintadmin42@gmail.com",
  hours: "Пн–Пт, 9:00–18:00",
  area: "Україна",
  ogImage: { src: "/og-image.jpg", w: 1200, h: 630, alt: "Fergoti — 3D-друк на замовлення" },
  themeColor: "#12141a",
};

// label = the page's main keyword as link text; blurb = one line for cards.
export const PAGES = {
  "/": { label: "Головна", blurb: "3D-друк, моделювання та сканування для реальних задач." },
  "/3d-druk-poslugy/": { label: "3D-друк на замовлення", blurb: "Деталі, прототипи, фігурки та функціональні вироби." },
  "/3d-druk/": { label: "Види 3D-друку", blurb: "Технології, матеріали та сфери застосування." },
  "/sho-take-3d-druk/": { label: "Що таке 3D-друк", blurb: "Як цифрова модель стає фізичним предметом." },
  "/3d-pryntery/": { label: "Як вибрати 3D-принтер", blurb: "FDM чи SLA, область друку та бюджет." },
  "/yak-korystuvatysia-3d-prynterom/": { label: "Як користуватися 3D-принтером", blurb: "Підготовка моделі, налаштування та перший друк." },
  "/plastyk-dlia-3d-druku/": { label: "Пластик для 3D-друку", blurb: "PLA, PETG, ABS: властивості та застосування." },
  "/3d-modeliuvannia/": { label: "3D-моделювання", blurb: "Створення та підготовка моделей до друку." },
  "/3d-skaner/": { label: "3D-сканування", blurb: "Оцифрування об’єктів і реверс-інжиніринг." },
  "/blog/": { label: "Блог про 3D-друк", blurb: "Практичні статті та поради." },
  "/blog/iak-vybraty-plastyk-dlia-3d-druku/": { label: "PLA, PETG чи TPU: що обрати", blurb: "Порівняння популярних філаментів для реальних задач." },
};

export const HIDDEN_NAV_PATHS = new Set([
  "/plastyk-dlia-3d-druku/",
  "/yak-korystuvatysia-3d-prynterom/",
  "/3d-skaner/",
]);

export function pageLink(path) {
  const page = PAGES[path];
  if (!page) throw new Error(`site.js: ${path} is not registered in PAGES`);
  return { path, ...page };
}

// Header nav is kept short on purpose.
export const NAV = [
  { href: "/3d-druk-poslugy/", label: "Послуги" },
  { href: "/3d-druk/", label: "3D-друк" },
  { href: "/3d-modeliuvannia/", label: "Моделювання" },
  { href: "/blog/", label: "Блог" },
  { href: "/#contacts", label: "Контакти" },
];

export const FOOTER_GROUPS = [
  { title: "Послуги", paths: ["/3d-druk-poslugy/", "/3d-modeliuvannia/"] },
  { title: "База знань", paths: ["/3d-druk/", "/sho-take-3d-druk/", "/3d-pryntery/", "/blog/"] },
];
