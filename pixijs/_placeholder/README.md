# pixijs — placeholder samples

Ideas for future PixiJS samples. See [../README.md](../README.md) for the category overview and integration notes.

---

## Sample ideas

### 01 — sprite-burst ★★★ Advanced

On each `G.on(SYL)`, spawn 12 small circular sprites from a `PIXI.ParticleContainer` at the syllable's x position. Sprites drift upward and fade out. Uses a pre-allocated sprite pool to avoid GC pressure.

**G API hooks:** `G.on(INIT)`, `G.forEach(LINE)`, `G.forEach(SYL, {lineId})`, `G.on(SYL)`, app.ticker (instead of G.TYPE.TICK), `G.on(SEEK)`, `G.on(UNINIT)`

---

### 02 — tiling-bg ★★ Intermediate

A `PIXI.TilingSprite` background that scrolls horizontally at a speed proportional to BPM. On each BEAT, a brief scale pulse is applied via `TilingSprite.tileScale`. Demonstrates PixiJS filters (e.g., `PIXI.ColorMatrixFilter` for hue rotation on MEASURE).

**G API hooks:** `G.on(INIT)`, `G.on(BEAT)`, `G.on(MEASURE)`, app.ticker, `G.on(RESIZE)`, `G.on(UNINIT)`

---

### 03 — lyric-spine ★★★ Advanced

Words in the current line are displayed as PixiJS `Text` objects laid out in a spine/arc. On `G.on(SYL)`, the active word scales up and glows (via `PIXI.BlurFilter` + color overlay). Uses GSAP or manual lerp in the ticker for smooth transitions.

**G API hooks:** `G.on(INIT)`, `G.forEach(LINE)`, `G.forEach(SYL, {lineId})`, `G.on(LINE)`, `G.on(SYL)`, `G.off(LINE)`, `G.on(SEEK)`, `G.on(UNINIT)`
