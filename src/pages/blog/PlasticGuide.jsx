// Blog article (no CSV cluster of its own; supports cluster 6 "пластик для 3D-друку").
import { articleByPath, formatDate } from "../../blog.js";
import { innerPageSchema, article as articleSchema } from "../../schema.js";
import { Img, Breadcrumbs } from "../../components/ui.jsx";

const post = articleByPath("/blog/iak-vybraty-plastyk-dlia-3d-druku/");
const { path, description } = post;
const title = `${post.title} | Fergoti`;
const trail = [{ name: "Блог", path: "/blog/" }, { name: post.title, path }];

export const meta = {
  path,
  crumb: post.title,
  title,
  ogTitle: post.title,
  ogType: "article",
  description,
  image: { ...post.image, alt: post.title },
  schema: innerPageSchema({
    path,
    title,
    description,
    trail,
    extra: [articleSchema({ path, title: post.title, description, image: post.image.src, published: post.published })],
  }),
};

export default function PlasticGuide() {
  return (
    <>
      <section className="inner-hero blog-article-hero">
        <div className="container narrow">
          <Breadcrumbs trail={trail} />
          <p className="eyebrow"><time dateTime={post.published}>{formatDate(post.published)}</time> · Блог про 3D-друк</p>
          <h1>{post.title}</h1>
        </div>
      </section>
      <article className="section blog-article">
        <div className="container narrow">
          <Img className="blog-article__image" image={post.image} alt="Три котушки філаменту — синя, прозора й чорна — та надруковані з них кораблик, ґратчастий куб і гнучкий тримач" priority />
          <p className="blog-article__date">Опубліковано <time dateTime={post.published}>{formatDate(post.published)}</time></p>
          <p className="blog-article__lead">{description}</p>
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
          <p>Детальніше про властивості ABS та інших матеріалів — на сторінці <a href="/plastyk-dlia-3d-druku/">пластик для 3D-друку</a>.</p>
          <h2>Що вказати в заявці на 3D-друк</h2>
          <p>Надішліть STL, STEP або ескіз, зазначте розміри, кількість, колір і призначення виробу. Ми перевіримо модель, порадимо філамент для 3D-принтера та розрахуємо вартість 3D-друку.</p>
          <div className="blog-article__actions">
            <a className="button" href="/3d-druk-poslugy/#contacts">Замовити 3D-друк</a>
            <a className="button button-ghost" href="/blog/">← До блогу</a>
          </div>
        </div>
      </article>
    </>
  );
}
