// CSV cluster 12: blog hub. Articles are listed in src/blog.js; the cluster's main
// keyword ("як підготувати модель до 3д друку") has its own article.
import { cluster } from "../keywords.js";
import { innerPageSchema } from "../schema.js";
import { HEROES } from "../images.js";
import { PageHero, SectionHead, ContactSection } from "../components/ui.jsx";
import { BlogArchive } from "../components/sections.jsx";

const path = "/blog/";
const { title, h1, description } = cluster(12);
const crumb = "Блог";
const trail = [{ name: crumb, path }];

export const meta = {
  path,
  csvPage: 12,
  crumb,
  title,
  description,
  preloadImage: HEROES.blog.src,
  schema: innerPageSchema({ path, title, description, trail }),
};

const external = { target: "_blank", rel: "noopener" };

export default function Blog() {
  return (
    <>
      <PageHero trail={trail} eyebrow="Fergoti / Blog" title={h1} lead="Як підготувати файл, де знайти готову модель і з чого її надрукувати — коротко й по суті." background={HEROES.blog} />
      <BlogArchive />
      <section className="section" id="bezkoshtovni-modeli">
        <div className="container">
          <SectionHead eyebrow="Готові моделі" title="Безкоштовні 3D-моделі: де шукати" text="Не все треба моделювати з нуля. Ось відкриті бібліотеки, з яких зручно почати." />
          <div className="copy-columns">
            <section className="copy-block">
              <h3><a className="text-link" href="https://www.printables.com/" {...external}>Printables</a></h3>
              <p>Велика бібліотека побутових речей, запчастин та іграшок. Дивіться на фото надрукованих виробів від інших користувачів.</p>
            </section>
            <section className="copy-block">
              <h3><a className="text-link" href="https://www.thingiverse.com/" {...external}>Thingiverse</a></h3>
              <p>Один із найстаріших каталогів. Моделей багато, але якість різна, тому файл варто перевірити перед друком.</p>
            </section>
            <section className="copy-block">
              <h3><a className="text-link" href="https://makerworld.com/" {...external}>MakerWorld</a></h3>
              <p>Моделі часто мають готові профілі друку. Зручно, якщо друкуєте на власному принтері.</p>
            </section>
            <section className="copy-block">
              <h3>Перевірте ліцензію</h3>
              <p>Безкоштовно не завжди означає «для будь-чого». Частина моделей дозволена лише для особистого використання, тож перед продажем чи рекламою прочитайте умови автора.</p>
            </section>
          </div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="container split">
          <div>
            <p className="eyebrow">Ідеї</p>
            <h2>Що можна надрукувати на 3D-принтері</h2>
            <p>Шукайте речі, які важко купити в потрібному розмірі або формі: саме там друк найкорисніший.</p>
          </div>
          <ul className="steps">
            <li><span><strong><a className="text-link" href="/3d-druk-detalei/">Для ремонту:</a></strong> ручки, заглушки, шестерні, кріплення.</span></li>
            <li><span><strong><a className="text-link" href="/3d-druk-suveniriv/">Для дому й подарунків:</a></strong> органайзери, вази, брелоки, фігурки.</span></li>
            <li><span><strong><a className="text-link" href="/3d-druk-modelei/">Для навчання:</a></strong> макети, анатомічні моделі, механізми.</span></li>
            <li><span><strong><a className="text-link" href="/3d-druk-prototypiv/">Для роботи:</a></strong> прототипи, шаблони, тримачі для інструментів.</span></li>
          </ul>
        </div>
      </section>
      <ContactSection title="Знайшли модель? Надрукуємо" />
    </>
  );
}
