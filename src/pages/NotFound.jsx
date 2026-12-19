// Rendered to dist/404.html; the dev server returns it with status 404.
import { pageLink } from "../site.js";

export const meta = {
  path: null, // no canonical, not in the sitemap
  notFound: true,
  noindex: true,
  title: "Сторінку не знайдено | Fergoti",
  description: "Такої сторінки немає. Перейдіть на головну або оберіть потрібний розділ: 3D-друк, моделювання, сканування чи блог.",
};

const LINKS = ["/", "/3d-druk-poslugy/", "/3d-modeliuvannia/", "/3d-skaner/", "/blog/"];

export default function NotFound() {
  return (
    <section className="inner-hero not-found">
      <div className="container narrow">
        <p className="eyebrow">Помилка 404</p>
        <h1>Сторінку не знайдено</h1>
        <p className="lead">Можливо, посилання застаріло або в адресі є помилка. Оберіть потрібний розділ:</p>
        <ul className="not-found__links">
          {LINKS.map((path) => <li key={path}><a href={path}>{pageLink(path).label} →</a></li>)}
        </ul>
      </div>
    </section>
  );
}
