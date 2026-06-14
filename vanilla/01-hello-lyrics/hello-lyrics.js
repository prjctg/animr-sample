export default function(G, shadowRoot, config) {
  const el = G.getElementById('line');

  G.on(G.TYPE.LINE, { channel: 0 }, (line) => {
    el.textContent = G.toString(line);
    el.classList.add('active');
  });

  G.off(G.TYPE.LINE, { channel: 0 }, () => {
    el.classList.remove('active');
    el.textContent = '';
  });

  const wipe = () => {
    el.textContent = '';
    el.classList.remove('active');
  };
  G.on(G.TYPE.SEEK,   wipe);
  G.on(G.TYPE.UNINIT, wipe);
}

export const c = {
  v: { bgColor: '#0d0d2e', textColor: '#ffffff', fontSize: '2.2rem' },
  m: [
    { s: 'backgroundColor', t: 'bgColor' },
    { s: 'foregroundColor', t: 'textColor' },
  ]
};
