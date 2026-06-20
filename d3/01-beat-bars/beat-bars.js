import * as d3 from 'https://cdn.jsdelivr.net/npm/d3@7/+esm';

export default function(G, shadowRoot, config) {
  const N = 8;
  let beatIndex = 0;
  const svgEl = G.getElementById('bars-svg');
  const svg = d3.select(svgEl);

  let bars;
  function build() {
    svg.selectAll('*').remove();
    const { width, height } = G.clientRect();
    const bw = width / N;
    bars = svg.selectAll('rect')
      .data(d3.range(N))
      .join('rect')
      .attr('x', i => i * bw + 2)
      .attr('width', bw - 4)
      .attr('y', height)
      .attr('height', 0)
      .attr('rx', 4)
      .attr('fill', 'var(--barColor, #4fc3f7)');
  }

  G.on(G.TYPE.INIT,   build);
  G.on(G.TYPE.RESIZE, build);

  G.on(G.TYPE.BEAT, () => {
    if (!bars) return;
    const idx = beatIndex % N;
    beatIndex++;
    const { height } = G.clientRect();
    bars.filter((d, i) => i === idx)
      .interrupt()
      .attr('y', height * 0.1)
      .attr('height', height * 0.9)
      .transition().duration(450).ease(d3.easeCubicOut)
      .attr('y', height * 0.75)
      .attr('height', height * 0.25);
  });

  const wipe = () => {
    beatIndex = 0;
    if (bars) {
      const { height } = G.clientRect();
      bars.interrupt().attr('y', height).attr('height', 0);
    }
  };
  G.on(G.TYPE.SEEK,   wipe);
  G.on(G.TYPE.UNINIT, wipe);
}

export const c = {
  v: { bgColor: '#0a0a1e', barColor: '#4fc3f7' },
  m: [{ s: 'backgroundColor', t: 'bgColor' }]
};
