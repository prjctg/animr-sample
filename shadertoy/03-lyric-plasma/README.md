# 03 — lyric-plasma

Classic plasma noise effect wired to all animr lyric uniforms — hue shifts with line progress, brightness spikes on syllables and beats.

## About
- **Difficulty**: Advanced
- **Tags**: beat-reaction, syl-highlight, glsl, generative
- **G API**: (handled by `createShader`) `iTime`, `iResolution`, `iBpm`, `iBeatCount`, `iSyl`, `iSylProgress`, `iLineProgress`, `iEnergy`
- **JS lines**: ~10 (plus ~40 GLSL lines)
- **External libs**: animr-shadertoy

## What this demonstrates

How to use *all* animr uniforms together. Each uniform drives a different visual dimension:

| Uniform | Effect |
|---------|--------|
| `iBpm` | Scales plasma animation speed — faster songs feel more energetic |
| `iBeatCount` | Slowly shifts the hue base over the entire song |
| `iLineProgress` | Adds a per-line hue arc (coolest at line start, warmest at end) |
| `iEnergy` | Scales brightness on any musical event |
| `iSyl` + `iSylProgress` | Bell-curve flash at syllable mid-point |

The `sylEnv` bell curve (`sin(iSylProgress * π)`) peaks at the syllable midpoint and fades at both ends, giving a smooth flash rather than an abrupt cut.

## Key code

```glsl
// hue shifts with both line position and beat count
float hueBase = mod(iLineProgress * 0.35 + iBeatCount * 0.07, 1.0);

// syllable bell-curve envelope
float sylEnv = 0.5 + 0.5 * sin(iSylProgress * 3.14159);
col += iSyl * sylEnv * vec3(0.4, 0.35, 0.15) * v;
```

## Further reading

- [cosmic-pulse.yaml](../../../prjctg-ui/anims/cosmic-pulse.yaml) — production reference: same technique with domain-warp noise
- [animr-shadertoy uniforms table](../README.md#animr-uniforms-automatically-injected)
