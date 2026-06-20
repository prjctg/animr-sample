# 02 — beat-geometry

A rotating icosahedron that scales up on every beat and recolors on every measure.

## About
- **Difficulty**: Intermediate
- **Tags**: beat-reaction, threejs
- **G API**: `G.on(BEAT)`, `G.on(MEASURE)`, `G.on(TICK)`, `G.on(RESIZE)`, `G.on(SEEK)`, `G.on(UNINIT)`
- **JS lines**: ~52
- **External libs**: Three.js v0.179.1

## What this demonstrates

The beat-impulse spring pattern: on `BEAT`, set `targetScale = 1.5`. In `TICK`, lerp the mesh scale toward `targetScale` (fast spring), while also lerping `targetScale` back toward `1` (slow decay). This creates a natural punch-and-settle feel with no timer management.

`MEASURE` fires once per bar — use it for slower color changes that don't overwhelm the viewer.

## Key code

```js
G.on(G.TYPE.BEAT, () => { targetScale = 1.5; });

G.on(G.TYPE.TICK, (time, delta) => {
  const dt = delta / 1000;
  // Fast spring toward target
  mesh.scale.setScalar(mesh.scale.x + (targetScale - mesh.scale.x) * dt * 14);
  // Slow decay of the target itself
  targetScale = 1 + (targetScale - 1) * Math.max(0, 1 - dt * 7);
});
```

## Further reading

- [Three.js IcosahedronGeometry](https://threejs.org/docs/#api/en/geometries/IcosahedronGeometry)
- [Three.js MeshStandardMaterial](https://threejs.org/docs/#api/en/materials/MeshStandardMaterial)
- [BEAT / MEASURE event types](https://prjctg.github.io/docs/developer/full-docs/event-based-system#music-structure-events)
