export default function(G, shadowRoot, config) {
  const canvas = G.getElementById('c');
  const ctx = canvas.getContext('2d');

  const FONT_SIZE = 36;
  const FONT = `bold ${FONT_SIZE}px sans-serif`;

  let lineSyls  = new Map();  // line.id → syl[]
  let sylLayout = new Map();  // syl.id → { x, w, text }
  let currentLine = null;
  let currentSyl  = null;
  let lineStartX  = 0;

  G.on(G.TYPE.INIT, () => {
    G.forEach(G.TYPE.LINE, { channel: 0 }, line => {
      const syls = [];
      G.forEach(G.TYPE.SYL, { channel: 0, lineId: line.id }, syl => syls.push(syl));
      lineSyls.set(line.id, syls);
    });
  });

  function buildLayout(line) {
    const syls = lineSyls.get(line.id) || [];
    ctx.font = FONT;
    const spW = ctx.measureText(' ').width;
    let x = 0;
    syls.forEach(syl => {
      if (syl.isSP) { x += spW; return; }
      const text = G.toString(syl);
      const w = ctx.measureText(text).width;
      sylLayout.set(syl.id, { x, w, text });
      x += w;
    });
    lineStartX = (canvas.width - x) / 2;
  }

  G.on(G.TYPE.LINE, { channel: 0, offset: -80, prevSylLimit: true }, (line) => {
    currentLine = line;
    currentSyl  = null;
    sylLayout.clear();
    buildLayout(line);
  });

  G.on(G.TYPE.SYL, { channel: 0 }, (syl) => {
    if (!syl.isSP) currentSyl = syl;
  });

  G.off(G.TYPE.LINE, { channel: 0 }, () => {
    currentLine = null;
    currentSyl  = null;
  });

  G.on(G.TYPE.TICK, (time) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!currentLine) return;

    const syls = lineSyls.get(currentLine.id) || [];
    const y = canvas.height / 2 + FONT_SIZE * 0.35;
    ctx.font = FONT;
    ctx.textBaseline = 'alphabetic';

    syls.forEach(syl => {
      if (syl.isSP) return;
      const info = sylLayout.get(syl.id);
      if (!info) return;
      const sx = lineStartX + info.x;

      // Dim base layer
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillText(info.text, sx, y);

      // Highlighted clip layer
      let progress = 0;
      if (currentSyl?.id === syl.id) {
        const dur = Math.max(1, syl.e - syl.s);
        progress = Math.min(1, (time - syl.s) / dur);
      } else if (syl.e <= time) {
        progress = 1;
      }

      if (progress > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(sx, y - FONT_SIZE * 1.1, info.w * progress, FONT_SIZE * 1.4);
        ctx.clip();
        ctx.fillStyle = '#FFD700';
        ctx.fillText(info.text, sx, y);
        ctx.restore();
      }
    });
  });

  G.on(G.TYPE.RESIZE, () => {
    const { width, height } = G.clientRect();
    canvas.width  = width;
    canvas.height = height;
    if (currentLine) buildLayout(currentLine);
  });

  const wipe = () => {
    currentLine = null;
    currentSyl  = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  G.on(G.TYPE.SEEK,   wipe);
  G.on(G.TYPE.UNINIT, wipe);
}

export const c = {
  v: { bgColor: '#0a0a1a' },
  m: [{ s: 'backgroundColor', t: 'bgColor' }]
};
