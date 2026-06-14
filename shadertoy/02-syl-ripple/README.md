# 02 — syl-ripple

A concentric ring expands from the center on each syllable, driven entirely by `iSylProgress`.

## About
- **Difficulty**: Intermediate
- **Tags**: syl-highlight, glsl
- **G API**: (handled by `createShader`) `iSyl`, `iSylProgress`, `iBeatCount`, `iResolution`
- **JS lines**: ~10 (plus ~28 GLSL lines)
- **External libs**: animr-shadertoy

## What this demonstrates

`iSylProgress` linearly sweeps 0→1 through a syllable's duration when `sylDecay: 'duration'` is set. Mapping it directly to a ring radius gives a ring that expands in sync with the syllable — no JS animation code at all.

`iSyl` stays high while the syllable is active and decays to 0 at its end, so multiplying the ring intensity by `iSyl` makes it fade as the ring expands.

## Key code

```glsl
// Ring radius = progress → expands from 0 to 0.55 screen heights
float radius = iSylProgress * 0.55;
float ring   = smoothstep(0.04, 0.0, abs(dist - radius)) * iSyl;

// Center flash strongest at onset (iSylProgress ≈ 0)
col += iSyl * (1.0 - iSylProgress) * 0.5 / (0.01 + 12.0 * dot(uv, uv)) * ringCol;
```

## Further reading

- [`sylDecay` option and `iSyl` / `iSylProgress` semantics](../README.md#animr-uniforms-automatically-injected)
- [cosmic-pulse.yaml — syllable starburst technique](../../../prjctg-ui/anims/cosmic-pulse.yaml)
