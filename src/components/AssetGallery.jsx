import service1 from "../assets/1-service.webp";
import service2 from "../assets/2-service.webp";
import service3 from "../assets/3-service.webp";
import service4 from "../assets/4-service.webp";
import service5 from "../assets/5-service.webp";
import service6 from "../assets/6-service.webp";
import service7 from "../assets/7-service.webp";
import service8 from "../assets/8-service.webp";
import exploded from "../assets/i.webp";
import organizer from "../assets/4.webp";
import vase from "../assets/u.webp";
import gears from "../assets/5.webp";
import printTopic from "../assets/1.webp";
import modelingTopic from "../assets/2.webp";
import blogTopic from "../assets/3.webp";

const services = [
  [
    service1,
    "Мініатюри та фігурки",
    "Деталізовані моделі для колекцій, ігор і подарунків.",
  ],
  [
    service2,
    "Функціональні деталі",
    "Корпуси, кріплення, запчастини та прототипи.",
  ],
  [
    service3,
    "Освітні моделі",
    "Анатомічні, архітектурні та демонстраційні моделі.",
  ],
  [
    service4,
    "Аксесуари",
    "Кастомні прикраси, брелоки та індивідуальні вироби.",
  ],
  [
    service5,
    "Декор для дому",
    "Вази, предмети інтер’єру та унікальні декоративні форми.",
  ],
  [
    service6,
    "Прототипи",
    "Швидка перевірка конструкцій до серійного виробництва.",
  ],
  [service7, "Технічні деталі", "Шестерні, механізми та замінні компоненти."],
  [
    service8,
    "3D-моделювання",
    "Підготовка моделей за кресленнями, фото або ескізом.",
  ],
];

const topics = {
  2: [
    printTopic,
    "Застосування 3D-друку",
    "Розбірна модель функціональної деталі",
    "Exploded view of a colorful 3D-printed mechanical prototype on a dark studio background, technical product photography, no text",
  ],
  3: [
    gears,
    "Як працює 3D-друк",
    "Пошарове створення механізму",
    "Educational close-up of a 3D-printed gear mechanism showing additive layers, dark graphite background, warm orange accent light, no text",
  ],
  4: [
    organizer,
    "Вибір 3D-принтера",
    "Приклад побутового виробу",
    "Clean product photo of a useful FDM 3D-printed organizer and tray, neutral studio lighting, graphite background, no text",
  ],
  5: [
    exploded,
    "Перший друк",
    "Деталі після підготовки моделі",
    "Educational 3D printing workflow with sliced parts and finished prototype arranged on a workbench, dark studio, no text",
  ],
  6: [
    vase,
    "Матеріали для 3D-друку",
    "Декоративний виріб із філаменту",
    "Macro product photo of a 3D-printed vase showing visible layer lines and filament texture, dark graphite background, no text",
  ],
  7: [
    modelingTopic,
    "3D-моделювання",
    "Моделі та підготовка до друку",
    "3D artist workspace with printed photo frames and a CAD model on screen, dark modern studio, warm light, no text",
  ],
  8: [
    service8,
    "3D-сканування",
    "Підготовка цифрової моделі",
    "3D scanning and reverse engineering workstation with a detailed CAD model on dual monitors, cinematic dark workshop, no text",
  ],
  9: [
    blogTopic,
    "Блог про 3D-друк",
    "Приклад готової моделі",
    "Editorial photograph of a purple 3D-printed vase with visible layers on a dark graphite surface, warm orange rim light, no text",
  ],
};

export function ServiceGallery() {
  return (
    <section className="asset-gallery section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Приклади робіт</p>
          <h2>Що можна надрукувати</h2>
          <p>
            Від мініатюри до технічної деталі — підберемо матеріал і технологію
            під результат.
          </p>
        </div>
        <div className="asset-gallery__grid">
          {services.map(([src, title, text]) => (
            <article className="asset-card" key={title}>
              <img
                src={src}
                alt={title}
                loading="lazy"
                data-image-prompt={`Professional product photo of ${title.toLowerCase()}, high-quality 3D printed object, dark graphite studio background, warm orange accent light, no text`}
              />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TopicVisual({ page }) {
  const item = topics[page];
  if (!item) return null;
  const [src, label, alt, prompt] = item;
  return (
    <figure className="topic-visual">
      <img src={src} alt={alt} loading="lazy" data-image-prompt={prompt} />
      <figcaption>
        <span>{label}</span>
        <strong>{alt}</strong>
      </figcaption>
    </figure>
  );
}
