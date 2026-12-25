/* Hover readout for .chart figures. The lines are static SVG in the page. */
document.querySelectorAll('.chart').forEach(chart => {
  const data = JSON.parse(chart.querySelector('script').textContent);
  const plots = [...chart.querySelectorAll('.plot')], at = data.t.map(i => data.t0 + i * data.step);
  const style = { h: { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }, d: { day: 'numeric', month: 'short' }, m: { hour: '2-digit', minute: '2-digit', hour12: false } }[data.fmt];
  const time = new Intl.DateTimeFormat('en-GB', { ...style, timeZone: 'Asia/Hong_Kong' });
  const tip = document.createElement('div');
  tip.className = 'tip'; tip.hidden = true;
  chart.append(tip);
  const lines = plots.map(plot => plot.appendChild(Object.assign(document.createElement('b'), { className: 'cursor', hidden: true })));
  const hide = () => { tip.hidden = true; lines.forEach(line => { line.hidden = true; }); };
  const show = event => {
    const box = plots[0].getBoundingClientRect(), share = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    const wanted = data.t0 + share * (data.t1 - data.t0);
    const n = at.reduce((best, t, i) => Math.abs(t - wanted) < Math.abs(at[best] - wanted) ? i : best, 0);
    const x = (at[n] - data.t0) / (data.t1 - data.t0);
    lines.forEach(line => { line.hidden = false; line.style.left = `${x * 100}%`; });
    tip.replaceChildren(time.format(at[n]), ...data.s.filter(s => s.v[n] != null).map(s => {
      const row = document.createElement('span'), dot = document.createElement('i');
      dot.className = `k${s.c}`;
      row.append(dot, `${s.n} ${s.v[n]}${s.u}`);
      return row;
    }));
    tip.hidden = false;
    tip.style.left = `${Math.min(box.width - tip.offsetWidth, Math.max(0, x * box.width - tip.offsetWidth / 2))}px`;
    tip.style.top = `${plots[0].offsetTop - tip.offsetHeight - 6}px`;
  };
  plots.forEach(plot => {
    plot.addEventListener('pointermove', show);
    plot.addEventListener('pointerdown', show);
    plot.addEventListener('pointerleave', hide);
  });
});
