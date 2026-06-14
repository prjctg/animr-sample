# animejs — placeholder samples

Ideas for future anime.js samples. See [../README.md](../README.md) for the category overview and integration notes.

---

## Sample ideas

### 01 — char-stagger ★★ Intermediate

Split the current line's text into individual `<span>` characters. On LINE start, `anime({ targets: '.char', translateY: [20, 0], opacity: [0, 1], delay: anime.stagger(30) })`. On `G.off(LINE)`, reverse the stagger out.

**G API hooks:** `G.on(INIT)`, `G.forEach(LINE)`, `G.on(LINE)`, `G.off(LINE)`, `G.on(SEEK)`, `G.on(UNINIT)`

---

### 02 — syl-path ★★★ Advanced

Syllables travel along an SVG `<path>` using anime.js's `motionPath` plugin. Each `G.on(SYL)` event dispatches a new element along the path. Path length is evenly divided among syllables in the line.

**G API hooks:** `G.on(INIT)`, `G.forEach(LINE)`, `G.forEach(SYL, {lineId})`, `G.on(LINE)`, `G.on(SYL)`, `G.off(LINE)`, `G.on(SEEK)`, `G.on(UNINIT)`

---

### 03 — beat-morph ★★★ Advanced

An SVG shape morphs between two paths on alternating beats using anime.js's SVG morphing. Path data is precomputed; the beat handler simply triggers the next tween.

**G API hooks:** `G.on(BEAT)`, `G.on(SEEK)`, `G.on(UNINIT)`
