// Blog articles, newest first. Each article also has its own file in
// src/pages/blog/ (that file holds the text); this list feeds the archive.
import { BLOG, HEROES, TOPICS } from "./images.js";

export const ARTICLES = [
  {
    path: "/blog/iak-pidhotuvaty-model-do-3d-druku/",
    published: "2026-12-29",
    title: "Як підготувати модель до 3D-друку: 7 перевірок",
    description: "Як підготувати модель до 3D-друку: розміри, замкнута сітка, товщина стінок, допуски, нависання та експорт у STL, 3MF чи STEP.",
    excerpt: "Сім перевірок, які рятують від зіпсованого друку: від одиниць вимірювання до орієнтації деталі.",
    image: TOPICS.modeling,
    hero: HEROES.prepareModel,
  },
  {
    path: "/blog/iak-vybraty-plastyk-dlia-3d-druku/",
    published: "2026-12-17",
    title: "Як вибрати пластик для 3D-друку: PLA, PETG чи TPU",
    description: "Практичний гід по матеріалах для 3D-друку: чим відрізняються PLA, PETG і TPU та який філамент підійде для вашої деталі.",
    excerpt: "Порівнюємо PLA, PETG і TPU: міцність, гнучкість, термостійкість і простота друку для реальних задач.",
    image: BLOG.plasticGuide,
    hero: HEROES.plasticGuide,
  },
];

export function articleByPath(path) {
  const found = ARTICLES.find((item) => item.path === path);
  if (!found) throw new Error(`blog.js: no article for ${path}`);
  return found;
}

// "2026-12-17" → "17.12.2026"
export function formatDate(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}
