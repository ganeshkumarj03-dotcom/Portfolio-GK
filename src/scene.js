import * as THREE from "three";
export function initScene() {
  const host = document.querySelector("#scene");
  const toggle = document.querySelector("#motion-toggle");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
  } catch {
    document.querySelector("#scene-instructions").textContent =
      "Connected intelligence / orbital study";
    host.removeAttribute("tabindex");
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.5;
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0.4, 8.8);
  const sculpture = new THREE.Group();
  scene.add(sculpture);
  sculpture.rotation.set(0.3, -0.4, -0.22);
  scene.add(new THREE.AmbientLight(0xb2c9ff, 2));
  const key = new THREE.DirectionalLight(0xe7f1ff, 5);
  key.position.set(-3, 5, 4);
  scene.add(key);
  const edge = new THREE.DirectionalLight(0x9c77ff, 4);
  edge.position.set(4, 1, -2);
  scene.add(edge);
  const fill = new THREE.PointLight(0x69dcff, 25);
  fill.position.set(0, -3, 4);
  scene.add(fill);
  const green = new THREE.MeshStandardMaterial({
    color: 0x8b9dff,
    metalness: 0.65,
    roughness: 0.26,
  });
  const dark = new THREE.MeshStandardMaterial({
    color: 0x263d70,
    metalness: 0.72,
    roughness: 0.3,
  });
  const silver = new THREE.MeshStandardMaterial({
    color: 0xa9dfff,
    metalness: 0.8,
    roughness: 0.23,
  });
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.93, 0.28, 160, 20, 2, 3),
    green,
  );
  sculpture.add(knot);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.52, 1), dark);
  sculpture.add(core);
  const wire = new THREE.LineSegments(
    new THREE.EdgesGeometry(core.geometry),
    new THREE.LineBasicMaterial({
      color: 0x9ba8ff,
      transparent: true,
      opacity: 0.5,
    }),
  );
  core.add(wire);
  const orbit = new THREE.Group();
  sculpture.add(orbit);
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.85 + i * 0.12, 0.012, 6, 120),
      i === 0 ? green : silver,
    );
    ring.rotation.set(i * 0.85 + 0.4, i * 0.9, 0);
    orbit.add(ring);
    const node = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 8), green);
    node.position.set(1.85 + i * 0.12, 0, 0);
    ring.add(node);
  }
  const lattice = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.45, 1)),
    new THREE.LineBasicMaterial({
      color: 0x7f9edd,
      transparent: true,
      opacity: 0.12,
    }),
  );
  sculpture.add(lattice);
  const particles = new THREE.BufferGeometry();
  const positions = [];
  for (let i = 0; i < 70; i++) {
    const t = i * 2.39996;
    const y = 1 - (i / 69) * 2;
    const r = Math.sqrt(1 - y * y);
    positions.push(Math.cos(t) * r * 2.7, y * 2.7, Math.sin(t) * r * 2.7);
  }
  particles.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  sculpture.add(
    new THREE.Points(
      particles,
      new THREE.PointsMaterial({
        color: 0x97c6ff,
        size: 0.025,
        transparent: true,
        opacity: 0.7,
      }),
    ),
  );
  const floor = new THREE.GridHelper(12, 24, 0x465d91, 0x233757);
  floor.position.y = -2.5;
  floor.material.transparent = true;
  floor.material.opacity = 0.13;
  scene.add(floor);
  let paused = reduced.matches,
    visible = true,
    frame = 0,
    lastTime = 0,
    dragging = false,
    px = 0,
    py = 0,
    userY = 0,
    userX = 0;
  const render = () => renderer.render(scene, camera);
  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    render();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  host.classList.add("scene-ready");
  toggle.hidden = false;
  const updateButton = () => {
    toggle.textContent = paused ? "Play motion" : "Pause motion";
    toggle.setAttribute("aria-pressed", String(paused));
  };
  updateButton();
  function tick(time) {
    frame = 0;
    if (paused || !visible || document.hidden) return;
    if (time - lastTime > 32) {
      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      if (!dragging) {
        sculpture.rotation.y += delta * 0.12;
        orbit.rotation.z += delta * 0.05;
      }
      render();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = performance.now();
    if (!paused && visible && !document.hidden)
      frame = requestAnimationFrame(tick);
  }
  toggle.addEventListener("click", () => {
    paused = !paused;
    updateButton();
    sync();
  });
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    updateButton();
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      sync();
    },
    { threshold: 0.05 },
  ).observe(host);
  host.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging = true;
    px = e.clientX;
    py = e.clientY;
    host.setPointerCapture(e.pointerId);
  });
  host.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    userY = (e.clientX - px) * 0.008;
    userX = (e.clientY - py) * 0.006;
    sculpture.rotation.y += userY;
    sculpture.rotation.x = Math.max(
      -1,
      Math.min(1, sculpture.rotation.x + userX),
    );
    px = e.clientX;
    py = e.clientY;
    render();
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
    host.addEventListener(type, () => {
      dragging = false;
    });
  host.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
      return;
    e.preventDefault();
    if (e.key === "ArrowLeft") sculpture.rotation.y -= 0.15;
    if (e.key === "ArrowRight") sculpture.rotation.y += 0.15;
    if (e.key === "ArrowUp") sculpture.rotation.x -= 0.15;
    if (e.key === "ArrowDown") sculpture.rotation.x += 0.15;
    render();
  });
  renderer.domElement.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    cancelAnimationFrame(frame);
    paused = true;
    host.classList.remove("scene-ready");
    renderer.domElement.hidden = true;
    toggle.hidden = true;
    document.querySelector("#scene-instructions").textContent =
      "Connected intelligence / orbital study";
  });
  sync();
}
