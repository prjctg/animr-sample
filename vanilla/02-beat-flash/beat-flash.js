export default function(G, shadowRoot, config) {
  const host = shadowRoot.host;
  const indicator = G.getElementById('beat-count');
  let flash = 0;
  let beatCount = 0;

  G.on(G.TYPE.BEAT, () => {
    flash = 1;
    indicator.textContent = `beat ${++beatCount}`;
  });

  G.on(G.TYPE.TICK, (time, delta) => {
    flash = Math.max(0, flash - delta / 250);
    host.style.setProperty('--flash', flash.toFixed(3));
  });

  const wipe = () => {
    flash = 0;
    host.style.setProperty('--flash', '0');
  };
  G.on(G.TYPE.SEEK,   wipe);
  G.on(G.TYPE.UNINIT, () => { flash = 0; beatCount = 0; });
}

export const c = {
  v: { bgColor: '#111111', flashColor: 'rgba(255,255,255,0.85)' },
  m: [
    { s: 'backgroundColor', t: 'bgColor' },
  ]
};
