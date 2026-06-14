import { createShader } from 'https://cdn.jsdelivr.net/gh/prjctg/animr-shadertoy@1/dist/animr-shadertoy.js';

const FRAG = `
// beat-color — minimal animr-shadertoy sample
// Uniforms used: iBeat, iBeatCount, iResolution
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  vec2 uv = fragCoord / iResolution.xy;

  // iBeatCount increments every beat → cycle hue slowly
  float hue = mod(iBeatCount * 0.07, 1.0);
  vec3 col = 0.5 + 0.5 * cos(6.28318 * (hue + vec3(0.0, 0.33, 0.67)));

  // iBeat decays 1 → 0 per beat → pulse brightness
  col *= 0.35 + 0.65 * iBeat;

  // Subtle vignette
  vec2 q = uv - 0.5;
  col *= 1.0 - dot(q, q) * 1.6;

  fragColor = vec4(col, 1.0);
}
`;

export default function(G, shadowRoot, config) {
  createShader(G, shadowRoot, {
    canvas: 'glc',
    fragmentShader: FRAG,
  }, config);
}

export const c = {
  v: { bgColor: '#000000' },
  m: [{ s: 'backgroundColor', t: 'bgColor' }]
};
