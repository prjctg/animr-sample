# animejs — anime.js

Use anime.js for lightweight, chainable tweens and timeline animations on DOM/SVG elements.

---

## Import

```js
import anime from 'https://cdn.jsdelivr.net/npm/animejs@3/lib/anime.es.js';
```

---

## Official docs

- [anime.js documentation](https://animejs.com/documentation/)
- [Targets, properties, timing](https://animejs.com/documentation/#targets)
- [Timeline](https://animejs.com/documentation/#timeline)

---

## Animr integration notes

- Call `anime({ targets: ..., ... })` inside `G.on(LINE)` or `G.on(SYL)` handlers — anime.js manages the tween lifecycle.
- On `G.TYPE.SEEK`: call `anime.remove(target)` for each animated element, then reset properties manually (`el.style.transform = ''`, etc.).
- On `G.TYPE.UNINIT`: also call `anime.remove()` for all targets to stop lingering animations.
- anime.js does not require a `requestAnimationFrame` loop from you — it runs its own internal loop. Do NOT drive anime tweens from `G.TYPE.TICK`.
- For per-character effects, split the text content into `<span>` elements (one per char or syllable) in the `G.on(LINE)` handler, then target them with anime's `delay: anime.stagger(30)`.

---

## Samples

No working samples yet. See [_placeholder/README.md](_placeholder/README.md) for ideas.
