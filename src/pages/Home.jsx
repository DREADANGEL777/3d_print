// Home page (not a CSV cluster: it links to all of them).
import { cluster } from "../keywords.js";
import { CLUSTERS } from "../clusters.js";
import { homeSchema } from "../schema.js";
import { SectionHead, ContactSection } from "../components/ui.jsx";
import { ModelViewer, MODELS } from "../components/sections.jsx";

const path = "/";
const title = "3D-друк на замовлення та 3D-моделювання | Fergoti";
const h1 = "3D-друк, який перетворює ідеї на готові деталі";
const description = "3D-друк на замовлення, 3D-моделювання та сканування. Fergoti допоможе створити прототип, запчастину, фігурку або функціональну деталь.";

export const meta = {
  path,
  csvPage: 0,
  title,
  description,
  schema: homeSchema({ path, title, description }),
};

const SERVICES = [
  ["01", "3D-друк", "Деталі, прототипи, фігурки та функціональні вироби.", "/3d-druk-poslugy/"],
  ["02", "3D-моделювання", "Створення та підготовка моделей до друку.", "/3d-modeliuvannia/"],
  ["03", "3D-сканування", "Оцифрування об’єктів і реверс-інжиніринг.", "/3d-skaner/"],
];

const STEPS = [
  ["01", "Заявка", "опис задачі та файл"],
  ["02", "Підготовка", "матеріал, технологія, кошторис"],
  ["03", "Виробництво", "друк, контроль, видача"],
];

const GUIDES = [2, 3, 4, 5].map((n) => ({ path: CLUSTERS[n].path, ...cluster(n) }));

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">3D-студія для реальних задач</p>
            <h1>{h1}</h1>
            <p className="lead">{description}</p>
            <div className="actions">
              <a className="button" href="#contacts">Розрахувати проєкт</a>
              <a className="button button-ghost" href="#services">Дивитися послуги</a>
            </div>
            <div className="hero-facts">
              <span><b>8+</b> напрямів</span>
              <span><b>FDM / SLA</b> технології</span>
              <span><b>STL / STEP</b> формати</span>
            </div>
          </div>
          <div className="hero-model-viewer">
            <ModelViewer models={[MODELS[0]]} selector={false} />
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <SectionHead eyebrow="Послуги" title="Все для створення виробу" text="Від першого ескізу до серійного друку — один партнер на всіх етапах." />
          <div className="service-grid">
            {SERVICES.map(([n, name, text, href]) => (
              <a className="service-card" href={href} key={href} data-reveal>
                <span>{n}</span>
                <h3>{name}</h3>
                <p>{text}</p>
                <b>Дізнатися більше →</b>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split">
          <div>
            <p className="eyebrow">Робочий процес</p>
            <h2>Зрозумілий шлях від файлу до готового виробу</h2>
          </div>
          <ol className="steps">
            {STEPS.map(([n, name, text]) => (
              <li key={n} data-reveal>
                <b>{n}</b>
                <span><strong>{name}</strong> — {text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="База знань" title="Відповіді на питання про 3D-друк" />
          <div className="article-links">
            {GUIDES.map((item) => (
              <a key={item.path} href={item.path}>
                <span>{item.cluster}</span>
                <b>{item.h1} →</b>
              </a>
            ))}
            <a href="/blog/">
              <span>Блог про 3D-друк</span>
              <b>Практичні статті та поради →</b>
            </a>
          </div>
        </div>
      </section>

      <section className="section model-showcase">
        <div className="container">
          <SectionHead eyebrow="Інтерактивне портфоліо" title="Подивіться на моделі в 3D" text="Відкрийте GLB-файл або передайте нам власну модель для підготовки до друку." />
          <ModelViewer />
        </div>
      </section>

      <ContactSection />
    </>
  );
}
