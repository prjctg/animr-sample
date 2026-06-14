export default function(G, shadowRoot, config) {
  const canvas = G.getElementById('c');
  const ctx = canvas.getContext('2d');

  const rng = G.randGen(42);
  let particles = [];
  let sylXPos = new Map();  // syl.id → normalized x position (0–1) within its line

  G.on(G.TYPE.INIT, () => {
    const lineMap = new Map();
    G.forEach(G.TYPE.LINE, { channel: 0 }, line => lineMap.set(line.id, []));
    G.forEach(G.TYPE.SYL, { channel: 0 }, syl => {
      if (syl.isSP) return;
      lineMap.get(syl.lineId)?.push(syl);
    });
    lineMap.forEach(syls => {
      const n = syls.length;
      syls.forEach((syl, i) => sylXPos.set(syl.id, n <= 1 ? 0.5 : i / (n - 1)));
    });
  });

  G.on(G.TYPE.SYL, { channel: 0 }, (syl) => {
    if (syl.isSP) return;
    const nx = sylXPos.get(syl.id) ?? 0.5;
    const x  = nx * canvas.width;
    const y  = canvas.height * 0.55;

    for (let i = 0; i < 20; i++) {
      const angle = rng() * Math.PI * 2;
      const speed = rng() * 3.5 + 0.8;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.8,
        life: 1,
        hue: Math.floor(rng() * 360),
        r: rng() * 4 + 2,
      });
    }
  });

  G.on(G.TYPE.TICK, (time, delta) => {
    const dt = Math.min(delta, 50) / 16;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter(p => p.life > 0);
    for (const p of particles) {
      p.x   += p.vx * dt;
      p.y   += p.vy * dt;
      p.vy  += 0.12 * dt;
      p.life -= 0.022 * dt;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue},100%,70%,${p.life.toFixed(2)})`;
      ctx.fill();
    }
  });

  G.on(G.TYPE.RESIZE, () => {
    const { width, height } = G.clientRect();
    canvas.width  = width;
    canvas.height = height;
  });

  const wipe = () => {
    particles = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  G.on(G.TYPE.SEEK,   wipe);
  G.on(G.TYPE.UNINIT, wipe);
}

export const c = {
  v: { bgColor: '#0a0a0a' },
  m: [{ s: 'backgroundColor', t: 'bgColor' }]
};
