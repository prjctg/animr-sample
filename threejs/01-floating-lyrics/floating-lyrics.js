import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.179.1/build/three.module.js';

export default function(G, shadowRoot, config) {
  const container = G.getElementById('root');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'position:absolute;width:100%;height:100%';

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 5;

  scene.add(new THREE.AmbientLight(0xffffff, 1));

  let activeMesh = null;

  function makeTextMesh(text) {
    const cvs = document.createElement('canvas');
    cvs.width  = 1024;
    cvs.height = 200;
    const c = cvs.getContext('2d');
    c.clearRect(0, 0, 1024, 200);
    c.font = 'bold 72px sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#ffffff';
    c.fillText(text, 512, 100);

    const tex  = new THREE.CanvasTexture(cvs);
    const geo  = new THREE.PlaneGeometry(7, 7 * 200 / 1024);
    const mat  = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false });
    return new THREE.Mesh(geo, mat);
  }

  G.on(G.TYPE.LINE, { channel: 0, offset: -150, prevSylLimit: true }, (line) => {
    const mesh = makeTextMesh(G.toString(line));
    scene.add(mesh);
    activeMesh = mesh;
    mesh._fadeIn  = true;
    mesh._fadeOut = false;
  });

  G.off(G.TYPE.LINE, { channel: 0 }, () => {
    if (activeMesh) {
      activeMesh._fadeIn  = false;
      activeMesh._fadeOut = true;
    }
    activeMesh = null;
  });

  G.on(G.TYPE.TICK, (time, delta) => {
    const dt = Math.min(delta, 50) / 1000;

    for (let i = scene.children.length - 1; i >= 0; i--) {
      const obj = scene.children[i];
      if (!obj.isMesh) continue;

      if (obj._fadeIn) {
        obj.material.opacity = Math.min(1, obj.material.opacity + dt * 4);
        if (obj.material.opacity >= 1) obj._fadeIn = false;
      }
      if (obj._fadeOut) {
        obj.material.opacity = Math.max(0, obj.material.opacity - dt * 2.5);
        if (obj.material.opacity <= 0) {
          scene.remove(obj);
          obj.geometry.dispose();
          obj.material.map?.dispose();
          obj.material.dispose();
        }
      }
    }

    renderer.render(scene, camera);
  });

  G.on(G.TYPE.RESIZE, () => {
    const { width, height } = G.clientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  });

  const wipe = () => {
    for (let i = scene.children.length - 1; i >= 0; i--) {
      const obj = scene.children[i];
      if (obj.isMesh) {
        scene.remove(obj);
        obj.geometry.dispose();
        obj.material.map?.dispose();
        obj.material.dispose();
      }
    }
    activeMesh = null;
  };
  G.on(G.TYPE.SEEK,   wipe);
  G.on(G.TYPE.UNINIT, () => {
    wipe();
    renderer.dispose();
    container.removeChild(renderer.domElement);
  });
}

export const c = {
  v: { bgColor: '#0a0a1e' },
  m: [{ s: 'backgroundColor', t: 'bgColor' }]
};
