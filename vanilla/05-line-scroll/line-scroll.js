export default function(G, shadowRoot, config) {
  const slots = [
    G.getElementById('slot-prev'),
    G.getElementById('slot-curr'),
    G.getElementById('slot-next'),
  ];

  let allLines  = [];
  let lineIndex = new Map();  // line.id → index in allLines

  G.on(G.TYPE.INIT, () => {
    G.forEach(G.TYPE.LINE, { channel: 0 }, (line, idx) => {
      allLines.push(line);
      lineIndex.set(line.id, idx);
    });
  });

  G.on(G.TYPE.LINE, { channel: 0 }, (line) => {
    const idx  = lineIndex.get(line.id) ?? -1;
    const prev = allLines[idx - 1];
    const next = allLines[idx + 1];

    slots[0].textContent = prev ? G.toString(prev) : '';
    slots[1].textContent = G.toString(line);
    slots[2].textContent = next ? G.toString(next) : '';

    slots[0].className = 'slot prev';
    slots[1].className = 'slot curr';
    slots[2].className = 'slot next';
  });

  G.off(G.TYPE.LINE, { channel: 0 }, () => {
    slots[1].classList.add('exiting');
  });

  const wipe = () => {
    slots.forEach(s => { s.textContent = ''; s.className = 'slot'; });
  };
  G.on(G.TYPE.SEEK,   wipe);
  G.on(G.TYPE.UNINIT, wipe);
}

export const c = {
  v: { bgColor: '#0d0d2e', textColor: '#ffffff' },
  m: [
    { s: 'backgroundColor', t: 'bgColor' },
    { s: 'foregroundColor', t: 'textColor' },
  ]
};
