// Shell shared by all blog articles: meta, hero, main image, date, lead, actions.
// Title, description, image and date come from src/blog.js; the article file
// passes only its text as children.
import { articleByPath, formatDate } from "../blog.js";
import { innerPageSchema, article as articleSchema } from "../schema.js";
import { Img, PageHero } from "./ui.jsx";

const trailOf = (post) => [{ name: "Блог", path: "/blog/" }, { name: post.title, path: post.path }];

export function articleMeta(path) {
  const post = articleByPath(path);
  const { description } = post;
  const title = `${post.title} | Fergoti`;
  return {
    path,
    crumb: post.title,
    title,
    ogTitle: post.title,
    ogType: "article",
    description,
    preloadImage: post.hero?.src,
    image: { ...post.image, alt: post.title },
    schema: innerPageSchema({
      path,
      title,
      description,
      trail: trailOf(post),
      extra: [articleSchema({ path, title: post.title, description, image: post.image.src, published: post.published })],
    }),
  };
}

export function ArticlePage({ path, imageAlt, children }) {
  const post = articleByPath(path);
  const date = <time dateTime={post.published}>{formatDate(post.published)}</time>;
  return (
    <>
      <PageHero className="blog-article-hero" trail={trailOf(post)} eyebrow={<>{date} · Блог про 3D-друк</>} title={post.title} background={post.hero} />
      <article className="section blog-article">
        <div className="container narrow">
          <Img className="blog-article__image" image={post.image} alt={imageAlt} priority />
          <p className="blog-article__date">Опубліковано {date}</p>
          <p className="blog-article__lead">{post.description}</p>
          {children}
          <div className="blog-article__actions">
            <a className="button" href="/#contacts">Замовити 3D-друк</a>
            <a className="button button-ghost" href="/blog/">← До блогу</a>
          </div>
        </div>
      </article>
    </>
  );
}
