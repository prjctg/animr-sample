# 02 — beat-flash

Flash the background white on every beat, then decay smoothly back to black.

## About
- **Difficulty**: Beginner
- **Tags**: beat-reaction
- **G API**: `G.on(BEAT)`, `G.on(TICK)`, `G.on(SEEK)`, `G.on(UNINIT)`
- **JS lines**: ~24
- **External libs**: none

## What this demonstrates

`G.TYPE.BEAT` fires on each beat of the song. Here we set a `flash` variable to `1` on each beat, then decay it toward `0` inside `G.TYPE.TICK` using `deltaMs` so the fade is frame-rate independent. The decayed value is written as a CSS custom property (`--flash`) on the host element, which an `::after` pseudo-element reads as its opacity.

This is the standard pattern for any "impulse on event, decay over time" effect.

## Key code

```js
G.on(G.TYPE.BEAT, () => { flash = 1; });

G.on(G.TYPE.TICK, (time, delta) => {
  flash = Math.max(0, flash - delta / 250);   // decay over 250 ms
  host.style.setProperty('--flash', flash.toFixed(3));
});
```

## Further reading

- [BEAT / MEASURE event types](https://prjctg.github.io/docs/developer/full-docs/event-based-system#music-structure-events)
- [TICK callback signature](https://prjctg.github.io/docs/developer/full-docs/event-based-system#playback-events)
