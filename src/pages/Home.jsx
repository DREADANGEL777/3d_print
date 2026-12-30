// CSV cluster 1: "3д друк на замовлення". The home page is also the hub that
// links to every service page.
import { cluster } from "../keywords.js";
import { homeSchema, service } from "../schema.js";
import { pageLink } from "../site.js";
import { SectionHead, ContactSection, Faq } from "../components/ui.jsx";
import { ModelViewer, ServiceGallery, MODELS } from "../components/sections.jsx";

const path = "/";
const { title, h1, description } = cluster(1);

const FAQ = [
  { q: "Як замовити 3D-друк онлайн?", a: "Заповніть форму на сайті: додайте файл або фото, опишіть задачу та залиште телефон або email. У робочий час ми надішлемо розрахунок протягом години." },
  { q: "Що робити, якщо готової 3D-моделі немає?", a: "Додайте до заявки ескіз, креслення або фото предмета з розмірами. Ми підготуємо модель, погодимо її з вами та передамо у друк." },
  { q: "Чи можна замовити 3D-друк терміново?", a: "Напишіть у заявці дату, до якої потрібен виріб. Термін залежить від розміру, матеріалу та черги, тож одразу скажемо, чи встигнемо." },
  { q: "3D-друк, відгуки та приклади: на що дивитися перед замовленням?", a: "Просіть показати фото схожих виробів, уточнюйте матеріал, допуски та умови на випадок браку. Для важливої деталі почніть із пробного екземпляра." },
];

export const meta = {
  path,
  csvPage: 1,
  title,
  description,
  schema: homeSchema({ path, title, description, faqItems: FAQ, extra: [service({ path, name: h1, description })] }),
};

const SERVICES = [
  "/3d-druk-detalei/",
  "/3d-druk-prototypiv/",
  "/3d-druk-modelei/",
  "/3d-druk-suveniriv/",
  "/3d-modeliuvannia/",
  "/3d-druk-tsina/",
].map(pageLink);

const STEPS = [
  ["Заявка", "надсилаєте файл, креслення або фото й описуєте задачу"],
  ["Кошторис", "радимо матеріал і технологію, називаємо ціну та термін"],
  ["Друк", "готуємо модель, друкуємо та перевіряємо виріб"],
  ["Отримання", "передаємо готове замовлення узгодженим способом"],
];

const GUIDES = [
  ["/sho-take-3d-druk/", "Як працює технологія та чим FDM відрізняється від SLA"],
  ["/plastyk-dlia-3d-druku/", "PLA, PETG, ABS чи смола: порівняння в одній таблиці"],
  ["/3d-pryntery/", "Коли варто купити принтер, а коли простіше замовити"],
  ["/blog/", "Практичні статті та поради"],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Деталі · прототипи · моделі · сувеніри</p>
            <h1>{h1}</h1>
            <p className="lead">Надішліть файл, креслення або просто фото — порадимо матеріал, порахуємо вартість і надрукуємо виріб від однієї штуки.</p>
            <div className="actions">
              <a className="button" href="#contacts">Замовити 3D-друк</a>
              <a className="button button-ghost" href="/3d-druk-tsina/">Від чого залежить ціна</a>
            </div>
            <div className="hero-facts">
              <span><b>8+</b> напрямів</span>
              <span><b>FDM / SLA</b> технології</span>
              <span><b>1 година</b> розрахунок у робочий час</span>
            </div>
          </div>
          <div className="hero-model-viewer">
            <ModelViewer models={[MODELS[0]]} selector={false} />
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <SectionHead eyebrow="Послуги" title="Що вам потрібно надрукувати?" text="Оберіть свою задачу: на кожній сторінці — матеріали, обмеження та поради саме для неї." />
          <div className="service-grid">
            {SERVICES.map((item, index) => (
              <a className="service-card" href={item.path} key={item.path} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.label}</h3>
                <p>{item.blurb}</p>
                <b>Детальніше →</b>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split">
          <div>
            <p className="eyebrow">Робочий процес</p>
            <h2>Як замовити 3D-друк: чотири кроки</h2>
            <p>Усе узгодження — онлайн або телефоном. Приймаємо заявки <a className="text-link" href="/3d-druk-ukraina/">з усіх міст України</a>.</p>
          </div>
          <ol className="steps">
            {STEPS.map(([name, text], index) => (
              <li key={name} data-reveal>
                <b>{String(index + 1).padStart(2, "0")}</b>
                <span><strong>{name}</strong> — {text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ServiceGallery title="3D-друк виробів для дому, роботи та бізнесу" />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="З чого почати" title="Файл, креслення чи лише ідея" text="Підійде будь-яка відправна точка. Різниця лише в тому, скільки підготовки потрібно до друку." />
          <div className="copy-columns">
            <section className="copy-block">
              <h3>3D-друк з файлу</h3>
              <p>Найкоротший шлях. Замовляючи 3D-друк STL файлу, вкажіть кінцевий розмір і кількість: одиниці вимірювання в цьому форматі не записані. Також приймаємо STEP, OBJ і 3MF.</p>
            </section>
            <section className="copy-block">
              <h3>3D-друк за кресленням</h3>
              <p>За розмірами з креслення створюємо модель і погоджуємо її з вами. Позначте, які розміри критичні для посадки, а які можна змінити.</p>
            </section>
            <section className="copy-block">
              <h3>3D-друк за моделлю</h3>
              <p>Є фізичний зразок, наприклад зламана деталь? Сфотографуйте його з кількох боків поруч із лінійкою — цього вистачить для першої оцінки.</p>
            </section>
            <section className="copy-block">
              <h3>Де замовити 3D-друк, а де купити принтер</h3>
              <p>Якщо думаєте, де зробити 3D-друк кількох деталей, вигідніше звернутися до майстерні. Коли ж плануєте друкувати щотижня, подивіться, <a className="text-link" href="/3d-pryntery/">як вибрати власний принтер</a>.</p>
            </section>
          </div>
        </div>
      </section>

      <section className="section model-showcase">
        <div className="container">
          <SectionHead eyebrow="Моделі у 3D" title="Роздивіться модель з усіх боків" text="3D-друк купити можна й без власного файлу: додайте до заявки фото схожого виробу та напишіть, що змінити." />
          <ModelViewer />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="База знань" title="Розібратися перед замовленням" />
          <div className="article-links">
            {GUIDES.map(([href, text]) => (
              <a key={href} href={href}>
                <span>{pageLink(href).label}</span>
                <b>{text} →</b>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Faq items={FAQ} />
      <ContactSection title="Замовити 3D-друк" />
    </>
  );
}
