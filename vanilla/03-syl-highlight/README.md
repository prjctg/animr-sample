# 03 — syl-highlight

Build DOM spans for each syllable in the current line, and highlight the active one as it plays.

## About
- **Difficulty**: Beginner
- **Tags**: syl-highlight, dom, karaoke
- **G API**: `G.on(INIT)`, `G.forEach(LINE)`, `G.forEach(SYL, {lineId})`, `G.on(LINE, {offset, prevSylLimit})`, `G.on(SYL)`, `G.off(LINE)`, `G.on(SEEK)`, `G.on(UNINIT)`
- **JS lines**: ~47
- **External libs**: none

## What this demonstrates

During `INIT`, pre-build a `Map<line.id, syl[]>` so you have instant access to syllables per line at event time — `G.forEach` is only safe inside INIT.

`G.on(LINE, { offset: -200, prevSylLimit: true })` fires 200 ms early (so DOM is ready before the line starts) but clamped to not overlap the previous line's last syllable.

`G.off(LINE)` fires at line END — use it to clear the display.

## Key code

```js
// Pre-load syllables per line (INIT only)
G.on(G.TYPE.INIT, () => {
  G.forEach(G.TYPE.LINE, { channel: 0 }, line => {
    const syls = [];
    G.forEach(G.TYPE.SYL, { channel: 0, lineId: line.id }, syl => syls.push(syl));
    lineSyls.set(line.id, syls);
  });
});

// Highlight current syllable
G.on(G.TYPE.SYL, { channel: 0 }, (syl) => {
  if (syl.isSP) return;
  spanMap.forEach(s => s.classList.remove('active'));
  spanMap.get(syl.id)?.classList.add('active');
});
```

## Further reading

- [lineId option for SYL/WORD filtering](https://prjctg.github.io/docs/developer/full-docs/event-based-system#options-for-lyric-and-note-events)
- [prevSylLimit / prevSylRatio options](https://prjctg.github.io/docs/developer/full-docs/event-based-system#options-for-lyric-and-note-events)
- Build flat lookup maps during INIT for O(1) lookup at event time
