export default function(G, shadowRoot, config) {
  const container = G.getElementById('container');
  let lineSyls = new Map();  // line.id → syl[]
  let spanMap  = new Map();  // syl.id → <span>

  G.on(G.TYPE.INIT, () => {
    G.forEach(G.TYPE.LINE, { channel: 0 }, line => {
      const syls = [];
      G.forEach(G.TYPE.SYL, { channel: 0, lineId: line.id }, syl => syls.push(syl));
      lineSyls.set(line.id, syls);
    });
  });

  G.on(G.TYPE.LINE, { channel: 0, offset: -200, prevSylLimit: true }, (line) => {
    container.innerHTML = '';
    spanMap = new Map();

    const lineEl = document.createElement('div');
    lineEl.className = 'lyric-line';

    (lineSyls.get(line.id) || []).forEach(syl => {
      if (syl.isSP) {
        lineEl.appendChild(document.createTextNode(' '));
        return;
      }
      const span = document.createElement('span');
      span.className = 'syl';
      span.textContent = G.toString(syl);
      lineEl.appendChild(span);
      spanMap.set(syl.id, span);
    });

    container.appendChild(lineEl);
  });

  G.on(G.TYPE.SYL, { channel: 0 }, (syl) => {
    if (syl.isSP) return;
    spanMap.forEach(s => s.classList.remove('active'));
    spanMap.get(syl.id)?.classList.add('active');
  });

  G.off(G.TYPE.LINE, { channel: 0 }, () => {
    container.innerHTML = '';
    spanMap.clear();
  });

  const wipe = () => { container.innerHTML = ''; spanMap.clear(); };
  G.on(G.TYPE.SEEK,   wipe);
  G.on(G.TYPE.UNINIT, wipe);
}

export const c = {
  v: { bgColor: '#0d0d2e', baseColor: 'rgba(255,255,255,0.4)', activeColor: '#FFD700' },
  m: [
    { s: 'backgroundColor', t: 'bgColor' },
    { s: 'foregroundColor', t: 'activeColor' },
  ]
};
