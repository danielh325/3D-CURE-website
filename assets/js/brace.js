// Draws the hand brace. Each canvas sits on a still image, which stays visible until the
// first frame is ready and is all people see without WebGL or with data saving on.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const MODEL_URL = 'assets/models/hand-brace.bin';
const INT16_MAX = 32767;
const CAMERA_FOV = 26;
const CAMERA_DISTANCE = 5.4;
const MAX_PIXEL_RATIO = 2;
const IDLE_SPEED = 0.22; // radians per second
const DRAG_SPEED = 0.008; // radians per pixel
const FOLLOW_RATE = 5; // higher settles faster

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// File layout: vertex count, triangle count (uint32), positions (int16 × 3), indices (uint16 × 3)
async function loadGeometry() {
  const response = await fetch(MODEL_URL);
  if (!response.ok) throw new Error(`Model request failed: ${response.status}`);
  const buffer = await response.arrayBuffer();
  const [vertexCount, triangleCount] = new Uint32Array(buffer, 0, 2);
  const packed = new Int16Array(buffer, 8, vertexCount * 3);
  const indices = new Uint16Array(buffer, 8 + packed.byteLength, triangleCount * 3);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(packed, (n) => n / INT16_MAX), 3));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeVertexNormals();
  return geometry;
}

let geometryPromise;
const sharedGeometry = () => (geometryPromise ??= loadGeometry());

/** Returns `setPose({ spin, tilt, pitch, zoom })`, which turns the brace to a new view. */
export async function createBrace(canvas, { color, pose, narrowPose = pose, idle = false }) {
  const geometry = await sharedGeometry();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  const environment = new THREE.PMREMGenerator(renderer);
  scene.environment = environment.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(-2, 4, 5);
  scene.add(keyLight);

  const material = new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 });
  const brace = new THREE.Mesh(geometry, material);
  const frame = new THREE.Group();
  frame.add(brace);
  scene.add(frame);

  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 50);
  const isNarrow = () => canvas.clientWidth < canvas.clientHeight * 1.15;
  const restingPose = () => (isNarrow() ? narrowPose : pose);

  let target = { ...restingPose() };
  const current = reducedMotion.matches ? { ...target } : { ...target, spin: target.spin - 1.6 };
  let followsLayout = true;
  let isDragging = false;
  let isVisible = false;
  let lastTime = 0;
  let request = 0;

  function draw() {
    brace.rotation.y = current.spin;
    frame.rotation.set(current.pitch, 0, current.tilt);
    camera.position.z = CAMERA_DISTANCE / current.zoom;
    renderer.render(scene, camera);
  }

  function step(time) {
    const seconds = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;
    const isIdling = idle && !isDragging && !reducedMotion.matches;
    if (isIdling) target = { ...target, spin: target.spin + IDLE_SPEED * seconds };

    const follow = reducedMotion.matches ? 1 : 1 - Math.exp(-FOLLOW_RATE * seconds);
    let remaining = 0;
    for (const key of Object.keys(current)) {
      const gap = target[key] - current[key];
      current[key] += gap * follow;
      remaining = Math.max(remaining, Math.abs(gap));
    }
    draw();
    request = isVisible && (isIdling || isDragging || remaining > 0.0005) ? requestAnimationFrame(step) : 0;
  }

  function wake() {
    if (request || !isVisible) return;
    lastTime = performance.now();
    request = requestAnimationFrame(step);
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, MAX_PIXEL_RATIO));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (followsLayout) target = { ...restingPose(), spin: target.spin };
    draw();
    wake();
  }

  canvas.addEventListener('pointerdown', (event) => {
    isDragging = true;
    canvas.setPointerCapture(event.pointerId);
    wake();
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!isDragging) return;
    target = { ...target, spin: target.spin + event.movementX * DRAG_SPEED };
    wake();
  });
  for (const type of ['pointerup', 'pointercancel']) {
    canvas.addEventListener(type, () => { isDragging = false; });
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    wake();
  }).observe(canvas);
  resize();
  canvas.parentElement.classList.add('is-ready');

  return function setPose(next) {
    followsLayout = false;
    target = { ...target, ...next };
    wake();
  };
}
