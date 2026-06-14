# d3 — placeholder samples

Ideas for future D3.js samples. See [../README.md](../README.md) for the category overview and integration notes.

---

## Sample ideas

### 01 — beat-bars ★★ Intermediate

A row of vertical bars (one per beat ahead) that shrink and flash as each beat fires. Uses `d3.select` to bind beat data to `<rect>` elements and `d3.transition` for smooth height animation.

**G API hooks:** `G.on(INIT)`, `G.forEach(BEAT)` (via `G.map`), `G.on(BEAT)`, `G.on(SEEK)`, `G.on(UNINIT)`

---

### 02 — word-cloud ★★★ Advanced

Words from the current lyric line arranged in a force-directed layout using `d3-force`. Each word node repels others. On `SYL`, the active word's node enlarges and changes color.

**G API hooks:** `G.on(INIT)`, `G.forEach(LINE)`, `G.forEach(SYL, {lineId})`, `G.on(LINE)`, `G.on(SYL)`, `G.off(LINE)`, `G.on(SEEK)`, `G.on(UNINIT)`

---

### 03 — timeline-arc ★★★ Advanced

An arc diagram showing the full lyric timeline: each LINE is a segment on a horizontal axis, with arcs connecting repeated words across lines. The playhead scrubs in sync with `G.currentTime()`.

**G API hooks:** `G.on(INIT)`, `G.forEach(LINE)`, `G.forEach(SYL)`, `G.on(TICK)`, `G.on(SEEK)`, `G.on(UNINIT)`
