# 06 — particle-burst

Spawn a burst of colorful canvas particles at each syllable position, then let them drift upward and fade out.

## About
- **Difficulty**: Advanced
- **Tags**: particles, canvas-2d, syl-highlight
- **G API**: `G.on(INIT)`, `G.forEach(LINE)`, `G.forEach(SYL)`, `G.on(SYL)`, `G.on(TICK)`, `G.on(RESIZE)`, `G.randGen`, `G.on(SEEK)`, `G.on(UNINIT)`
- **JS lines**: ~58
- **External libs**: none

## What this demonstrates

During INIT, compute each syllable's normalized x-position within its line (0 = first syl, 1 = last). At SYL event time, spawn particles at the corresponding screen x-position. In TICK, update and render all live particles.

`G.randGen(seed)` is used instead of `Math.random()` so the particle trajectory sequence is the same every time you seek back — reproducible visuals with no extra bookkeeping.

`deltaMs` clamped to 50ms prevents large jumps if the tab loses focus momentarily.

## Key code

```js
// Pre-compute normalized x per syllable (INIT)
lineMap.forEach(syls => {
  const n = syls.length;
  syls.forEach((syl, i) => sylXPos.set(syl.id, n <= 1 ? 0.5 : i / (n - 1)));
});

// Spawn particles at syllable position
G.on(G.TYPE.SYL, { channel: 0 }, (syl) => {
  const x = sylXPos.get(syl.id) * canvas.width;
  for (let i = 0; i < 20; i++) {
    const angle = rng() * Math.PI * 2;
    particles.push({ x, y, vx: Math.cos(angle) * speed, ... });
  }
});
```

## Further reading

- [Seeded RNG for reproducible selections](../../prjctg-ui/docs/anim-module-authoring.md#seeded-rng-for-reproducible-selections)
- [Wipe DOM state on seek/pause](../../prjctg-ui/docs/anim-module-authoring.md#wipe-dom-state-on-seekpause)
