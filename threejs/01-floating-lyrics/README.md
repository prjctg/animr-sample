# 01 — floating-lyrics

Display each lyric line as a canvas-texture plane in a Three.js scene, fading in at line start and out at line end.

## About
- **Difficulty**: Intermediate
- **Tags**: line-display, threejs
- **G API**: `G.on(LINE, {offset, prevSylLimit})`, `G.off(LINE)`, `G.toString`, `G.on(TICK)`, `G.on(RESIZE)`, `G.on(SEEK)`, `G.on(UNINIT)`
- **JS lines**: ~72
- **External libs**: Three.js v0.179.1

## What this demonstrates

The essential Three.js + animr setup: renderer attached to a container div, TICK drives `renderer.render()`, RESIZE updates the camera and renderer size, and UNINIT calls `renderer.dispose()`.

Canvas-texture text: draw text onto a `<canvas>` element, wrap it in `THREE.CanvasTexture`, apply to a `PlaneGeometry` mesh. This is the standard approach for displaying text in Three.js without loading a font file.

Fade in/out is handled by mutating `mesh.material.opacity` in TICK — no external tween library needed.

## Key code

```js
function makeTextMesh(text) {
  const cvs = document.createElement('canvas');
  // ... draw text to canvas ...
  const tex = new THREE.CanvasTexture(cvs);
  const geo = new THREE.PlaneGeometry(7, 7 * 200 / 1024);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0 });
  return new THREE.Mesh(geo, mat);
}

// Fade logic in TICK
if (obj._fadeIn)  obj.material.opacity = Math.min(1, opacity + dt * 4);
if (obj._fadeOut) obj.material.opacity = Math.max(0, opacity - dt * 2.5);
```

## Disposal pattern

Always dispose Three.js objects in UNINIT and SEEK to prevent memory leaks:

```js
scene.remove(obj);
obj.geometry.dispose();
obj.material.map?.dispose();
obj.material.dispose();
renderer.dispose();
```

## Further reading

- [Three.js CanvasTexture](https://threejs.org/docs/#api/en/textures/CanvasTexture)
- [Three.js WebGLRenderer.dispose](https://threejs.org/docs/#api/en/renderers/WebGLRenderer.dispose)
- [stellar-nursery.yaml](../../../prjctg-ui/anims/stellar-nursery.yaml) — production Three.js example with particle system
