// Template for the data-driven pages: one object per page in clusters.jsx.
// Title, H1 and meta description come from the keyword CSV. A page file is then:
//   import { clusterPage } from "../components/ClusterPage.jsx"
//   const { meta, Page } = clusterPage(2)
//   export { meta }; export default Page
import { cluster } from "../keywords.js";
import { CLUSTERS } from "../clusters.jsx";
import { innerPageSchema, service } from "../schema.js";
import { PageHero, RelatedAside, Faq, ContactSection, SectionHead } from "./ui.jsx";
import { ServiceGallery, TopicVisual, ModelViewer } from "./sections.jsx";

export function clusterPage(n) {
  const data = CLUSTERS[n];
  if (!data) throw new Error(`clusters.jsx: no data for cluster ${n}`);
  const { title, h1, description, cluster: crumb } = cluster(n);
  const { path } = data;
  const trail = [{ name: crumb, path }];

  const meta = {
    path,
    csvPage: n,
    crumb,
    title,
    description,
    preloadImage: data.hero?.src,
    schema: innerPageSchema({
      path,
      title,
      description,
      trail,
      faqItems: data.faq,
      extra: data.type === "service" ? [service({ path, name: h1, description })] : [],
    }),
  };

  function Page() {
    return (
      <>
        <PageHero trail={trail} eyebrow={crumb} title={h1} lead={data.lead} facts={data.facts} background={data.hero} />
        {data.gallery && <ServiceGallery {...data.gallery} />}
        {data.topic && <TopicVisual topic={data.topic} />}
        <section className="section">
          <div className="container article-layout">
            <article>
              <h2>{data.heading}</h2>
              {data.blocks.map(([name, body]) => (
                <section className="copy-block" key={name}>
                  <h3>{name}</h3>
                  {body}
                </section>
              ))}
              <div className="inline-cta">
                <strong>{data.cta}</strong>
                <a className="button" href="#contacts">Надіслати заявку →</a>
              </div>
            </article>
            <RelatedAside paths={data.related} />
          </div>
        </section>
        {data.viewer && (
          <section className="section model-showcase">
            <div className="container">
              <SectionHead eyebrow="Модель у 3D" title={data.viewer.title} text={data.viewer.text} />
              <ModelViewer models={data.viewer.models} />
            </div>
          </section>
        )}
        <Faq items={data.faq} />
        <ContactSection title={data.contactTitle} />
      </>
    );
  }

  return { meta, Page };
}
