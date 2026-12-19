// CSV cluster 9: "блог про 3D-друк" (hub for the articles in src/blog.js)
import { cluster } from "../keywords.js";
import { innerPageSchema } from "../schema.js";
import { HEROES, TOPICS } from "../images.js";
import { PageHero } from "../components/ui.jsx";
import { TopicVisual, BlogArchive } from "../components/sections.jsx";

const path = "/blog/";
const seo = cluster(9);
const crumb = "Блог";
const description = "Практичні матеріали про 3D-друк, вибір матеріалів, підготовку моделей і використання технології у реальних проєктах.";
const trail = [{ name: crumb, path }];

export const meta = {
  path,
  csvPage: 9,
  crumb,
  title: seo.title,
  description,
  preloadImage: HEROES.blog.src,
  schema: innerPageSchema({ path, title: seo.title, description, trail }),
};

export default function Blog() {
  return (
    <>
      <PageHero trail={trail} eyebrow={seo.cluster} title={seo.h1} lead={description} keywords={seo.keywords} background={HEROES.blog} />
      <TopicVisual topic={{ image: TOPICS.purpleVase, label: "Блог про 3D-друк", caption: "Приклад готової моделі" }} />
      <BlogArchive />
    </>
  );
}
