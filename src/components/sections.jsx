// Larger reusable sections. Shared sections take optional props whose
// defaults keep the original behaviour; pages don't fork them.
import { Img, SectionHead } from "./ui.jsx";
import { SERVICES } from "../images.js";
import { ARTICLES, formatDate } from "../blog.js";

const SERVICE_ITEMS = [
  [SERVICES.miniatures, "Мініатюри та фігурки", "Деталізовані моделі для колекцій, ігор і подарунків."],
  [SERVICES.functional, "Функціональні деталі", "Корпуси, кріплення, запчастини та прототипи."],
  [SERVICES.educational, "Освітні моделі", "Анатомічні, архітектурні та демонстраційні моделі."],
  [SERVICES.accessories, "Аксесуари", "Кастомні прикраси, брелоки та індивідуальні вироби."],
  [SERVICES.decor, "Декор для дому", "Вази, предмети інтер’єру та унікальні декоративні форми."],
  [SERVICES.prototypes, "Прототипи", "Швидка перевірка конструкцій до серійного виробництва."],
  [SERVICES.technical, "Технічні деталі", "Шестерні, механізми та замінні компоненти."],
  [SERVICES.modeling, "3D-моделювання", "Підготовка моделей за кресленнями, фото або ескізом."],
];

export function ServiceGallery({ items = SERVICE_ITEMS, title = "Що можна надрукувати" }) {
  return (
    <section className="asset-gallery section">
      <div className="container">
        <SectionHead eyebrow="Приклади робіт" title={title} text="Від мініатюри до технічної деталі — підберемо матеріал і технологію під результат." />
        <div className="asset-gallery__grid">
          {items.map(([image, name, text]) => (
            <article className="asset-card" key={name} data-reveal>
              <Img image={image} alt={name} />
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// topic: { image, label, caption }
export function TopicVisual({ topic }) {
  return (
    <div className="container topic-visual-wrap">
      <figure className="topic-visual">
        <Img image={topic.image} alt={topic.caption} />
        <figcaption>
          <span>{topic.label}</span>
          <strong>{topic.caption}</strong>
        </figcaption>
      </figure>
    </div>
  );
}

export const MODELS = [
  { src: "/models/planetary_gear.glb", title: "Планетарний механізм", category: "Інженерні механізми" },
  { src: "/models/sci-fi-vase.glb", title: "Sci-fi ваза", category: "Декоративні моделі" },
  { src: "/models/phone-stand.glb", title: "Підставка для телефону", category: "Аксесуари" },
  { src: "/models/gearbox.glb", title: "Редуктор", category: "Функціональні механізми" },
];

// Static markup for a GLB viewer. script.js loads three.js (a separate chunk)
// only when the viewer comes close to the viewport.
export function ModelViewer({ models = MODELS, selector = true }) {
  const [first] = models;
  return (
    <div className="model-slider" data-model-viewer data-models={JSON.stringify(models)}>
      <div className="model-slider__stage" data-model-stage>
        <div className="model-fallback" data-model-status>
          <p>3D-модель «{first.title}»</p>
          <noscript><p>Увімкніть JavaScript, щоб обертати модель.</p></noscript>
        </div>
        <span className="model-slider__hint" data-model-hint hidden>Перетягуйте, щоб обертати · колесо миші — масштаб</span>
      </div>
      <div className="model-slider__caption">
        <div>
          <span className="model-slider__category" data-model-category>{first.category}</span>
          <p className="model-slider__title" data-model-title>{first.title}</p>
        </div>
        {selector && models.length > 1 && (
          <div className="model-slider__dots" role="group" aria-label="Оберіть модель" data-model-dots hidden>
            {models.map((model, index) => (
              <button
                key={model.src}
                type="button"
                className={`model-slider__dot${index === 0 ? " model-slider__dot--active" : ""}`}
                aria-label={model.title}
                aria-pressed={index === 0 ? "true" : "false"}
                data-model-index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function BlogArchive({ articles = ARTICLES }) {
  return (
    <section className="blog-archive section">
      <div className="container">
        <SectionHead
          className="blog-archive__heading"
          eyebrow="Fergoti / Blog"
          title="Останні статті"
          text="Матеріали про 3D-друк, матеріали, сканування та нові можливості для ваших проєктів."
        />
        <div className="blog-grid">
          {articles.map((article) => (
            <a className="blog-card" href={article.path} key={article.path} data-reveal>
              <div className="blog-card__image">
                <Img image={article.image} alt={article.title} />
                <time dateTime={article.published}>{formatDate(article.published)}</time>
              </div>
              <div className="blog-card__body">
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <b>Читати статтю →</b>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
