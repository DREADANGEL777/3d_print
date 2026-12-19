// Template for the data-driven pages: one object per page in clusters.js.
// A page file is then three lines:
//   import { clusterPage } from "../components/ClusterPage.jsx"
//   const { meta, Page } = clusterPage(2)
//   export { meta }; export default Page
import { cluster } from "../keywords.js";
import { CLUSTERS } from "../clusters.js";
import { innerPageSchema, service } from "../schema.js";
import { PageHero, RelatedAside, Faq, ContactSection } from "./ui.jsx";
import { ServiceGallery, TopicVisual } from "./sections.jsx";

export function clusterPage(n) {
  const data = CLUSTERS[n];
  if (!data) throw new Error(`clusters.js: no data for cluster ${n}`);
  const seo = cluster(n);
  const { path, description } = data;
  const crumb = seo.cluster;
  const trail = [{ name: crumb, path }];

  const meta = {
    path,
    csvPage: n,
    crumb,
    title: seo.title,
    description,
    preloadImage: data.hero?.src,
    schema: innerPageSchema({
      path,
      title: seo.title,
      description,
      trail,
      faqItems: data.faq,
      extra: data.type === "service" ? [service({ path, name: seo.h1, description })] : [],
    }),
  };

  function Page() {
    return (
      <>
        <PageHero trail={trail} eyebrow={crumb} title={seo.h1} lead={description} keywords={seo.keywords} background={data.hero} />
        {data.gallery && <ServiceGallery />}
        {data.topic && <TopicVisual topic={data.topic} />}
        <section className="section">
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
                <a className="button" href="#contacts">Зв’язатися →</a>
              </div>
            </article>
            <RelatedAside paths={data.related} />
          </div>
        </section>
        {data.faq?.length > 0 && <Faq items={data.faq} />}
        <ContactSection title="Готові перейти до наступного кроку?" />
      </>
    );
  }

  return { meta, Page };
}
