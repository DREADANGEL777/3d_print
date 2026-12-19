import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const models = [
  ["/models/planetary_gear.glb", "Планетарний механізм", "Інженерні механізми"],
  ["/models/sci-fi-vase.glb", "Sci-fi ваза", "Декоративні моделі"],
  ["/models/phone-stand.glb", "Підставка для телефону", "Аксесуари"],
  ["/models/gearbox.glb", "Редуктор", "Функціональні механізми"],
];

function Viewer({ path }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#111318");
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 1.5, 4);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    host.replaceChildren(renderer.domElement);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 2;
    controls.maxDistance = 8;
    controls.target.set(0, 0.8, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x30343d, 2));
    const key = new THREE.DirectionalLight(0xffe0b5, 3);
    key.position.set(5, 8, 5);
    key.castShadow = true;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x9db6ff, 1.2);
    fill.position.set(-5, 4, -5);
    scene.add(fill);
    let currentModel;
    const loader = new GLTFLoader();
    loader.load(path, (result) => {
      currentModel = result.scene;
      const box = new THREE.Box3().setFromObject(currentModel);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      currentModel.position.sub(center);
      currentModel.scale.setScalar(2.4 / Math.max(size.x, size.y, size.z));
      currentModel.updateMatrixWorld(true);
      const scaledBox = new THREE.Box3().setFromObject(currentModel);
      currentModel.position.y -= scaledBox.min.y;
      currentModel.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          child.material.side = THREE.DoubleSide;
        }
      });
      scene.add(currentModel);
    });
    const resize = () => {
      const width = host.clientWidth || 600;
      const height = host.clientHeight || 420;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    let frame;
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      renderer.dispose();
      currentModel?.traverse((child) => {
        if (child.isMesh) {
          child.geometry.dispose();
          child.material.dispose();
        }
      });
      host.replaceChildren();
    };
  }, [path]);

  return (
    <div
      className="model-slider__stage"
      ref={hostRef}
      aria-label="Інтерактивна 3D-модель"
    >
      <span className="model-slider__hint">
        Перетягуйте, щоб обертати · колесо миші — масштаб
      </span>
    </div>
  );
}

export default function InteractiveModels({
  showNavigation = true,
  showSelector = true,
}) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);
  const [path, title, category] = models[index];
  return (
    <div className="model-slider">
      <div className="model-viewer-shell">
        {loaded ? (
          <Viewer path={path} />
        ) : (
          <div className="model-fallback">
            <p>Завантажуємо інтерактивні 3D-моделі…</p>
          </div>
        )}
        {showNavigation && (
          <>
            {/* <button
              type="button"
              className="model-slider__arrow model-slider__arrow--prev"
              onClick={() =>
                setIndex((index - 1 + models.length) % models.length)
              }
              aria-label="Попередня модель"
            >
              ‹
            </button>
            <button
              type="button"
              className="model-slider__arrow model-slider__arrow--next"
              onClick={() => setIndex((index + 1) % models.length)}
              aria-label="Наступна модель"
            >
              ›
            </button> */}
          </>
        )}
      </div>
      <div className="model-slider__caption">
        <div>
          <span className="model-slider__category">{category}</span>
          <h3 className="model-slider__title">{title}</h3>
        </div>
        {showSelector && (
          <div className="model-slider__dots" role="tablist">
            {models.map(([modelPath, modelTitle], modelIndex) => (
              <button
                key={modelPath}
                type="button"
                className={`model-slider__dot${modelIndex === index ? " model-slider__dot--active" : ""}`}
                onClick={() => setIndex(modelIndex)}
                aria-label={modelTitle}
                aria-selected={modelIndex === index}
                role="tab"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
