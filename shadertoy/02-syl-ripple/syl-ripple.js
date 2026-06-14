import { createShader } from 'https://cdn.jsdelivr.net/gh/prjctg/animr-shadertoy@1/dist/animr-shadertoy.js';

const FRAG = `
// syl-ripple — expanding ring on each syllable
// Uniforms used: iResolution, iSyl, iSylProgress, iBeatCount
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  vec2 uv = (fragCoord - 0.5 * iResolution.xy) / iResolution.y;
  float dist = length(uv);

  // Dark background
  vec3 col = vec3(0.03, 0.03, 0.08);

  // iSylProgress goes 0 → 1 through the syllable duration.
  // Use it as the ring radius so it expands from centre to edge.
  float radius = iSylProgress * 0.55;
  float ring = smoothstep(0.04, 0.0, abs(dist - radius)) * iSyl;

  // Shift ring color each beat
  float hue = mod(iBeatCount * 0.11, 1.0);
  vec3 ringCol = 0.6 + 0.4 * cos(6.28318 * (hue + vec3(0.0, 0.33, 0.67)));

  col += ring * ringCol * 2.2;

  // Soft center flash at syllable onset (iSyl is highest when iSylProgress ≈ 0)
  col += iSyl * (1.0 - iSylProgress) * 0.5 / (0.01 + 12.0 * dot(uv, uv)) * ringCol;

  // Vignette
  col *= 1.0 - smoothstep(0.4, 1.0, dist);

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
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
