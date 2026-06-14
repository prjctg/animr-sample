# 04 — canvas-karaoke

Canvas-based karaoke: text draws dim, then fills with gold left-to-right as each syllable plays.

## About
- **Difficulty**: Intermediate
- **Tags**: karaoke, canvas-2d
- **G API**: `G.on(INIT)`, `G.forEach(LINE)`, `G.forEach(SYL, {lineId})`, `G.on(LINE, {offset, prevSylLimit})`, `G.on(SYL)`, `G.off(LINE)`, `G.on(TICK)`, `G.on(RESIZE)`, `G.on(SEEK)`, `G.on(UNINIT)`
- **JS lines**: ~86
- **External libs**: none

## What this demonstrates

The two-layer canvas karaoke technique: draw the full line once in a dim color, then redraw each syllable clipped to a rectangle whose width is proportional to playback progress through that syllable.

The progress fraction `(time - syl.s) / (syl.e - syl.s)` (clamped 0–1) is computed every TICK frame, giving smooth sub-syllable fill. Text metrics are computed during the LINE event and cached so TICK stays cheap.

## Key code

```js
// Fill progress for the current syllable
if (currentSyl?.id === syl.id) {
  progress = Math.min(1, (time - syl.s) / Math.max(1, syl.e - syl.s));
} else if (syl.e <= time) {
  progress = 1;   // already sung — fully highlighted
}

// Clip to filled width and redraw in highlight color
ctx.save();
ctx.beginPath();
ctx.rect(sx, y - FONT_SIZE * 1.1, info.w * progress, FONT_SIZE * 1.4);
ctx.clip();
ctx.fillStyle = '#FFD700';
ctx.fillText(info.text, sx, y);
ctx.restore();
```

## Further reading

- [Karaoke two-layer SVG pattern](../../prjctg-ui/docs/anim-module-authoring.md#karaoke-two-layer-color-reveal) — same idea in SVG
- [Pre-spawn with negative offset](../../prjctg-ui/docs/anim-module-authoring.md#pre-spawn-with-negative-offset)
