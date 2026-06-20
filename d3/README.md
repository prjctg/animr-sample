# d3 — D3.js data visualizations

Use D3.js to build data-driven SVG visualizations synchronized to song events.

---

## Import

```js
import * as d3 from 'https://cdn.jsdelivr.net/npm/d3@7/+esm';
```

---

## Official docs

- [D3.js documentation](https://d3js.org)
- [D3 SVG API](https://d3js.org/d3-selection)
- [D3 transitions](https://d3js.org/d3-transition)

---

## Animr integration notes

- D3 manipulates real DOM/SVG nodes — use `G.getElementById` to get your root SVG element, then pass it to D3's `d3.select()`.
- D3 transitions are fire-and-forget; they do not need TICK. Use D3 `.transition().duration()` for smooth property changes on LINE/SYL events.
- On `G.TYPE.SEEK`, call `.interrupt()` on all transitioning selections to cancel in-flight animations, then reset to the ground state.
- D3 does not need disposal in UNINIT beyond clearing the SVG innerHTML.

---

## Samples

| Sample | Difficulty | What it shows |
|--------|-----------|---------------|
| [01-beat-bars](01-beat-bars/) | ★★ | Eight bars cycling through beats with D3 transitions |

More ideas: [_placeholder/README.md](_placeholder/README.md)
