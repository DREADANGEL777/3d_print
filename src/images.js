// Every image the pages use, with its real pixel size, so each <img> gets
// width/height (no layout shift). Files live in public/images/<role>/.
// New images for one page go under new names: never overwrite a shared file.

const img = (src, w, h) => ({ src: `/images/${src}`, w, h });

export const HEROES = {
  services: img("heroes/services.webp", 1672, 941),
  print: img("heroes/print.webp", 1536, 1024),
  whatIs: img("heroes/what-is-3d-printing.webp", 1672, 941),
  printers: img("heroes/printers.webp", 1672, 941),
  modeling: img("heroes/modeling.webp", 1672, 941),
  blog: img("heroes/blog.webp", 1672, 941),
  // No photo yet: null shows the dark placeholder background. To add one, put the
  // file in public/images/heroes/ and replace null, e.g.
  //   parts: img("heroes/parts.webp", 1672, 941),
  parts: img("heroes/printing-pieces.webp", 1672, 941), // /3d-druk-detalei/
  prototypes: img("heroes/prototypes.webp", 1672, 941), // /3d-druk-prototypiv/
  souvenirs: img("heroes/3d-toys.webp", 1672, 941), // /3d-druk-suveniriv/
  materials: img("heroes/which-material.webp", 1672, 941), // /plastyk-dlia-3d-druku/
  cities: img("heroes/cities.webp", 1672, 941), // /3d-druk-ukraina/
  prepareModel: null, // /blog/iak-pidhotuvaty-model-do-3d-druku/
  plasticGuide: null, // /blog/iak-vybraty-plastyk-dlia-3d-druku/
};

export const SERVICES = {
  miniatures: img("services/miniatures.webp", 600, 479),
  functional: img("services/functional-parts.webp", 500, 375),
  educational: img("services/educational-models.webp", 500, 500),
  accessories: img("services/accessories.webp", 500, 500),
  decor: img("services/home-decor.webp", 499, 499),
  prototypes: img("services/prototypes.webp", 600, 271),
  technical: img("services/technical-parts.webp", 500, 395),
  modeling: img("services/modeling.webp", 700, 467),
  educational_1: img("services/1.webp", 500, 500),
  miniatures_1: img("services/2.webp", 500, 500),
  modeling_1: img("services/4.webp", 700, 467),
};

export const TOPICS = {
  applications: img("topics/print-applications.webp", 1100, 734),
  gears: img("topics/gear-layers.webp", 1100, 620),
  organizer: img("topics/organizer.webp", 1100, 734),
  modeling: img("topics/modeling-workspace.webp", 1100, 734),
  purpleVase: img("topics/purple-vase.webp", 1100, 734),
  gears_1: img("services/3.webp", 1100, 734),
  plasticGuide_1: img("services/5.webp", 1200, 800),
};

export const BLOG = {
  plasticGuide: img("blog/plastic-guide.webp", 1200, 800),
};

export const CONTACT = {
  sketch: img("contact/sketch-model.webp", 1200, 676),
};
