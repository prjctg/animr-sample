# 01 — beat-bars

Eight vertical bars cycling through beats — each bar pulses up then decays on every BEAT event.

## About
- **Difficulty**: Intermediate
- **Tags**: beat-reaction, svg, d3
- **G API**: `G.on(INIT)`, `G.on(BEAT)`, `G.on(RESIZE)`, `G.on(SEEK)`, `G.on(UNINIT)`
- **JS lines**: ~47
- **External libs**: D3.js v7

## What this demonstrates

`d3.select` wraps the SVG element returned by `G.getElementById`. Bars are bound to a `d3.range(8)` data array with `.join('rect')` inside a `build()` function that also runs on RESIZE so layout reflows correctly.

On each BEAT, `.interrupt()` cancels any in-flight transition before re-triggering the pulse — this is the correct D3 seek-safe pattern. `G.on(SEEK)` resets the beat counter and snaps all bars back to zero height with `.interrupt()`.

## Key code

```js
G.on(G.TYPE.BEAT, () => {
  const idx = beatIndex++ % N;
  const { height } = G.clientRect();
  bars.filter((d, i) => i === idx)
    .interrupt()
    .attr('y', height * 0.1).attr('height', height * 0.9)
    .transition().duration(450).ease(d3.easeCubicOut)
    .attr('y', height * 0.75).attr('height', height * 0.25);
});
```

## Further reading

- [D3 selections](https://d3js.org/d3-selection)
- [D3 transitions](https://d3js.org/d3-transition)
- [BEAT / MEASURE event types](https://prjctg.github.io/docs/developer/full-docs/event-based-system#music-structure-events)
