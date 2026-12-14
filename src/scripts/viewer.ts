// The three.js side of ModelViewer.astro. Kept in its own file so the browser
// only downloads three.js when a viewport is on screen.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const INK = 0x111110;
const PAPER = 0xfbfaf6;
const ACCENT = 0xff5a1f;
const BLUE = 0x2b59ff;

export async function mountViewer(stage: HTMLElement) {
  const status = stage.querySelector<HTMLElement>('[data-status]');
  const say = (text: string) => status && (status.textContent = text);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    say('3D needs WebGL, which this browser has turned off.');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  stage.prepend(renderer.domElement);

  // The scene: a camera, soft light from above, and a blueprint grid as the floor.
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 200);
  camera.position.set(9, 5.5, 11);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd6d1c4, 2.2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(6, 10, 4);
  scene.add(sun);

  const grid = new THREE.GridHelper(40, 40, BLUE, BLUE);
  const gridMat = grid.material as THREE.Material;
  gridMat.opacity = 0.14;
  gridMat.transparent = true;
  scene.add(grid);

  // Orbit controls: drag to rotate, scroll or pinch to zoom. It spins slowly on
  // its own until someone touches it, unless they prefer reduced motion.
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 4;
  controls.maxDistance = 30;
  controls.maxPolarAngle = Math.PI / 2 - 0.05; // don't go under the floor
  controls.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.autoRotateSpeed = 0.8;
  controls.addEventListener('start', () => (controls.autoRotate = false));

  // Load the model, or build the placeholder.
  const src = stage.dataset.src;
  let model: THREE.Object3D;
  try {
    model = src ? await loadModel(src) : buildBridge();
  } catch (err) {
    console.error(err);
    say(`Couldn't load ${src}`);
    return;
  }
  fitToView(model, camera, controls);
  scene.add(model);
  status?.remove();

  // Keep the canvas the size of its box.
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = stage;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  // Only draw while the viewport is on screen.
  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(stage);
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    controls.update();
    renderer.render(scene, camera);
  });
}

// Pick a loader by file extension. Each loader is its own small download.
async function loadModel(src: string): Promise<THREE.Object3D> {
  const ext = src.split('?')[0].split('.').pop()?.toLowerCase();
  if (ext === 'glb' || ext === 'gltf') {
    const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
    return (await new GLTFLoader().loadAsync(src)).scene;
  }
  // STL and OBJ files from CAD usually carry no materials, so they get the
  // same clean "drawing" style as the placeholder.
  if (ext === 'stl') {
    const { STLLoader } = await import('three/addons/loaders/STLLoader.js');
    const geometry = await new STLLoader().loadAsync(src);
    const mesh = withEdges(new THREE.Mesh(geometry, solid()));
    mesh.rotation.x = -Math.PI / 2; // most CAD tools are Z-up; three.js is Y-up
    return new THREE.Group().add(mesh);
  }
  if (ext === 'obj') {
    const { OBJLoader } = await import('three/addons/loaders/OBJLoader.js');
    const group = await new OBJLoader().loadAsync(src);
    group.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.material = solid();
        withEdges(o);
      }
    });
    return group;
  }
  throw new Error(`Unsupported model type: .${ext}`);
}

// Center the model on the floor and scale it to about 10 units across.
function fitToView(model: THREE.Object3D, camera: THREE.PerspectiveCamera, controls: OrbitControls) {
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  model.scale.multiplyScalar(10 / Math.max(size.x, size.y, size.z));
  box.setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());
  model.position.sub(new THREE.Vector3(center.x, box.min.y, center.z));
  controls.target.set(0, (box.max.y - box.min.y) / 2, 0);
  camera.lookAt(controls.target);
}

const solid = (color = PAPER) =>
  new THREE.MeshStandardMaterial({
    color,
    roughness: 0.85,
    // Push faces back a hair so the ink edges draw cleanly on top.
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });

// Draw the hard edges in ink, like a CAD drawing.
function withEdges(mesh: THREE.Mesh) {
  mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 30), new THREE.LineBasicMaterial({ color: INK })));
  return mesh;
}

// The placeholder: a Warren truss footbridge built from boxes.
function buildBridge(): THREE.Group {
  const bridge = new THREE.Group();
  const span = 12;
  const panels = 8;
  const height = 1.6;
  const width = 2.2;
  const bar = 0.14;
  const steel = solid();

  // A beam of square section between two points.
  const beam = (a: THREE.Vector3, b: THREE.Vector3, t = bar) => {
    const mesh = withEdges(new THREE.Mesh(new THREE.BoxGeometry(t, t, a.distanceTo(b)), steel));
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
    mesh.lookAt(b);
    bridge.add(mesh);
  };
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const step = span / panels;
  const x0 = -span / 2;

  for (const z of [-width / 2, width / 2]) {
    beam(v(x0, 0, z), v(-x0, 0, z), bar * 1.4); // bottom chord
    beam(v(x0 + step / 2, height, z), v(-x0 - step / 2, height, z), bar * 1.2); // top chord
    for (let i = 0; i < panels; i++) {
      const xa = x0 + i * step;
      const top = v(xa + step / 2, height, z);
      beam(v(xa, 0, z), top); // the zig-zag diagonals
      beam(top, v(xa + step, 0, z));
    }
  }
  // Floor beams and top struts tie the two sides together.
  for (let i = 0; i <= panels; i++) {
    const x = x0 + i * step;
    beam(v(x, 0, -width / 2), v(x, 0, width / 2));
    if (i < panels) beam(v(x + step / 2, height, -width / 2), v(x + step / 2, height, width / 2), bar * 0.8);
  }
  // The deck, in safety orange.
  const deck = withEdges(new THREE.Mesh(new THREE.BoxGeometry(span, 0.08, width - 0.1), solid(ACCENT)));
  deck.position.y = 0.1;
  bridge.add(deck);
  // Two concrete abutments.
  for (const sx of [-1, 1]) {
    const block = withEdges(new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.6, width + 0.8), solid(0xe8e4da)));
    block.position.set(sx * (span / 2 + 0.4), -0.85, 0);
    bridge.add(block);
  }
  return bridge;
}
