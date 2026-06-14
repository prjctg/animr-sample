# vanilla — Pure JavaScript samples

No external libraries. These samples use only the browser's built-in APIs (Canvas 2D, SVG, DOM) combined with the Animr G API.

Start here if you are new to writing animation modules.

---

## Samples

| # | Sample | Difficulty | Tags |
|---|--------|-----------|------|
| 01 | [hello-lyrics](01-hello-lyrics/) | ★ Beginner | line-display, dom |
| 02 | [beat-flash](02-beat-flash/) | ★ Beginner | beat-reaction |
| 03 | [syl-highlight](03-syl-highlight/) | ★ Beginner | syl-highlight, dom, karaoke |
| 04 | [canvas-karaoke](04-canvas-karaoke/) | ★★ Intermediate | karaoke, canvas-2d |
| 05 | [line-scroll](05-line-scroll/) | ★★ Intermediate | line-display, dom |
| 06 | [particle-burst](06-particle-burst/) | ★★★ Advanced | particles, canvas-2d, syl-highlight |

---

## The minimal module

Every animation module is an ES module with a default export:

```js
export default function(G, shadowRoot, config) {
  // Register G.on / G.off here — this is the only safe place

  G.on(G.TYPE.INIT, () => {
    // G.map / G.forEach / G.iterator are safe ONLY inside here
  });

  G.on(G.TYPE.TICK, (timeMs, deltaMs) => {
    // runs every animation frame
  });

  // Always handle SEEK + UNINIT
  const wipe = () => { /* clear live state */ };
  G.on(G.TYPE.SEEK,   wipe);
  G.on(G.TYPE.UNINIT, wipe);
}
```

See [01-hello-lyrics](01-hello-lyrics/) for the smallest working example.
