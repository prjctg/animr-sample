# pixijs — PixiJS 2D WebGL renderer

Use PixiJS for fast 2D WebGL rendering: sprites, particle containers, filters, and tilingSprites.

---

## Import

```js
import * as PIXI from 'https://cdn.jsdelivr.net/npm/pixi.js@8/+esm';
```

---

## Official docs

- [PixiJS documentation](https://pixijs.com/guides)
- [PixiJS API reference](https://pixijs.download/release/docs/index.html)
- [Particle Container](https://pixijs.download/release/docs/scene.ParticleContainer.html)

---

## Setup pattern

```js
export default function(G, shadowRoot, config) {
  const container = G.getElementById('root');
  const { width, height } = G.clientRect();

  const app = new PIXI.Application();
  await app.init({ width, height, backgroundAlpha: 0, resizeTo: container });
  container.appendChild(app.canvas);
  app.canvas.style.cssText = 'position:absolute;width:100%;height:100%';

  // app.stage — add DisplayObjects here
  // app.ticker — PixiJS runs its own loop; use it or G.TYPE.TICK (not both)

  G.on(G.TYPE.UNINIT, () => { app.destroy(true, { children: true }); });
}
```

> **Note:** `app.init()` is async in PixiJS v8. Use `return { init() { ... } }` from `default()` to defer until INIT, or handle the async carefully with a flag.

## Animr integration notes

- PixiJS v8 uses an async init — create the app inside `return { init() { ... } }` from `default()`, which maps to `G.TYPE.INIT`.
- Use `app.ticker` OR `G.TYPE.TICK`, not both — double-stepping will cause visual glitches.
- `app.destroy(true, { children: true })` in UNINIT disposes the renderer, all textures, and child display objects.
- On `G.TYPE.SEEK`, call `app.stage.removeChildren()` and rebuild state.
- PixiJS `ParticleContainer` is ideal for many short-lived sprites (particles, syllable bursts) — much faster than adding individual Sprites to the stage.

---

## Samples

No working samples yet. See [_placeholder/README.md](_placeholder/README.md) for ideas.
