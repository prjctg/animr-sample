# shadertoy — GLSL fragment shaders via `animr-shadertoy`

Write Shadertoy-style GLSL fragment shaders that react to song data. The `animr-shadertoy` library handles WebGL setup, canvas management, and injects song-reactive uniforms automatically.

---

## Import

```js
import { createShader } from 'https://cdn.jsdelivr.net/gh/prjctg/animr-shadertoy@1/dist/animr-shadertoy.js';
```

## Usage

```js
export default function(G, shadowRoot, config) {
  createShader(G, shadowRoot, {
    canvas: 'glc',           // id of the <canvas> element in your HTML
    fragmentShader: FRAG,    // your GLSL string — must define mainImage(out vec4, in vec2)
    sylDecay: 'duration',    // 'duration' | 'beat' | number ms — how iSyl decays
    uniforms: {              // optional custom uniforms
      uMyVal: { type: 'float', value: 1.0, config: 'configKey' },
    },
  }, config);
}
```

## Animr uniforms (automatically injected)

| Uniform | Type | Description |
|---------|------|-------------|
| `iTime` | float | Elapsed seconds since playback start |
| `iResolution` | vec2 | Canvas size in pixels |
| `iBpm` | float | Song BPM (falls back to 60 if unknown) |
| `iBeat` | float | Decays 1 → 0 over one beat period |
| `iBeatCount` | float | Increments by 1 each beat |
| `iSyl` | float | Spikes to 1 at syllable onset, decays per `sylDecay` setting |
| `iSylProgress` | float | 0 → 1 linearly through the current syllable's duration |
| `iLineProgress` | float | 0 → 1 linearly through the current lyric line's duration |
| `iEnergy` | float | `max(iBeat, iSyl)` — combined musical energy |

Custom `uniforms` declared in the options are also available by name in the shader.

## Shader entry point

Write a `mainImage` function (Shadertoy convention):

```glsl
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  vec2 uv = fragCoord / iResolution.xy;  // 0–1 normalized
  // ...
  fragColor = vec4(col, 1.0);
}
```

## Official docs

- [animr-shadertoy GitHub](https://github.com/prjctg/animr-shadertoy)
- [Shadertoy GLSL reference](https://www.shadertoy.com/howto) — for GLSL syntax and built-in functions

## Animr integration notes

- Call `createShader(...)` inside `default()` — it registers all G API events internally.
- You do **not** need to call `G.on(TICK)` or `G.on(RESIZE)` yourself; the library handles them.
- The `config` parameter must be passed through to `createShader` for custom uniforms with `config:` bindings to work.
- The `sylDecay: 'duration'` setting makes `iSyl` decay over the syllable's own duration, giving a smooth 0→1→0 envelope via `iSylProgress`.

---

## Samples

| # | Sample | Difficulty | What it shows |
|---|--------|-----------|---------------|
| 01 | [beat-color](01-beat-color/) | ★ Beginner | Minimal shader: hue cycle + beat brightness |
| 02 | [syl-ripple](02-syl-ripple/) | ★★ Intermediate | Expanding rings on syllable using `iSylProgress` |
| 03 | [lyric-plasma](03-lyric-plasma/) | ★★★ Advanced | Plasma noise driven by all lyric uniforms |
