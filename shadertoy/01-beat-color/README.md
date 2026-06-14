# 01 — beat-color

The minimal `animr-shadertoy` module: a full-screen shader that slowly cycles hue and pulses brightness on each beat.

## About
- **Difficulty**: Beginner
- **Tags**: beat-reaction, glsl
- **G API**: (handled by `createShader`) `iBeat`, `iBeatCount`, `iResolution`
- **JS lines**: ~10 (plus ~15 GLSL lines)
- **External libs**: animr-shadertoy

## What this demonstrates

How to set up `animr-shadertoy` in three lines of JS — import the library, write a GLSL `mainImage` function, and call `createShader`. The library handles all G API wiring.

`iBeatCount` counts beats since start — multiplied by a small fraction and wrapped via `mod`, it cycles the hue slowly through the full color wheel. `iBeat` decays 1→0 per beat, directly scaling brightness for a pulse effect.

## Key code

```glsl
float hue = mod(iBeatCount * 0.07, 1.0);
vec3 col = 0.5 + 0.5 * cos(6.28318 * (hue + vec3(0.0, 0.33, 0.67)));
col *= 0.35 + 0.65 * iBeat;   // pulse on beat
```

```js
createShader(G, shadowRoot, { canvas: 'glc', fragmentShader: FRAG }, config);
```

## Further reading

- [animr-shadertoy uniforms reference](../README.md#animr-uniforms-automatically-injected)
- [cosmic-pulse.yaml](../../../prjctg-ui/anims/cosmic-pulse.yaml) — production example using all uniforms
- [Shadertoy GLSL how-to](https://www.shadertoy.com/howto)
