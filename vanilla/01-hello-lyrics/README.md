# 01 — hello-lyrics

The simplest possible animation module: display the current lyric line centered on screen.

## About
- **Difficulty**: Beginner
- **Tags**: line-display, dom
- **G API**: `G.on(LINE)`, `G.off(LINE)`, `G.toString`, `G.on(SEEK)`, `G.on(UNINIT)`
- **JS lines**: ~22
- **External libs**: none

## What this demonstrates

`G.on(G.TYPE.LINE)` fires when a lyric line begins. `G.off(G.TYPE.LINE)` fires at the end of that same line — use it to hide or clear the display. `G.toString(line)` converts the line object to its display text.

This is the minimum viable module: two event subscriptions and a wipe function for seek/uninit.

## Key code

```js
G.on(G.TYPE.LINE, { channel: 0 }, (line) => {
  el.textContent = G.toString(line);
  el.classList.add('active');
});

G.off(G.TYPE.LINE, { channel: 0 }, () => {
  el.classList.remove('active');
  el.textContent = '';
});
```

## Further reading

- [LINE / G.off patterns](../../prjctg-ui/docs/anim-module-authoring.md#event-driven-line-lifecycle-replaces-tick-scanning)
- [G.toString reference](../../prjctg-ui/docs/anim-module-authoring.md#utility-methods)
