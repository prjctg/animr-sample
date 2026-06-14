# p5js — p5.js creative coding

Use p5.js for sketch-style creative coding with an easy drawing API.

---

## Import

```js
import p5 from 'https://cdn.jsdelivr.net/npm/p5@1/+esm';
```

---

## Official docs

- [p5.js reference](https://p5js.org/reference/)
- [p5.js examples](https://p5js.org/examples/)

---

## Instance mode pattern

p5.js must run in **instance mode** inside a module (no global `setup`/`draw` functions):

```js
export default function(G, shadowRoot, config) {
  const container = G.getElementById('root');
  let sketch;

  const sketchFn = (p) => {
    p.setup = () => {
      const { width, height } = G.clientRect();
      p.createCanvas(width, height).parent(container);
      p.noStroke();
    };

    p.draw = () => {
      p.background(0);
      // drawing code here — G.currentTime() for sync
    };
  };

  // Create the p5 instance after INIT so song data is available
  G.on(G.TYPE.INIT, () => { sketch = new p5(sketchFn); });

  G.on(G.TYPE.RESIZE, () => {
    const { width, height } = G.clientRect();
    sketch?.resizeCanvas(width, height);
  });

  G.on(G.TYPE.UNINIT, () => { sketch?.remove(); sketch = null; });
}
```

HTML:
```html
<div id="root" style="position:absolute;inset:0"></div>
```

## Animr integration notes

- Use **instance mode** — global mode conflicts with shadow DOM and other modules.
- Create the p5 instance inside `G.TYPE.INIT` so `G.map`/`G.forEach` data is available synchronously before first `draw()`.
- p5's `draw()` loop runs at 60fps internally — do NOT also subscribe to `G.TYPE.TICK` for the same work (double update).
- For event-driven reactions (SYL, LINE), set a shared variable inside the G event handler and read it in `p.draw()`.
- Call `sketch.remove()` in UNINIT to stop the p5 loop and clean up the canvas.

---

## Samples

No working samples yet. See [_placeholder/README.md](_placeholder/README.md) for ideas.
