// Grafik canvas tanpa library eksternal. Semua grafik digambar dari data di data.js.

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += s) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return v.toLocaleString('id-ID');
  return String(Math.round(v * 100) / 100);
}

// Grafik garis dengan titik dan label nilai.
export function lineChart(canvas, points, opts = {}) {
  const height = opts.height || 260;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { l: 52, r: 14, t: 18, b: 30 };
  const plotW = width - pad.l - pad.r;
  const plotH = height - pad.t - pad.b;
  const values = points.map((p) => p.value);
  let min = Math.min(...values, 0);
  let max = Math.max(...values);
  if (min > 0) min = Math.min(0, min - (max - min) * 0.15);
  const padTop = (max - min) * 0.12;
  max += padTop;
  min -= (max - min) * 0.05;
  const x = (i) => pad.l + (i / Math.max(points.length - 1, 1)) * plotW;
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * plotH;

  ctx.strokeStyle = '#d7dce3';
  ctx.fillStyle = '#5b6675';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of niceTicks(min, max, 4)) {
    ctx.beginPath();
    ctx.moveTo(pad.l, y(t));
    ctx.lineTo(width - pad.r, y(t));
    ctx.stroke();
    ctx.fillText(fmtTick(t) + (opts.suffix || ''), pad.l - 6, y(t));
  }
  // Sumbu nol.
  if (min < 0 && max > 0) {
    ctx.strokeStyle = '#9aa5b1';
    ctx.beginPath();
    ctx.moveTo(pad.l, y(0));
    ctx.lineTo(width - pad.r, y(0));
    ctx.stroke();
  }
  ctx.textBaseline = 'top';
  points.forEach((p, i) => {
    if (i === 0) { ctx.textAlign = 'left'; ctx.fillText(String(p.label), x(i) + 2, height - pad.b + 8); }
    else if (i === points.length - 1) { ctx.textAlign = 'right'; ctx.fillText(String(p.label), x(i) - 2, height - pad.b + 8); }
    else { ctx.textAlign = 'center'; ctx.fillText(String(p.label), x(i), height - pad.b + 8); }
  });
  // Garis + titik.
  ctx.strokeStyle = opts.color || '#0b5cad';
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(x(i), y(p.value));
    else ctx.lineTo(x(i), y(p.value));
  });
  ctx.stroke();
  ctx.fillStyle = opts.color || '#0b5cad';
  ctx.font = 'bold 11px system-ui, sans-serif';
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(p.value), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.textBaseline = 'bottom';
    if (i === 0) { ctx.textAlign = 'left'; ctx.fillText(fmtTick(p.value) + (opts.suffix || ''), x(i) + 6, y(p.value) - 8); }
    else if (i === points.length - 1) { ctx.textAlign = 'right'; ctx.fillText(fmtTick(p.value) + (opts.suffix || ''), x(i) - 6, y(p.value) - 8); }
    else { ctx.textAlign = 'center'; ctx.fillText(fmtTick(p.value) + (opts.suffix || ''), x(i), y(p.value) - 8); }
  });
}

// Grafik batang vertikal.
export function barChart(canvas, points, opts = {}) {
  const height = opts.height || 260;
  const { ctx, width } = setupCanvas(canvas, height);
  const pad = { l: 56, r: 14, t: 24, b: 30 };
  const plotW = width - pad.l - pad.r;
  const plotH = height - pad.t - pad.b;
  const values = points.map((p) => p.value);
  const max = Math.max(...values) * 1.12;
  const min = Math.min(0, ...values);
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * plotH;
  const slot = plotW / points.length;
  const barW = Math.min(56, slot * 0.62);

  ctx.strokeStyle = '#d7dce3';
  ctx.fillStyle = '#5b6675';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of niceTicks(min, max, 4)) {
    ctx.beginPath();
    ctx.moveTo(pad.l, y(t));
    ctx.lineTo(width - pad.r, y(t));
    ctx.stroke();
    ctx.fillText(fmtTick(t) + (opts.suffix || ''), pad.l - 6, y(t));
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.font = '11px system-ui, sans-serif';
  points.forEach((p, i) => {
    const cx = pad.l + slot * (i + 0.5);
    const top = y(p.value);
    const base = y(0);
    ctx.fillStyle = p.value < 0 ? '#c0392b' : opts.color || '#0b5cad';
    ctx.fillRect(cx - barW / 2, Math.min(top, base), barW, Math.abs(base - top));
    ctx.fillStyle = '#1d2733';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textBaseline = 'bottom';
    ctx.fillText(fmtTick(p.value) + (opts.suffix || ''), cx, Math.min(top, base) - 4);
    ctx.fillStyle = '#5b6675';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(String(p.label), cx, height - pad.b + 8);
  });
}

// Grafik batang horizontal dengan label nama di kiri.
export function hbarChart(canvas, items, opts = {}) {
  const rowH = opts.rowHeight || 30;
  const height = items.length * rowH + 34;
  const { ctx, width } = setupCanvas(canvas, height);
  const labelW = opts.labelWidth || 190;
  const pad = { l: labelW, r: 56, t: 8, b: 26 };
  const plotW = width - pad.l - pad.r;
  const max = Math.max(...items.map((i) => i.value)) * 1.08;
  ctx.font = '12px system-ui, sans-serif';
  items.forEach((item, i) => {
    const yTop = pad.t + i * rowH;
    const barH = 16;
    const barY = yTop + (rowH - barH) / 2;
    ctx.fillStyle = '#1d2733';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(item.label, pad.l - 8, barY + barH / 2);
    ctx.fillStyle = '#e3e8ee';
    ctx.fillRect(pad.l, barY, plotW, barH);
    ctx.fillStyle = opts.color || '#0b5cad';
    ctx.fillRect(pad.l, barY, (item.value / max) * plotW, barH);
    ctx.fillStyle = '#1d2733';
    ctx.textAlign = 'left';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(fmtTick(item.value) + (opts.suffix || ''), pad.l + (item.value / max) * plotW + 6, barY + barH / 2);
    ctx.font = '12px system-ui, sans-serif';
  });
  ctx.fillStyle = '#5b6675';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillText(opts.footnote || '', pad.l, height - 18);
}
