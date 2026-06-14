# p5js — placeholder samples

Ideas for future p5.js samples. See [../README.md](../README.md) for the category overview and instance mode pattern.

---

## Sample ideas

### 01 — beat-circles ★★ Intermediate

On each beat, push a new circle into an array. Circles expand and fade over 1 second. `p.draw()` updates all circles; G event handler sets `newBeat = true` which `draw()` checks each frame.

**G API hooks:** `G.on(INIT)`, `G.on(BEAT)`, `G.on(SEEK)`, `G.on(UNINIT)`

---

### 02 — syl-sketch ★★ Intermediate

p5 sketch that draws one glyph/shape per syllable at a position derived from the syllable's timing and index. On `G.on(SYL)`, append a shape to a persistent array. `p.draw()` renders all shapes with a slow fade.

**G API hooks:** `G.on(INIT)`, `G.forEach(LINE)`, `G.forEach(SYL, {lineId})`, `G.on(SYL)`, `G.on(SEEK)`, `G.on(UNINIT)`

---

### 03 — generative-landscape ★★★ Advanced

Perlin noise landscape whose terrain amplitude scales with `iEnergy` equivalent (manually tracked from BEAT/SYL events). Lyric words float up from terrain peaks on each LINE.

**G API hooks:** `G.on(INIT)`, `G.on(BEAT)`, `G.on(LINE)`, `G.off(LINE)`, `G.on(SEEK)`, `G.on(UNINIT)`
