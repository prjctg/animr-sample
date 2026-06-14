# gsap — placeholder samples

Ideas for future GSAP samples. See [../README.md](../README.md) for the category overview and integration notes.

---

## Sample ideas

### 01 — syl-pop ★★ Intermediate

Each syllable in the current line gets a `gsap.fromTo()` scale-pop on its `G.on(SYL)` event: scale from 1.8 → 1 with `"back.out(3)"` easing. The rest of the line stays dim; active syllable is bright.

**G API hooks:** `G.on(INIT)`, `G.forEach(LINE)`, `G.forEach(SYL, {lineId})`, `G.on(LINE)`, `G.on(SYL)`, `G.off(LINE)`, `G.on(SEEK)`, `G.on(UNINIT)`

---

### 02 — line-stagger ★★ Intermediate

Words in each line stagger in with `gsap.from()` + `stagger: 0.04` on LINE start, and stagger out on `G.off(LINE)`. Demonstrates building a GSAP timeline per line and reversing it on exit.

**G API hooks:** `G.on(INIT)`, `G.forEach(LINE)`, `G.on(LINE)`, `G.off(LINE)`, `G.on(SEEK)`, `G.on(UNINIT)`

---

### 03 — beat-parallax ★★★ Advanced

Multiple background layers at different depths that shift position on each beat using GSAP tweens with `"power2.out"` easing. Beat intensity (`iBeat`-equivalent via TICK) scales the shift amount.

**G API hooks:** `G.on(BEAT)`, `G.on(SEEK)`, `G.on(UNINIT)`
