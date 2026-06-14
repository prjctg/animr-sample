# 05 — line-scroll

Three-slot prev/current/next lyric display with CSS slide transitions.

## About
- **Difficulty**: Intermediate
- **Tags**: line-display, dom
- **G API**: `G.on(INIT)`, `G.forEach(LINE)`, `G.on(LINE)`, `G.off(LINE)`, `G.toString`, `G.on(SEEK)`, `G.on(UNINIT)`
- **JS lines**: ~42
- **External libs**: none

## What this demonstrates

During INIT, build an ordered array of all lines so you can look up the previous and next entries at event time. On each LINE event, populate three slots and set their CSS classes — CSS transitions handle the animation.

`G.off(LINE)` fires at line end, which adds an `.exiting` class to smoothly slide the current line out. The next LINE event will immediately overwrite the slots with fresh content.

## Key code

```js
G.on(G.TYPE.LINE, { channel: 0 }, (line) => {
  const idx  = lineIndex.get(line.id) ?? -1;
  slots[0].textContent = allLines[idx - 1] ? G.toString(allLines[idx - 1]) : '';
  slots[1].textContent = G.toString(line);
  slots[2].textContent = allLines[idx + 1] ? G.toString(allLines[idx + 1]) : '';

  slots[0].className = 'slot prev';
  slots[1].className = 'slot curr';   // CSS transition kicks in
  slots[2].className = 'slot next';
});

G.off(G.TYPE.LINE, { channel: 0 }, () => {
  slots[1].classList.add('exiting');  // slide out at line end
});
```

## Further reading

- [G.wrap for long lines](../../prjctg-ui/docs/anim-module-authoring.md#utility-methods) — splits long text into balanced lines
- [Event-driven line lifecycle](../../prjctg-ui/docs/anim-module-authoring.md#event-driven-line-lifecycle-replaces-tick-scanning)
