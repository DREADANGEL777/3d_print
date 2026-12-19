import { cluster } from "./keywords.js";
import { homeMeta, pageMeta, navPages, blogArticles } from "./site.js";
import { Layout } from "./components/SiteChrome.jsx";
import ContactOrder from "./components/ContactOrder.jsx";
import { ServiceGallery, TopicVisual } from "./components/AssetGallery.jsx";
import InteractiveModels from "./components/InteractiveModels.jsx";
import sketchModel from "./assets/sketch-model.webp";
import articleImageOne from "./assets/1-article.webp";
import heroPrintBackground from "./assets/hero-background_1.webp";
import servicesHeroBackground from "./assets/services-hero.webp";
import modelingHeroBackground from "./assets/modeling-hero.webp";
import blogHeroBackground from "./assets/blog-hero.webp";
import whatsIs3dHeroBackground from "./assets/whatsIs3D-hero.webp";
import buyHeroBackground from "./assets/buy-hero.webp";

function PromptImage({ src, alt, prompt, className = "" }) {
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      data-image-prompt={prompt}
      loading="lazy"
    />
  );
}

const blogImages = [articleImageOne];
const clusterHeroBackgrounds = { 1: servicesHeroBackground, 2: heroPrintBackground, 3: whatsIs3dHeroBackground, 4: buyHeroBackground, 7: modelingHeroBackground, 9: blogHeroBackground };

export function BlogArchive() {
  return <section className="blog-archive section"><div className="container"><div className="section-heading blog-archive__heading"><p className="eyebrow">Fergoti / Blog</p><h2>Останні новини</h2><p>Матеріали про 3D-друк, матеріали, сканування та нові можливості для ваших проєктів.</p></div><div className="blog-grid">{blogArticles.map((article, index) => <a className="blog-card" href={`/blog/${article.slug}/`} key={article.slug}><div className="blog-card__image"><img src={blogImages[index]} alt={article.title} loading="lazy" /><span>{article.date}</span></div><div className="blog-card__body"><h3>{article.title}</h3><p>{article.excerpt}</p><b>Читати статтю →</b></div></a>)}</div></div></section>;
}

export function BlogArticlePage({ article }) {
  const index = blogArticles.findIndex((item) => item.slug === article.slug);
  const image = blogImages[index] || articleImageOne;
  return (
    <Layout>
      <main id="main-content">
        <section className="inner-hero blog-article-hero">
          <div className="container narrow">
            <nav className="breadcrumbs" aria-label="Хлібні крихти">
              <a href="/">Головна</a><span> / </span><a href="/blog/">Блог</a>
            </nav>
            <p className="eyebrow">{article.date} · Блог про 3D-друк</p>
            <h1>{article.h1}</h1>
          </div>
        </section>
        <article className="section blog-article">
          <div className="container narrow">
            <img className="blog-article__image" src={image} alt={article.title} />
            <p className="blog-article__date">Опубліковано {article.date}</p>
            <p className="blog-article__lead">{article.description}</p>
            <p>Вибір матеріалу для 3D-друку впливає на міцність, вигляд і довговічність готової деталі. У цій статті розберемо три популярні матеріали — PLA, PETG і TPU — та підкажемо, коли кожен із них буде доречним.</p>
            <h2>PLA, PETG чи TPU: який пластик обрати</h2>
            <p><strong>PLA</strong> — найпростіший варіант для прототипів, декоративних моделей і перших виробів. Він добре друкується, має широкий вибір кольорів і дає чисту поверхню.</p>
            <p><strong>PETG</strong> підійде для функціональних деталей, корпусів і кріплень. Матеріал стійкіший до ударів та вологи, тому його часто обирають для виробів, які працюватимуть у реальних умовах.</p>
            <p><strong>TPU</strong> — гнучкий філамент для накладок, ущільнювачів, чохлів та деталей, які мають амортизувати навантаження. Для нього важливі точні налаштування подачі та швидкості друку.</p>
            <h2>Як підібрати матеріал під задачу</h2>
            <ul>
              <li>для прототипу або декору — PLA;</li>
              <li>для міцної функціональної деталі — PETG;</li>
              <li>для гнучкого виробу — TPU;</li>
              <li>для складної геометрії — спочатку перевірити товщину стінок і допуски моделі.</li>
            </ul>
            <h2>Що вказати в заявці на 3D-друк</h2>
            <p>Надішліть STL, STEP або ескіз, зазначте розміри, кількість, колір і призначення виробу. Ми перевіримо модель, порадимо філамент для 3D-принтера та розрахуємо вартість 3D-друку.</p>
            <div className="blog-article__actions">
              <a className="button" href="/#contacts">Замовити 3D-друк</a>
              <a className="button button-ghost" href="/blog/">← До блогу</a>
            </div>
          </div>
        </article>
      </main>
    </Layout>
  );
}



const content = {
  1: {
    heading: "Виготовимо деталь під вашу задачу",
    blocks: [
      [
        "Що входить у послугу",
        "Приймаємо STL, STEP, OBJ та ескізи. Перед друком перевіряємо геометрію, підбираємо технологію й матеріал, а після виготовлення контролюємо якість виробу.",
      ],
      [
        "3D-друк: ціна та терміни",
        "Вартість залежить від габаритів, ваги, складності, матеріалу та кількості. Надішліть модель — у відповідь отримаєте розрахунок і рекомендації. Це зручний спосіб замовити 3D-друк онлайн.",
      ],
    ],
    cta: "Замовити розрахунок",
  },
  2: {
    heading: "Оберіть технологію під результат",
    blocks: [
      [
        "Пластик, метал і прототипи",
        "Пластиковий 3D-друк підходить для корпусів, запчастин, форм, фігурок та іграшок. Для складних промислових задач застосовують металевий друк. Прототипування допомагає перевірити виріб до запуску серії.",
      ],
      [
        "Де застосовують 3D-друк",
        "Від архітектурних моделей і макетів будинку до сувенірів, деталей для бізнесу та індивідуальних виробів. Для кожного кейсу важливі точність, міцність і фінішна обробка.",
      ],
      [
        "SLA чи FDM",
        "FDM універсальний і доступний для функціональних деталей, а SLA дає високу деталізацію для мініатюр і складних поверхонь.",
      ],
    ],
    cta: "Обговорити проєкт",
  },
  3: {
    heading: "Як цифрова модель стає фізичним предметом",
    blocks: [
      [
        "Що таке 3D-друк",
        "3D-друк — це адитивне виробництво, під час якого принтер створює об’єкт пошарово за цифровою 3D-моделлю. Матеріал наноситься або затвердіває у потрібних місцях.",
      ],
      [
        "Як працює 3D-друк",
        "Модель готують у слайсері, задають висоту шару, заповнення, підтримки та температуру. Після цього принтер послідовно формує всі шари й видає готову деталь.",
      ],
    ],
    cta: "Поставити запитання",
  },
  4: {
    heading: "Як вибрати 3D-принтер без переплати",
    blocks: [
      [
        "FDM, SLA та робоча область",
        "Для дому й перших проєктів часто обирають бюджетний FDM 3D-принтер. SLA підходить для дрібних деталей, а велике поле друку — для габаритних моделей.",
      ],
      [
        "Скільки коштує 3D-принтер",
        "Ціна залежить від кінематики, точності, автоматизації та розміру області друку. Для вибору порівнюйте не лише ціну, а й вартість володіння.",
      ],
      [
        "Чи потрібен принтер для початківця",
        "Якщо друкуєте час від часу, вигідніше замовити готовий виріб і перевірити ідею без витрат на обладнання.",
      ],
    ],
    cta: "Отримати пораду",
  },
  5: {
    heading: "Перший друк за зрозумілим алгоритмом",
    blocks: [
      [
        "Підготовка",
        "Перевірте модель, відкрийте її у слайсері, виберіть профіль матеріалу й переконайтеся, що стіл правильно відкалібрований.",
      ],
      [
        "Запуск FDM 3D-принтера",
        "Нагрійте сопло і платформу, завантажте філамент, перевірте перший шар і не залишайте перший запуск без нагляду.",
      ],
      [
        "3D-принтер своїми руками",
        "Самостійне складання допомагає зрозуміти механіку, але готовий калібрований принтер швидше приводить до стабільного результату.",
      ],
    ],
    cta: "Замовити перший виріб",
  },
  6: {
    heading: "Матеріал визначає властивості деталі",
    blocks: [
      [
        "PLA — простий старт",
        "PLA легко друкується, має широкий вибір кольорів і добре підходить для прототипів, декору та моделей.",
      ],
      [
        "PETG та ABS",
        "PETG обирають для міцніших і вологостійких деталей. ABS витримує температуру та механічні навантаження, але потребує стабільного нагрівання.",
      ],
      [
        "Як купити філамент",
        "Враховуйте діаметр, сумісність із соплом, температуру та умови зберігання. Для конкретної деталі ми підкажемо оптимальний філамент.",
      ],
    ],
    cta: "Підібрати матеріал",
  },
  7: {
    heading: "Від задуму до файлу, готового до друку",
    blocks: [
      [
        "Що таке 3D-моделювання",
        "Це створення цифрової геометрії виробу з урахуванням розмірів, посадок, товщини стінок і способу виробництва.",
      ],
      [
        "Програми для 3D-моделювання",
        "Для точних деталей використовують CAD-системи, для органічних форм — скульптинг, а для простих моделей — безкоштовні інструменти.",
      ],
      [
        "Як створити модель для 3D-друку",
        "Перевіряємо замкнутість сітки, нормалі, мінімальну товщину та допуски. За потреби підготуємо модель самостійно.",
      ],
    ],
    cta: "Замовити 3D-модель",
  },
  8: {
    heading: "Перетворимо фізичний об’єкт на точну модель",
    blocks: [
      [
        "Як працює 3D-сканер",
        "Сканер зчитує поверхню предмета з різних ракурсів і формує хмару точок або полігональну сітку.",
      ],
      [
        "Коли потрібне сканування",
        "3D-сканування корисне для відтворення запчастини, контролю геометрії, цифрового архіву та реверс-інжинірингу.",
      ],
      [
        "Від сканування до друку",
        "Після сканування виправляємо сітку, масштабуємо модель і перевіряємо її перед виробництвом.",
      ],
    ],
    cta: "Замовити 3D-сканування",
  },
  9: {
    heading: "Як підготувати першу модель до 3D-друку",
    blocks: [
      [
        "З чого почати",
        "Перед першим замовленням визначте призначення виробу: декоративна модель, прототип, корпус чи функціональна деталь.",
      ],
      [
        "Перевірте файл",
        "Модель має бути замкнутою, без перевернутих нормалей і зайвих поверхонь. Для точних деталей закладіть допуски та товщину стінок.",
      ],
      [
        "Поставте правильні питання",
        "У заявці вкажіть розміри, кількість, колір, міцність і терміни. Якщо файлу немає, додайте ескіз або фото.",
      ],
    ],
    cta: "Замовити консультацію",
  },
};

function ContactBlock({ label = "Потрібна консультація?" }) {
  return (
    <section id="contacts" className="section contact-section">
      <div className="container contact-layout">
        <div className="contact-visual">
          <PromptImage
            src={sketchModel}
            alt="Ескіз 3D-моделі для виготовлення"
            prompt="Editorial product photograph of a custom 3D-printed object on a dark graphite studio background, warm orange rim light, premium engineering workshop, no text, horizontal composition"
          />
          <div className="contact-visual__caption">
            Від цифрової моделі до готової деталі
          </div>
        </div>
        <div className="contact-info">
          <p className="eyebrow">Fergoti</p>
          <h2>{label}</h2>
          <p className="contact-lead">
            Надішліть модель, креслення або ескіз —{" "}
            <span>ми розрахуємо вартість протягом години.</span>
          </p>
          <ul className="contact-list">
            <li>
              <span>Телефон</span>
              <a href="tel:+380687918319">+38 (068) 791-83-19</a>
            </li>
            <li>
              <span>Email</span>
              <a href="mailto:3dprintadmin42@gmail.com">
                3dprintadmin42@gmail.com
              </a>
            </li>
            <li>
              <span>Графік</span>
              <span>Пн–Пт, 9:00–18:00</span>
            </li>
          </ul>
        </div>
        <div className="card contact-card">
          <ContactOrder />
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <Layout>
      <main id="main-content">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">3D-студія для реальних задач</p>
              <h1>{homeMeta.h1}</h1>
              <p className="lead">{homeMeta.description}</p>
              <div className="actions">
                <a className="button" href="#contacts">
                  Розрахувати проєкт
                </a>
                <a className="button button-ghost" href="#services">
                  Дивитися послуги
                </a>
              </div>
              <div className="hero-facts">
                <span>
                  <b>8+</b> напрямів
                </span>
                <span>
                  <b>FDM / SLA</b> технології
                </span>
                <span>
                  <b>STL / STEP</b> формати
                </span>
              </div>
            </div>
            <div className="hero-model-viewer">
              <InteractiveModels showNavigation={false} showSelector={false} />
            </div>
          </div>
        </section>
        <section id="services" className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Послуги</p>
              <h2>Все для створення виробу</h2>
              <p>
                Від першого ескізу до серійного друку — один партнер на всіх
                етапах.
              </p>
            </div>
            <div className="service-grid">
              {[
                [
                  "01",
                  "3D-друк",
                  "Деталі, прототипи, фігурки та функціональні вироби.",
                  "/3d-druk-poslugy/",
                ],
                [
                  "02",
                  "3D-моделювання",
                  "Створення та підготовка моделей до друку.",
                  "/3d-modeliuvannia/",
                ],
                [
                  "03",
                  "3D-сканування",
                  "Оцифрування об’єктів і реверс-інжиніринг.",
                  "/3d-skaner/",
                ],
              ].map(([n, t, d, href]) => (
                <a className="service-card" href={href} key={t}>
                  <span>{n}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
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
              <li>
                <b>01</b>
                <span>
                  <strong>Заявка</strong> — опис задачі та файл
                </span>
              </li>
              <li>
                <b>02</b>
                <span>
                  <strong>Підготовка</strong> — матеріал, технологія, кошторис
                </span>
              </li>
              <li>
                <b>03</b>
                <span>
                  <strong>Виробництво</strong> — друк, контроль, видача
                </span>
              </li>
            </ol>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">База знань</p>
              <h2>Відповіді на питання про 3D-друк</h2>
            </div>
            <div className="article-links">
              {navPages.slice(1, 5).map((item) => (
                <a key={item.page} href={`/${item.slug}/`}>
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
            <div className="section-heading">
              <p className="eyebrow">Інтерактивне портфоліо</p>
              <h2>Подивіться на моделі в 3D</h2>
              <p>
                Відкрийте GLB-файл або передайте нам власну модель для
                підготовки до друку.
              </p>
            </div>
            <InteractiveModels />
          </div>
        </section>
        <ContactBlock />
      </main>
    </Layout>
  );
}

export function ClusterPage({ page }) {
  const meta = pageMeta[page];
  const seo = cluster(page);
  const data = content[page];
  return (
    <Layout>
      <main id="main-content">
        <section className={`inner-hero${clusterHeroBackgrounds[page] ? " inner-hero--print" : ""}`} style={clusterHeroBackgrounds[page] ? { backgroundImage: `linear-gradient(to bottom, transparent 70%, rgba(16,17,15,.9) 100%), url(${clusterHeroBackgrounds[page]})` } : undefined}>
          <div className="container narrow">
            <nav className="breadcrumbs" aria-label="Хлібні крихти">
              <a href="/">Головна</a>
              <span> / </span>
              <span>{seo.cluster}</span>
            </nav>
            <p className="eyebrow">{seo.cluster}</p>
            <h1>{meta.h1}</h1>
            <p className="lead">{meta.intro}</p>
            <div className="keyword-pills" aria-label="Тематичні запити">
              {seo.keywords.map((keyword) => (
                <span key={keyword}>{keyword}</span>
              ))}
            </div>
          </div>
        </section>
        {page === 1 && <ServiceGallery />}
        {page !== 1 && (
          <div className="container topic-visual-wrap">
            <TopicVisual page={page} />
          </div>
        )}
        {page !== 9 && <section className="section">
          <div className="container article-layout">
            <article>
              <h2>{data.heading}</h2>
              {data.blocks.map(([title, text]) => (
                <section className="copy-block" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </section>
              ))}
              <div className="inline-cta">
                <strong>{data.cta}</strong>
                <a className="button" href="/#contacts">
                  Зв’язатися →
                </a>
              </div>
            </article>
            <aside>
              <div className="side-card">
                <p className="eyebrow">Також корисно</p>
                {navPages
                  .filter((item) => item.page !== String(page))
                  .slice(0, 5)
                  .map((item) => (
                    <a key={item.page} href={`/${item.slug}/`}>
                      {item.h1} <span>→</span>
                    </a>
                  ))}
              </div>
            </aside>
          </div>
        </section>}
        {page === 9 ? <BlogArchive /> : <ContactBlock label="Готові перейти до наступного кроку?" />}
      </main>
    </Layout>
  );
}
