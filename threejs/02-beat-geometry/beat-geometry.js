import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.179.1/build/three.module.js';

export default function(G, shadowRoot, config) {
  const container = G.getElementById('root');
  const renderer  = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'position:absolute;width:100%;height:100%';

  const scene  = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0a1a);
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 4;

  const geo  = new THREE.IcosahedronGeometry(1.2, 1);
  const mat  = new THREE.MeshStandardMaterial({ color: 0x4488ff, metalness: 0.6, roughness: 0.3 });
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  scene.add(new THREE.AmbientLight(0x334466, 1.5));
  const dirLight = new THREE.DirectionalLight(0xffffff, 2.5);
  dirLight.position.set(3, 4, 5);
  scene.add(dirLight);

  let targetScale = 1;
  let hue = 0.6;

  G.on(G.TYPE.BEAT, () => {
    targetScale = 1.5;
  });

  G.on(G.TYPE.MEASURE, () => {
    hue = (hue + 0.12) % 1;
    mat.color.setHSL(hue, 0.8, 0.55);
    dirLight.color.setHSL((hue + 0.5) % 1, 1, 0.7);
  });

  G.on(G.TYPE.TICK, (time, delta) => {
    const dt = Math.min(delta, 50) / 1000;

    // Spring back from beat impulse
    mesh.scale.setScalar(mesh.scale.x + (targetScale - mesh.scale.x) * Math.min(1, dt * 14));
    targetScale = 1 + (targetScale - 1) * Math.max(0, 1 - dt * 7);

    mesh.rotation.y += dt * 0.55;
    mesh.rotation.x += dt * 0.22;
    renderer.render(scene, camera);
  });

  G.on(G.TYPE.RESIZE, () => {
    const { width, height } = G.clientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  });

  G.on(G.TYPE.SEEK, () => {
    targetScale = 1;
    mesh.scale.setScalar(1);
  });

  G.on(G.TYPE.UNINIT, () => {
    geo.dispose();
    mat.dispose();
    renderer.dispose();
    container.removeChild(renderer.domElement);
  });
}

export const c = {
  v: { bgColor: '#0a0a1a' },
  m: [{ s: 'backgroundColor', t: 'bgColor' }]
};
