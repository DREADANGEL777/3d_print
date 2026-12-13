import { HomePage, ClusterPage } from "./pages.jsx";

export default function App() {
  const path = window.location.pathname.replace(/^\//, "").replace(/\/$/, "");
  const pages = { "3d-druk-poslugy": 1, "3d-druk": 2, "sho-take-3d-druk": 3, "3d-pryntery": 4, "yak-korystuvatysia-3d-prynterom": 5, "plastyk-dlia-3d-druku": 6, "3d-modeliuvannia": 7, "3d-skaner": 8 };
  return path && pages[path] ? <ClusterPage page={pages[path]} /> : <HomePage />;
}

