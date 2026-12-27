// Custom @sparkjsdev/spark + Three.js ES module for splat-spark-script.motion.json.
// Demonstrates loadSplat() on a parametric .ply splat with GPU Dyno twister
// reveal, proceduralSplat() cosmic nebula, createSparkRenderer(), and
// depth-composited Three.js Line2 orbits with live 2D anchors.

export async function setup(THREE, info) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#040812');

  const camera = new THREE.PerspectiveCamera(44, info.width / info.height, 0.1, 100);
  camera.position.set(0, 2.8, 7.6);

  info.studio.createSparkRenderer(scene);

  const rig = new THREE.Group();
  scene.add(rig);

  const torusSplat = await info.studio.loadSplat('torus.ply', {
    scene: rig,
    effect: 'twister',
    accent: '#10B981',
  });

  const nebula = await info.studio.proceduralSplat({
    count: 900,
    shape: 'nebula',
    radius: 6.2,
    splatScale: 0.014,
    color: '#38BDF8',
    color2: '#F59E0B',
    seed: 42,
    effect: 'magic',
    accent: '#38BDF8',
    scene,
  });

  const orbitRing = info.studio.glowLine(
    Array.from({ length: 65 }, (_, i) => {
      const a = (i / 64) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * 3.8, 0, Math.sin(a) * 3.8);
    }),
    { color: '#F59E0B', width: 2.2, opacity: 0.75 }
  );
  rig.add(orbitRing);

  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b })
  );
  rig.add(beacon);

  return { scene, camera, rig, torusSplat, nebula, beacon };
}

export function draw(state, frame) {
  const { t, progress, project } = frame;
  const pReveal = Math.min(1, progress / 0.55);
  state.torusSplat.setProgress(pReveal);
  state.torusSplat.setTime(t);
  state.nebula.setProgress(Math.min(1, progress / 0.45));
  state.nebula.setTime(t);

  state.rig.rotation.y = t * 0.42;
  state.rig.rotation.x = 0.28 + Math.sin(t * 0.6) * 0.08;

  const orbAngle = t * 0.9;
  state.beacon.position.set(Math.cos(orbAngle) * 3.8, 0, Math.sin(orbAngle) * 3.8);

  const camA = -0.3 + progress * 0.6;
  state.camera.position.set(Math.sin(camA) * 7.6, 2.6 - progress * 0.6, Math.cos(camA) * 7.6);
  state.camera.lookAt(0, 0, 0);
  state.camera.updateMatrixWorld();

  const worldBeacon = state.beacon.getWorldPosition(new state.beacon.position.constructor());
  return {
    anchors: {
      beacon: project([worldBeacon.x, worldBeacon.y + 0.2, worldBeacon.z]),
    },
  };
}
