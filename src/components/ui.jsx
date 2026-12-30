// Small building blocks shared by pages.
import { SITE, pageLink } from "../site.js";
import { CONTACT } from "../images.js";

// <img> with explicit width/height. Below-the-fold by default (lazy);
// pass priority for the one above-the-fold image of a page.
export function Img({ image, alt, className, priority = false, sizes }) {
  return (
    <img
      className={className}
      src={image.src}
      width={image.w}
      height={image.h}
      alt={alt}
      sizes={sizes}
      loading={priority ? undefined : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
    />
  );
}

// trail: [{ name, path }]; the last item is the current page (not a link).
export function Breadcrumbs({ trail }) {
  const items = [{ name: "Головна", path: "/" }, ...trail];
  return (
    <nav className="breadcrumbs" aria-label="Хлібні крихти">
      {items.map((item, index) => (
        <span key={item.path}>
          {index > 0 && <span aria-hidden="true"> / </span>}
          {index < items.length - 1 ? <a href={item.path}>{item.name}</a> : <span aria-current="page">{item.name}</span>}
        </span>
      ))}
    </nav>
  );
}

// One look for every inner page. background: an image from images.js; without it
// CSS shows a dark placeholder. facts: 2–4 short strings under the lead.
export function PageHero({ trail, eyebrow, title, lead, facts, background, className = "" }) {
  const style = background
    ? { backgroundImage: `url(${background.src})` }
    : undefined;
  return (
    <section className={`inner-hero inner-hero--print ${className}`.trim()} style={style}>
      <div className="container narrow">
        <Breadcrumbs trail={trail} />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {facts?.length > 0 && (
          <ul className="keyword-pills" aria-label="Коротко">
            {facts.map((fact) => <li key={fact}>{fact}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text, className = "" }) {
  return (
    <div className={`section-heading ${className}`.trim()}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

// Scrolls sideways on phones, so the page itself never does.
export function DataTable({ head, rows }) {
  return (
    <div className="table-wrap" role="region" aria-label={`Таблиця: ${head.filter(Boolean).join(", ")}`} tabIndex={0}>
      <table>
        <thead>
          <tr>{head.map((cell, index) => (cell ? <th key={index} scope="col">{cell}</th> : <td key={index} />))}</tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {cells.map((cell, index) => <td key={index}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Side card with 3–5 related pages; labels come from PAGES in site.js.
export function RelatedAside({ paths, title = "Також корисно" }) {
  return (
    <aside>
      <div className="side-card">
        <p className="eyebrow">{title}</p>
        {paths.map((path) => (
          <a key={path} href={path}>
            {pageLink(path).label} <span aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </aside>
  );
}

// One array feeds both the visible FAQ and the FAQPage JSON-LD.
// <details> works without JS and is keyboard accessible.
export function Faq({ items, title = "Часті запитання" }) {
  return (
    <section className="section faq-section" id="faq">
      <div className="container narrow">
        <SectionHead eyebrow="FAQ" title={title} />
        <div className="faq-list">
          {items.map((item) => (
            <details className="faq-item" key={item.q} data-reveal>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// The one list of allowed files; client/script.js reads it from the input's accept.
// image/* covers every image type; the image extensions after it are formats that
// some browsers report without a type.
const ACCEPT = [
  "image/*", ".heic", ".heif", ".avif", ".webp", ".tif", ".tiff", ".bmp", ".svg", ".psd", ".dng", ".jxl",
  ".doc", ".docx", ".stl", ".step", ".stp", ".obj", ".3mf", ".amf", ".glb", ".gltf",
].join(",");

// Order form. script.js handles file selection and submission (uploads go to
// Cloudinary, the lead to Firestore; both load only when the form is used).
function ContactForm() {
  return (
    <div className="contact-order" data-contact-form>
      <div className="contact-success" data-form-success hidden>
        <div className="contact-success__icon" aria-hidden="true">✓</div>
        <h3>Дякуємо за заявку!</h3>
        <p>Ми зв’яжемося з вами протягом години в робочий час.</p>
      </div>
      <div data-form-body>
        <h3 className="contact-order__title">Отримати розрахунок</h3>
        <noscript>
          <p className="contact-form-error">Щоб надіслати файли через форму, увімкніть JavaScript. Або напишіть нам на <a href={`mailto:${SITE.email}`}>{SITE.email}</a> чи зателефонуйте: <a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a>.</p>
        </noscript>
        <form>
          <input type="checkbox" name="botcheck" className="contact-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label>Ім’я<input name="name" type="text" placeholder="Ваше ім’я" autoComplete="name" required /></label>
          <p className="contact-form-hint">Залиште телефон або email — як вам зручніше.</p>
          <label>Телефон<input name="phone" type="tel" placeholder="+38 (0__) ___-__-__" autoComplete="tel" /></label>
          <label>Email<input name="email" type="email" placeholder="name@example.com" autoComplete="email" /></label>
          <p className="contact-form-hint">Опишіть завдання або додайте файл — достатньо чогось одного.</p>
          <label>Опис завдання<textarea name="message" rows={4} placeholder="Що потрібно надрукувати або змоделювати?" /></label>
          <label className="upload-box" data-dropzone>
            <span>Перетягніть файли сюди або оберіть їх: STL, STEP, OBJ, 3MF, DOC або будь-які зображення (до 5 файлів, до 50 МБ кожен)</span>
            <input type="file" name="files" multiple accept={ACCEPT} />
          </label>
          <ul className="file-list" data-file-list aria-live="polite" />
          <p className="contact-form-error" data-form-error role="alert" hidden />
          <button type="submit" className="button contact-submit" disabled>Надіслати заявку</button>
          <p className="contact-form-note">Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних</p>
        </form>
      </div>
    </div>
  );
}

export function ContactSection({ title = "Потрібна консультація?" }) {
  return (
    <section id="contacts" className="section contact-section">
      <div className="container contact-layout">
        <div className="contact-visual">
          <Img image={CONTACT.sketch} alt="Ескіз 3D-моделі для виготовлення" />
          <div className="contact-visual__caption">Від цифрової моделі до готової деталі</div>
        </div>
        <div className="contact-info">
          <p className="eyebrow">Fergoti</p>
          <h2>{title}</h2>
          <p className="contact-lead">
            Надішліть модель, креслення або ескіз — <span>ми розрахуємо вартість протягом години.</span>
          </p>
          <ul className="contact-list">
            <li><span>Телефон</span><a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a></li>
            <li><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><span>Графік</span><span>{SITE.hours}</span></li>
          </ul>
        </div>
        <div className="card contact-card">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
