# threejs — Three.js via CDN

Use Three.js to build 3D WebGL scenes that react to song data. Import directly from CDN — no build step needed.

---

## Import

```js
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.179.1/build/three.module.js';
```

Pin a specific version (e.g. `0.179.1`) to avoid breaking changes. Check [three.js releases](https://github.com/mrdoob/three.js/releases) for the latest.

---

## Setup pattern

```js
export default function(G, shadowRoot, config) {
  const container = G.getElementById('root');

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'position:absolute;width:100%;height:100%';

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
  camera.position.z = 5;

  G.on(G.TYPE.TICK, () => renderer.render(scene, camera));

  G.on(G.TYPE.RESIZE, () => {
    const { width, height } = G.clientRect();
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  });

  G.on(G.TYPE.UNINIT, () => {
    renderer.dispose();
    container.removeChild(renderer.domElement);
  });
}
```

HTML:
```html
<div id="root" style="position:absolute;inset:0"></div>
```

---

## Animr integration notes

- Attach `renderer.domElement` to a container div from `G.getElementById`, not to `shadowRoot` directly.
- Call `renderer.dispose()` + `geometry.dispose()` + `material.dispose()` in `G.TYPE.UNINIT` to prevent memory leaks when the module reloads.
- For canvas-texture text (line labels, lyric sprites): draw to an offscreen `<canvas>`, create a `THREE.CanvasTexture`, apply to a `PlaneGeometry`. Dispose the texture in UNINIT.
- Wipe Three.js scene objects (meshes, textures) on `G.TYPE.SEEK` the same way you'd clear DOM nodes.

## Official docs

- [Three.js documentation](https://threejs.org/docs/)
- [Three.js examples](https://threejs.org/examples/)
- [CanvasTexture](https://threejs.org/docs/#api/en/textures/CanvasTexture) — for rendering text as a texture

---

## Samples

| # | Sample | Difficulty | What it shows |
|---|--------|-----------|---------------|
| 01 | [floating-lyrics](01-floating-lyrics/) | ★★ Intermediate | Canvas-texture text plane per LINE, fade in/out |
| 02 | [beat-geometry](02-beat-geometry/) | ★★ Intermediate | Icosahedron pulse on BEAT, color shift on MEASURE |
