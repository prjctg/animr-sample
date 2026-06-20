# 01 — syl-pop

Each syllable in the current line gets a `gsap.fromTo()` scale-pop when it becomes active. The rest of the line stays dim; the active syllable springs to full brightness.

## About
- **Difficulty**: Intermediate
- **Tags**: syl-highlight, karaoke, dom, gsap
- **G API**: `G.on(INIT)`, `G.forEach(LINE)`, `G.forEach(SYL, {lineId})`, `G.on(LINE, {offset, prevSylLimit})`, `G.on(SYL)`, `G.off(LINE)`, `G.on(SEEK)`, `G.on(UNINIT)`
- **JS lines**: ~57
- **External libs**: GSAP 3 (CDN ESM)

## What this demonstrates

Syllable spans are built during `G.on(LINE)` from a lookup map pre-populated in `INIT`. When `G.on(SYL)` fires, `gsap.fromTo()` bounces the span from scale 1.8 down to 1 using `back.out(3)` — a one-shot tween that GSAP manages internally, no `requestAnimationFrame` needed.

On seek, `gsap.killTweensOf()` targets only the current spans (not global tweens). On uninit, `gsap.killAll()` clears everything.

## Key code

```js
// Trigger a scale-pop on the active syllable
G.on(G.TYPE.SYL, { channel: 0 }, (syl) => {
  if (syl.isSP) return;
  const span = spanMap.get(syl.id);
  if (!span) return;

  spanMap.forEach(s => s.classList.remove('active'));
  span.classList.add('active');
  gsap.fromTo(span, { scale: 1.8 }, { scale: 1, duration: 0.35, ease: 'back.out(3)' });
});

// Seek: stop tweens, reset state
G.on(G.TYPE.SEEK, () => {
  gsap.killTweensOf([...spanMap.values()]);
  container.innerHTML = '';
  spanMap.clear();
});
```

## Further reading

- [G.on / G.off event options — offset, prevSylLimit](https://prjctg.github.io/docs/developer/full-docs/event-based-system#options-for-lyric-and-note-events)
- [SYL event payload](https://prjctg.github.io/docs/developer/full-docs/event-based-system#event-payloads)
- [gsap.fromTo()](https://gsap.com/docs/v3/GSAP/gsap.fromTo())
- [Easing — back.out](https://gsap.com/docs/v3/Eases/)
- [gsap.killTweensOf()](https://gsap.com/docs/v3/GSAP/gsap.killTweensOf())
