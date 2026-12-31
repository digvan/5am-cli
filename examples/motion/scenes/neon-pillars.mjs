// Custom Three.js ES module for webgl-neon-pillars.motion.json.
// Demonstrates setup(THREE, info), draw(state, frame), info.studio helpers
// (applyEnvironment, setToneMapping, createBloomComposer), Line2, and
// frame.project() live 2D anchors consumed by sibling text/note layers.

export async function setup(THREE, info) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#070B14');

  const camera = new THREE.PerspectiveCamera(42, info.width / info.height, 0.1, 100);
  camera.position.set(0, 4.6, 12.2);

  info.studio.applyEnvironment(scene, 0.9);
  info.studio.setToneMapping('aces', 1.12);

  scene.add(new THREE.AmbientLight(0x4b74a8, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(6, 10, 7);
  scene.add(key);

  const grid = new THREE.GridHelper(16, 16, 0x38bdf8, 0x16243c);
  grid.position.y = 0;
  scene.add(grid);

  const specs = [
    { id: 'q1', x: -2.4, target: 2.1, color: 0x38bdf8 },
    { id: 'q2', x: 0.0, target: 3.3, color: 0xa855f7 },
    { id: 'q3', x: 2.4, target: 4.6, color: 0xf59e0b },
  ];

  const geo = new info.addons.RoundedBoxGeometry(1.1, 1, 1.1, 3, 0.08);
  const bars = specs.map((s) => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: s.color,
      emissive: s.color,
      emissiveIntensity: 0.35,
      roughness: 0.18,
      metalness: 0.25,
      clearcoat: 1.0,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(s.x, 0.5, 0);
    scene.add(mesh);
    return { ...s, mesh };
  });

  const ring = info.studio.glowLine(
    Array.from({ length: 49 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * 5.2, 0.04, Math.sin(a) * 5.2);
    }),
    { color: '#38BDF8', width: 2.5, opacity: 0.7 }
  );
  scene.add(ring);

  const composer = info.studio.createBloomComposer(info.renderer, scene, camera, {
    strength: 0.26,
    radius: 0.4,
    threshold: 0.85,
  });

  return { scene, camera, bars, composer };
}

export function draw(state, frame) {
  const { t, life, project } = frame;
  const dur = life || 8;
  const grow = Math.min(1, Math.max(0, t / 3.0));
  const ease = 1 - (1 - grow) ** 3;

  const angle = -0.35 + (t / dur) * 0.7;
  state.camera.position.set(Math.sin(angle) * 11.8, 4.4, Math.cos(angle) * 11.8);
  state.camera.lookAt(0, 2.2, 0);
  state.camera.updateMatrixWorld();

  const anchors = {};
  for (const b of state.bars) {
    const h = Math.max(0.2, b.target * ease);
    b.mesh.scale.y = h;
    b.mesh.position.y = h / 2;
    anchors[b.id] = project([b.x, h + 0.25, 0]);
  }
  return { anchors };
}
