import { createShader } from 'https://cdn.jsdelivr.net/gh/prjctg/animr-shadertoy@1/dist/animr-shadertoy.js';

const FRAG = `
// lyric-plasma — plasma noise driven by all lyric uniforms
// Uniforms used: iTime, iResolution, iBpm, iBeatCount, iSyl, iSylProgress,
//                iLineProgress, iEnergy
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  vec2 uv = (fragCoord - 0.5 * iResolution.xy) / iResolution.y;

  // ── PLASMA ────────────────────────────────────────────────────────────────
  // Speed scales with BPM so the plasma feels faster for energetic songs.
  float t = iTime * (max(60.0, iBpm) / 90.0) * 0.07;

  float v  = sin(uv.x * 4.0 + t);
  v += sin(uv.y * 4.0 + t * 0.9);
  v += sin((uv.x + uv.y) * 3.0 + t * 1.2);
  float cx = uv.x + 0.5 * sin(t * 0.5);
  float cy = uv.y + 0.5 * cos(t * 0.3);
  v += sin(sqrt(cx * cx + cy * cy) * 5.0);
  v = v * 0.25 + 0.5;  // remap to 0–1

  // ── COLOR ─────────────────────────────────────────────────────────────────
  // iLineProgress: shift the hue base across the lyric line (cool → warm arc)
  float hueBase = mod(iLineProgress * 0.35 + iBeatCount * 0.07, 1.0);
  vec3 col = 0.5 + 0.5 * cos(6.28318 * (hueBase + v * 0.45 + vec3(0.0, 0.33, 0.67)));

  // ── ENERGY BOOST ─────────────────────────────────────────────────────────
  // iEnergy = max(iBeat, iSyl) — brighten on any musical event
  col *= 0.55 + 0.85 * iEnergy;

  // ── SYL FLASH ────────────────────────────────────────────────────────────
  // iSyl bell-curve via iSylProgress: peaks at mid-syllable, fades at ends
  float sylEnv = 0.5 + 0.5 * sin(iSylProgress * 3.14159);
  col += iSyl * sylEnv * vec3(0.4, 0.35, 0.15) * v;

  // Reinhard tone map + gamma
  col  = col / (1.0 + col);
  col  = pow(clamp(col, 0.0, 1.0), vec3(0.4545));

  fragColor = vec4(col, 1.0);
}
`;

export default function(G, shadowRoot, config) {
  createShader(G, shadowRoot, {
    canvas: 'glc',
    fragmentShader: FRAG,
    sylDecay: 'duration',
  }, config);
}

export const c = {
  v: { bgColor: '#000000' },
  m: [{ s: 'backgroundColor', t: 'bgColor' }]
};
