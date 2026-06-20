import { gsap } from 'https://cdn.jsdelivr.net/npm/gsap@3/+esm';

export default function(G, shadowRoot, config) {
  const container = G.getElementById('container');
  let lineWords = new Map();
  let activeTl = null;

  G.on(G.TYPE.INIT, () => {
    G.forEach(G.TYPE.LINE, { channel: 0 }, line => {
      lineWords.set(line.id, G.toString(line).split(' '));
    });
  });

  G.on(G.TYPE.LINE, { channel: 0, offset: -150 }, (line) => {
    if (activeTl) { activeTl.kill(); activeTl = null; }
    container.innerHTML = '';

    const lineEl = document.createElement('div');
    lineEl.className = 'lyric-line';

    (lineWords.get(line.id) || []).forEach((word, i) => {
      if (i > 0) lineEl.appendChild(document.createTextNode(' '));
      const span = document.createElement('span');
      span.className = 'word';
      span.textContent = word;
      lineEl.appendChild(span);
    });

    container.appendChild(lineEl);

    const spans = lineEl.querySelectorAll('.word');
    if (spans.length) {
      activeTl = gsap.timeline();
      activeTl.from(spans, {
        opacity: 0,
        y: 24,
        duration: 0.45,
        stagger: 0.04,
        ease: 'power2.out',
      });
    }
  });

  G.off(G.TYPE.LINE, { channel: 0 }, () => {
    const spans = [...container.querySelectorAll('.word')];
    const tl = activeTl;
    activeTl = null;
    if (tl && spans.length) {
      tl.reverse().then(() => { container.innerHTML = ''; });
    } else {
      if (tl) tl.kill();
      container.innerHTML = '';
    }
  });

  G.on(G.TYPE.SEEK, () => {
    if (activeTl) { activeTl.kill(); activeTl = null; }
    container.innerHTML = '';
  });

  G.on(G.TYPE.UNINIT, () => {
    gsap.killAll();
    container.innerHTML = '';
    activeTl = null;
  });
}

export const c = {
  v: { bgColor: '#0d0d2e', textColor: '#ffffff' },
  m: [
    { s: 'backgroundColor', t: 'bgColor' },
    { s: 'foregroundColor', t: 'textColor' },
  ]
};
