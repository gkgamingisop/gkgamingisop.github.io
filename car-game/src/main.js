import * as THREE from "three";

// MANHATTAN DRIVE — Stage 1
// Procedural road grid, player car, chase camera and keyboard/touch driving.
// All geometry is generated locally; no external model assets are required.

const $ = (id) => document.getElementById(id);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9db4c4);
scene.fog = new THREE.Fog(0x9db4c4, 125, 440);

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 700);
camera.position.set(0, 6, -12);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
$("game").appendChild(renderer.domElement);

// Lighting is intentionally simple in Stage 1. Stage 4 will add the
// golden-hour/HDRI setup and post-processing.
scene.add(new THREE.HemisphereLight(0xdceaff, 0x45423c, 1.55));
const sun = new THREE.DirectionalLight(0xffe1bc, 2.25);
sun.position.set(-85, 115, -65);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -105;
sun.shadow.camera.right = 105;
sun.shadow.camera.top = 105;
sun.shadow.camera.bottom = -105;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 300;
sun.shadow.bias = -0.00035;
scene.add(sun);
scene.add(sun.target);

const world = new THREE.Group();
scene.add(world);

const ROAD_WIDTH = 18;
const ROAD_HALF = ROAD_WIDTH / 2;
const STREET_SPACING = 72;
const STREET_COORDS = [-144, -72, 0, 72, 144];
const WORLD_SIZE = 440;
const roadMaterial = new THREE.MeshStandardMaterial({
  color: 0x252a2f, roughness: 0.92, metalness: 0.02
});
const sidewalkMaterial = new THREE.MeshStandardMaterial({
  color: 0x777b7d, roughness: 0.96, metalness: 0
});
const groundMaterial = new THREE.MeshStandardMaterial({
  color: 0x4b514c, roughness: 1
});
const yellowLineMaterial = new THREE.MeshStandardMaterial({
  color: 0xf0c54b, roughness: 0.7, metalness: 0.05
});
const whiteLineMaterial = new THREE.MeshStandardMaterial({
  color: 0xd9d9d4, roughness: 0.8
});

function addBox(parent, w, h, d, material, x, y, z, castShadow = false, receiveShadow = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  parent.add(mesh);
  return mesh;
}

// Base surface.
const ground = new THREE.Mesh(new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE), groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.14;
ground.receiveShadow = true;
world.add(ground);

// Empty city blocks are represented by raised sidewalk slabs. Buildings,
// street furniture and crossings arrive in Stage 2.
const blockSize = STREET_SPACING - ROAD_WIDTH - 0.3;
for (let ix = 0; ix < STREET_COORDS.length - 1; ix++) {
  for (let iz = 0; iz < STREET_COORDS.length - 1; iz++) {
    const cx = (STREET_COORDS[ix] + STREET_COORDS[ix + 1]) / 2;
    const cz = (STREET_COORDS[iz] + STREET_COORDS[iz + 1]) / 2;
    const slab = addBox(world, blockSize, 0.18, blockSize, sidewalkMaterial, cx, -0.015, cz);
    slab.receiveShadow = true;
  }
}

// Street corridors in both directions, with painted centre and edge lines.
for (const z of STREET_COORDS) {
  const road = new THREE.Mesh(new THREE.PlaneGeometry(WORLD_SIZE, ROAD_WIDTH), roadMaterial);
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0.015, z);
  road.receiveShadow = true;
  world.add(road);

  for (const offset of [-0.22, 0.22]) {
    addBox(world, WORLD_SIZE, 0.018, 0.12, yellowLineMaterial, 0, 0.03, z + offset);
  }
  for (const offset of [-ROAD_HALF + 0.55, ROAD_HALF - 0.55]) {
    addBox(world, WORLD_SIZE, 0.015, 0.11, whiteLineMaterial, 0, 0.03, z + offset);
  }
}
for (const x of STREET_COORDS) {
  const road = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_WIDTH, WORLD_SIZE), roadMaterial);
  road.rotation.x = -Math.PI / 2;
  road.position.set(x, 0.016, 0);
  road.receiveShadow = true;
  world.add(road);

  for (const offset of [-0.22, 0.22]) {
    addBox(world, 0.12, 0.018, WORLD_SIZE, yellowLineMaterial, x + offset, 0.031, 0);
  }
  for (const offset of [-ROAD_HALF + 0.55, ROAD_HALF - 0.55]) {
    addBox(world, 0.11, 0.015, WORLD_SIZE, whiteLineMaterial, x + offset, 0.031, 0);
  }
}

// Add short dashed lane guides between the centre and curb at regular intervals.
const dashMaterial = new THREE.MeshStandardMaterial({ color: 0xbfc4c6, roughness: 0.85 });
for (const z of STREET_COORDS) {
  for (let x = -WORLD_SIZE / 2 + 10; x < WORLD_SIZE / 2; x += 13) {
    addBox(world, 4.2, 0.014, 0.09, dashMaterial, x, 0.034, z + 4.5);
    addBox(world, 4.2, 0.014, 0.09, dashMaterial, x, 0.034, z - 4.5);
  }
}
for (const x of STREET_COORDS) {
  for (let z = -WORLD_SIZE / 2 + 10; z < WORLD_SIZE / 2; z += 13) {
    addBox(world, 0.09, 0.014, 4.2, dashMaterial, x + 4.5, 0.035, z);
    addBox(world, 0.09, 0.014, 4.2, dashMaterial, x - 4.5, 0.035, z);
  }
}

// Player vehicle: original, unbranded procedural coupe. The model faces +Z.
const car = new THREE.Group();
car.position.set(0, 0, -12);
world.add(car);

const carPaint = new THREE.MeshStandardMaterial({
  color: 0x2377a9, metalness: 0.68, roughness: 0.27
});
const darkPaint = new THREE.MeshStandardMaterial({
  color: 0x10171c, metalness: 0.45, roughness: 0.34
});
const glassMaterial = new THREE.MeshStandardMaterial({
  color: 0x152b39, metalness: 0.48, roughness: 0.18,
  transparent: true, opacity: 0.9
});
const rubberMaterial = new THREE.MeshStandardMaterial({ color: 0x151719, roughness: 0.94 });
const rimMaterial = new THREE.MeshStandardMaterial({ color: 0xaeb7bd, metalness: 0.86, roughness: 0.25 });
const headlampMaterial = new THREE.MeshStandardMaterial({
  color: 0xfff1d4, emissive: 0xffd58a, emissiveIntensity: 1.6
});
const tailLampMaterial = new THREE.MeshStandardMaterial({
  color: 0x8e1711, emissive: 0xff1b0a, emissiveIntensity: 0.8
});

const chassis = addBox(car, 1.94, 0.62, 4.35, carPaint, 0, 0.66, 0, true);
chassis.geometry.translate(0, 0, 0);
const cabin = addBox(car, 1.56, 0.67, 2.15, glassMaterial, 0, 1.22, -0.18, true);
const roof = addBox(car, 1.52, 0.09, 1.62, carPaint, 0, 1.59, -0.22, true);
addBox(car, 1.88, 0.13, 0.92, carPaint, 0, 0.91, 1.53, true);
addBox(car, 1.88, 0.12, 0.65, carPaint, 0, 0.91, -1.73, true);
addBox(car, 1.7, 0.08, 0.18, darkPaint, 0, 0.52, 2.16);
addBox(car, 1.7, 0.08, 0.18, darkPaint, 0, 0.52, -2.16);

// Simple glass side panels make the original silhouette read clearly.
for (const side of [-1, 1]) {
  const sideGlass = addBox(car, 0.035, 0.43, 1.68, glassMaterial, side * 0.79, 1.25, -0.18);
  sideGlass.rotation.x = -0.04;
}
for (const x of [-0.63, 0.63]) {
  addBox(car, 0.42, 0.16, 0.12, headlampMaterial, x, 0.72, 2.205);
  addBox(car, 0.42, 0.16, 0.12, tailLampMaterial, x, 0.72, -2.205);
}

// Mirrors.
for (const side of [-1, 1]) {
  addBox(car, 0.2, 0.12, 0.26, darkPaint, side * 1.02, 1.17, 0.83, true);
}

// Wheels use individual groups so they can spin with vehicle speed.
const wheels = [];
for (const x of [-1.02, 1.02]) {
  for (const z of [-1.43, 1.43]) {
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(x, 0.37, z);
    car.add(wheelGroup);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.23, 20), rubberMaterial);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    wheelGroup.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.245, 16), rimMaterial);
    rim.rotation.z = Math.PI / 2;
    wheelGroup.add(rim);
    wheels.push(wheelGroup);
  }
}

// Soft blob shadow keeps the car grounded when Low graphics disables shadow maps.
const blobShadow = new THREE.Mesh(
  new THREE.CircleGeometry(1.75, 24),
  new THREE.MeshBasicMaterial({ color: 0x101418, transparent: true, opacity: 0.22, depthWrite: false })
);
blobShadow.rotation.x = -Math.PI / 2;
blobShadow.position.y = 0.035;
blobShadow.scale.set(0.8, 1.35, 1);
car.add(blobShadow);

// Input state shared by keyboard and touch controls.
const input = { forward: false, reverse: false, left: false, right: false, handbrake: false };
const keyMap = {
  KeyW: "forward", ArrowUp: "forward",
  KeyS: "reverse", ArrowDown: "reverse",
  KeyA: "left", ArrowLeft: "left",
  KeyD: "right", ArrowRight: "right",
  Space: "handbrake"
};
const activeKeys = new Set();

window.addEventListener("keydown", (event) => {
  if (event.code === "KeyC" && !event.repeat) { toggleCamera(); return; }
  const control = keyMap[event.code];
  if (!control) return;
  event.preventDefault();
  activeKeys.add(event.code);
  input[control] = true;
});
window.addEventListener("keyup", (event) => {
  const control = keyMap[event.code];
  if (!control) return;
  activeKeys.delete(event.code);
  input[control] = [...activeKeys].some((code) => keyMap[code] === control);
});
window.addEventListener("blur", () => {
  for (const key of Object.keys(input)) input[key] = false;
  activeKeys.clear();
});

// Touch buttons work with touch and mouse, and do not steal page scrolling elsewhere.
document.querySelectorAll("[data-control]").forEach((button) => {
  const control = button.dataset.control;
  const press = (event) => {
    event.preventDefault();
    input[control] = true;
    button.classList.add("pressed");
    if (button.setPointerCapture && event.pointerId !== undefined) {
      try { button.setPointerCapture(event.pointerId); } catch (_) {}
    }
  };
  const release = (event) => {
    if (event) event.preventDefault();
    input[control] = false;
    button.classList.remove("pressed");
  };
  button.addEventListener("pointerdown", press);
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("lostpointercapture", release);
  button.addEventListener("contextmenu", (event) => event.preventDefault());
});

// Driving model: simple smooth arcade handling with speed-sensitive steering.
let speed = 0; // metres per second; positive means forward
let steering = 0;
const MAX_FORWARD = 33;
const MAX_REVERSE = 8;
const ACCELERATION = 11.5;
const BRAKING = 21;
const ROLLING_DRAG = 2.1;
const STEERING_RATE = 1.75;
let started = false;

function isOnRoad(x, z) {
  const nearHorizontal = STREET_COORDS.some((streetZ) => Math.abs(z - streetZ) < ROAD_HALF - 0.7);
  const nearVertical = STREET_COORDS.some((streetX) => Math.abs(x - streetX) < ROAD_HALF - 0.7);
  return nearHorizontal || nearVertical;
}

function approach(value, target, amount) {
  if (value < target) return Math.min(value + amount, target);
  return Math.max(value - amount, target);
}

function updateCar(dt) {
  const onRoad = isOnRoad(car.position.x, car.position.z);
  const offRoadFactor = onRoad ? 1 : 0.48;
  const throttle = input.forward ? 1 : 0;
  const brake = input.reverse ? 1 : 0;

  if (throttle) {
    speed += ACCELERATION * offRoadFactor * dt;
  } else if (brake) {
    if (speed > 1.2) speed = Math.max(0, speed - BRAKING * dt);
    else speed -= ACCELERATION * 0.48 * dt;
  } else {
    speed = approach(speed, 0, ROLLING_DRAG * dt);
  }

  if (input.handbrake) speed = approach(speed, 0, 13 * dt);
  speed = THREE.MathUtils.clamp(speed, -MAX_REVERSE, MAX_FORWARD * offRoadFactor);

  const steerTarget = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  steering = THREE.MathUtils.damp(steering, steerTarget, 8.5, dt);
  const speedFactor = THREE.MathUtils.clamp(Math.abs(speed) / 7.5, 0, 1);
  const handbrakeFactor = input.handbrake ? 1.35 : 1;
  car.rotation.y -= steering * STEERING_RATE * speedFactor * handbrakeFactor * Math.sign(speed || 1) * dt;

  car.position.x += Math.sin(car.rotation.y) * speed * dt;
  car.position.z += Math.cos(car.rotation.y) * speed * dt;

  // Keep the prototype inside its playable street grid.
  const limit = WORLD_SIZE / 2 - 7;
  if (Math.abs(car.position.x) > limit) {
    car.position.x = THREE.MathUtils.clamp(car.position.x, -limit, limit);
    speed *= 0.45;
  }
  if (Math.abs(car.position.z) > limit) {
    car.position.z = THREE.MathUtils.clamp(car.position.z, -limit, limit);
    speed *= 0.45;
  }

  wheels.forEach((wheel) => {
    wheel.rotation.x -= (speed * dt) / 0.37;
  });

  $("speed-value").textContent = String(Math.round(Math.abs(speed) * 3.6)).padStart(2, "0");
  $("gear-value").textContent = speed < -0.4 ? "R" : speed < 0.4 ? "N" : "D";
  $("surface-label").textContent = onRoad ? "CITY STREETS" : "OFF ROAD";
}

// Chase camera / bonnet camera.
let cameraMode = "chase";
function toggleCamera() {
  cameraMode = cameraMode === "chase" ? "hood" : "chase";
  $("camera-button").textContent = cameraMode === "chase" ? "CHASE CAM  C" : "HOOD CAM  C";
}
$("camera-button").addEventListener("click", toggleCamera);

const cameraPosition = new THREE.Vector3();
const cameraLookAt = new THREE.Vector3();
const desiredOffset = new THREE.Vector3();
const lookOffset = new THREE.Vector3();
function updateCamera(dt) {
  if (cameraMode === "chase") {
    desiredOffset.set(0, 5.2, -10.8).applyQuaternion(car.quaternion);
    cameraPosition.copy(car.position).add(desiredOffset);
    cameraPosition.y = Math.max(cameraPosition.y, 2.7);
    cameraLookAt.set(0, 1.05, 3.8).applyQuaternion(car.quaternion).add(car.position);
    camera.position.lerp(cameraPosition, 1 - Math.exp(-4.8 * dt));
    camera.lookAt(cameraLookAt);
  } else {
    desiredOffset.set(0, 1.85, 0.7).applyQuaternion(car.quaternion);
    cameraPosition.copy(car.position).add(desiredOffset);
    lookOffset.set(0, 1.6, 15).applyQuaternion(car.quaternion).add(car.position);
    camera.position.lerp(cameraPosition, 1 - Math.exp(-8 * dt));
    camera.lookAt(lookOffset);
  }
}

// Graphics options change pixel ratio and shadow-map use for weaker laptops.
let graphicsMode = "high";
function applyGraphicsMode(mode) {
  graphicsMode = mode;
  const high = mode === "high";
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, high ? 1.45 : 0.85));
  renderer.shadowMap.enabled = high;
  sun.castShadow = high;
  $("graphics-button").textContent = high ? "GRAPHICS: HIGH" : "GRAPHICS: LOW";
  $("graphics-button").setAttribute("aria-pressed", String(high));
}
$("graphics-button").addEventListener("click", () => {
  applyGraphicsMode(graphicsMode === "high" ? "low" : "high");
  onResize();
});

// Start panel.
$("start-button").addEventListener("click", () => {
  started = true;
  $("intro").classList.add("hidden");
});
$("help-button").addEventListener("click", () => {
  $("controls-help").classList.toggle("open");
});

// Resize canvas to fit the browser.
function onResize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}
window.addEventListener("resize", onResize);

// Render loop.
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.04);
  if (started) updateCar(dt);
  updateCamera(dt);
  renderer.render(scene, camera);
}
applyGraphicsMode("high");
updateCamera(1 / 60);
animate();

// Expose a clean state if the first frame takes a moment to compile.
$("loading").classList.add("done");
