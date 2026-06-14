# threejs — placeholder samples

Ideas for future Three.js samples. See [../README.md](../README.md) for the category overview and setup pattern.

---

## Sample ideas

### 03 — particle-field ★★★ Advanced

A field of 2000+ particles that drift in 3D space. On `SYL`, emit a burst of particles from a position mapped to the syllable's index within the line. Uses `THREE.BufferGeometry` with a custom `ShaderMaterial` for GPU-side position/opacity updates.

**G API hooks:** `G.on(INIT)`, `G.forEach(SYL)`, `G.on(SYL)`, `G.on(TICK)`, `G.on(RESIZE)`, `G.on(SEEK)`, `G.on(UNINIT)`

---

### 04 — lyric-orbit ★★★ Advanced

Each word in the current line becomes a 3D text sprite orbiting a central point. Words fly in from off-screen on LINE start and spiral outward on LINE end. Uses `THREE.InstancedMesh` for efficient rendering of many sprites.

**G API hooks:** `G.on(INIT)`, `G.forEach(SYL, {lineId})`, `G.on(LINE)`, `G.off(LINE)`, `G.on(TICK)`, `G.on(RESIZE)`, `G.on(SEEK)`, `G.on(UNINIT)`

---

### 05 — physics-words ★★★ Advanced

Words from the current line fall with physics (using [Rapier.js](https://rapier.rs)) and pile up at the bottom of the screen. On `SEEK`, the pile is cleared. Demonstrates combining a WASM physics engine with the G API event loop.

**G API hooks:** `G.on(INIT)`, `G.forEach(LINE)`, `G.on(LINE)`, `G.on(TICK)`, `G.on(SEEK)`, `G.on(UNINIT)`

**Library:** [Rapier3D](https://cdn.jsdelivr.net/npm/@dimforge/rapier3d-compat/rapier.min.js)

---

### 06 — post-processing ★★★ Advanced

Bloom + chromatic aberration applied to a Three.js scene using the [postprocessing](https://github.com/pmndrs/postprocessing) library. Effect intensity scales with `iBeat` (via a custom pass that reads a shared uniform).

**G API hooks:** `G.on(BEAT)`, `G.on(TICK)`, `G.on(RESIZE)`, `G.on(UNINIT)`
