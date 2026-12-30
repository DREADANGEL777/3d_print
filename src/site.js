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

// label = link text; blurb = one line for cards.
export const PAGES = {
  "/": { label: "3D-друк на замовлення", blurb: "3D-друк і моделювання для реальних задач." },
  "/3d-druk-tsina/": { label: "Ціни на 3D-друк", blurb: "З чого складається вартість і як отримати кошторис." },
  "/3d-modeliuvannia/": { label: "3D-моделювання", blurb: "Модель за ескізом, кресленням або зразком." },
  "/3d-druk-detalei/": { label: "Деталі та запчастини", blurb: "Корпуси, шестерні, кріплення та заміна зламаних деталей." },
  "/3d-druk-prototypiv/": { label: "Прототипи", blurb: "Перевірка конструкції до запуску виробництва." },
  "/3d-druk-modelei/": { label: "Моделі та макети", blurb: "Архітектурні, медичні та демонстраційні моделі." },
  "/3d-druk-suveniriv/": { label: "Сувеніри та іграшки", blurb: "Фігурки, брелоки, бюсти й декор за вашою ідеєю." },
  "/plastyk-dlia-3d-druku/": { label: "Матеріали для 3D-друку", blurb: "PLA, PETG, ABS і смола: властивості та застосування." },
  "/3d-druk-ukraina/": { label: "3D-друк у містах України", blurb: "Київ, Львів, Харків, Одеса, Дніпро." },
  "/sho-take-3d-druk/": { label: "Що таке 3D-друк", blurb: "Як цифрова модель стає фізичним предметом." },
  "/3d-pryntery/": { label: "Як вибрати 3D-принтер", blurb: "FDM чи SLA, область друку та бюджет." },
  "/blog/": { label: "Блог про 3D-друк", blurb: "Практичні статті та поради." },
  "/blog/iak-pidhotuvaty-model-do-3d-druku/": { label: "Як підготувати модель до друку", blurb: "Перевірка сітки, стінок, допусків та експорт у STL." },
  "/blog/iak-vybraty-plastyk-dlia-3d-druku/": { label: "PLA, PETG чи TPU: що обрати", blurb: "Порівняння популярних філаментів для реальних задач." },
};

export function pageLink(path) {
  const page = PAGES[path];
  if (!page) throw new Error(`site.js: ${path} is not registered in PAGES`);
  return { path, ...page };
}

// Header nav is kept short on purpose.
export const NAV = [
  { href: "/#services", label: "Послуги" },
  { href: "/3d-druk-tsina/", label: "Ціни" },
  { href: "/plastyk-dlia-3d-druku/", label: "Матеріали" },
  { href: "/blog/", label: "Блог" },
  { href: "/#contacts", label: "Контакти" },
];

export const FOOTER_GROUPS = [
  { title: "Послуги", paths: ["/", "/3d-druk-tsina/", "/3d-druk-detalei/", "/3d-druk-prototypiv/", "/3d-druk-modelei/", "/3d-druk-suveniriv/", "/3d-modeliuvannia/"] },
  { title: "База знань", paths: ["/plastyk-dlia-3d-druku/", "/sho-take-3d-druk/", "/3d-pryntery/", "/3d-druk-ukraina/", "/blog/"] },
];
