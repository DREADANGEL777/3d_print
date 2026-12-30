// GLB viewer for [data-model-viewer] blocks. A separate chunk: script.js
// imports it only when a viewer is about to scroll into view.
import {
  Box3,
  Color,
  DirectionalLight,
  DoubleSide,
  HemisphereLight,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

// Models in public/models are meshopt-compressed and quantized, with WebP
// textures (npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt
// --texture-compress webp --simplify false). Dense CAD exports such as
// gearbox.glb also use --simplify true --simplify-ratio 0 --simplify-error 0.0002.
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

function disposeModel(model) {
  model?.traverse((child) => {
    if (!child.isMesh) return;
    child.geometry.dispose();
    (Array.isArray(child.material) ? child.material : [child.material]).forEach((material) => {
      Object.values(material).forEach((value) => value?.isTexture && value.dispose());
      material.dispose();
    });
  });
}

export function mountViewer(root) {
  const models = JSON.parse(root.dataset.models);
  const stage = root.querySelector("[data-model-stage]");
  const status = root.querySelector("[data-model-status]");
  const hint = root.querySelector("[data-model-hint]");
  const titleEl = root.querySelector("[data-model-title]");
  const categoryEl = root.querySelector("[data-model-category]");
  const dots = root.querySelector("[data-model-dots]");

  const scene = new Scene();
  scene.background = new Color("#111318");
  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 1.5, 4);

  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false; // lights and model are static: one pass per model
  renderer.domElement.setAttribute("aria-label", "Інтерактивна 3D-модель");
  stage.prepend(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.minDistance = 2;
  controls.maxDistance = 8;
  controls.target.set(0, 0.8, 0);

  scene.add(new HemisphereLight(0xffffff, 0x30343d, 2));
  const key = new DirectionalLight(0xffe0b5, 3);
  key.position.set(5, 8, 5);
  key.castShadow = true;
  scene.add(key);
  const fill = new DirectionalLight(0x9db6ff, 1.2);
  fill.position.set(-5, 4, -5);
  scene.add(fill);

  let current;
  let requestId = 0;

  function show(index) {
    const model = models[index];
    const id = ++requestId;
    titleEl.textContent = model.title;
    categoryEl.textContent = model.category;
    status.hidden = false;
    status.textContent = "Завантажуємо 3D-модель…";
    dots?.querySelectorAll("[data-model-index]").forEach((dot) => {
      const active = Number(dot.dataset.modelIndex) === index;
      dot.classList.toggle("model-slider__dot--active", active);
      dot.setAttribute("aria-pressed", String(active));
    });

    loader.load(
      model.src,
      (gltf) => {
        if (id !== requestId) return disposeModel(gltf.scene); // a newer model was picked meanwhile
        if (current) {
          scene.remove(current);
          disposeModel(current);
        }
        current = gltf.scene;
        // Scale first, then centre on the scaled bounds (models may sit far
        // from their origin), stand the model on y = 0 and aim the camera at it.
        const size = new Box3().setFromObject(current).getSize(new Vector3());
        current.scale.setScalar(2.4 / Math.max(size.x, size.y, size.z));
        current.updateMatrixWorld(true);
        const box = new Box3().setFromObject(current);
        const center = box.getCenter(new Vector3());
        current.position.x -= center.x;
        current.position.z -= center.z;
        current.position.y -= box.min.y;
        const height = box.max.y - box.min.y;
        controls.target.set(0, height / 2, 0);
        camera.position.set(0, height / 2 + 1.2, 4);
        controls.update();
        current.traverse((child) => {
          if (!child.isMesh) return;
          child.castShadow = true;
          child.receiveShadow = true;
          child.material.side = DoubleSide;
        });
        scene.add(current);
        renderer.shadowMap.needsUpdate = true;
        invalidate();
        status.hidden = true;
        hint.hidden = false;
      },
      undefined,
      (error) => {
        if (id !== requestId) return;
        console.error(`Could not load ${model.src}:`, error);
        status.textContent = "Не вдалося завантажити модель.";
      },
    );
  }

  // Draw only when something changed (model, size, camera) and the viewer is on
  // screen. After a drag, damping keeps update() returning true until it settles.
  let visible = true;
  let frame = 0;
  function invalidate() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function draw() {
    const moving = controls.update();
    renderer.render(scene, camera);
    frame = 0;
    if (moving) invalidate();
  }
  controls.addEventListener("change", invalidate);
  renderer.domElement.addEventListener("webglcontextrestored", invalidate);
  document.addEventListener("visibilitychange", invalidate);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    invalidate();
  }).observe(root);

  // Resizing clears the canvas, so redraw afterwards.
  const resize = () => {
    const width = stage.clientWidth || 600;
    const height = stage.clientHeight || 420;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    invalidate();
  };
  resize();
  new ResizeObserver(resize).observe(stage);

  if (dots) {
    dots.hidden = false;
    dots.addEventListener("click", (event) => {
      const dot = event.target.closest("[data-model-index]");
      if (dot) show(Number(dot.dataset.modelIndex));
    });
  }

  show(0);
}
