# animr-sample

Ready-to-run animation modules for [Animr](https://animr.app) — a music animation player where modules synchronize visuals to song lyrics and beats.

Each sample is a self-contained folder with a `.yaml` file you can upload directly to Animr, plus the source files so you can read, remix, and learn from them.

> **Focus:** These samples demonstrate *how to integrate with the Animr G API* — not how to use the libraries themselves. External library docs are linked, not duplicated.

---

## How to use a sample

1. Open the `.yaml` file in a sample folder.
2. Copy its entire contents.
3. In Animr, open the animation editor and paste it into the YAML field.
4. Hit **Load** — the animation runs immediately with any song.

---

## Browse by difficulty

| Level | What to expect |
|-------|---------------|
| ★ Beginner | < 50 JS lines, 2–3 G API events, no complex state |
| ★★ Intermediate | 50–120 lines, full lifecycle (INIT + events + SEEK), data pre-processing |
| ★★★ Advanced | 120+ lines, complex state machines, external libraries, math-heavy rendering |

---

## Browse by category

### [vanilla/](vanilla/) — Pure JavaScript, no libraries

| Sample | Difficulty | What it shows |
|--------|-----------|---------------|
| [01-hello-lyrics](vanilla/01-hello-lyrics/) | ★ | Minimal line text display — the absolute starting point |
| [02-beat-flash](vanilla/02-beat-flash/) | ★ | Flash on every beat using BEAT + TICK |
| [03-syl-highlight](vanilla/03-syl-highlight/) | ★ | DOM syllable spans with active-class highlighting |
| [04-canvas-karaoke](vanilla/04-canvas-karaoke/) | ★★ | Canvas fill-progress karaoke with clipping |
| [05-line-scroll](vanilla/05-line-scroll/) | ★★ | Prev / current / next line scroll with CSS transitions |
| [06-particle-burst](vanilla/06-particle-burst/) | ★★★ | Canvas particle system spawned at each syllable |

### [shadertoy/](shadertoy/) — GLSL fragment shaders via `animr-shadertoy`

| Sample | Difficulty | What it shows |
|--------|-----------|---------------|
| [01-beat-color](shadertoy/01-beat-color/) | ★ | Minimal shader: color cycle on beat |
| [02-syl-ripple](shadertoy/02-syl-ripple/) | ★★ | Expanding rings on every syllable |
| [03-lyric-plasma](shadertoy/03-lyric-plasma/) | ★★★ | Plasma noise driven by all lyric uniforms |

### [threejs/](threejs/) — [Three.js](https://threejs.org) via CDN

| Sample | Difficulty | What it shows |
|--------|-----------|---------------|
| [01-floating-lyrics](threejs/01-floating-lyrics/) | ★★ | Canvas-texture text plane fading per LINE |
| [02-beat-geometry](threejs/02-beat-geometry/) | ★★ | Icosahedron that pulses and recolors per BEAT/MEASURE |

### [d3/](d3/) — [D3.js](https://d3js.org) via CDN

| Sample | Difficulty | What it shows |
|--------|-----------|---------------|
| [01-beat-bars](d3/01-beat-bars/) | ★★ | Eight bars cycling through beats with D3 transitions |

### Coming soon (placeholders with contribution guides)

| Category | Library | Status |
|----------|---------|--------|
| [gsap/](gsap/) | [GSAP](https://gsap.com) | Placeholder |
| [p5js/](p5js/) | [p5.js](https://p5js.org) | Placeholder |
| [animejs/](animejs/) | [anime.js](https://animejs.com) | Placeholder |
| [pixijs/](pixijs/) | [PixiJS](https://pixijs.com) | Placeholder |

---

## G API quick reference

The `G` object is passed to every module's `default(G, shadowRoot, config)` function.

```js
// Lifecycle events — register in default() only
G.on(G.TYPE.INIT, () => { /* song data ready; safe to call G.map/forEach */ })
G.on(G.TYPE.TICK, (timeMs, deltaMs) => { /* every animation frame */ })
G.on(G.TYPE.BEAT, (beat) => { /* each beat */ })
G.on(G.TYPE.SYL, { channel: 0 }, (syl) => { /* each syllable */ })
G.on(G.TYPE.LINE, { channel: 0 }, (line) => { /* each lyric line */ })
G.off(G.TYPE.LINE, { channel: 0 }, (line) => { /* fires at line END — use for teardown */ })
G.on(G.TYPE.SEEK, () => { /* position jumped — wipe live state */ })
G.on(G.TYPE.RESIZE, () => { /* container resized */ })
G.on(G.TYPE.UNINIT, () => { /* module unloaded — release resources */ })

// Data access — INIT handler only
G.forEach(G.TYPE.LINE, { channel: 0 }, line => { ... })
G.forEach(G.TYPE.SYL, { channel: 0, lineId: line.id }, syl => { ... })
G.map(G.TYPE.SYL, { channel: 0 })  // → Array

// Utilities
G.toString(obj)      // lyric object → display text
G.clientRect()       // → DOMRect of the module container
G.getElementById(id) // DOM query scoped to shadow root
G.randGen(seed)      // seeded RNG — same seed = same sequence every seek
G.currentTime()      // → current playback time in ms
```

Full reference: [prjctg-ui/docs/anim-module-authoring.md](https://prjctg.github.io/docs/developer/intro)

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add a new sample.  
See the full project conventions reference in the animr-sample maintainer guide.
