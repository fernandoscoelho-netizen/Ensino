/* =========================================================
   CTE Online · grelha de ocupação e mundo 3D (Three.js)
   Tudo é construído a partir de DP (dados da planta).
   ========================================================= */
const RES = 0.05, GX0 = -1, GZ0 = -12, GXN = 25.5, GZN = 24;
const GW = Math.ceil((GXN - GX0) / RES), GH = Math.ceil((GZN - GZ0) / RES);
const VOID = 0, WALK = 1, WALL = 2, BLOCK = 3, PROP = 4, WIN = 5, ALTO = 6;   // ALTO: móvel alto que também trava a câmara (cacifos, ecrãs em suporte)
const grid = new Uint8Array(GW * GH);
const gi = (x, z) => { const i = Math.floor((x - GX0) / RES), j = Math.floor((z - GZ0) / RES); return (i < 0 || j < 0 || i >= GW || j >= GH) ? -1 : j * GW + i; };
const gAt = (x, z) => { const k = gi(x, z); return k < 0 ? VOID : grid[k]; };
function gFill(r, v, cond) {
  const i0 = Math.max(0, Math.round((r[0] - GX0) / RES)), i1 = Math.min(GW, Math.round((r[2] - GX0) / RES));
  const j0 = Math.max(0, Math.round((r[1] - GZ0) / RES)), j1 = Math.min(GH, Math.round((r[3] - GZ0) / RES));
  const changed = [];
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
    const k = j * GW + i;
    if (!cond || cond(grid[k])) { if (grid[k] !== v) changed.push(k); grid[k] = v; }
  }
  return changed;
}
function gFillPoly(pts, v) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const i0 = Math.floor((Math.min(...xs) - GX0) / RES), i1 = Math.ceil((Math.max(...xs) - GX0) / RES);
  const j0 = Math.floor((Math.min(...ys) - GZ0) / RES), j1 = Math.ceil((Math.max(...ys) - GZ0) / RES);
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
    const x = GX0 + (i + 0.5) * RES, y = GZ0 + (j + 0.5) * RES;
    let inside = false;
    for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
      const [xa, ya] = pts[a], [xb, yb] = pts[b];
      if ((ya > y) !== (yb > y) && x < (xb - xa) * (y - ya) / (yb - ya) + xa) inside = !inside;
    }
    const k = j * GW + i;
    if (inside && grid[k] === WALK) grid[k] = v;
  }
}
function gFillFn(r, fn, v) {
  const i0 = Math.floor((r[0] - GX0) / RES), i1 = Math.ceil((r[2] - GX0) / RES);
  const j0 = Math.floor((r[1] - GZ0) / RES), j1 = Math.ceil((r[3] - GZ0) / RES);
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
    const x = GX0 + (i + 0.5) * RES, y = GZ0 + (j + 0.5) * RES, k = j * GW + i;
    if (grid[k] === WALK && fn(x, y)) grid[k] = v;
  }
}
const inRect = (r, x, z) => x >= r[0] && x <= r[2] && z >= r[1] && z <= r[3];
function espacoEm(x, z) { return PLANTA.espacos.find(s => s.rects.some(r => inRect(r, x, z))) || null; }
const centroR = r => [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2];
const arcoDentro = (a, x, y) => { const d = Math.hypot(x - a.c[0], y - a.c[1]); const ang = Math.atan2(x - a.c[0], -(y - a.c[1])) * 180 / Math.PI; return d >= a.raioInt && d <= a.raioExt && Math.abs(ang) <= a.angulo; };

/* ---------- construção da grelha a partir dos dados ---------- */
const PORTAS = {};
(function construirGrelha() {
  PLANTA.volumes.forEach(r => gFill(r, WALL));
  PLANTA.espacos.forEach(s => s.rects.forEach(r => gFill(r, s.tipoJogo === 'bloqueado' ? BLOCK : WALK)));
  PLANTA.exterior.forEach(r => gFill(r, WALK, v => v === VOID));
  if (PLANTA.rampa) gFill(PLANTA.rampa, WALK, v => v === VOID);
  // janelas: células de parede marcadas para recorte
  DP.janelas.forEach(j => {
    const a = Math.min(j.face_interior, j.face_exterior), b = Math.max(j.face_interior, j.face_exterior);
    gFill(j.eixo === 'x' ? [j.de, a, j.ate, b] : [a, j.de, b, j.ate], WIN, v => v === WALL);
  });
  PLANTA.portas.forEach(p => {
    const vista = p.liga.includes('escadas');   // vão aberto para ver as escadas, sem passagem
    const ch = vista || p.vitrine ? gFill(p.ab, BLOCK, v => v === WALL || v === WIN) : p.jogavel === false ? [] : gFill(p.ab, WALK, v => v === WALL || v === WIN);
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    ch.forEach(k => { const i = k % GW, j = (k / GW) | 0; x0 = Math.min(x0, GX0 + i * RES); x1 = Math.max(x1, GX0 + (i + 1) * RES); z0 = Math.min(z0, GZ0 + j * RES); z1 = Math.max(z1, GZ0 + (j + 1) * RES); });
    if (!ch.length) { [x0, z0, x1, z1] = p.ab; }
    const vertical = (p.ab[2] - p.ab[0]) < (p.ab[3] - p.ab[1]);
    // lado para onde a folha abre: para dentro da sala (ou da entrada)
    const cx = (p.ab[0] + p.ab[2]) / 2, cz = (p.ab[1] + p.ab[3]) / 2;
    const lados = vertical ? [[-1, 0], [1, 0]] : [[0, -1], [0, 1]];
    const peso = n => { const e = espacoEm(cx + n[0] * 0.5, cz + n[1] * 0.5); if (!e) return 0; return e.tipoJogo === 'sala' ? 3 : e.id === 'entrada' ? 2 : e.tipoJogo === 'bloqueado' ? 2.5 : 1; };
    const lado = peso(lados[0]) >= peso(lados[1]) ? lados[0] : lados[1];
    PORTAS[p.id] = { ...p, box: [x0, z0, x1, z1], vertical, lado, vistaAberta: vista, trancada: p.jogavel === false && !vista && !p.vitrine, abertura: (p.jogavel === false && !vista) ? 0 : 1 };
  });
  // obstáculos: mobiliário observado, elementos a construir, objetos do jogo
  DP.mobiliario.forEach(m => {
    if (m.quad) gFillPoly(m.quad, PROP);
    else if (m.arco) gFillFn(m.r, (x, y) => arcoDentro(m.arco, x, y), PROP);
    else if (m.c && m.raio) { const rr = m.raio * (m.tipo === 'mesa_diamond' ? 0.86 : 1); gFillFn([m.c[0] - rr, m.c[1] - rr, m.c[0] + rr, m.c[1] + rr], (x, y) => Math.hypot(x - m.c[0], y - m.c[1]) <= rr, PROP); }
    else if (m.r) gFill(m.r, m.tipo === 'ecra' ? ALTO : PROP, v => v === WALK);   // ecrãs grandes em suporte: também param a câmara
  });
  // escadas: sem o pilar de parede junto ao murete (fotografias); continua sólido para o aluno e para a câmara
  { const e = PLANTA.espacos.find(s => s.id === 'escadas'); if (e) { const r = e.rects[0]; gFill([r[2] - 0.15, r[1] - 0.12, r[2] + 0.02, r[1] + 0.02], BLOCK, v => v === WALL); } }
  // cadeiras: o aluno contorna-as (antes atravessava-as)
  ((DP.cadeiras && DP.cadeiras.lista) || []).forEach(c => { const [x, z] = c.c, rr = 0.2; gFillFn([x - rr, z - rr, x + rr, z + rr], (px, pz) => Math.hypot(px - x, pz - z) <= rr, PROP); });
  (DP.a_construir || []).concat(DP.existente_sem_tipo || []).forEach(c => gFill(c.r, c.tipo === 'cacifos' ? ALTO : PROP, v => v === WALK));
  if (SALAS.m6 && SALAS.m6.impressora) gFill(SALAS.m6.impressora.r, PROP, v => v === WALK);
  (DP.limites.barreiras || []).forEach(b => gFill(b.r, BLOCK, v => v === WALK || v === VOID));
  // pontos de descoberta (lupa num pequeno pedestal): dentro da sala, afastados da parede e da porta, com chão livre à volta
  const livreEm = (x, z, rr) => { for (let a = 0; a < 16; a++) for (const f of [0.5, 1]) { const px = x + Math.cos(a * Math.PI / 8) * rr * f, pz = z + Math.sin(a * Math.PI / 8) * rr * f; if (gAt(px, pz) !== WALK) return false; } return gAt(x, z) === WALK; };
  const longeDePortas = (x, z) => Object.values(PORTAS).every(p => Math.hypot(x - (p.box[0] + p.box[2]) / 2, z - (p.box[1] + p.box[3]) / 2) > 1.35);
  Object.values(SALAS).forEach(S => {
    const C = S.consola, n = C.n; let melhor = null;
    for (const [rr, dp] of [[0.8, 1.35], [0.6, 1.2], [0.5, 1.1]]) {
      for (let t = 1.0; t <= 3.4 && !melhor; t += 0.1) for (const lat of [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.5, -1.5]) {
        const x = C.x + n[0] * t + (n[1] !== 0 ? lat : 0), z = C.y + n[1] * t + (n[0] !== 0 ? lat : 0);
        if (livreEm(x, z, rr) && longeDePortas(x, z)) { melhor = { x, y: z }; break; }
      }
      if (melhor) break;
    }
    S.lupa = melhor ? Object.assign(melhor, { pedestal: true }) : { x: S.ponto.x, y: S.ponto.y };
    if (melhor) gFillFn([S.lupa.x - 0.2, S.lupa.y - 0.2, S.lupa.x + 0.2, S.lupa.y + 0.2], (x, z) => Math.hypot(x - S.lupa.x, z - S.lupa.y) <= 0.18, PROP);
  });
})();

function caixasGulosas(tipo) {
  const vis = new Uint8Array(GW * GH), out = [];
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    const k = j * GW + i;
    if (vis[k] || grid[k] !== tipo) continue;
    let w = 1; while (i + w < GW && !vis[k + w] && grid[k + w] === tipo) w++;
    let h = 1, ok = true;
    while (ok && j + h < GH) { for (let t = 0; t < w; t++) { const kk = (j + h) * GW + i + t; if (vis[kk] || grid[kk] !== tipo) { ok = false; break; } } if (ok) h++; }
    for (let a = 0; a < h; a++) for (let t = 0; t < w; t++) vis[(j + a) * GW + i + t] = 1;
    out.push([GX0 + i * RES, GZ0 + j * RES, GX0 + (i + w) * RES, GZ0 + (j + h) * RES]);
  }
  return out;
}

/* ---------- texturas ---------- */
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'); draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.userData = { canvas: c, ctx };
  return t;
}
function redraw(tex, draw) { const { canvas, ctx } = tex.userData; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); draw(ctx, canvas.width, canvas.height); tex.needsUpdate = true; }
const FONT = '"Atkinson Hyperlegible","Segoe UI",system-ui,sans-serif';
function wrapText(ctx, text, x, y, maxW, lh, maxLines) {
  const words = String(text).split(/\s+/); let line = '', n = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, y + n * lh); line = words[i]; n++; if (maxLines && n >= maxLines) return n; }
    else line = test;
  }
  if (line) { ctx.fillText(line, x, y + n * lh); n++; }
  return n;
}
/* faixa decorativa no estilo do átrio do CTE: lambrim com juntas, polígonos azuis em baixo
   e linhas pretas com nós (desenho recriado a partir das fotografias, não é uma cópia exata).
   L, H e M em metros: comprimento, altura do lambrim e comprimento do mural. */
function desenharFaixa(c, w, h, L, H, M, seed) {
  let sd = (seed * 9973 + 17) % 2147483647;
  const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const s = w / L, X = m => m * s, Y = m => h - m * s;
  c.fillStyle = '#d9d6cc'; c.fillRect(0, 0, w, h);
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(0,0,0,.05)');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = '#b5b1a6'; for (let x = 1.2; x < L - 0.1; x += 1.2) c.fillRect(X(x) - 1, 0, 2, h);
  c.fillStyle = '#c2beb3'; c.fillRect(0, 0, w, Math.max(2, s * 0.012));
  if (!(M > 0.3)) return;
  const pal = ['#14304a', '#1c4a73', '#2c69a0', '#4189c5', '#8fc1de', '#c6dce8', '#f1f3f3', '#c4c9cc'];
  const top = x => 0.14 + 0.5 * Math.pow(Math.max(0, 1 - x / M), 0.8) + 0.05 * Math.sin(x * 3.1 + seed);
  const cols = [];
  for (let x = 0, k = 0; x < M + 0.15; x += 0.3, k++) {
    const xx = k === 0 ? 0 : Math.min(M, x + (r() - 0.5) * 0.14), t = Math.max(0.08, top(xx) * (0.82 + r() * 0.36));
    cols.push([[xx, 0], [xx + (k ? (r() - 0.5) * 0.08 : 0), t * (0.32 + r() * 0.26)], [xx + (k ? (r() - 0.5) * 0.06 : 0), t]]);
    if (xx >= M) break;
  }
  const escolhe = nv => { const z = r(); return nv === 0 ? (z < .42 ? pal[0] : z < .66 ? pal[1] : z < .82 ? pal[2] : z < .92 ? pal[4] : pal[6]) : (z < .16 ? pal[1] : z < .34 ? pal[2] : z < .5 ? pal[3] : z < .7 ? pal[4] : z < .84 ? pal[5] : z < .94 ? pal[6] : pal[7]); };
  const tri = (a, b, d, cor) => { c.fillStyle = c.strokeStyle = cor; c.lineWidth = 1.2; c.beginPath(); c.moveTo(X(a[0]), Y(a[1])); c.lineTo(X(b[0]), Y(b[1])); c.lineTo(X(d[0]), Y(d[1])); c.closePath(); c.fill(); c.stroke(); };
  for (let k = 0; k < cols.length - 1; k++) {
    const A = cols[k], B = cols[k + 1];
    for (let nv = 0; nv < 2; nv++) {
      const a0 = A[nv], a1 = A[nv + 1], b0 = B[nv], b1 = B[nv + 1];
      if (r() < 0.5) { tri(a0, b0, a1, escolhe(nv)); tri(a1, b0, b1, escolhe(nv)); } else { tri(a0, b0, b1, escolhe(nv)); tri(a0, b1, a1, escolhe(nv)); }
    }
  }
  // triângulos claros soltos acima do contorno
  for (let k = 1; k < cols.length - 1; k += 3) { const t = cols[k][2]; tri([t[0] - 0.16, t[1] - 0.02], [t[0] + 0.22, t[1] - 0.02], [t[0] + 0.02, t[1] + 0.1 + r() * 0.08], r() < 0.5 ? pal[4] : pal[5]); }
  // linhas pretas com nós
  const lw = Math.max(2, 0.024 * s), rn = Math.max(3, 0.032 * s);
  c.strokeStyle = '#141414'; c.fillStyle = '#141414'; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round';
  const no = p => { c.beginPath(); c.arc(X(p[0]), Y(p[1]), rn, 0, Math.PI * 2); c.fill(); };
  const linha = pts => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1]))); c.stroke(); };
  const nos = []; for (let k = 0; k < cols.length; k += 1 + (r() < 0.45 ? 1 : 0)) nos.push(cols[k][k % 3 === 1 ? 1 : 2]);
  if (nos[nos.length - 1] !== cols[cols.length - 1][2]) nos.push(cols[cols.length - 1][1]);
  linha(nos);
  // contorno do bloco escuro do início, como na fotografia
  const k2 = Math.min(cols.length - 1, 2); linha([[0.03, 0.02], [0.03, cols[0][1][1]], cols[1][1], cols[k2][1], [cols[k2][1][0] + 0.12, 0.02]]);
  // «antenas»: segmentos que sobem até um nó, alguns com cotovelo
  const tecto = H - 0.18;
  nos.forEach((p, i) => {
    if (i !== 0 && r() > 0.42) return;
    const altura = Math.min(tecto, p[1] + 0.35 + r() * 0.55), dx = (r() - 0.35) * 0.5;
    const fim = [p[0] + dx, altura];
    if (r() < 0.4) { const cot = [p[0] + dx * 0.4, p[1] + (altura - p[1]) * 0.55]; linha([p, cot, fim]); no(cot); } else linha([p, fim]);
    no(fim);
  });
  nos.forEach(no);
}
let semente = 7;
const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
function texRepetida(tamanhoM, draw, px = 512) {
  const t = canvasTex(px, px, draw);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.userData.tam = tamanhoM;
  t.anisotropy = 16;   // limitado pelo GPU; reduz o cintilar dos pavimentos vistos de lado
  return t;
}
/* textura de dados (não-cor) para mapas de rugosidade/relevo */
function texDados(tamanhoM, draw, px = 256) {
  const t = texRepetida(tamanhoM, draw, px); t.colorSpace = THREE.NoColorSpace; return t;
}
const salpicos = (c, w, h, n, cores, rMin, rMax) => {
  for (let i = 0; i < n; i++) { c.fillStyle = cores[Math.floor(rnd() * cores.length)]; const r = rMin + rnd() * (rMax - rMin); c.beginPath(); c.ellipse(rnd() * w, rnd() * h, r, r * (0.5 + rnd() * 0.5), rnd() * 3, 0, 7); c.fill(); }
};
const TEX = {};
function prepararTexturas() {
  // vinil das salas (cinzento claro, salpicado, como nas fotografias)
  TEX.vinil = texRepetida(2.0, (c, w, h) => {
    c.fillStyle = '#92969b'; c.fillRect(0, 0, w, h);
    salpicos(c, w, h, 3200, ['rgba(70,80,88,.16)', 'rgba(255,255,255,.26)', 'rgba(120,132,140,.18)', 'rgba(40,48,56,.1)'], 1.2, 2.6);
    const g = c.createRadialGradient(w * .3, h * .4, 10, w * .5, h * .5, w * .8); g.addColorStop(0, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(0,0,0,.04)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  }, 1024);
  // vinil dos corredores: cinzento-azulado com pintas claras (fotografia do corredor)
  TEX.vinilCorr = texRepetida(1.6, (c, w, h) => {
    c.fillStyle = '#80858c'; c.fillRect(0, 0, w, h);
    salpicos(c, w, h, 2600, ['rgba(225,230,236,.26)', 'rgba(185,195,205,.22)', 'rgba(45,55,66,.14)', 'rgba(110,125,140,.2)'], 1.2, 2.6);
  }, 1024);
  TEX.vinilRug = texDados(1.6, (c, w, h) => { c.fillStyle = '#a8a8a8'; c.fillRect(0, 0, w, h); salpicos(c, w, h, 900, ['#d0d0d0', '#808080'], 1, 3); });
  TEX.terrazo = texRepetida(1.2, (c, w, h) => {
    c.fillStyle = '#d8d1c3'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const g = rnd(); c.fillStyle = g < .35 ? 'rgba(120,108,92,.32)' : g < .7 ? 'rgba(250,248,240,.38)' : 'rgba(150,160,158,.3)'; c.beginPath(); c.arc(rnd() * w, rnd() * h, 1 + rnd() * 3.5, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(140,130,115,.6)'; c.lineWidth = 3; c.strokeRect(0, 0, w / 2, h / 2); c.strokeRect(w / 2, 0, w / 2, h / 2); c.strokeRect(0, h / 2, w / 2, h / 2); c.strokeRect(w / 2, h / 2, w / 2, h / 2);
  });
  TEX.calcada = texRepetida(1.6, (c, w, h) => {
    c.fillStyle = '#a9a49a'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const v = 178 + Math.floor(rnd() * 28); c.fillStyle = `rgb(${v},${v - 4},${v - 12})`; c.fillRect(x * w / 4 + 3, y * h / 4 + 3, w / 4 - 6, h / 4 - 6);
    }
    for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(80,76,70,${rnd() * 0.14})`; c.fillRect(rnd() * w, rnd() * h, 2, 2); }
  });
  TEX.relva = texRepetida(4, (c, w, h) => {
    c.fillStyle = '#6f8f5f'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(${rnd() < .5 ? '90,120,60' : '60,80,45'},.25)`; c.beginPath(); c.arc(rnd() * w, rnd() * h, 20 + rnd() * 70, 0, 7); c.fill(); }
    for (let i = 0; i < 12000; i++) { c.strokeStyle = `rgba(${rnd() < .5 ? '55,85,40' : '160,190,115'},${0.08 + rnd() * 0.14})`; const x = rnd() * w, y = rnd() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rnd() - .5) * 4, y - 3 - rnd() * 5); c.stroke(); }
  });
  TEX.madeira = texRepetida(1.0, (c, w, h) => {
    c.fillStyle = '#cfae84'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 140; i++) { c.strokeStyle = `rgba(120,80,40,${0.05 + rnd() * 0.1})`; c.lineWidth = 1 + rnd() * 3; const y = rnd() * h; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(w * .3, y + (rnd() - .5) * 20, w * .7, y + (rnd() - .5) * 20, w, y); c.stroke(); }
  }, 512);
  // pintura das paredes: branco com ligeira irregularidade
  TEX.pintura = texRepetida(2.0, (c, w, h) => {
    c.fillStyle = '#f4f2ec'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${rnd() < .5 ? '255,255,255' : '190,190,185'},${0.05 + rnd() * 0.05})`; c.fillRect(rnd() * w, rnd() * h, 1, 1); }
  }, 256);
  // lambrim de painéis (1,2 m de largura) com junta vertical, como no corredor do CTE
  TEX.lambrim = texRepetida(1.2, (c, w, h) => {
    c.fillStyle = '#d4d1c7'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(${rnd() < .5 ? '255,255,255' : '150,145,135'},.04)`; c.fillRect(rnd() * w, 0, 4 + rnd() * 40, h); }
    c.fillStyle = '#9f9b91'; c.fillRect(0, 0, 3, h); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(3, 0, 1, h);
  }, 512);
  // teto acústico perfurado (placas de 0,6 m)
  TEX.teto = texRepetida(1.2, (c, w, h) => {
    c.fillStyle = '#f3f3f0'; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(70,72,74,.16)';   // perfuração suave: com contraste forte a grelha regular cintila (moiré)
    const p = w / 2, n = 18, e = p / n;
    for (let by = 0; by < 2; by++) for (let bx = 0; bx < 2; bx++) for (let j = 1; j < n; j++) for (let i = 1; i < n; i++) { c.beginPath(); c.arc(bx * p + i * e, by * p + j * e, 1.6, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(150,150,145,.6)'; c.fillRect(0, 0, w, 2); c.fillRect(0, h / 2 - 1, w, 2); c.fillRect(0, 0, 2, h); c.fillRect(w / 2 - 1, 0, 2, h);
  }, 512);
  TEX.construir = texRepetida(0.6, (c, w, h) => {
    c.fillStyle = '#e9e6e0'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(200,53,42,.22)'; c.lineWidth = 3;
    for (let i = -h; i < w; i += 96) { c.beginPath(); c.moveTo(i, h); c.lineTo(i + h, 0); c.stroke(); }
  }, 256);
  // porta de cacifo: lisa, com bordos ligeiramente sombreados
  TEX.cacifo = canvasTex(128, 256, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(0,0,0,.10)'; c.fillRect(0, 0, w, 3); c.fillRect(0, h - 3, w, 3); c.fillRect(0, 0, 3, h); c.fillRect(w - 3, 0, 3, h);
    const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.05)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  });
}
/* Material com coordenadas de textura no espaço do mundo (projeção pela face dominante).
   Serve para paredes e móveis em InstancedMesh: a textura mantém a escala em metros
   seja qual for o tamanho da caixa. */
function matMundo(opts, escala = 1, desvio = 0) {
  const m = new THREE.MeshStandardMaterial(opts);
  m.onBeforeCompile = sh => {
    sh.uniforms.uEscalaW = { value: escala }; sh.uniforms.uDesvioW = { value: desvio };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPosW; varying vec3 vNorW;')
      .replace('#include <project_vertex>', `#include <project_vertex>
  vec4 pW = vec4(transformed, 1.0); vec3 nW = objectNormal;
  #ifdef USE_INSTANCING
    pW = instanceMatrix * pW; nW = mat3(instanceMatrix) * nW;
  #endif
  vPosW = (modelMatrix * pW).xyz; vNorW = normalize(mat3(modelMatrix) * nW);`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vPosW; varying vec3 vNorW; uniform float uEscalaW; uniform float uDesvioW;')
      .replace('#include <map_fragment>', `#ifdef USE_MAP
  vec3 aN = abs(vNorW);
  vec2 uvW = aN.y > max(aN.x, aN.z) ? vPosW.xz : (aN.x > aN.z ? vec2(vPosW.z, vPosW.y - uDesvioW) : vec2(vPosW.x, vPosW.y - uDesvioW));
  diffuseColor *= texture2D(map, uvW / uEscalaW);
#endif`);
  };
  m.customProgramCacheKey = () => 'mundo' + escala + '_' + desvio;
  return m;
}
function planoUV(w, d) {
  const g = new THREE.PlaneGeometry(w, d);
  return g;
}
function escalarUV(g, sx, sy) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * sx, uv.getY(i) * sy); uv.needsUpdate = true; return g; }

/* ---------- miniatura da página do aluno ---------- */
const IMG_CACHE = {};
Object.keys(IMGS).forEach(k => { const im = new Image(); im.src = IMGS[k]; IMG_CACHE[k] = im; });
function desenharPagina(ctx, W, H, snap, crop, opts = {}) {
  ctx.fillStyle = opts.fundo || '#ffffff'; ctx.fillRect(0, 0, W, H);
  if (!snap) {
    ctx.fillStyle = '#7d8b90'; ctx.font = `600 ${Math.round(H * 0.07)}px ${FONT}`; ctx.textAlign = 'center';
    ctx.fillText(opts.vazio || 'À espera do teu código…', W / 2, H / 2); ctx.textAlign = 'left'; return;
  }
  const c = crop || { x: 0, y: 0, w: snap.w, h: Math.min(snap.h, snap.w * H / W) };
  const s = Math.min(W / c.w, H / c.h), ox = (W - c.w * s) / 2, oy = (H - c.h * s) / 2;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  const bodyBg = snap.bodyBg && !/rgba\(0, 0, 0, 0\)|transparent/.test(snap.bodyBg) ? snap.bodyBg : '#ffffff';
  ctx.fillStyle = bodyBg; ctx.fillRect(ox, oy, c.w * s, c.h * s);
  ctx.translate(ox, oy); ctx.scale(s, s); ctx.translate(-c.x, -c.y);
  const visivel = e => e.x + e.w > c.x && e.x < c.x + c.w && e.y + e.h > c.y && e.y < c.y + c.h;
  snap.els.forEach(e => {
    if (!visivel(e)) return;
    const r = Math.min(e.br, e.w / 2, e.h / 2);
    const path = () => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(e.x, e.y, e.w, e.h, r); else ctx.rect(e.x, e.y, e.w, e.h); };
    if (e.bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(e.bg)) { ctx.fillStyle = e.bg; path(); ctx.fill(); }
    if (e.t === 'img') { const im = IMG_CACHE[e.src] || IMG_CACHE['imagem.svg']; if (im && im.complete) { try { ctx.drawImage(im, e.x, e.y, e.w, e.h); } catch (_) {} } }
    if (/^(input|select|textarea)$/.test(e.t) && (!e.bg || /rgba\(0, 0, 0, 0\)/.test(e.bg))) { ctx.fillStyle = '#ffffff'; path(); ctx.fill(); ctx.strokeStyle = '#8a969a'; ctx.lineWidth = 1; path(); ctx.stroke(); }
    if (e.bw > 0 && e.bc && !/rgba\(0, 0, 0, 0\)/.test(e.bc)) { ctx.strokeStyle = e.bc; ctx.lineWidth = e.bw; path(); ctx.stroke(); }
  });
  snap.els.forEach(e => {
    if (!e.tx || !visivel(e)) return;
    ctx.fillStyle = e.fg || '#1b2526';
    ctx.font = `${+e.fw >= 600 ? 700 : 400} ${e.fs}px ${FONT}`;
    ctx.textBaseline = 'top';
    const pad = /^(input|select|textarea|button)$/.test(e.t) ? 6 : 0;
    const x = e.ta === 'center' ? e.x + e.w / 2 : e.x + pad;
    ctx.textAlign = e.ta === 'center' ? 'center' : 'left';
    const lines = Math.max(1, Math.floor(e.h / (e.fs * 1.3)));
    wrapText(ctx, e.tx, x, e.y + Math.max(0, Math.min(pad, (e.h - e.fs) / 2)), Math.max(20, e.w - pad * 2), e.fs * 1.35, lines);
    ctx.textAlign = 'left';
  });
  ctx.restore();
}

/* ---------- humanoide (aluno com camisola de capuz, calças de ganga, sapatilhas e mochila) ---------- */
/* texturas de tecido: desenhadas em tons claros para a cor do material as tingir */
function texTecido(tipo) {
  const T = texTecido.cache || (texTecido.cache = {});
  if (T[tipo]) return T[tipo];
  let t;
  if (tipo === 'malha') t = canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(0,0,0,${0.015 + ((x * 7 + y * 13) % 11) / 700})`; c.fillRect(x + (y % 4 ? 0 : 1), y, 1, 1); }
    for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(255,255,255,${rnd() * 0.12})`; c.fillRect(rnd() * w, rnd() * h, 2, 1); }
  });
  else if (tipo === 'ganga') t = canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#3a5274'; c.fillRect(0, 0, w, h);
    for (let i = -h; i < w; i += 1.5) { c.strokeStyle = `rgba(${rnd() < .5 ? '150,175,205' : '20,32,52'},${0.08 + rnd() * 0.1})`; c.lineWidth = 1; c.beginPath(); c.moveTo(i, h); c.lineTo(i + h, 0); c.stroke(); }
    for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(210,225,240,${rnd() * 0.12})`; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1); }
    // costura dupla (cor de cobre) ao longo da perna
    c.strokeStyle = 'rgba(196,138,70,.8)'; c.setLineDash([5, 4]); c.lineWidth = 1.5; [w * 0.49, w * 0.51].forEach(x => { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }); c.setLineDash([]);
  });
  else if (tipo === 'sapatilha') t = canvasTex(256, 128, (c, w, h) => {
    c.fillStyle = '#f4f4f1'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#d9dcde'; c.fillRect(0, h * 0.72, w, h * 0.28);
    c.strokeStyle = '#b9bdc0'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, h * 0.72); c.lineTo(w, h * 0.72); c.stroke();
    c.fillStyle = '#1f3d50'; c.beginPath(); c.moveTo(w * 0.15, h * 0.62); c.quadraticCurveTo(w * 0.5, h * 0.25, w * 0.85, h * 0.55); c.lineTo(w * 0.8, h * 0.64); c.quadraticCurveTo(w * 0.5, h * 0.38, w * 0.2, h * 0.68); c.fill();
    for (let i = 0; i < 6; i++) { c.fillStyle = '#c9ccce'; c.fillRect(w * 0.42 + i * 6, h * 0.12, 3, h * 0.25); }
  });
  else if (tipo === 'rosto') t = canvasTex(1024, 512, (c, w, h) => {
    // decalque do rosto numa esfera: frente (+z) em u = 0,25; 1 rad ≈ w/2π px na horizontal e h/π px na vertical
    c.clearRect(0, 0, w, h);
    const kx = w / (2 * Math.PI), ky = h / Math.PI, X = a => w * 0.25 + a * kx, Y = th => th * ky;
    const olho = s => {
      const ex = X(s * 0.36), ey = Y(Math.PI / 2 - 0.12);
      // sombra da órbita
      let g = c.createRadialGradient(ex, ey, 2, ex, ey, 34); g.addColorStop(0, 'rgba(90,50,40,.18)'); g.addColorStop(1, 'rgba(90,50,40,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(ex, ey, 36, 26, 0, 0, 7); c.fill();
      c.fillStyle = '#f7f4ef'; c.beginPath(); c.ellipse(ex, ey, 20, 10.5, 0, 0, 7); c.fill();
      c.save(); c.beginPath(); c.ellipse(ex, ey, 20, 10.5, 0, 0, 7); c.clip();
      g = c.createRadialGradient(ex, ey, 1, ex, ey, 10); g.addColorStop(0, '#3b2414'); g.addColorStop(0.55, '#6b4423'); g.addColorStop(1, '#2a180c'); c.fillStyle = g; c.beginPath(); c.arc(ex, ey, 9.5, 0, 7); c.fill();
      c.fillStyle = '#0c0705'; c.beginPath(); c.arc(ex, ey, 4.2, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(ex - 3, ey - 3.5, 2.2, 0, 7); c.fill();
      c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(ex - 22, ey - 12, 44, 5);
      c.restore();
      // pálpebra e pestanas
      c.strokeStyle = '#2a1a12'; c.lineWidth = 3; c.beginPath(); c.ellipse(ex, ey + 1, 21, 11.5, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      c.strokeStyle = 'rgba(120,70,50,.35)'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(ex, ey - 2, 21, 14, 0, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
      // sobrancelha
      c.strokeStyle = '#3a2618'; c.lineCap = 'round';
      for (let i = 0; i < 14; i++) { const t = i / 13, bx = ex - 22 * s + t * 44 * s, by = ey - 27 - Math.sin(t * Math.PI) * 5 + (s > 0 ? t : 1 - t) * 2; c.lineWidth = 4.5 - Math.abs(t - 0.35) * 3; c.beginPath(); c.moveTo(bx, by + 2); c.lineTo(bx + 3 * s, by - 2); c.stroke(); }
    };
    olho(-1); olho(1);
    // nariz: sombras laterais e narinas
    const nx = X(0), ny = Y(Math.PI / 2 + 0.24);
    let g = c.createLinearGradient(nx - 16, 0, nx + 16, 0); g.addColorStop(0, 'rgba(110,60,40,.18)'); g.addColorStop(0.45, 'rgba(110,60,40,0)'); g.addColorStop(0.55, 'rgba(110,60,40,0)'); g.addColorStop(1, 'rgba(110,60,40,.12)');
    c.fillStyle = g; c.fillRect(nx - 16, ny - 46, 32, 46);
    c.fillStyle = 'rgba(70,35,25,.45)'; [-1, 1].forEach(s => { c.beginPath(); c.ellipse(nx + s * 7, ny + 2, 4, 2.5, s * 0.3, 0, 7); c.fill(); });
    // boca
    const bx = X(0), by = Y(Math.PI / 2 + 0.5);
    c.fillStyle = '#b5645a'; c.beginPath(); c.moveTo(bx - 22, by); c.quadraticCurveTo(bx - 8, by - 7, bx, by - 3); c.quadraticCurveTo(bx + 8, by - 7, bx + 22, by); c.quadraticCurveTo(bx, by + 2, bx - 22, by); c.fill();
    c.fillStyle = '#c4746a'; c.beginPath(); c.moveTo(bx - 20, by + 1); c.quadraticCurveTo(bx, by + 13, bx + 20, by + 1); c.quadraticCurveTo(bx, by + 4, bx - 20, by + 1); c.fill();
    c.strokeStyle = 'rgba(80,30,25,.7)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(bx - 22, by + 0.5); c.quadraticCurveTo(bx, by + 3, bx + 22, by + 0.5); c.stroke();
    // bochechas
    [-1, 1].forEach(s => { const g2 = c.createRadialGradient(X(s * 0.5), Y(Math.PI / 2 + 0.2), 2, X(s * 0.5), Y(Math.PI / 2 + 0.2), 40); g2.addColorStop(0, 'rgba(220,110,100,.16)'); g2.addColorStop(1, 'rgba(220,110,100,0)'); c.fillStyle = g2; c.fillRect(X(s * 0.5) - 40, Y(Math.PI / 2 + 0.2) - 40, 80, 80); });
  });
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  T[tipo] = t; return t;
}
function criarAluno(av) {
  const g = new THREE.Group();
  const mat = (c, r = 0.75, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r }, extra));
  const pele = new THREE.MeshPhysicalMaterial({ color: av.pele, roughness: 0.5, sheen: 0.25, sheenColor: new THREE.Color('#ffd6c8'), sheenRoughness: 0.6 });
  const camisola = mat(av.camisola, 0.92, { map: texTecido('malha') });
  const calcas = mat('#ffffff', 0.9, { map: texTecido('ganga') });
  const sapatos = mat('#ffffff', 0.6, { map: texTecido('sapatilha') }), sola = mat('#e3e5e6', 0.7), solaEsc = mat('#3a3d40', 0.8);
  const cabelo = mat(av.cabelo, 0.55), mochila = mat('#1f3d50', 0.72), alca = mat('#16242e', 0.8), branco = mat('#ffffff', 0.4), metal = mat('#b8bec2', 0.3, { metalness: 0.9 });
  const punho = camisola, cinto = mat('#2b211a', 0.5), unha = mat('#e9c3b3', 0.4);
  const M = (geo, m, x = 0, y = 0, z = 0, pai = g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); pai.add(o); return o; };
  const lathe = (pts, seg = 24) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  const parts = {};
  // pernas: anca → joelho → pé (calças de ganga, sapatilhas brancas)
  const perna = lado => {
    const anca = new THREE.Group(); anca.position.set(0.092 * lado, 0.9, 0); g.add(anca);
    M(lathe([[0.001, -0.44], [0.066, -0.43], [0.072, -0.3], [0.082, -0.1], [0.088, 0.02], [0.001, 0.04]]), calcas, 0, 0, 0, anca);
    const joelho = new THREE.Group(); joelho.position.y = -0.43; anca.add(joelho);
    M(new THREE.SphereGeometry(0.066, 14, 10), calcas, 0, 0, 0.005, joelho);
    M(lathe([[0.001, -0.4], [0.062, -0.39], [0.06, -0.3], [0.064, -0.12], [0.066, 0.0], [0.001, 0.02]]), calcas, 0, 0, 0, joelho);
    // bainha dobrada
    M(new THREE.CylinderGeometry(0.066, 0.066, 0.03, 16), calcas, 0, -0.37, 0, joelho);
    const pe = new THREE.Group(); pe.position.y = -0.41; joelho.add(pe);
    M(new THREE.CylinderGeometry(0.045, 0.05, 0.06, 12), branco, 0, 0.005, 0, pe);   // meia
    const corpo = M(new THREE.CapsuleGeometry(0.055, 0.16, 6, 14), sapatos, 0, -0.025, 0.045, pe); corpo.rotation.x = Math.PI / 2; corpo.scale.set(1.08, 1, 0.78);
    const bico = M(new THREE.SphereGeometry(0.056, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), sola, 0, -0.05, 0.13, pe); bico.rotation.x = Math.PI / 2; bico.scale.set(1.05, 0.6, 0.55);
    M(new THREE.RoundedBoxGeometry(0.12, 0.028, 0.285, 2, 0.012), sola, 0, -0.062, 0.045, pe);
    M(new THREE.BoxGeometry(0.115, 0.008, 0.27), solaEsc, 0, -0.077, 0.045, pe);
    anca.userData.joelho = joelho; anca.userData.pe = pe; return anca;
  };
  // braços: ombro → cotovelo → mão com dedos
  const mao = (pai, lado) => {
    const m = new THREE.Group(); m.position.set(0, -0.255, 0.005); pai.add(m);
    M(new THREE.RoundedBoxGeometry(0.07, 0.075, 0.03, 3, 0.013), pele, 0, -0.035, 0, m);
    [[-0.024, 0.05], [-0.008, 0.056], [0.008, 0.054], [0.024, 0.046]].forEach(([x, l]) => {
      const d = M(new THREE.CapsuleGeometry(0.0085, l - 0.017, 3, 8), pele, x, -0.072 - l / 2, 0.004, m); d.rotation.x = 0.25;
      M(new THREE.SphereGeometry(0.006, 6, 4), unha, x, -0.07 - l + 0.004, 0.017, m);
    });
    const pol = M(new THREE.CapsuleGeometry(0.0095, 0.032, 3, 8), pele, -0.036 * lado * -1, -0.04, 0.016, m); pol.rotation.set(0.5, 0, 0.6 * lado);
    m.rotation.y = lado * Math.PI * 0.45; m.rotation.x = 0.08;
    return m;
  };
  const braco = lado => {
    const ombro = new THREE.Group(); ombro.position.set(0.19 * lado, 1.37, 0); g.add(ombro);
    const del = M(new THREE.SphereGeometry(0.054, 16, 12), camisola, 0, -0.02, 0, ombro); del.scale.set(1, 1, 0.95);
    M(new THREE.CapsuleGeometry(0.052, 0.22, 6, 14), camisola, 0, -0.145, 0, ombro);
    const cot = new THREE.Group(); cot.position.y = -0.29; ombro.add(cot);
    M(new THREE.CapsuleGeometry(0.047, 0.17, 6, 14), camisola, 0, -0.1, 0, cot);
    // punho canelado
    const pu = M(new THREE.CylinderGeometry(0.043, 0.047, 0.045, 14), punho, 0, -0.225, 0, cot); pu.scale.z = 0.92;
    M(new THREE.CylinderGeometry(0.03, 0.033, 0.04, 12), pele, 0, -0.245, 0.003, cot);
    mao(cot, lado);
    ombro.rotation.z = 0.09 * lado; ombro.userData.cot = cot; return ombro;
  };
  parts.pe = perna(-1); parts.pd = perna(1); parts.be = braco(-1); parts.bd = braco(1);
  // tronco: camisola de capuz (perfil torneado, achatado na profundidade)
  const tronco = new THREE.Group(); tronco.position.y = 1.15; g.add(tronco); parts.tronco = tronco;
  const peito = M(lathe([[0.001, -0.25], [0.166, -0.245], [0.172, -0.19], [0.166, -0.1], [0.168, 0.0], [0.182, 0.1], [0.19, 0.17], [0.172, 0.22], [0.12, 0.26], [0.065, 0.285], [0.001, 0.29]], 28), camisola, 0, 0, 0, tronco);
  peito.scale.set(1.08, 1, 0.66);
  // cós canelado, bolso canguru, cordões e capuz
  const cos = M(new THREE.CylinderGeometry(0.178, 0.176, 0.06, 28), punho, 0, -0.225, 0, tronco); cos.scale.set(1.08, 1, 0.68);
  const bolso = M(new THREE.RoundedBoxGeometry(0.2, 0.1, 0.02, 2, 0.008), camisola, 0, -0.14, 0.112, tronco); bolso.rotation.x = -0.08;
  M(new THREE.BoxGeometry(0.17, 0.004, 0.004), mat('#000000', 0.9, { transparent: true, opacity: 0.25 }), 0, -0.092, 0.124, tronco);
  [-1, 1].forEach(s => { M(new THREE.CylinderGeometry(0.004, 0.004, 0.17, 6), branco, s * 0.035, 0.15, 0.125, tronco).rotation.x = -0.12; M(new THREE.CylinderGeometry(0.0055, 0.0055, 0.016, 6), metal, s * 0.035, 0.06, 0.135, tronco); });
  const capuz = M(new THREE.SphereGeometry(0.11, 20, 14), camisola, 0, 0.215, -0.085, tronco); capuz.scale.set(1.15, 0.75, 0.5); capuz.rotation.x = -0.35;
  const gola = M(new THREE.TorusGeometry(0.07, 0.022, 10, 24), camisola, 0, 0.28, -0.01, tronco); gola.rotation.x = Math.PI / 2 - 0.15; gola.scale.set(1.1, 1, 1);
  // anca, cinto
  const ancas = M(lathe([[0.001, -0.08], [0.14, -0.075], [0.155, 0.0], [0.15, 0.06], [0.001, 0.065]], 24), calcas, 0, 0.92, 0); ancas.scale.set(1.12, 1, 0.74);
  const ci = M(new THREE.CylinderGeometry(0.157, 0.157, 0.03, 24), cinto, 0, 0.965, 0); ci.scale.set(1.12, 1, 0.76);
  M(new THREE.BoxGeometry(0.04, 0.028, 0.01), metal, 0, 0.965, 0.122);
  // pescoço e cabeça
  M(new THREE.CylinderGeometry(0.048, 0.056, 0.1, 14), pele, 0, 1.47, 0.005);
  const cab = new THREE.Group(); cab.position.y = 1.6; g.add(cab); parts.cab = cab;
  const cranio = M(new THREE.SphereGeometry(0.118, 40, 30), pele, 0, 0.008, -0.004, cab); cranio.scale.set(0.9, 1.12, 1.0);
  // maxilar: achata a parte de baixo do crânio para desenhar o queixo
  { const pos = cranio.geometry.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i), z = pos.getZ(i); if (y < -0.03) { const k = Math.min(1, (-0.03 - y) / 0.09); pos.setX(i, pos.getX(i) * (1 - 0.34 * k)); if (z < 0) pos.setZ(i, z * (1 - 0.35 * k)); } } cranio.geometry.computeVertexNormals(); }
    const nariz = M(new THREE.SphereGeometry(0.013, 16, 12), pele, 0, -0.014, 0.111, cab); nariz.scale.set(0.75, 1.5, 0.85); nariz.rotation.x = -0.3;
  [-1, 1].forEach(s => {
    const orelha = M(new THREE.TorusGeometry(0.018, 0.008, 8, 14), pele, s * 0.111, -0.002, -0.005, cab); orelha.rotation.y = s * Math.PI / 2; orelha.scale.set(0.9, 1.4, 1);
    M(new THREE.SphereGeometry(0.016, 8, 8), pele, s * 0.109, -0.004, -0.006, cab).scale.set(0.5, 1.2, 0.9);
    // olhos ligeiramente encovados
    const o = M(new THREE.SphereGeometry(0.018, 14, 10), branco, s * 0.041, 0.012, 0.094, cab); o.scale.z = 0.6; o.visible = false;
  });
  // rosto pintado (olhos, sobrancelhas, nariz, boca) num decalque à volta da frente do crânio
  const rosto = new THREE.Mesh(new THREE.SphereGeometry(0.1185, 64, 40),
    new THREE.MeshStandardMaterial({ map: texTecido('rosto'), transparent: true, roughness: 0.45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  rosto.position.set(0, 0.008, -0.004); rosto.scale.set(0.905, 1.125, 1.005); cab.add(rosto);
  // cabelo: calote e madeixas
  const cb = M(new THREE.SphereGeometry(0.127, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.55), cabelo, 0, 0.02, -0.012, cab); cb.rotation.x = -0.3; cb.scale.set(0.96, 1.08, 1.04);
  const madeixa = (x, y, z, sx, sy, sz, rx, ry, rz) => { const m = M(new THREE.SphereGeometry(0.05, 12, 8), cabelo, x, y, z, cab); m.scale.set(sx, sy, sz); m.rotation.set(rx, ry, rz); };
  for (let i = 0; i < 9; i++) { const a = -0.9 + i * 0.225; madeixa(Math.sin(a) * 0.08, 0.09 + Math.cos(a * 1.3) * 0.008, 0.06 + Math.cos(a) * 0.025, 0.7, 0.32, 1.1, -0.7, a * 0.6, a * 0.4); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; madeixa(Math.sin(a) * 0.07, 0.078, Math.cos(a) * 0.06 - 0.012, 0.85, 0.26, 0.85, Math.cos(a) * 0.35, a, Math.sin(a) * 0.35); }
  [-1, 1].forEach(s => { madeixa(s * 0.105, 0.035, -0.01, 0.35, 0.95, 1.2, 0, 0, s * 0.1); madeixa(s * 0.08, 0.02, -0.07, 0.6, 1.0, 0.8, 0.3, 0, 0); });
  madeixa(0, -0.01, -0.105, 1.5, 1.0, 0.6, 0.2, 0, 0);
  // mochila: corpo arredondado, bolso, fecho, alças por cima dos ombros
  const mo = M(new THREE.RoundedBoxGeometry(0.29, 0.38, 0.14, 4, 0.05), mochila, 0, 1.17, -0.2);
  M(new THREE.RoundedBoxGeometry(0.22, 0.16, 0.05, 3, 0.02), mochila, 0, 1.08, -0.285);
  M(new THREE.BoxGeometry(0.2, 0.006, 0.006), metal, 0, 1.165, -0.31);
  M(new THREE.BoxGeometry(0.012, 0.03, 0.006), metal, 0.08, 1.15, -0.312);
  M(new THREE.TorusGeometry(0.03, 0.007, 6, 12, Math.PI), alca, 0, 1.36, -0.2);
  [-1, 1].forEach(s => {
    const curva = new THREE.CatmullRomCurve3([[0.07, 1.3, -0.15], [0.1, 1.42, -0.07], [0.115, 1.4, 0.05], [0.13, 1.26, 0.1], [0.14, 1.06, 0.07], [0.12, 0.99, -0.12]].map(([x, y, z]) => new THREE.Vector3(x * s, y, z)));
    const a = M(new THREE.TubeGeometry(curva, 24, 0.012, 6), alca); a.scale.z = 1; a.geometry.computeVertexNormals();
    M(new THREE.BoxGeometry(0.03, 0.012, 0.008), metal, 0.14 * s, 1.08, 0.08);
  });
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.075), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  mark.rotation.set(0, Math.PI, Math.PI / 4); mark.position.set(0, 1.09, -0.312); g.add(mark);
  // sombra de contacto suave
  const somb = canvasTex(64, 64, (c, w, h) => { const gr = c.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(0,0,0,.42)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  const disco = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.72), new THREE.MeshBasicMaterial({ map: somb, transparent: true, depthWrite: false }));
  disco.rotation.x = -Math.PI / 2; disco.position.y = 0.012; disco.renderOrder = 1; disco.name = 'sombra'; g.add(disco);
  g.traverse(o => { if (o.isMesh && o !== disco && o !== rosto && o !== mark) o.castShadow = true; });
  g.userData.parts = parts; g.userData.mats = { pele, camisola, cabelo };
  return g;
}
function animarAluno(g, fase, amp, t) {
  const md = g.userData.modelo;
  if (md) {   // modelo 3D animado: mistura parado / andar / correr consoante a velocidade
    const dt = md.t == null ? 0 : Math.min(0.1, Math.max(0, t - md.t)); md.t = t;
    const v = (typeof Mundo !== 'undefined' && Mundo.vel) || 0;
    const anda = Math.min(1, v / 0.6), corre = Math.min(1, Math.max(0, (v - 1.9) / 1.2)), A = md.acoes;
    if (A.Idle) A.Idle.setEffectiveWeight(1 - anda);
    if (A.Walk) { A.Walk.setEffectiveWeight(anda * (1 - corre)); A.Walk.timeScale = Math.min(1.9, Math.max(0.6, v / md.vAnda)); }
    if (A.Run) { A.Run.setEffectiveWeight(anda * corre); A.Run.timeScale = Math.min(1.4, Math.max(0.75, v / md.vCorre)); }
    md.mixer.update(dt);
    return;
  }
  const p = g.userData.parts;
  const s = Math.sin(fase), a = 0.6 * amp;
  p.pe.rotation.x = s * a; p.pd.rotation.x = -s * a;
  // o joelho dobra quando a perna vem para a frente
  p.pe.userData.joelho.rotation.x = Math.max(0, -Math.cos(fase)) * 0.9 * amp + 0.05;
  p.pd.userData.joelho.rotation.x = Math.max(0, Math.cos(fase)) * 0.9 * amp + 0.05;
  p.pe.userData.pe.rotation.x = -p.pe.rotation.x * 0.4; p.pd.userData.pe.rotation.x = -p.pd.rotation.x * 0.4;
  p.be.rotation.x = -s * a * 0.85; p.bd.rotation.x = s * a * 0.85;
  p.be.userData.cot.rotation.x = -0.25 - amp * 0.35 - Math.max(0, s) * 0.3 * amp;
  p.bd.userData.cot.rotation.x = -0.25 - amp * 0.35 - Math.max(0, -s) * 0.3 * amp;
  const resp = Math.sin(t * 1.8) * 0.006 * (1 - amp), sobe = Math.abs(Math.cos(fase)) * 0.035 * amp;
  p.tronco.position.y = 1.15 + sobe + resp; p.tronco.rotation.y = s * 0.08 * amp; p.tronco.rotation.x = 0.06 * amp;
  p.cab.position.y = 1.6 + sobe + resp; p.cab.rotation.y = -s * 0.04 * amp; p.cab.rotation.z = Math.sin(t * 0.7) * 0.02 * (1 - amp);
}

/* ---------- modelo 3D do aluno (glTF convertido da Microsoft Rocketbox, MIT) ---------- */
const MODELOS = typeof MODELOS_ALUNO !== 'undefined' ? MODELOS_ALUNO : {};
function dataUriParaBuffer(u) {
  const s = atob(u.slice(u.indexOf(',') + 1)), b = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  return b.buffer;
}
function prepararModeloAluno(gltf, sombra) {
  const raiz = gltf.scene, cx = new THREE.Group();
  raiz.updateMatrixWorld(true);
  // os avatares são adultos: a 95% ficam com altura de aluno do secundário (cerca de 1,62 a 1,74 m)
  const caixa = new THREE.Box3().setFromObject(raiz), esc = 0.95;
  raiz.scale.setScalar(esc); raiz.position.y = -caixa.min.y * esc;
  raiz.traverse(o => {
    if (!o.isMesh) return;
    [].concat(o.material).forEach(m => {
      m.envMapIntensity = 0.6;
      if (m.name === 'opacity') { m.alphaTest = 0.4; m.side = THREE.DoubleSide; m.transparent = false; }   // cabelo e pestanas
      if (m.map) m.map.anisotropy = 4;
    });
    o.castShadow = true; o.receiveShadow = false; o.frustumCulled = false;
  });
  cx.add(raiz); if (sombra) cx.add(sombra.clone());
  const mixer = new THREE.AnimationMixer(raiz), acoes = {};
  ['Idle', 'Walk', 'Run'].forEach(n => {
    const c = gltf.animations.find(a => a.name === n); if (!c) return;
    const a = mixer.clipAction(c); a.play(); a.setEffectiveWeight(n === 'Idle' ? 1 : 0); acoes[n] = a;
  });
  if (!acoes.Idle || !acoes.Walk) throw new Error('animações em falta no modelo');
  mixer.update(0);
  // velocidades naturais das animações (m/s), para os passos acompanharem o chão
  return { cx, mats: {}, mixer, acoes, t: null, vAnda: 1.1 * esc, vCorre: 2.8 * esc };
}

/* ---------- lotes de geometria repetida (InstancedMesh) ---------- */
function Lote(scene) {
  const grupos = new Map(), o = new THREE.Object3D();
  const geo = Lote.geo || (Lote.geo = {
    box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 20), cyl6: new THREE.CylinderGeometry(0.5, 0.5, 1, 6),
    rbox: new THREE.RoundedBoxGeometry(1, 1, 1, 2, 0.12)
  });
  const add = (g, mat, x, y, z, sx, sy, sz, ry = 0, rx = 0, rz = 0) => {
    const key = g + '|' + mat.uuid;
    if (!grupos.has(key)) grupos.set(key, { g, mat, m: [] });
    o.position.set(x, y, z); o.rotation.set(rx, ry, rz, 'YXZ'); o.scale.set(sx, sy, sz); o.updateMatrix();
    grupos.get(key).m.push(o.matrix.clone());
  };
  return {
    box: (mat, x, y, z, sx, sy, sz, ry, rx, rz) => add('box', mat, x, y, z, sx, sy, sz, ry, rx, rz),
    rbox: (mat, x, y, z, sx, sy, sz, ry, rx, rz) => add('rbox', mat, x, y, z, sx, sy, sz, ry, rx, rz),
    cyl: (mat, x, y, z, r, h, seis, rx = 0, ry = 0) => add(seis ? 'cyl6' : 'cyl', mat, x, y, z, r * 2, h, r * 2, ry, rx),
    fechar(sombra = true) {
      const out = [];
      grupos.forEach(({ g, mat, m }) => {
        const im = new THREE.InstancedMesh(geo[g], mat, m.length);
        m.forEach((mx, i) => im.setMatrixAt(i, mx));
        im.instanceMatrix.needsUpdate = true; im.castShadow = sombra; im.receiveShadow = true;
        im.computeBoundingSphere();
        scene.add(im); out.push(im);
      });
      return out;
    }
  };
}

/* =========================================================
   Mundo
   ========================================================= */
const Mundo = {
  pronto: false, pausa: true, qualidade: 'normal',
  keys: {}, joy: { x: 0, y: 0 }, camYaw: 0, camPitch: 0.14, camDist: 3.2, primeira: false, modoCam: 'atras',
  pos: { x: PLANTA.inicio.x, z: PLANTA.inicio.y }, yaw: 0, vel: 0, fase: 0, t: 0,
  salas: {}, folhas: {}, interativos: [], foco: null, vista: null, faixa: 0, ecrasMonitor: [], pisos: {}, caminho: null,

  init(canvas, opts) {
    this.canvas = canvas;
    this.qualidade = opts.qualidade || 'normal';
    let r;
    try { r = new THREE.WebGLRenderer({ canvas, antialias: this.qualidade !== 'baixa', powerPreference: 'high-performance' }); }
    catch (e) { return false; }
    this.r = r;
    // tons neutros: as cores dos materiais (fotografias) aparecem sem desvio de matiz
    r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.0;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.shadowMap.type = THREE.PCFShadowMap;
    const sc = this.scene = new THREE.Scene();
    sc.fog = new THREE.Fog('#dde6ec', 45, 110);
    this.cam = new THREE.PerspectiveCamera(58, 1, 0.1, 160);
    this.hemi = new THREE.HemisphereLight('#f6f9ff', '#9aa29c', 0.9); sc.add(this.hemi);
    const sol = this.sol = new THREE.DirectionalLight('#fff1dc', 2.6);
    sol.position.set(-6, 22, -12); sol.target.position.set(11, 0, 9); sc.add(sol, sol.target);
    Object.assign(sol.shadow.camera, { left: -17, right: 17, top: 19, bottom: -19, near: 1, far: 60 });
    sol.shadow.bias = -0.0005; sol.shadow.normalBias = 0.025; sol.shadow.radius = 3;
    sol.shadow.camera.updateProjectionMatrix();
    this.ambiente();
    prepararTexturas();
    this.construir();
    // o aluno é um contentor: boneco procedimental (reserva) + modelo 3D animado quando carrega
    this.boneco = criarAluno(opts.avatar);
    this.aluno = new THREE.Group(); this.aluno.add(this.boneco);
    this.aluno.userData = { parts: this.boneco.userData.parts, mats: this.boneco.userData.mats, modelo: null };
    sc.add(this.aluno);
    this.trocarModelo(opts.avatar.modelo || 'rapaz');
    this.marcador();
    this.setQualidade(this.qualidade);
    this.ligarEventos();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.pronto = true;
    this.ultimo = performance.now();
    requestAnimationFrame(t => this.loop(t));
    return true;
  },

  ambiente() {
    // céu em gradiente com sol difuso
    const ceu = canvasTex(4, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5f8fbf'); g.addColorStop(0.3, '#9dbfdc'); g.addColorStop(0.49, '#dfe9ef'); g.addColorStop(0.5, '#e4e8e4'); g.addColorStop(1, '#b9c2b8'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(150, 32, 16), new THREE.MeshBasicMaterial({ map: ceu, side: THREE.BackSide, fog: false, depthWrite: false }));
    dome.position.set(11, 0, 8); this.scene.add(dome);
    // mapa de ambiente (sala neutra iluminada, do three.js) para reflexos e luz difusa nos interiores
    try {
      const pm = new THREE.PMREMGenerator(this.r);
      this.envMap = pm.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
      pm.dispose();
    } catch (e) { this.envMap = null; }
  },

  mat(cor, opts = {}) {
    return new THREE.MeshStandardMaterial(Object.assign({ color: cor, roughness: 0.8, metalness: 0 }, opts));
  },

  construir() {
    const sc = this.scene, H = PLANTA.peDireito, M = this.M = {};
    M.parede = matMundo({ color: '#ffffff', map: TEX.pintura, roughness: 0.93 }, 2.0);
    M.paredeTopo = this.mat('#4c575b', { roughness: 0.9 });
    M.lambrim = matMundo({ color: '#ffffff', map: TEX.lambrim, roughness: 0.6 }, 1.2);
    M.rodape = this.mat('#7d868c', { roughness: 0.55 });
    M.caixilho = this.mat('#d9dcdc', { roughness: 0.4, metalness: 0.3 });
    M.aro = this.mat('#e4e6e4', { roughness: 0.45 });
    M.vidro = new THREE.MeshPhysicalMaterial({ color: '#cfe3ea', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.22, envMapIntensity: 1.2, depthWrite: false, side: THREE.DoubleSide });
    M.peitoril = this.mat('#e6e6e2', { roughness: 0.4 });
    M.nucleo = this.mat('#7f898c', { roughness: 0.9 });
    // pavimentos: vinil cinzento-azulado (corredores) e vinil cinzento claro (salas)
    const piso = (r, tex, y, cor, extra = {}) => {
      const w = r[2] - r[0], d = r[3] - r[1];
      const g = escalarUV(planoUV(w, d), w / tex.userData.tam, d / tex.userData.tam);
      const m = new THREE.Mesh(g, this.mat(cor || '#ffffff', Object.assign({ map: tex, roughness: 0.78, envMapIntensity: 0.3 }, extra)));
      m.rotation.x = -Math.PI / 2; m.position.set((r[0] + r[2]) / 2, y, (r[1] + r[3]) / 2); m.receiveShadow = true; sc.add(m); return m;
    };
    const relva = new THREE.Mesh(escalarUV(new THREE.PlaneGeometry(120, 120), 30, 30), this.mat('#ffffff', { map: TEX.relva, roughness: 1 }));
    relva.rotation.x = -Math.PI / 2; relva.position.set(11, -0.03, 8); relva.receiveShadow = true; sc.add(relva);
    PLANTA.exterior.forEach(r => piso(r, TEX.calcada, -0.01, '#ffffff', { roughness: 0.9 }));
    if (PLANTA.rampa) piso(PLANTA.rampa, TEX.calcada, -0.005, '#d9d4c9', { roughness: 0.9 });
    PLANTA.volumes.forEach(r => piso(r, TEX.vinilCorr, -0.006, '#8c9396'));
    PLANTA.espacos.forEach(s => {
      const tex = s.tipoJogo === 'sala' ? TEX.vinil : s.id === 'entrada' ? TEX.terrazo : TEX.vinilCorr;
      const yP = 0.001 + (PLANTA.espacos.indexOf(s) % 7) * 0.0006;   // pisos vizinhos a alturas ligeiramente diferentes (sem z-fighting)
      s.meshes = s.rects.map(r => piso(r, tex, yP, s.tipoJogo === 'bloqueado' ? '#6d7578' : '#ffffff', tex === TEX.vinilCorr ? { roughnessMap: TEX.vinilRug, roughness: 0.8 } : {}));
    });
    // paredes, rodapé e topos
    const L = Lote(sc);
    const paredes = caixasGulosas(WALL), janelasG = caixasGulosas(WIN);
    const ext = (r, e) => [r[0] - e, r[1] - e, r[2] + e, r[3] + e];
    paredes.forEach(r => {
      const [cx, cz] = centroR(r), w = r[2] - r[0], d = r[3] - r[1];
      L.box(M.parede, cx, H / 2, cz, w, H, d);
      L.box(M.paredeTopo, cx, H + 0.012, cz, w, 0.024, d);
      const e2 = ext(r, 0.02); L.box(M.rodape, cx, 0.05, cz, e2[2] - e2[0], 0.1, e2[3] - e2[1]);
    });
    // lambrim de painéis (1,4 m) só nas faces viradas para corredores, átrio e passagens (como nas fotografias)
    const HL = 1.4, circ = (x, z) => { const e = espacoEm(x, z); return !!e && e.tipoJogo === 'circulacao' && e.id !== 'entrada'; };
    M.painelEscada = matMundo({ color: '#ead7b0', map: TEX.lambrim, roughness: 0.55 }, 1.2);
    const escada = (x, z) => { const e = espacoEm(x, z); return !!e && e.id === 'escadas'; };
    paredes.concat(janelasG).forEach(r => {
      const lados = [[r[0], r[1], r[2], r[1], 0, -1], [r[0], r[3], r[2], r[3], 0, 1], [r[0], r[1], r[0], r[3], -1, 0], [r[2], r[1], r[2], r[3], 1, 0]];
      lados.forEach(([x0, z0, x1, z1, nx, nz]) => {
        const len = Math.hypot(x1 - x0, z1 - z0); if (len < 0.15) return;
        let ini = null, iniE = null;
        const fechaE = t1 => { if (iniE === null) return; const a = iniE, b = t1; iniE = null; if (b - a < 0.1) return;
          const cx = nx ? x0 + nx * 0.006 : x0 + (a + b) / 2, cz = nz ? z0 + nz * 0.006 : z0 + (a + b) / 2;
          L.box(M.painelEscada, cx, H / 2, cz, nx ? 0.012 : b - a, H - 0.01, nz ? 0.012 : b - a); };
        const fecha = t1 => { if (ini === null) return; const a = ini, b = t1; ini = null; if (b - a < 0.1) return;
          const cx = nx ? x0 + nx * 0.006 : x0 + (a + b) / 2, cz = nz ? z0 + nz * 0.006 : z0 + (a + b) / 2;
          L.box(M.lambrim, cx, HL / 2 + 0.002, cz, nx ? 0.012 : b - a, HL, nz ? 0.012 : b - a); };
        for (let t = 0; t <= len + 1e-6; t += 0.05) {
          const px = nx ? x0 + nx * 0.12 : x0 + t, pz = nz ? z0 + nz * 0.12 : z0 + t;
          if (circ(px, pz) && gAt(px, pz) !== WALL) { if (ini === null) ini = t; } else fecha(t);
          if (escada(px, pz)) { if (iniE === null) iniE = t; } else fechaE(t);
        }
        fecha(len); fechaE(len);
      });
    });
    // janelas: peitoril e verga de parede, vidro, caixilho e estores (cinzentos, como nas salas)
    const pe = PLANTA.peitoril, ja = PLANTA.alturaJanela, topo = Math.min(H, pe + ja);
    janelasG.forEach(r => {
      const [cx, cz] = centroR(r), w = r[2] - r[0], d = r[3] - r[1];
      L.box(M.parede, cx, pe / 2, cz, w, pe, d);
      L.box(M.parede, cx, (topo + H) / 2, cz, w, H - topo, d);
      L.box(M.paredeTopo, cx, H + 0.012, cz, w, 0.024, d);
      L.box(M.peitoril, cx, pe + 0.015, cz, w + (w > d ? 0 : 0.12), 0.03, d + (w > d ? 0.12 : 0));
    });
    const estore = TEX.estore || (TEX.estore = (() => { const t = canvasTex(64, 256, (c, w, h) => { for (let y = 0; y < h; y += 8) { const g = c.createLinearGradient(0, y, 0, y + 8); g.addColorStop(0, '#c2c6c8'); g.addColorStop(0.65, '#a5aaad'); g.addColorStop(1, '#6a7174'); c.fillStyle = g; c.fillRect(0, y, w, 8); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })());
    const matEstore = this.mat('#ffffff', { map: estore, roughness: 0.6, side: THREE.DoubleSide });
    this.vidros = [];
    DP.janelas.forEach((j, idx) => {
      const a = Math.min(j.face_interior, j.face_exterior), b = Math.max(j.face_interior, j.face_exterior), m = (a + b) / 2;
      const len = j.ate - j.de, c = (j.de + j.ate) / 2, yc = pe + ja / 2;
      const nDiv = Math.max(1, Math.round(len / 0.95));
      // estore interior: descido entre 25 % e 60 % da janela (varia de janela para janela)
      const desce = ja * (0.25 + ((idx * 37) % 10) / 28), fi = j.face_interior, dentro = fi > (j.face_exterior) ? 1 : -1;
      const ge = new THREE.PlaneGeometry(len - 0.06, desce); escalarUV(ge, 1, desce / 0.6);
      const est = new THREE.Mesh(ge, matEstore);
      if (j.eixo === 'x') {
        L.box(M.caixilho, c, pe + 0.03, m, len, 0.06, 0.08); L.box(M.caixilho, c, topo - 0.03, m, len, 0.06, 0.08);
        L.box(M.caixilho, j.de + 0.03, yc, m, 0.06, ja, 0.08); L.box(M.caixilho, j.ate - 0.03, yc, m, 0.06, ja, 0.08);
        for (let k = 1; k < nDiv; k++) L.box(M.caixilho, j.de + k * len / nDiv, yc, m, 0.05, ja, 0.07);
        this.vidros.push([c, m, len, 0.012, yc]);
        est.position.set(c, topo - desce / 2 - 0.02, fi + dentro * 0.06);
      } else {
        L.box(M.caixilho, m, pe + 0.03, c, 0.08, 0.06, len); L.box(M.caixilho, m, topo - 0.03, c, 0.08, 0.06, len);
        L.box(M.caixilho, m, yc, j.de + 0.03, 0.08, ja, 0.06); L.box(M.caixilho, m, yc, j.ate - 0.03, 0.08, ja, 0.06);
        for (let k = 1; k < nDiv; k++) L.box(M.caixilho, m, yc, j.de + k * len / nDiv, 0.07, ja, 0.05);
        this.vidros.push([m, c, 0.012, len, yc]);
        est.rotation.y = Math.PI / 2; est.position.set(fi + dentro * 0.06, topo - desce / 2 - 0.02, c);
      }
      if (espacoEm(j.eixo === 'x' ? c : fi + dentro * 0.3, j.eixo === 'x' ? fi + dentro * 0.3 : c)) { est.receiveShadow = true; sc.add(est); }
    });
    // vergas das portas e aros (brancos)
    const hp = PLANTA.alturaPorta;
    Object.values(PORTAS).forEach(p => {
      const b = p.box, [cx, cz] = centroR(b), w = b[2] - b[0], d = b[3] - b[1];
      if (p.vistaAberta) return;   // escadas: abertas para o átrio até ao teto, sem verga nem aro (fotografias)
      if (p.jogavel !== false || p.vitrine) {
        L.box(M.parede, cx, (hp + H) / 2, cz, w, H - hp, d);
        L.box(M.paredeTopo, cx, H + 0.012, cz, w, 0.024, d);
        if (p.id === 'p_exterior' || p.id === 'p_rampa') return;
        if (p.vertical) { L.box(M.aro, cx, hp + 0.03, cz, w + 0.05, 0.07, d); L.box(M.aro, cx, hp / 2, b[1] + 0.025, w + 0.05, hp, 0.05); L.box(M.aro, cx, hp / 2, b[3] - 0.025, w + 0.05, hp, 0.05); }
        else { L.box(M.aro, cx, hp + 0.03, cz, w, 0.07, d + 0.05); L.box(M.aro, b[0] + 0.025, hp / 2, cz, 0.05, hp, d + 0.05); L.box(M.aro, b[2] - 0.025, hp / 2, cz, 0.05, hp, d + 0.05); }
      }
    });
    L.fechar(true);
    // vidros (instâncias transparentes, sem sombra)
    const V = Lote(sc); this.vidros.forEach(([x, z, sx, sz, yc]) => V.box(M.vidro, x, yc, z, sx, PLANTA.alturaJanela - 0.12, sz));
    V.fechar(false).forEach(m => { m.renderOrder = 2; });
    this.folhasPortas();
    this.nucleoEscadas();
    this.mobiliario();
    this.tetos();
    this.exterior();
    this.objetosJogo();
    this.decoracao();
  },

  /* ---------- decoração observada em fotografias (painel dos CTE e faixas) ---------- */
  decoracao() {
    const sc = this.scene, face = v => Math.round(v / RES) * RES;
    (DP.decoracao || []).forEach(d => {
      const n = d.normal, rot = Math.atan2(n[0], n[1]);
      if (d.tipo === 'painel') {
        const w = alt(d.largura, 2), h = alt(d.altura, 1.5), y0 = alt(d.base, 0.08) + h / 2;
        const fx = Math.abs(n[0]) ? face(d.parede[0]) : d.parede[0], fz = Math.abs(n[1]) ? face(d.parede[1]) : d.parede[1];
        const placa = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(n[0]) ? 0.025 : w, h, Math.abs(n[0]) ? w : 0.025), this.mat('#d2cfc4', { roughness: 0.6 }));
        placa.position.set(fx + n[0] * 0.0125, y0, fz + n[1] * 0.0125); placa.castShadow = placa.receiveShadow = true; sc.add(placa);
        const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.55 });
        const frente = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
        frente.position.set(fx + n[0] * 0.027, y0, fz + n[1] * 0.027); frente.rotation.y = rot; frente.receiveShadow = true; sc.add(frente);
        const src = (typeof IMG_DECORACAO !== 'undefined') && IMG_DECORACAO[d.imagem];
        if (src) { const im = new Image(); im.onload = () => { const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; mat.map = t; mat.needsUpdate = true; }; im.src = src; }
        return;
      }
      if (d.tipo === 'faixa') {
        const L = d.ate - d.de, H = alt(d.altura, 1.4), M = Math.min(L, alt(d.mural, 3.6));
        const f = face(d.linha), meio = (d.de + d.ate) / 2;
        // a textura começa (u = 0) no eixo local +x do plano; espelha se o início da faixa ficar do outro lado
        const dirLocal = d.eixo === 'y' ? -Math.sin(rot) : Math.cos(rot);
        const espelho = (d.inicio === 'ate') ? dirLocal > 0 : dirLocal < 0;
        const W = Math.min(4096, Math.round(L * 230)), Hh = Math.round(H * 230);
        const tex = canvasTex(W, Hh, (c, w, h) => { if (espelho) { c.translate(w, 0); c.scale(-1, 1); } desenharFaixa(c, w, h, L, H, M, d.semente || 7); });
        tex.anisotropy = 8;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(L, H), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }));
        m.rotation.y = rot; m.receiveShadow = true;
        // 16 mm da parede: à frente do lambrim (12 mm); antes coincidia com ele e cintilava
        if (d.eixo === 'y') m.position.set(f + n[0] * 0.016, H / 2, meio); else m.position.set(meio, H / 2, f + n[1] * 0.016);
        sc.add(m);
      }
    });
  },

  /* ---------- portas: folhas brancas com óculo circular (vidro) na parte superior ---------- */
  folhaPorta(larg, alt, esp, mats) {
    // folha desenhada no plano XY (x de 0 a larg, a partir da dobradiça), espessura em z
    const g = new THREE.Group();
    const R = Math.min(0.15, larg * 0.2), yc = Math.min(alt - 0.38, 1.55) - alt / 2, xc = larg / 2;
    const sh = new THREE.Shape(); sh.moveTo(0, -alt / 2); sh.lineTo(larg, -alt / 2); sh.lineTo(larg, alt / 2); sh.lineTo(0, alt / 2); sh.lineTo(0, -alt / 2);
    const furo = new THREE.Path(); furo.absarc(xc, yc, R, 0, Math.PI * 2, true); sh.holes.push(furo);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: esp, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 1, curveSegments: 36 });
    geo.translate(0, 0, -esp / 2);
    const folha = new THREE.Mesh(geo, mats.folha); folha.castShadow = folha.receiveShadow = true; g.add(folha);
    // óculo: vidro + aro escuro dos dois lados
    const vidro = new THREE.Mesh(new THREE.CircleGeometry(R, 36), this.M.vidro); vidro.position.set(xc, yc, 0); vidro.renderOrder = 2; g.add(vidro);
    [-1, 1].forEach(s => { const aro = new THREE.Mesh(new THREE.TorusGeometry(R + 0.008, 0.014, 8, 40), mats.aroOculo); aro.position.set(xc, yc, s * (esp / 2 + 0.004)); g.add(aro); });
    // puxador de alavanca (inox) dos dois lados, com espelho; placa de proteção em baixo
    [-1, 1].forEach(s => {
      const z = s * (esp / 2 + 0.006), xh = larg - 0.075, yh = 1.02 - alt / 2;
      const esp1 = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.012, 20), mats.inox); esp1.rotation.x = Math.PI / 2; esp1.position.set(xh, yh, z); g.add(esp1);
      const haste = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.05, 10), mats.inox); haste.rotation.x = Math.PI / 2; haste.position.set(xh, yh, z + s * 0.025); g.add(haste);
      const alav = new THREE.Mesh(new THREE.CapsuleGeometry(0.01, 0.12, 4, 10), mats.inox); alav.rotation.z = Math.PI / 2; alav.position.set(xh - 0.06, yh, z + s * 0.05); g.add(alav);
      const fech = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.01, 14), mats.inox); fech.rotation.x = Math.PI / 2; fech.position.set(xh, yh - 0.16, z); g.add(fech);
      const chapa = new THREE.Mesh(new THREE.BoxGeometry(larg - 0.06, 0.2, 0.002), mats.chapa); chapa.position.set(larg / 2, 0.12 - alt / 2, s * (esp / 2 + 0.002)); g.add(chapa);
    });
    // dobradiças
    [0.25, alt / 2, alt - 0.25].forEach(y => { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 8), mats.inox); d.position.set(-0.004, y - alt / 2, 0); g.add(d); });
    return g;
  },
  folhasPortas() {
    const sc = this.scene, hp = PLANTA.alturaPorta;
    const mats = {
      folha: this.mat('#f3f4f2', { roughness: 0.42, envMapIntensity: 0.7 }), fechada: this.mat('#eceeed', { roughness: 0.5 }),
      inox: this.mat('#c9ced0', { metalness: 0.9, roughness: 0.25 }), aroOculo: this.mat('#2b3033', { roughness: 0.5 }), chapa: this.mat('#d5d9da', { metalness: 0.8, roughness: 0.35 })
    };
    Object.values(PORTAS).forEach(p => {
      if (!p.folhas || p.id === 'p_exterior' || p.vistaAberta) return;   // vão das escadas: aberto, sem porta (fotografias)
      const b = p.box, n = p.folhas;
      const span = p.vertical ? b[3] - b[1] : b[2] - b[0];
      const larg = span / n - 0.02, alt = hp - 0.02;
      // face da parede do lado para onde a porta abre
      const faceX = p.vertical ? (p.lado[0] > 0 ? b[2] : b[0]) : null;
      const faceZ = p.vertical ? null : (p.lado[1] > 0 ? b[3] : b[1]);
      const leaves = [];
      for (let k = 0; k < n; k++) {
        const pivot = new THREE.Group(), orient = new THREE.Group();
        const sinal = k === 0 ? 1 : -1;   // segunda folha abre ao contrário
        const folha = this.folhaPorta(larg, alt, 0.045, p.jogavel === false && !p.vistaAberta && !p.vitrine ? Object.assign({}, mats, { folha: mats.fechada }) : mats);
        // a folha vai de x = 0 (dobradiça) a x = larg; na segunda folha, espelhada
        folha.scale.x = sinal; orient.add(folha);
        if (p.vertical) {
          const z0 = k === 0 ? b[1] + 0.01 : b[3] - 0.01;
          pivot.position.set(faceX - p.lado[0] * 0.03, alt / 2, z0);
          orient.rotation.y = -Math.PI / 2;
        } else {
          const x0 = k === 0 ? b[0] + 0.01 : b[2] - 0.01;
          pivot.position.set(x0, alt / 2, faceZ - p.lado[1] * 0.03);
        }
        pivot.add(orient); sc.add(pivot);
        // ângulo aberto: para dentro da sala (p.lado aponta para a sala)
        const abre = p.vertical ? p.lado[0] * sinal * 1.45 : -p.lado[1] * sinal * 1.45;
        leaves.push({ pivot, abre, orient, larg: larg * sinal });
      }
      this.folhas[p.id] = leaves;
      p.abertura = 0;
      if (p.vitrine) { this.bastidor(p); this.placaVitrine(p); }
      else if (p.jogavel === false && !p.vistaAberta) {
        // porta fechada (arrecadação, espaços técnicos): a parede continua, a folha e o aro ficam encostados à face do lado jogável
        const f = this.faceFechada(p);
        if (f) {
          leaves.forEach(l => { sc.remove(l.pivot); });
          const altF = p.alturaFolha || alt, baixa = !!p.alturaFolha;
          const ang = Math.atan2(f.n[0], f.n[1]);
          const piv = new THREE.Group(); piv.position.set(f.x + f.n[0] * 0.02, altF / 2, f.z + f.n[1] * 0.02); piv.rotation.y = ang; sc.add(piv);
          if (baixa) {   // porta baixa de armário técnico, à altura do lambrim: painel liso com puxador
            const pn = new THREE.Mesh(new THREE.BoxGeometry(span - 0.06, altF - 0.03, 0.03), this.mat('#d9dcdb', { roughness: 0.5 })); pn.castShadow = true; piv.add(pn);
            const pux = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.18, 0.03), mats.inox); pux.position.set((span - 0.06) / 2 - 0.08, 0.05, 0.03); piv.add(pux);
            const fech = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.012, 14), mats.inox); fech.rotation.x = Math.PI / 2; fech.position.set((span - 0.06) / 2 - 0.08, -0.08, 0.02); piv.add(fech);
          } else {
            const g = this.folhaPorta(span - 0.06, alt - 0.03, 0.03, Object.assign({}, mats, { folha: mats.fechada }));
            g.position.x = -(span - 0.06) / 2; piv.add(g);
          }
          const aro = this.mat('#f4f4f1', { roughness: 0.5 });
          [[-(span / 2), altF / 2, 0.05, altF], [span / 2, altF / 2, 0.05, altF], [0, altF, span + 0.05, 0.06]].forEach(([dx, y, w, hh]) => {
            const m = new THREE.Mesh(new THREE.BoxGeometry(w, hh, 0.04), aro);
            m.position.set(f.x + f.n[0] * 0.02 + Math.cos(ang) * dx, y, f.z + f.n[1] * 0.02 - Math.sin(ang) * dx); m.rotation.y = ang; sc.add(m);
          });
          delete this.folhas[p.id];
        }
        this.sinalFechado(p);
      }
    });
  },
  // compartimento técnico: atrás da porta (abre para dentro ao aproximar), um bastidor de 24U com switches, painéis, cabos e UPS em baixo
  bastidor(p) {
    const sc = this.scene, b = p.box, [cx, cz] = centroR(b), L = Lote(sc);
    const n = p.lado;   // aponta para dentro do compartimento
    const U = 0.0445, W = 0.6, D = 0.6, base = 0.1, Hc = base + 24 * U + 0.08;
    const dist = 1.15;   // afastado da porta para a folha abrir
    let fx = (p.vertical ? (n[0] > 0 ? b[2] : b[0]) : cx) + n[0] * dist, fz = (p.vertical ? cz : (n[1] > 0 ? b[3] : b[1])) + n[1] * dist;   // face da frente
    const ax = n[0] !== 0;
    if (ax) fz += 0.25; else fx += 0.25;   // afastado do lado da dobradiça, para a folha aberta não o tapar
    const ox = fx + n[0] * D / 2, oz = fz + n[1] * D / 2;   // centro do armário
    const box = (mat, du, y, dd, sw, sh, sd) => {   // du: lateral, dd: profundidade a partir da frente (positivo para trás)
      const x = ax ? fx + n[0] * dd : fx + du, z = ax ? fz + du : fz + n[1] * dd;
      L.box(mat, x, y, z, ax ? sd : sw, sh, ax ? sw : sd);
    };
    const preto = this.mat('#1b1e20', { roughness: 0.55, metalness: 0.3 }), grafite = this.mat('#2a2f33', { roughness: 0.5, metalness: 0.4 });
    const cinzaP = this.mat('#b9bec1', { roughness: 0.45, metalness: 0.5 }), porto = this.mat('#0c0d0e', { roughness: 0.8 });
    const verde = new THREE.MeshStandardMaterial({ color: '#39ff7a', emissive: '#39ff7a', emissiveIntensity: 1.4 }), ambar = new THREE.MeshStandardMaterial({ color: '#ffb52e', emissive: '#ffb52e', emissiveIntensity: 1.2 });
    const azul = this.mat('#2a6fd6', { roughness: 0.6 }), amarelo = this.mat('#e8c22a', { roughness: 0.6 }), cinzaCabo = this.mat('#9aa3a8', { roughness: 0.6 });
    const ecraUps = new THREE.MeshStandardMaterial({ color: '#7fd0ff', emissive: '#4fb6ff', emissiveIntensity: 1 });
    // armário: laterais, topo, fundo, base e montantes da frente
    [-1, 1].forEach(s => box(preto, s * (W / 2 - 0.01), Hc / 2, D / 2, 0.02, Hc, D));
    box(preto, 0, Hc - 0.01, D / 2, W, 0.02, D); box(preto, 0, Hc / 2, D - 0.01, W, Hc, 0.02); box(grafite, 0, base / 2, D / 2, W, base, D);
    [-1, 1].forEach(s => box(grafite, s * (W / 2 - 0.05), base + 12 * U, 0.03, 0.03, 24 * U, 0.02));
    const yU = u => base + (u + 0.5) * U;   // centro da unidade u (0 em baixo)
    const cores = [azul, amarelo, azul, cinzaCabo];
    // UPS (3U) no fundo do bastidor
    box(grafite, 0, base + 1.5 * U * 1 + 0.0 + U * 0, 0.25, W - 0.12, 3 * U - 0.004, 0.46);
    box(ecraUps, 0.12, base + 1.9 * U, 0.015, 0.09, 0.035, 0.01); box(verde, 0.2, base + 1.9 * U, 0.015, 0.012, 0.012, 0.01);
    [-0.2, -0.12, -0.04].forEach(d => box(porto, d, base + 1.5 * U, 0.015, 0.05, 2 * U, 0.01));
    // de baixo para cima: painéis de ligação (1U), passa-cabos (1U) e switches (1U)
    const seq = ['vazio', 'patch', 'guia', 'switch', 'switch', 'guia', 'patch', 'patch', 'guia', 'switch', 'switch', 'guia', 'patch', 'patch', 'guia', 'switch', 'guia', 'patch', 'vazio', 'servidor', 'servidor'];
    seq.forEach((t, i) => {
      const u = 3 + i, y = yU(u);
      if (t === 'vazio') return;
      if (t === 'servidor') { box(grafite, 0, y, 0.3, W - 0.12, U - 0.004, 0.55); box(verde, -0.2, y, 0.015, 0.01, 0.01, 0.01); return; }
      if (t === 'guia') { box(preto, 0, y, 0.03, W - 0.1, U - 0.006, 0.05); box(porto, 0, y, 0.005, W - 0.16, U * 0.45, 0.01); return; }
      const sw = t === 'switch';
      box(sw ? preto : cinzaP, 0, y, 0.15, W - 0.12, U - 0.004, 0.3);
      for (let k = 0; k < 24; k++) {
        const du = -0.2 + (k % 12) * 0.031 + (k % 12 >= 6 ? 0.012 : 0), dy = y + (k < 12 ? 0.008 : -0.008);
        box(porto, du, dy, -0.002, 0.012, 0.009, 0.006);
        if (sw && (k * 7 + i) % 3) box((k + i) % 5 ? verde : ambar, du, dy + 0.009, -0.004, 0.004, 0.003, 0.004);
        if ((k * 5 + i) % 4 !== 0) {   // cabo de ligação a sair da porta e a cair para o lado (laço)
          const c = cores[(k + i) % cores.length], lado = du < 0 ? -1 : 1, desce = 0.03 + ((k * 3 + i) % 5) * 0.012;
          box(c, du, dy, -0.018, 0.005, 0.005, 0.03);
          box(c, du, dy - desce / 2, -0.033, 0.005, desce, 0.005);
          box(c, (du + lado * (W / 2 - 0.06)) / 2, dy - desce, -0.033, Math.abs(lado * (W / 2 - 0.06) - du), 0.005, 0.005);
        }
      }
      if (sw) box(cinzaP, 0.22, y, -0.002, 0.03, 0.012, 0.006);
    });
    // feixes de cabos verticais nos guias laterais
    [-1, 1].forEach(s => { box(azul, s * (W / 2 - 0.05), base + 13 * U, -0.03, 0.03, 19 * U, 0.03); box(amarelo, s * (W / 2 - 0.035), base + 14 * U, -0.03, 0.012, 15 * U, 0.03); });
    L.fechar(true);
    // luz fria dentro do compartimento
    const luz = new THREE.PointLight('#cfe6ff', 1.4, 3, 1.6); luz.position.set(ox - n[0] * 0.5, 2.2, oz - n[1] * 0.5); sc.add(luz);
  },
  placaVitrine(p) {
    const f = this.faceFechada(p); if (!f) return;
    const nome = (PLANTA.espacos.find(s => p.liga.includes(s.id) && s.tipoJogo === 'bloqueado') || {}).nome || 'Compartimento técnico';
    const n = f.n, fx = f.x + n[0] * 0.04 + (f.n[0] ? 0 : 0), fz = f.z + n[1] * 0.04;
    const off = p.vertical ? [0, (p.box[3] - p.box[1]) / 2 + 0.4] : [(p.box[2] - p.box[0]) / 2 + 0.4, 0];   // ao lado da porta, na parede
    this.placa(fx + off[0], fz + off[1], n, 0.5, 0.26, 1.55, (c, w, h) => {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f3d50'; c.fillRect(0, 0, w, h * 0.12);
      c.fillStyle = '#14232b'; c.font = `700 ${h * 0.17}px ${FONT}`; wrapText(c, nome, w * 0.06, h * 0.38, w * 0.88, h * 0.19, 2);
      c.fillStyle = '#1f3d50'; c.font = `700 ${h * 0.13}px ${FONT}`; c.fillText('Bastidor de rede · só ver', w * 0.06, h * 0.9);
    }, 384);
  },
  faceFechada(p) {
    const b = p.box, [cx, cz] = centroR(b);
    const esp = p.liga.map(id => PLANTA.espacos.find(s => s.id === id)).find(s => s && s.tipoJogo !== 'bloqueado');
    if (!esp) return null;
    const n = p.vertical ? [espacoEm(b[0] - 0.3, cz) === esp ? -1 : 1, 0] : [0, espacoEm(cx, b[1] - 0.3) === esp ? -1 : 1];
    return { n, x: p.vertical ? (n[0] < 0 ? b[0] : b[2]) : cx, z: p.vertical ? cz : (n[1] < 0 ? b[1] : b[3]) };
  },
  sinalFechado(p) {
    const f = this.faceFechada(p); if (!f) return;
    const n = f.n, fx = f.x + n[0] * 0.04, fz = f.z + n[1] * 0.04;
    const nome = (PLANTA.espacos.find(s => p.liga.includes(s.id) && s.tipoJogo === 'bloqueado') || {}).nome || 'Espaço técnico';
    this.placa(fx, fz, n, 0.62, 0.32, 1.55, (c, w, h) => {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#b3392a'; c.fillRect(0, 0, w, h * 0.12);
      c.fillStyle = '#14232b'; c.font = `700 ${h * 0.17}px ${FONT}`; wrapText(c, nome, w * 0.06, h * 0.36, w * 0.88, h * 0.19, 2);
      c.fillStyle = '#b3392a'; c.font = `700 ${h * 0.14}px ${FONT}`; c.fillText('Fora da área de jogo', w * 0.06, h * 0.9);
    }, 384);
  },

  /* ---------- escadas e núcleo (referência espacial, sem acesso) ---------- */
  nucleoEscadas() {
    const sc = this.scene, E = DP.escadas, H = PLANTA.peDireito;
    const L = Lote(sc);
    const degrau = this.mat('#5f666a', { roughness: 0.7 }), focinho = this.mat('#2e3032', { roughness: 0.5 });   // degraus cinzento-escuros com focinho mais escuro (fotografias)
    const esp = alt(E.espelho, 0.17), cob = alt(E.cobertor, 0.30);
    let altura = 0;
    const lancoDir = E.lancos.find(l => l.id === 'lanco_dir'), lancoEsq = E.lancos.find(l => l.id === 'lanco_esq');
    if (lancoDir) {   // sobe para baixo na folha
      const r = lancoDir.r, n = lancoDir.degraus;
      for (let k = 0; k < n; k++) {
        altura = (k + 1) * esp; const z0 = r[1] + k * cob;
        L.box(degrau, (r[0] + r[2]) / 2, altura / 2, z0 + cob / 2, r[2] - r[0], altura, cob);
        L.box(focinho, (r[0] + r[2]) / 2, altura - 0.01, z0 + 0.02, r[2] - r[0], 0.02, 0.04);
      }
    }
    const pat = E.patamar && E.patamar.r;
    if (pat) { altura += esp; L.box(degrau, (pat[0] + pat[2]) / 2, altura / 2, (pat[1] + pat[3]) / 2, pat[2] - pat[0], altura, pat[3] - pat[1]); }
    if (lancoEsq) {   // sobe para cima na folha
      const r = lancoEsq.r, n = lancoEsq.degraus;
      for (let k = 0; k < n; k++) {
        const h = Math.min(H + 0.6, altura + (k + 1) * esp), z1 = r[3] - k * cob;
        L.box(degrau, (r[0] + r[2]) / 2, h / 2, z1 - cob / 2, r[2] - r[0], h, cob);
      }
    }
    // como nas fotografias: do lado da passagem, um muro baixo que acompanha a inclinação (sem corrimão por cima),
    // e do lado da parede (painéis bege) um corrimão escuro fixo à parede
    if (lancoDir) {
      const r = lancoDir.r, n = lancoDir.degraus, z0 = r[1], z1 = r[1] + n * cob, eM = 0.12, hM = 0.95, xM = r[2] - eM / 2;
      const zFim = PLANTA.espacos.find(s => s.id === 'escadas').rects[0][3];
      const sh = new THREE.Shape();
      sh.moveTo(z0 - 0.08, 0); sh.lineTo(zFim, 0); sh.lineTo(zFim, H); sh.lineTo(z1 + 0.3, H);
      sh.lineTo(z1 + 0.3, n * esp + hM); sh.lineTo(z0 + cob, esp + hM); sh.lineTo(z0 - 0.08, esp + hM);
      const gg = new THREE.ExtrudeGeometry(sh, { depth: eM, bevelEnabled: false }); gg.rotateY(-Math.PI / 2);
      const muro = new THREE.Mesh(gg, this.mat('#e3e3de', { roughness: 0.65 })); muro.position.set(xM + eM / 2 + 0.015, 0, 0); /* 15 mm para fora: não coincide com as pontas dos degraus */ muro.castShadow = muro.receiveShadow = true; sc.add(muro);
      // capeamento do muro (aresta mais clara)
      const capa = (ya, yb, za, zb) => { const a = new THREE.Vector3(xM, ya, za), b2 = new THREE.Vector3(xM, yb, zb), len = a.distanceTo(b2); const c = new THREE.Mesh(new THREE.BoxGeometry(eM + 0.02, 0.025, len), this.mat('#f1f1ee', { roughness: 0.5 })); c.position.copy(a).add(b2).multiplyScalar(0.5); c.lookAt(b2); c.castShadow = true; sc.add(c); };
      capa(esp + hM + 0.012, esp + hM + 0.012, z0 - 0.08, z0 + cob); capa(esp + hM + 0.012, n * esp + hM + 0.012, z0 + cob, z1 + 0.3);
      const corrMat = this.mat('#3b3f42', { roughness: 0.4, metalness: 0.3 });
      const xp = r[0] + 0.07, a = new THREE.Vector3(xp, esp + 0.9, z0 + cob), b2 = new THREE.Vector3(xp, n * esp + 0.9, z1), len = a.distanceTo(b2);
      const corr = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, len, 12), corrMat); corr.position.copy(a).add(b2).multiplyScalar(0.5);
      corr.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b2.clone().sub(a).normalize()); corr.castShadow = true; sc.add(corr);
      [0.12, 0.5, 0.88].forEach(f => { const pz = a.z + (b2.z - a.z) * f, py = a.y + (b2.y - a.y) * f; const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.02, 0.02), corrMat); s2.position.set(xp - 0.035, py, pz); sc.add(s2); });
    }
    // teto por cima da escada (o lanço superior não é modelado)
    PLANTA.espacos.filter(s => s.id === 'escadas').forEach(s => s.rects.forEach(r => { const [cx, cz] = centroR(r); L.box(this.mat('#eeeeeb', { roughness: 0.8 }), cx, H - 0.02, cz, r[2] - r[0] + 0.04, 0.04, r[3] - r[1]); }));
    // tetos dos compartimentos fechados
    PLANTA.espacos.filter(s => s.tipoJogo === 'bloqueado' && s.id !== 'escadas' && s.id !== 'arrecadacao').forEach(s => s.rects.forEach(r => {
      const [cx, cz] = centroR(r); L.box(this.M.nucleo, cx, H - 0.02, cz, r[2] - r[0], 0.04, r[3] - r[1]);
    }));
    L.fechar(true);
  },

  /* ---------- mobiliário observado (planta) com o aspeto das fotografias ---------- */
  mobiliario() {
    const sc = this.scene, L = Lote(sc), H = PLANTA.peDireito;
    const M = {
      branco: this.mat('#f2f3f1', { roughness: 0.45 }), madeira: this.mat('#ffffff', { map: TEX.madeira, roughness: 0.5 }),
      faia: this.mat('#f2e2bc', { map: TEX.madeira, roughness: 0.45 }),
      metal: this.mat('#9aa3a8', { metalness: 0.8, roughness: 0.3 }), cromado: this.mat('#d5dade', { metalness: 1, roughness: 0.18 }),
      escuro: this.mat('#24292c', { roughness: 0.5 }), preto: this.mat('#151819', { roughness: 0.35 }),
      cinza: this.mat('#c6cdd0', { roughness: 0.55 }), cinzaEsc: this.mat('#5a6266', { roughness: 0.55 }), azul: this.mat('#3b6f8f', { roughness: 0.6 }),
      tabuleiro: this.mat('#f2c318', { roughness: 0.55 }), tabuleiro2: this.mat('#e9b80f', { roughness: 0.55 }), verde: this.mat('#7cae7a', { roughness: 0.6 }),
      vermelho: this.mat('#dd5640', { roughness: 0.55 }), vermelhoEsc: this.mat('#64241f', { roughness: 0.45 }), friso: this.mat('#c9372a', { roughness: 0.5 }),
      estofo: this.mat('#dd5640', { roughness: 0.5 }), baseCad: this.mat('#9aa0a4', { roughness: 0.5 }),
      luz: new THREE.MeshStandardMaterial({ color: '#fff6dc', emissive: '#fff1c8', emissiveIntensity: 0.8 }),
      construir: this.mat('#ffffff', { map: TEX.construir, roughness: 0.85 }), armario: this.mat('#eef0ee', { roughness: 0.45 }),
      existente: this.mat('#a7b0b3', { roughness: 0.7 }), pelicula: new THREE.MeshStandardMaterial({ color: '#dfe8ec', roughness: 0.2, transparent: true, opacity: 0.55 }),
      quadroEl: this.mat('#cdbb85', { metalness: 0.3, roughness: 0.45 }), ecraInst: new THREE.MeshStandardMaterial({ color: '#0f1a12', emissive: '#3fd07a', emissiveIntensity: 0.35, roughness: 0.3 }),
      robo: this.mat('#e9ecee', { roughness: 0.4 }), roboEsc: this.mat('#2a2f33', { roughness: 0.45 })
    };
    this.Mmob = M;
    const ecraOff = this.mat('#0f1517', { roughness: 0.25, metalness: 0.2 });
    const pernas = (r, h, mat = M.preto, ins = 0.05, s = 0.045) => {
      [[r[0] + ins, r[1] + ins], [r[2] - ins, r[1] + ins], [r[0] + ins, r[3] - ins], [r[2] - ins, r[3] - ins]].forEach(([x, z]) => L.box(mat, x, h / 2, z, s, h, s));
    };
    const tampo = (r, h, mat, esp = 0.03) => { const [cx, cz] = centroR(r); L.box(mat, cx, h - esp / 2, cz, r[2] - r[0], esp, r[3] - r[1]); };
    // armação em C: travessa sob o tampo
    const travessa = (r, h, mat = M.preto) => { const [cx, cz] = centroR(r), w = r[2] - r[0], d = r[3] - r[1]; if (w >= d) L.box(mat, cx, h - 0.08, cz, w - 0.12, 0.06, 0.03); else L.box(mat, cx, h - 0.08, cz, 0.03, 0.06, d - 0.12); };
    // cadeira mais próxima de um ponto (para orientar monitores)
    const cadeiras = DP.cadeiras.lista;
    const ladoUtilizador = (r) => {
      const [cx, cz] = centroR(r); let best = null;
      cadeiras.forEach(c => { const d = Math.hypot(c.c[0] - cx, c.c[1] - cz); if (d < 1.4 && (!best || d < best.d)) best = { d, x: c.c[0], z: c.c[1] }; });
      if (!best) return null;
      const w = r[2] - r[0], d = r[3] - r[1];
      return w >= d ? [0, Math.sign(best.z - cz) || 1] : [Math.sign(best.x - cx) || 1, 0];
    };
    // monitor (pé + coluna); o ecrã é uma InstancedMesh à parte para acender com a sala
    const monitor = (r, h, m, u, porCadeira) => {
      const [cx, cz] = centroR(r), w = r[2] - r[0], d = r[3] - r[1], lx = w >= d;
      const back = lx ? (u[1] > 0 ? r[1] + 0.12 : r[3] - 0.12) : (u[0] > 0 ? r[0] + 0.12 : r[2] - 0.12);
      const pos = porCadeira ? cadeiras.filter(c => inRect([r[0] - 0.9, r[1] - 0.9, r[2] + 0.9, r[3] + 0.9], c.c[0], c.c[1]) && (lx ? Math.sign(c.c[1] - cz) === u[1] && c.c[0] > r[0] && c.c[0] < r[2] : Math.sign(c.c[0] - cx) === u[0] && c.c[1] > r[1] && c.c[1] < r[3])).map(c => lx ? c.c[0] : c.c[1]) : [];
      (pos.length ? pos : [lx ? cx : cz]).forEach(t => {
        const mx = lx ? t : back, mz = lx ? back : t;
        L.box(M.preto, mx, h + 0.01, mz, 0.22, 0.02, 0.16);
        L.box(M.preto, mx, h + 0.16, mz, 0.04, 0.3, 0.025);
        // teclado
        const kx = lx ? t : back + u[0] * 0.28, kz = lx ? back + u[1] * 0.28 : t;
        L.box(M.escuro, kx, h + 0.012, kz, lx ? 0.42 : 0.14, 0.02, lx ? 0.14 : 0.42);
        this.ecrasMonitor.push({ x: mx + (lx ? 0 : u[0] * 0.03), z: mz + (lx ? u[1] * 0.03 : 0), y: h + 0.34, rot: Math.atan2(u[0], u[1]), espaco: m.espaco });
      });
    };
    // computador «tudo-em-um» (AIO): ecrã com corpo branco, queixo e pé em metal; o ecrã acende com a sala
    const aio = (r, h, m, u) => {
      const [cx, cz] = centroR(r), w = r[2] - r[0], d = r[3] - r[1], lx = w >= d;
      const back = lx ? (u[1] > 0 ? r[1] + 0.16 : r[3] - 0.16) : (u[0] > 0 ? r[0] + 0.16 : r[2] - 0.16);
      const mx = lx ? cx : back, mz = lx ? back : cz, rot = Math.atan2(u[0], u[1]);
      L.box(M.metal, mx, h + 0.008, mz, lx ? 0.24 : 0.18, 0.016, lx ? 0.18 : 0.24);
      L.box(M.metal, mx - u[0] * 0.04, h + 0.15, mz - u[1] * 0.04, lx ? 0.12 : 0.02, 0.28, lx ? 0.02 : 0.12);
      L.box(M.branco, mx - u[0] * 0.012, h + 0.36, mz - u[1] * 0.012, lx ? 0.64 : 0.035, 0.42, lx ? 0.035 : 0.64);
      L.box(M.branco, mx + u[0] * 0.006, h + 0.17, mz + u[1] * 0.006, lx ? 0.64 : 0.03, 0.05, lx ? 0.03 : 0.64);
      const kx = lx ? cx : back + u[0] * 0.3, kz = lx ? back + u[1] * 0.3 : cz;
      L.box(M.branco, kx, h + 0.01, kz, lx ? 0.4 : 0.13, 0.016, lx ? 0.13 : 0.4);
      L.box(M.branco, kx + (lx ? 0.3 : u[0] * 0.02), h + 0.012, kz + (lx ? u[1] * 0.02 : 0.3), 0.06, 0.02, 0.09);
      this.ecrasMonitor.push({ x: mx + u[0] * 0.01, z: mz + u[1] * 0.01, y: h + 0.39, rot, espaco: m.espaco });
    };
    // braço robótico de bancada (sala de robótica, fotografia da E2)
    const braco = (x, z, h, ang) => {
      L.cyl(M.roboEsc, x, h + 0.04, z, 0.09, 0.08);
      L.cyl(M.robo, x, h + 0.2, z, 0.05, 0.26);
      const s = Math.sin(ang), c = Math.cos(ang);
      L.box(M.robo, x + s * 0.1, h + 0.42, z + c * 0.1, 0.07, 0.07, 0.3, ang, -0.7);
      L.box(M.roboEsc, x + s * 0.24, h + 0.5, z + c * 0.24, 0.05, 0.05, 0.22, ang, 0.5);
      L.cyl(M.vermelho, x + s * 0.32, h + 0.42, z + c * 0.32, 0.02, 0.08);
    };
    DP.mobiliario.forEach(m => {
      const h = alt(m.altura, 0.75);
      if (m.r && !m.quad && !m.c && !m.arco) {
        const r = m.r, [cx, cz] = centroR(r), w = r[2] - r[0], d = r[3] - r[1];
        switch (m.tipo) {
          case 'mesa': {
            // tampo de madeira clara e estrutura preta (salas E1, E5 e E6)
            tampo(r, h, M.faia, 0.028); L.box(M.escuro, cx, h - 0.031, cz, w - 0.01, 0.006, d - 0.01);
            pernas(r, h - 0.028, M.preto, 0.05, 0.05); travessa(r, h);
            const u = ladoUtilizador(r);
            if (u && m.espaco === 'sala_e1') monitor(r, h, m, u, true);
            if (u && m.computador === 'aio') aio(r, h, m, u);
            break;
          }
          case 'bancada_armario': {
            // bancada branca com armário (salas E4 e E5)
            tampo(r, h, M.branco, 0.035); L.box(M.friso, cx, h - 0.037, cz, w, 0.006, d);
            L.box(M.armario, cx, (h - 0.04) / 2 + 0.05, cz, w - 0.06, h - 0.14, d - 0.1);
            L.box(M.cinzaEsc, cx, 0.05, cz, w - 0.1, 0.1, d - 0.16);
            const u = ladoUtilizador(r); if (u) monitor(r, h, m, u, true);
            break;
          }
          case 'bancada_tecnica': {
            // bancada de eletrónica: tampo branco com friso vermelho, prateleira com instrumentos
            tampo(r, h, M.branco, 0.035); L.box(M.friso, cx, h - 0.037, cz, w, 0.01, d); pernas(r, h - 0.035, M.cinza, 0.04, 0.06);
            const u = ladoUtilizador(r);
            if (u) {
              const lx = w >= d, back = lx ? (u[1] > 0 ? r[1] + 0.08 : r[3] - 0.08) : (u[0] > 0 ? r[0] + 0.08 : r[2] - 0.08);
              if (/SBGCPU/.test(m.codigo)) {
                if (lx) { L.box(M.branco, cx, h + 0.42, back, w - 0.04, 0.025, 0.3); L.box(M.luz, cx, h + 0.405, back, w - 0.1, 0.01, 0.05); [r[0] + 0.06, r[2] - 0.06].forEach(x => L.box(M.cinza, x, h + 0.21, back, 0.05, 0.42, 0.05)); }
                else { L.box(M.branco, back, h + 0.42, cz, 0.3, 0.025, d - 0.04); L.box(M.luz, back, h + 0.405, cz, 0.05, 0.01, d - 0.1); [r[1] + 0.06, r[3] - 0.06].forEach(z => L.box(M.cinza, back, h + 0.21, z, 0.05, 0.42, 0.05)); }
                // instrumentos (fonte de alimentação, osciloscópio) na prateleira
                [-0.25, 0.25].forEach((o, i) => {
                  const ix = lx ? cx + o * (w - 0.3) : back, iz = lx ? back : cz + o * (d - 0.3), iw = i ? 0.34 : 0.26;
                  L.box(i ? M.cinzaEsc : M.branco, ix, h + 0.435 + 0.08, iz, lx ? iw : 0.24, 0.16, lx ? 0.24 : iw);
                  L.box(M.ecraInst, ix + (lx ? -0.04 : u[0] * 0.121), h + 0.53, iz + (lx ? u[1] * 0.121 : -0.04), lx ? iw * 0.45 : 0.004, 0.08, lx ? 0.004 : iw * 0.45);
                });
              }
              monitor(r, h, m, u, false);
            }
            break;
          }
          case 'bancada_alta': {
            // mesas da robótica: tampo vermelho-escuro com orla clara e estrutura preta
            tampo(r, h, M.vermelhoEsc, 0.035); L.box(M.faia, cx, h - 0.038, cz, w + 0.004, 0.008, d + 0.004);
            pernas(r, h - 0.04, M.preto, 0.06); L.box(M.preto, cx, 0.25, cz, w >= d ? w - 0.15 : 0.04, 0.04, w >= d ? 0.04 : d - 0.15);
            const lx = w >= d, n = Math.max(1, Math.floor((lx ? w : d) / 0.9));
            for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; braco(lx ? r[0] + t * w : cx, lx ? cz : r[1] + t * d, h, k * 1.3 + 0.4); }
            break;
          }
          case 'mesa_professor': {
            const lx = w >= d, tr = lx ? [r[0] + 0.05, cz - 0.35, r[0] + 0.05 + 1.4, cz + 0.35] : [cx - 0.35, r[1] + 0.05, cx + 0.35, r[1] + 0.05 + 1.4];
            tampo(tr, h, M.faia); pernas(tr, h - 0.03, M.preto);
            const pr = lx ? [tr[2], cz - 0.3, tr[2] + 0.5, cz + 0.3] : [cx - 0.3, tr[3], cx + 0.3, tr[3] + 0.5];
            const [px, pz] = centroR(pr); L.box(M.armario, px, 0.55, pz, pr[2] - pr[0], 1.1, pr[3] - pr[1]);
            break;
          }
          case 'carro': {
            // carro de tabuleiros com caixas amarelas
            L.box(M.cinza, cx, h / 2 + 0.04, cz, w, h - 0.08, d);
            for (let k = 0; k < 4; k++) L.box(k % 2 ? M.tabuleiro2 : M.tabuleiro, cx, 0.22 + k * 0.17, cz, w + 0.014, 0.12, d - 0.05);
            [[r[0] + 0.05, r[1] + 0.05], [r[2] - 0.05, r[3] - 0.05], [r[0] + 0.05, r[3] - 0.05], [r[2] - 0.05, r[1] + 0.05]].forEach(([x, z]) => L.cyl(M.escuro, x, 0.035, z, 0.035, 0.05));
            break;
          }
          case 'rover': {
            L.box(M.metal, cx, h - 0.02, cz, w, 0.03, d);
            [[r[0] + 0.03, r[1] + 0.03], [r[2] - 0.03, r[3] - 0.03], [r[0] + 0.03, r[3] - 0.03], [r[2] - 0.03, r[1] + 0.03]].forEach(([x, z]) => { L.box(M.metal, x, h / 2, z, 0.025, h - 0.06, 0.025); L.cyl(M.escuro, x, 0.03, z, 0.03, 0.06); });
            for (let k = 0; k < 3; k++) L.box(M.tabuleiro, cx, 0.3 + k * 0.2, cz, w - 0.03, 0.13, d - 0.06);
            break;
          }
          case 'carregador': L.box(M.cinzaEsc, cx, h / 2, cz, w, h, d); L.box(M.escuro, cx, h - 0.02, cz, w + 0.01, 0.04, d + 0.01); L.box(M.luz, cx, h * 0.8, cz, w * 0.3 + 0.01, 0.02, d + 0.012); break;
          case 'ecra': {
            // suporte com rodas e postes; a face do ecrã é usada pelo jogo
            const nrm = m.normal || (DP.ecras_observados.find(e => e.id === m.id) || {}).normal || [0, 1];
            if (w >= d) { const ys = nrm[1] > 0 ? r[1] + 0.18 : r[3] - 0.18, yp = ys - nrm[1] * 0.08; [r[0] + 0.5, r[2] - 0.5].forEach(x => { L.box(M.preto, x, 0.05, cz, 0.06, 0.06, d); L.box(M.preto, x, 0.8, yp, 0.07, 1.5, 0.05); }); L.box(M.preto, cx, 0.28, yp, w - 0.9, 0.12, 0.3); }
            else { const xs = nrm[0] > 0 ? r[0] + 0.18 : r[2] - 0.18, xp = xs - nrm[0] * 0.08; [r[1] + 0.5, r[3] - 0.5].forEach(z => { L.box(M.preto, cx, 0.05, z, w, 0.06, 0.06); L.box(M.preto, xp, 0.8, z, 0.05, 1.5, 0.07); }); L.box(M.preto, xp, 0.28, cz, 0.3, 0.12, d - 0.9); }
            break;
          }
          default: tampo(r, h, M.branco); pernas(r, h - 0.03);
        }
      } else if (m.quad) {
        const q = m.quad, cx = q.reduce((a, p) => a + p[0], 0) / 4, cz = q.reduce((a, p) => a + p[1], 0) / 4;
        const lw = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), ld = Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1]);
        const ang = -Math.atan2(q[1][1] - q[0][1], q[1][0] - q[0][0]);
        L.box(M.faia, cx, h - 0.015, cz, lw, 0.03, ld, ang);
        const c = Math.cos(-ang), s = Math.sin(-ang);
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const lx = a * (lw / 2 - 0.06), lz = b * (ld / 2 - 0.06); L.box(M.preto, cx + lx * c - lz * s, (h - 0.03) / 2, cz + lx * s + lz * c, 0.045, h - 0.03, 0.045); });
      } else if (m.tipo === 'mesa_redonda') {
        // mesa alta de apoio (fotografia da E1): tampo claro, coluna e base pretas
        L.cyl(M.faia, m.c[0], h - 0.015, m.c[1], m.raio, 0.03); L.cyl(M.preto, m.c[0], (h - 0.03) / 2, m.c[1], 0.04, h - 0.03); L.cyl(M.preto, m.c[0], 0.012, m.c[1], 0.28, 0.024);
      } else if (m.tipo === 'mesa_diamond') {
        // mesas trapezoidais brancas da E6
        L.cyl(M.branco, m.c[0], h - 0.015, m.c[1], m.raio * 0.92, 0.03, true); L.cyl(M.friso, m.c[0], h - 0.034, m.c[1], m.raio * 0.9, 0.008, true);
        L.cyl(M.metal, m.c[0], (h - 0.03) / 2, m.c[1], 0.05, h - 0.03); L.cyl(M.metal, m.c[0], 0.015, m.c[1], 0.35, 0.03);
      } else if (m.arco) {
        // estante curva branca com tampo de madeira (fotografia da E6)
        const a = m.arco, A = a.angulo * Math.PI / 180, p0 = -Math.PI / 2 - A, p1 = -Math.PI / 2 + A;
        const forma = (rI, rE) => { const sh = new THREE.Shape(); sh.absarc(0, 0, rE, p0, p1, false); sh.absarc(0, 0, rI, p1, p0, true); return sh; };
        const corpo = new THREE.ExtrudeGeometry(forma(a.raioInt, a.raioExt), { depth: h - 0.03, bevelEnabled: false, curveSegments: 48 });
        corpo.rotateX(Math.PI / 2); corpo.translate(a.c[0], h - 0.03, a.c[1]);
        const mesh = new THREE.Mesh(corpo, M.branco); mesh.castShadow = true; mesh.receiveShadow = true; sc.add(mesh);
        const topo = new THREE.ExtrudeGeometry(forma(a.raioInt - 0.01, a.raioExt + 0.01), { depth: 0.03, bevelEnabled: false, curveSegments: 48 });
        topo.rotateX(Math.PI / 2); topo.translate(a.c[0], h, a.c[1]);
        const mt = new THREE.Mesh(topo, M.faia); mt.castShadow = true; mt.receiveShadow = true; sc.add(mt);
        // nichos das prateleiras (faixas escuras no lado de fora)
        [0.22, 0.5].forEach(y => { const f = new THREE.ExtrudeGeometry(forma(a.raioExt - 0.002, a.raioExt + 0.003), { depth: 0.02, bevelEnabled: false, curveSegments: 48 }); f.rotateX(Math.PI / 2); f.translate(a.c[0], y, a.c[1]); sc.add(new THREE.Mesh(f, M.cinza)); });
      }
    });
    // elementos a construir: cacifos no hall; restantes como armários brancos
    const LABS = { lab_31: 'pcb', lab_e61: 'impressao3d' };
    (DP.a_construir || []).forEach(c => {
      const [cx, cz] = centroR(c.r), w = c.r[2] - c.r[0], d = c.r[3] - c.r[1];
      if (c.tipo === 'cacifos') { this.cacifos(L, c.r, Math.min(H, alt(c.altura, H))); return; }
      if (LABS[c.espaco]) { this.bancadaLab(L, c, LABS[c.espaco], M); return; }
      const h = alt(c.altura, 0.9);
      L.box(M.armario, cx, h / 2 + 0.04, cz, w, h - 0.08, d); L.box(M.cinzaEsc, cx, 0.04, cz, w - 0.04, 0.08, d - 0.04); L.box(M.branco, cx, h - 0.015, cz, w + 0.01, 0.03, d + 0.01);
      // portas do armário (linhas e puxadores) do lado do espaço
      const lx = w >= d, len = lx ? w : d, n = Math.max(1, Math.round(len / 0.6));
      for (let k = 1; k < n; k++) { const t = (lx ? c.r[0] : c.r[1]) + k * len / n; if (lx) { L.box(M.cinza, t, h / 2, c.r[1] - 0.001, 0.006, h - 0.2, 0.004); L.box(M.cinza, t, h / 2, c.r[3] + 0.001, 0.006, h - 0.2, 0.004); } else { L.box(M.cinza, c.r[0] - 0.001, h / 2, t, 0.004, h - 0.2, 0.006); L.box(M.cinza, c.r[2] + 0.001, h / 2, t, 0.004, h - 0.2, 0.006); } }
    });
    (DP.existente_sem_tipo || []).forEach(c => {
      const [cx, cz] = centroR(c.r), h = alt(c.altura, 0.9);
      if (/PELÍCULA/i.test(c.nota || '')) L.box(M.pelicula, cx, 1.0, cz, c.r[2] - c.r[0], 2.0, c.r[3] - c.r[1]);
      else if (LABS[c.espaco]) this.bancadaLab(L, c, LABS[c.espaco], M);
      else L.box(M.armario, cx, h / 2, cz, c.r[2] - c.r[0], h, c.r[3] - c.r[1]);
    });
    (DP.quadros_eletricos || []).forEach(q => { const [cx, cz] = centroR(q.r), hc = alt(DP.alturas.quadroEletrico, 1.3); L.box(M.quadroEl, cx, hc, cz, Math.max(0.12, q.r[2] - q.r[0]) + 0.02, 0.6, Math.max(0.12, q.r[3] - q.r[1]) + 0.02); });
    // cadeiras observadas: «node» vermelhas com base circular (E1, E5, E6) e cadeiras giratórias altas (E2, E3, E4)
    const sa = alt(DP.alturas.cadeiraAssento, 0.45), se = alt(DP.alturas.cadeiraEncosto, 0.85);
    const altas = new Set(['sala_e2', 'sala_e3', 'sala_e4']);
    DP.cadeiras.lista.forEach(c => {
      const [x, z] = c.c, a = c.rot, s = Math.sin(a), co = Math.cos(a);
      if (altas.has(c.espaco)) {
        const ya = 0.62;
        L.rbox(M.estofo, x, ya, z, 0.44, 0.07, 0.42, a);
        L.rbox(M.estofo, x - s * 0.21, ya + 0.24, z - co * 0.21, 0.42, 0.36, 0.05, a, -0.12);
        L.cyl(M.cromado, x, ya / 2, z, 0.025, ya);
        L.cyl(M.cromado, x, 0.3, z, 0.2, 0.015);
        for (let k = 0; k < 5; k++) { const b = a + k * Math.PI * 2 / 5; L.box(M.escuro, x + Math.sin(b) * 0.14, 0.05, z + Math.cos(b) * 0.14, 0.04, 0.035, 0.3, b); L.cyl(M.escuro, x + Math.sin(b) * 0.28, 0.025, z + Math.cos(b) * 0.28, 0.025, 0.05); }
      } else {
        L.rbox(M.estofo, x, sa, z, 0.46, 0.08, 0.44, a);
        L.rbox(M.estofo, x - s * 0.2, sa + 0.22, z - co * 0.2, 0.46, 0.36, 0.06, a, -0.15);
        L.cyl(M.baseCad, x, sa / 2, z, 0.035, sa);
        L.cyl(M.baseCad, x, 0.06, z, 0.3, 0.05);
        L.cyl(M.escuro, x, 0.12, z, 0.1, 0.05);
      }
    });
    L.fechar(true);
    // monitores (inferidos do «suporte para monitor» da legenda); acendem quando a sala liga
    const geoMon = new THREE.BoxGeometry(0.6, 0.36, 0.025);
    this.monitores = {};
    this.ecrasMonitor.forEach(e => {
      const k = e.espaco; if (!this.monitores[k]) this.monitores[k] = [];
      this.monitores[k].push(e);
    });
    this.matMonOff = ecraOff;
    this.matMonOn = new THREE.MeshStandardMaterial({ color: '#0f1517', emissive: '#4f9bd0', emissiveIntensity: 0.9, roughness: 0.3 });
    this.monitorMesh = {};
    const o = new THREE.Object3D();
    Object.entries(this.monitores).forEach(([k, lista]) => {
      const im = new THREE.InstancedMesh(geoMon, ecraOff, lista.length);
      lista.forEach((e, i) => { o.position.set(e.x, e.y, e.z); o.rotation.set(-0.06, e.rot + Math.PI, 0); o.scale.set(1, 1, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
      im.castShadow = true; im.computeBoundingSphere(); sc.add(im); this.monitorMesh[k] = im;
    });
  },

  /* cacifos de alunos do chão ao teto (hall de entrada): módulos de 2 colunas, 5 portas por coluna */
  cacifos(L, r, H) {
    const w = r[2] - r[0], d = r[3] - r[1], lx = w >= d, len = lx ? w : d, prof = lx ? d : w;
    // frente: o lado cujo exterior está livre (corredor/átrio)
    const [cx, cz] = centroR(r);
    const livre = (x, z) => gAt(x, z) === WALK;
    const n = lx ? (livre(cx, r[3] + 0.15) ? [0, 1] : [0, -1]) : (livre(r[2] + 0.15, cz) ? [1, 0] : [-1, 0]);
    const C = this.Mcac || (this.Mcac = {
      corpo: this.mat('#e3e1d7', { roughness: 0.5 }),
      porta: new THREE.MeshStandardMaterial({ color: '#e6e4da', map: TEX.cacifo, roughness: 0.42 }),
      porta2: new THREE.MeshStandardMaterial({ color: '#e1dfd5', map: TEX.cacifo, roughness: 0.42 }),
      rodape: this.mat('#b9bab6', { roughness: 0.6 }), puxador: this.mat('#c9ced0', { metalness: 0.9, roughness: 0.25 })
    });
    // 4 portas por coluna (fotografias): a 5.ª fila junto ao teto não existe, fica parede por cima
    const base = 0.1, filas = 4, hp = (H - 0.01 - base) / 5, alto = hp * filas;
    const colunas = Math.max(1, Math.round(len / 0.42)), lc = len / colunas;
    const frente = lx ? (n[1] > 0 ? r[3] : r[1]) : (n[0] > 0 ? r[2] : r[0]);
    // corpo e rodapé recuado
    if (lx) { L.box(C.corpo, cx, base + alto / 2, cz, w, alto, d); L.box(C.rodape, cx, base / 2, cz - n[1] * 0.03, w, base, d - 0.06); }
    else { L.box(C.corpo, cx, base + alto / 2, cz, w, alto, d); L.box(C.rodape, cx - n[0] * 0.03, base / 2, cz, w - 0.06, base, d); }
    const ini = lx ? r[0] : r[1];
    for (let k = 0; k < colunas; k++) for (let f = 0; f < filas; f++) {
      const t = ini + (k + 0.5) * lc, y = base + (f + 0.5) * hp, mat = (Math.floor(k / 2) % 2) ? C.porta2 : C.porta;
      const fx = lx ? t : frente + n[0] * 0.01, fz = lx ? frente + n[1] * 0.01 : t;
      if (lx) L.box(mat, fx, y, fz, lc - 0.012, hp - 0.012, 0.02); else L.box(mat, fx, y, fz, 0.02, hp - 0.012, lc - 0.012);
      // puxador redondo junto ao bordo de abertura
      const lado = k % 2 ? -1 : 1, px = lx ? t + lado * (lc / 2 - 0.05) : frente + n[0] * 0.03, pz = lx ? frente + n[1] * 0.03 : t + lado * (lc / 2 - 0.05);
      L.cyl(C.puxador, px, y + hp * 0.15, pz, 0.012, 0.03, false, Math.PI / 2, lx ? 0 : Math.PI / 2);
    }
  },

  /* ---------- tetos acústicos (só visíveis de baixo) e luminárias ---------- */
  tetos() {
    const H = PLANTA.peDireito, sc = this.scene;
    const teto = this.mat('#ffffff', { map: TEX.teto, roughness: 0.95 });
    this.lumOn = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fffaf0', emissiveIntensity: 1.6 });
    this.lumOff = this.mat('#d9dcda', { roughness: 0.6 });
    const aroPreto = this.mat('#1d2022', { roughness: 0.5 });
    this.lumMesh = {};
    // salas: calhas lineares estreitas (fotografias); circulação: plafons circulares com aro preto
    const geoLinear = new THREE.BoxGeometry(1.5, 0.03, 0.09), geoRedonda = new THREE.CylinderGeometry(0.33, 0.33, 0.05, 40), geoAro = new THREE.CylinderGeometry(0.36, 0.36, 0.07, 40, 1, true);
    const o = new THREE.Object3D();
    const faixaPreta = this.mat('#2a2d30', { roughness: 0.7 });
    PLANTA.espacos.filter(s => s.tipoJogo !== 'bloqueado' && s.id !== 'entrada').forEach(s => {
      const pos = [], circ = s.tipoJogo === 'circulacao';
      s.rects.forEach(r => {
        const w = r[2] - r[0], d = r[3] - r[1];
        const g = new THREE.Mesh(escalarUV(new THREE.PlaneGeometry(w, d), w / 1.2, d / 1.2), teto);
        g.rotation.x = Math.PI / 2; g.position.set((r[0] + r[2]) / 2, H, (r[1] + r[3]) / 2); g.castShadow = true; sc.add(g);
        if (circ) {
          // faixa escura no teto ao longo do eixo do espaço (como no hall)
          const lx = w >= d, f = new THREE.Mesh(new THREE.BoxGeometry(lx ? w : 0.32, 0.12, lx ? 0.32 : d), faixaPreta);
          f.position.set((r[0] + r[2]) / 2, H - 0.06, (r[1] + r[3]) / 2); sc.add(f);
          const n = Math.max(1, Math.round((lx ? w : d) / 3.2));
          for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; pos.push([lx ? r[0] + t * w : (r[0] + r[2]) / 2 + (w > 1.6 ? 0.8 : 0), lx ? (r[1] + r[3]) / 2 + (d > 1.6 ? 0.8 : 0) : r[1] + t * d, 0]); }
        } else {
          const nx = Math.max(1, Math.floor(w / 2.3)), nz = Math.max(1, Math.floor(d / 1.7));
          for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) pos.push([r[0] + (i + 0.5) * w / nx, r[1] + (j + 0.5) * d / nz, w >= d ? 0 : Math.PI / 2]);
        }
      });
      const im = new THREE.InstancedMesh(circ ? geoRedonda : geoLinear, circ ? this.lumOn : this.lumOff, pos.length);
      const aro = circ ? new THREE.InstancedMesh(geoAro, aroPreto, pos.length) : null;
      pos.forEach(([x, z, ry], i) => { o.position.set(x, H - (circ ? 0.12 : 0.02), z); o.rotation.set(0, ry, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); if (aro) { o.position.y = H - 0.105; o.updateMatrix(); aro.setMatrixAt(i, o.matrix); } });
      im.computeBoundingSphere(); sc.add(im); this.lumMesh[s.id] = im;
      if (aro) { aro.computeBoundingSphere(); sc.add(aro); }
    });
    // luz das salas acesas: uma luz pontual fraca por sala ligada (dá relevo aos interiores)
    this.luzSala = {};
    PLANTA.espacos.filter(s => s.tipoJogo === 'sala').forEach(s => {
      const r = s.rects[0], l = new THREE.PointLight('#fff4e2', 0, 9, 1.2);
      l.position.set((r[0] + r[2]) / 2, H - 0.4, (r[1] + r[3]) / 2); sc.add(l); this.luzSala[s.id] = l;
    });
  },

  /* ---------- bancadas dos laboratórios de apoio: tampo em estrutura metálica, aberta por baixo ----------
     Lab 3.1: equipamentos de circuitos impressos (fresadora CNC, insoladora, máquina de gravação, laminadora)
     Lab E6.1: impressoras 3D */
  bancadaLab(L, c, tipo, M) {
    const r = c.r, [cx, cz] = centroR(r), w = r[2] - r[0], d = r[3] - r[1], h = 0.9;
    const mt = this.matLab || (this.matLab = {
      tampo: this.mat('#d8dbd8', { roughness: 0.5 }), orla: this.mat('#8e979b', { roughness: 0.5 }), estrutura: this.mat('#3d4447', { roughness: 0.45, metalness: 0.4 }),
      maquina: this.mat('#e3e5e2', { roughness: 0.45 }), maquinaEsc: this.mat('#4b5357', { roughness: 0.5 }), azul: this.mat('#2f5d8a', { roughness: 0.5 }),
      fumado: new THREE.MeshPhysicalMaterial({ color: '#7d8a90', roughness: 0.08, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide }),
      ecra: new THREE.MeshStandardMaterial({ color: '#0f2a3a', emissive: '#2a7ab0', emissiveIntensity: 0.6, roughness: 0.3 }),
      filamento: [this.mat('#e8762b', { roughness: 0.4 }), this.mat('#2f8f6a', { roughness: 0.4 }), this.mat('#d9d9d4', { roughness: 0.4 })],
      cobre: this.mat('#c27a45', { metalness: 0.8, roughness: 0.3 })
    });
    // tampo, orla, travessas e pés; prateleira em baixo
    L.box(mt.tampo, cx, h - 0.02, cz, w, 0.04, d); L.box(mt.orla, cx, h - 0.045, cz, w - 0.02, 0.012, d - 0.02);
    const lx = w >= d, len = lx ? w : d, prof = lx ? d : w, np = Math.max(2, Math.ceil(len / 1.4) + 1);
    for (let k = 0; k < np; k++) {
      const t = (lx ? r[0] : r[1]) + 0.04 + k * (len - 0.08) / (np - 1);
      [-1, 1].forEach(sg => { const o = sg * (prof / 2 - 0.04); L.box(mt.estrutura, lx ? t : cx + o, (h - 0.04) / 2, lx ? cz + o : t, 0.045, h - 0.04, 0.045); });
      L.box(mt.estrutura, lx ? t : cx, 0.16, lx ? cz : t, lx ? 0.04 : prof - 0.08, 0.035, lx ? prof - 0.08 : 0.04);
    }
    L.box(mt.estrutura, cx, h - 0.09, cz, lx ? len - 0.06 : 0.04, 0.06, lx ? 0.04 : len - 0.06);
    L.box(mt.orla, cx, 0.19, cz, lx ? len - 0.1 : prof - 0.1, 0.018, lx ? prof - 0.1 : len - 0.1);
    // frente da bancada: o lado virado para o centro do espaço
    const esp = PLANTA.espacos.find(e => e.id === c.espaco), [ex, ez] = centroR(esp ? esp.rects[0] : r);
    const fr = lx ? [0, ez > cz ? 1 : -1] : [ex > cx ? 1 : -1, 0];
    const at = (u, v) => lx ? [r[0] + u, cz + fr[1] * v] : [cx + fr[0] * v, r[1] + u];   // u: ao longo da bancada; v: para a frente
    const caixa = (m, u, v, y, a, b, alto) => { const [x, z] = at(u, v); L.box(m, x, h + y + alto / 2, z, lx ? a : b, alto, lx ? b : a); };
    const n = Math.max(1, Math.floor((len - 0.2) / (tipo === 'pcb' ? 0.95 : 0.6)));
    for (let k = 0; k < n; k++) {
      const u = (k + 0.5) * len / n;
      if (tipo === 'impressao3d') {
        // impressora 3D fechada: estrutura preta, painéis fumados, mesa e peça a imprimir, ecrã à frente, bobine de filamento ao lado
        const a = Math.min(0.42, prof - 0.1), al = 0.46;
        caixa(mt.maquinaEsc, u, 0, 0, a, a, 0.06);
        [-1, 1].forEach(su => [-1, 1].forEach(sv => caixa(M.preto, u + su * (a / 2 - 0.015), sv * (a / 2 - 0.015), 0.06, 0.03, 0.03, al - 0.06)));
        caixa(M.preto, u, 0, al - 0.03, a, a, 0.03);
        caixa(mt.fumado, u, 0, 0.06, a - 0.02, a - 0.02, al - 0.09);
        caixa(mt.maquinaEsc, u, 0, 0.12, a - 0.08, a - 0.08, 0.012);
        caixa(mt.filamento[k % 3], u, 0, 0.132, 0.08, 0.08, 0.06 + (k % 3) * 0.03);
        caixa(M.preto, u, -0.02, al - 0.12, a - 0.06, 0.03, 0.025);   // eixo X com cabeça
        caixa(mt.ecra, u, a / 2 + 0.004, 0.015, 0.1, 0.006, 0.035);
        const [bx, bz] = at(u + a / 2 + 0.06 > len - 0.05 ? u - a / 2 - 0.06 : u + a / 2 + 0.06, -a / 4);
        const bob = new THREE.Mesh(this.geoBobine || (this.geoBobine = new THREE.CylinderGeometry(0.1, 0.1, 0.07, 24)), mt.filamento[(k + 1) % 3]);
        bob.position.set(bx, h + 0.1, bz); bob.rotation.set(lx ? 0 : Math.PI / 2, 0, lx ? Math.PI / 2 : 0); bob.castShadow = true; this.scene.add(bob);
      } else {
        // equipamentos de circuitos impressos (cinzento claro com faixa azul), alternados ao longo da bancada
        const a = Math.min(0.5, prof - 0.08);
        switch (k % 4) {
          case 0:   // fresadora/furadora CNC com cobertura fumada
            caixa(mt.maquina, u, 0, 0, 0.72, a, 0.12); caixa(mt.azul, u, a / 2, 0.03, 0.72, 0.008, 0.03);
            caixa(mt.maquinaEsc, u, 0, 0.12, 0.6, a - 0.08, 0.012); caixa(mt.cobre, u, 0.02, 0.132, 0.3, 0.2, 0.004);
            [-1, 1].forEach(s => caixa(mt.maquina, u + s * 0.33, -a / 2 + 0.06, 0.12, 0.05, 0.06, 0.3));
            caixa(mt.maquina, u, -a / 2 + 0.06, 0.38, 0.71, 0.08, 0.06); caixa(mt.maquinaEsc, u - 0.05, -a / 2 + 0.13, 0.24, 0.07, 0.07, 0.16);
            caixa(mt.fumado, u, 0, 0.12, 0.74, a + 0.02, 0.36);
            break;
          case 1:   // insoladora (caixa baixa com tampa)
            caixa(mt.maquina, u, 0, 0, 0.62, a, 0.13); caixa(mt.maquinaEsc, u, 0, 0.13, 0.62, a, 0.03); caixa(mt.azul, u, a / 2, 0.04, 0.2, 0.008, 0.05);
            caixa(mt.ecra, u + 0.2, a / 2, 0.06, 0.08, 0.006, 0.03);
            break;
          case 2:   // máquina de gravação por pulverização (tina com janela)
            caixa(mt.maquina, u, 0, 0, 0.55, a, 0.5); caixa(mt.fumado, u, a / 2 + 0.004, 0.18, 0.4, 0.006, 0.24); caixa(mt.azul, u, a / 2, 0.44, 0.55, 0.008, 0.04);
            caixa(mt.maquinaEsc, u, 0, 0.5, 0.5, a - 0.05, 0.03);
            break;
          default:  // laminadora
            caixa(mt.maquina, u, 0, 0, 0.45, Math.min(0.32, a), 0.17); caixa(M.preto, u, Math.min(0.32, a) / 2 + 0.003, 0.07, 0.36, 0.006, 0.02); caixa(mt.azul, u, Math.min(0.32, a) / 2, 0.13, 0.45, 0.008, 0.025);
        }
      }
    }
  },

  /* ---------- exterior: rampa, árvores, limites ---------- */
  exterior() {
    const sc = this.scene, L = Lote(sc);
    const tronco = this.mat('#6b5440', { roughness: 0.9 }), copa = this.mat('#5f8a4f', { roughness: 0.9, flatShading: true }), copa2 = this.mat('#76a05f', { roughness: 0.9, flatShading: true });
    const arvores = [[3, -6], [5.5, -9], [21, -7], [24, -3], [-3, 4], [-4, 11], [-3, 18], [26, 6], [26, 14], [25.5, 21], [4, 26], [12, 27], [19, 26.5], [-2.5, -4]];
    const geoCopa = new THREE.IcosahedronGeometry(1, 1);
    arvores.forEach(([x, z], i) => {
      L.cyl(tronco, x, 1.1, z, 0.13, 2.2);
      const m = new THREE.Mesh(geoCopa, i % 2 ? copa : copa2); m.position.set(x, 3.0, z); m.scale.set(1.5, 1.7, 1.5); m.castShadow = true; sc.add(m);
    });
    // rampa: guardas
    if (PLANTA.rampa) { const r = PLANTA.rampa; const g = this.mat('#9aa3a7', { metalness: 0.6, roughness: 0.35 }); L.box(g, (r[0] + r[2]) / 2, 0.9, r[1] + 0.03, r[2] - r[0], 0.04, 0.04); L.box(g, (r[0] + r[2]) / 2, 0.9, r[3] - 0.03, r[2] - r[0], 0.04, 0.04); for (let x = r[0] + 0.2; x < r[2]; x += 1) { L.box(g, x, 0.45, r[1] + 0.03, 0.04, 0.9, 0.04); L.box(g, x, 0.45, r[3] - 0.03, 0.04, 0.9, 0.04); } }
    L.fechar(true);
    this.blocosVizinhos();
  },

  /* ---------- bloco vizinho em frente ao pátio de entrada (fechado, fora do jogo), igual ao CTE, com entrada ao centro ---------- */
  blocosVizinhos() {
    const sc = this.scene, H = PLANTA.peDireito, M = this.M, L = Lote(sc);
    const cobertura = this.mat('#5b6569', { roughness: 0.92 }), soco = this.mat('#8d9497', { roughness: 0.85 });
    const vidroEsc = this.mat('#2c3b42', { roughness: 0.12, metalness: 0.55, envMapIntensity: 1.1 });
    const aro = M.caixilho, pala = this.mat('#d8d9d6', { roughness: 0.6 });
    // [x0, z0, x1, z1], porta: { face: 'n'|'s'|'e'|'o', t: posição ao longo da face (0–1), w: largura }
    const blocos = [
      { r: [0, -33.42, 22.59, -11.15], porta: { face: 's', t: 0.585, w: 2.2 } }
    ];
    this.blocosViz = blocos.map(b => b.r);
    const NOR = { n: [0, -1], s: [0, 1], o: [-1, 0], e: [1, 0] };
    blocos.forEach(({ r, porta }) => {
      const [cx, cz] = centroR(r), w = r[2] - r[0], d = r[3] - r[1];
      L.box(M.parede, cx, H / 2, cz, w, H, d);
      L.box(soco, cx, 0.17, cz, w + 0.03, 0.34, d + 0.03);
      L.box(cobertura, cx, H + 0.09, cz, w + 0.08, 0.18, d + 0.08);
      Object.entries(NOR).forEach(([f, n]) => {
        const aoLongoX = n[1] !== 0, comp = aoLongoX ? w : d;
        const fx = n[0] > 0 ? r[2] : n[0] < 0 ? r[0] : cx, fz = n[1] > 0 ? r[3] : n[1] < 0 ? r[1] : cz;
        const pos = t => aoLongoX ? [r[0] + t * w, fz] : [fx, r[1] + t * d];
        const tPorta = porta.face === f ? porta.t : -1, meiaPorta = porta.face === f ? (porta.w / 2 + 0.9) / comp : 0;
        const nJan = Math.floor((comp - 1.2) / 3.2);
        for (let k = 0; k < nJan; k++) {
          const t = (k + 0.5) / nJan;
          if (tPorta >= 0 && Math.abs(t - tPorta) < meiaPorta + 1.4 / comp) continue;
          const [x, z] = pos(t), jw = 2.2, jh = PLANTA.alturaJanela || 1.6, y = (PLANTA.peitoril || 0.9) + jh / 2;
          const sx = aoLongoX ? jw : 0.05, sz = aoLongoX ? 0.05 : jw;
          L.box(vidroEsc, x + n[0] * 0.02, y, z + n[1] * 0.02, sx, jh, sz);
          // caixilho: aro, travessa e montante
          L.box(aro, x + n[0] * 0.035, y + jh / 2, z + n[1] * 0.035, aoLongoX ? jw + 0.06 : 0.04, 0.05, aoLongoX ? 0.04 : jw + 0.06);
          L.box(aro, x + n[0] * 0.035, y - jh / 2, z + n[1] * 0.035, aoLongoX ? jw + 0.06 : 0.04, 0.05, aoLongoX ? 0.04 : jw + 0.06);
          L.box(aro, x + n[0] * 0.035, y, z + n[1] * 0.035, aoLongoX ? 0.04 : 0.04, jh, aoLongoX ? 0.04 : 0.04);
          [-1, 1].forEach(sg => L.box(aro, x + n[0] * 0.035 + (aoLongoX ? sg * jw / 2 : 0), y, z + n[1] * 0.035 + (aoLongoX ? 0 : sg * jw / 2), 0.05, jh, 0.05));
          // peitoril exterior
          L.box(M.peitoril, x + n[0] * 0.07, y - jh / 2 - 0.03, z + n[1] * 0.07, aoLongoX ? jw + 0.12 : 0.14, 0.04, aoLongoX ? 0.14 : jw + 0.12);
        }
        if (tPorta < 0) return;
        // entrada: porta envidraçada com aro, degrau e pala
        const [x, z] = pos(tPorta), pw = porta.w, ph = 2.2;
        L.box(vidroEsc, x + n[0] * 0.025, ph / 2, z + n[1] * 0.025, aoLongoX ? pw : 0.05, ph, aoLongoX ? 0.05 : pw);
        L.box(aro, x + n[0] * 0.05, ph + 0.04, z + n[1] * 0.05, aoLongoX ? pw + 0.16 : 0.06, 0.08, aoLongoX ? 0.06 : pw + 0.16);
        [-1, 1].forEach(sg => L.box(aro, x + n[0] * 0.05 + (aoLongoX ? sg * (pw / 2 + 0.04) : 0), ph / 2, z + n[1] * 0.05 + (aoLongoX ? 0 : sg * (pw / 2 + 0.04)), 0.08, ph, 0.08));
        if (pw > 1.5) L.box(aro, x + n[0] * 0.05, ph / 2, z + n[1] * 0.05, 0.05, ph, 0.05);
        const pp = pw + 1.0, pf = pw > 1.5 ? 1.6 : 1.0;
        L.box(pala, x + n[0] * pf / 2, ph + 0.35, z + n[1] * pf / 2, aoLongoX ? pp : pf, 0.12, aoLongoX ? pf : pp);
        L.box(soco, x + n[0] * 0.35, 0.04, z + n[1] * 0.35, aoLongoX ? pw + 0.4 : 0.7, 0.08, aoLongoX ? 0.7 : pw + 0.4);
      });
    });
    L.fechar(true);
  },

  /* placa plana encostada a uma parede: (x, z) na face, n = normal [nx, nz] */
  placa(x, z, n, w, h, y, draw, res = 512) {
    const tex = canvasTex(res, Math.round(res * h / w), draw);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    m.position.set(x + n[0] * 0.03, y, z + n[1] * 0.03);
    m.rotation.y = Math.atan2(n[0], n[1]);
    this.scene.add(m); m.userData.tex = tex; return m;
  },

  /* ---------- objetos do jogo (ficcionais), com acabamento âmbar ---------- */
  objetosJogo() {
    const sc = this.scene, F = DP.ficcionais;
    this.M.ambar = new THREE.MeshStandardMaterial({ color: '#e2a82c', emissive: '#e2a82c', emissiveIntensity: 0.35, roughness: 0.4 });
    this.M.consola = this.mat('#1f3d50', { roughness: 0.45 });
    // logótipo na entrada e totem com a barra de financiamento
    if (F.placa_logo) {
      const p = F.placa_logo, logo = new Image(); logo.src = LOGO_AERT3;
      const pl = this.placa(p.parede[0], p.parede[1], p.normal, p.largura, p.altura, p.centro, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); }, 512);
      logo.onload = () => redraw(pl.userData.tex, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.drawImage(logo, w * 0.08, h * 0.08, w * 0.84, h * 0.84); });
    }
    if (F.totem_financiamento) {
      const t = F.totem_financiamento, barra = new Image(); barra.src = BARRA_FIN;
      const grp = new THREE.Group(); grp.position.set(t.c[0], 0, t.c[1]); sc.add(grp);
      const pm = this.mat('#2b2b2a'); [-1.2, 1.2].forEach(x => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.2, 0.08), pm); p.position.set(x, 0.6, 0.04); p.castShadow = true; grp.add(p); });
      const fundo = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.85, 0.06), this.mat('#ffffff')); fundo.position.set(0, 1.55, 0.04); fundo.castShadow = true; grp.add(fundo);
      const tex = canvasTex(2048, 640, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); });
      const face = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.8125), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      face.position.set(0, 1.55, 0.005); face.rotation.y = Math.PI; grp.add(face);
      barra.onload = () => redraw(tex, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f3d50'; c.font = `700 ${h * 0.13}px ${FONT}`; c.fillText('Centro Tecnológico Especializado · AERT3', w * 0.04, h * 0.24); const bw = w * 0.92, bh = bw * barra.height / barra.width; c.drawImage(barra, w * 0.04, h * 0.36, bw, bh); });
    }
    // escadas: sem barreira nem fita (como no edifício); o acesso continua vedado na grelha do jogo
    // quadro de missões e sinal de orientação no átrio
    if (F.quadro_missoes) {
      // face real da parede (a grelha arredonda a 5 cm); o ecrã fica à frente da moldura
      const q = F.quadro_missoes, n = q.normal, fx = n[0] ? Math.round(q.parede[0] / RES) * RES : q.parede[0], fz = n[1] ? Math.round(q.parede[1] / RES) * RES : q.parede[1];
      this.moldura(fx, fz, n, q.largura, q.altura, q.centro);
      this.quadroMissoes = this.placa(fx + n[0] * 0.02, fz + n[1] * 0.02, n, q.largura, q.altura, q.centro, (c, w, h) => this.desenharQuadroMissoes(c, w, h));
    }
    if (F.sinal_orientacao) {
      const s = F.sinal_orientacao;
      this.placa(s.parede[0], s.parede[1], s.normal, s.largura, s.altura, s.centro, (c, w, h) => {
        c.fillStyle = '#1f3d50'; c.fillRect(0, 0, w, h); c.fillStyle = '#e2a82c'; c.fillRect(0, h - 6, w, 6);
        // a placa olha para quem vem da entrada (topo da folha): à esquerda dessa pessoa ficam E1–E3, à direita E4–E6 e os laboratórios
        const esq = s.esquerda || '← E1 · E2 · E3', dir = s.direita || 'E4 · E5 · E6 →', lab = s.labs || 'Labs de apoio E6.1 e 3.1 →';
        let f = h * 0.3; c.font = `700 ${f}px ${FONT}`;
        while (f > 10 && c.measureText(esq).width + c.measureText(dir).width > w * 0.86) { f -= 1; c.font = `700 ${f}px ${FONT}`; }
        c.fillStyle = '#ffffff'; c.fillText(esq, w * 0.04, h * 0.45); c.textAlign = 'right'; c.fillText(dir, w * 0.96, h * 0.45);
        c.fillStyle = '#c9d6dc'; c.font = `500 ${h * 0.2}px ${FONT}`; c.fillText(lab, w * 0.96, h * 0.83); c.textAlign = 'left';
      }, 512);
    }
    Object.keys(SALAS).forEach(mid => this.prepararSala(mid));
    Object.entries(PORTA_DE).forEach(([mid, pid]) => { if (pid && PORTAS[pid]) this.sinalPorta(mid, PORTAS[pid]); });
  },
  moldura(x, z, n, w, h, y) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(n[0]) ? 0.04 : w + 0.1, h + 0.1, Math.abs(n[0]) ? w + 0.1 : 0.04), this.M.ambar);
    m.position.set(x + n[0] * 0.015, y, z + n[1] * 0.015); this.scene.add(m);
  },

  prepararSala(mid) {
    const S = SALAS[mid], sc = this.scene, o = { mid };
    this.salas[mid] = o;
    // ecrã: observado (Promethean) ou do jogo (moldura âmbar)
    const E = S.ecra;
    if (E) {
      const n = E.n, res = 1024;
      if (E.tipo === 'observado') {
        const caixa = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(n[0]) ? 0.08 : E.w + 0.08, E.h + 0.08, Math.abs(n[0]) ? E.w + 0.08 : 0.08), this.mat('#1b2124', { roughness: 0.4 }));
        caixa.position.set(E.x - n[0] * 0.02, E.y0, E.y - n[1] * 0.02); caixa.castShadow = true; sc.add(caixa);
        o.quadro = this.placa(E.x + n[0] * 0.0, E.y + n[1] * 0.0, n, E.w, E.h, E.y0, (c, w, h) => { c.fillStyle = '#10181b'; c.fillRect(0, 0, w, h); }, res);
      } else {
        this.moldura(E.x, E.y, n, E.w, E.h, E.y0);
        o.quadro = this.placa(E.x + n[0] * 0.02, E.y + n[1] * 0.02, n, E.w, E.h, E.y0, (c, w, h) => { c.fillStyle = '#10181b'; c.fillRect(0, 0, w, h); }, res);
      }
      o.quadroCentro = new THREE.Vector3(E.x + n[0] * 0.05, E.y0, E.y + n[1] * 0.05); o.normal = n;
    }
    // ponto de descoberta: lupa a flutuar junto à parede e um anel no chão; o aluno aproxima-se e abre os desafios
    const C = S.consola, n = C.n;
    const base = !!(S.lupa && S.lupa.pedestal), P = base ? S.lupa : { x: C.x + n[0] * 0.3, y: C.y + n[1] * 0.3 };   // sem espaço livre: lupa junto à parede
    const grp = new THREE.Group(); grp.position.set(P.x, 1.18, P.y); grp.rotation.y = Math.atan2(n[0], n[1]); sc.add(grp);
    if (base) {   // pedestal fino com tampo redondo
      const ped = this.mat('#1f3d50', { roughness: 0.45 });
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.95, 16), ped); col.position.set(P.x, 0.475, P.y); col.castShadow = true; sc.add(col);
      const pe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.04, 28), ped); pe.position.set(P.x, 0.02, P.y); sc.add(pe);
      const topo = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.065, 0.04, 28), this.M.ambar); topo.position.set(P.x, 0.97, P.y); sc.add(topo);
    }
    const corLupa = new THREE.MeshStandardMaterial({ color: '#e2a82c', emissive: '#e2a82c', emissiveIntensity: 0.45, roughness: 0.35, metalness: 0.3 });
    const lupa = new THREE.Group(); grp.add(lupa);
    const aroL = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 14, 40), corLupa); lupa.add(aroL);
    const lente = new THREE.Mesh(new THREE.CircleGeometry(0.15, 40), new THREE.MeshPhysicalMaterial({ color: '#cfe9f5', roughness: 0.05, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide, emissive: '#7fc4e6', emissiveIntensity: 0.25 }));
    lupa.add(lente);
    const cabo = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.2, 14), this.mat('#1f3d50', { roughness: 0.4 }));
    cabo.position.set(0.15, -0.15, 0); cabo.rotation.z = Math.PI / 4; lupa.add(cabo);
    const ponteira = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.05, 12), corLupa); ponteira.position.set(0.105, -0.105, 0); ponteira.rotation.z = Math.PI / 4; lupa.add(ponteira);
    lupa.rotation.z = -0.25; lupa.scale.setScalar(0.62);
    // etiqueta por cima da lupa (missão e estado), sempre virada para a câmara
    const ecraTex = canvasTex(512, 640, (c, w, h) => this.desenharTerminal(c, w, h, mid));
    const etiqueta = new THREE.Sprite(new THREE.SpriteMaterial({ map: ecraTex, toneMapped: false, transparent: true, depthWrite: false }));
    etiqueta.scale.set(0.2, 0.25, 1); etiqueta.position.set(0, 0.3, 0); grp.add(etiqueta);
    // anel no chão onde o aluno se põe
    const anel = new THREE.Mesh(new THREE.RingGeometry(0.44, 0.49, 56), new THREE.MeshBasicMaterial({ color: '#e2a82c', transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }));
    anel.rotation.x = -Math.PI / 2; anel.position.set(base ? P.x : S.ponto.x, 0.021, base ? P.y : S.ponto.y); anel.renderOrder = 2; sc.add(anel);
    const luzL = new THREE.PointLight('#ffd98a', 0.8, 1.6, 1.8); luzL.position.set(0, 0.1, 0); grp.add(luzL);
    o.terminal = grp; o.etiqueta = etiqueta; o.ecraTex = ecraTex; o.lupa = lupa; o.corLupa = corLupa; o.anel = anel; o.luzLupa = luzL; o.lupaY = 1.18;
    // objetos de cada missão
    if (S.bancada) {
      o.caixas = [];
      for (let i = 0; i < 10; i++) {
        const cx = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: '#e2a82c', emissive: '#e2a82c', emissiveIntensity: 0.25, roughness: 0.5 }));
        cx.visible = false; cx.castShadow = true; sc.add(cx); o.caixas.push(cx);
      }
    }
    if (S.zonas) {
      o.zonas = {};
      const H = DP.ficcionais.luzes_m5.altura || 2.6;
      S.zonas.forEach(z => {
        const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.28, 0.12, 24), new THREE.MeshStandardMaterial({ color: '#30383b', emissive: '#000000', roughness: 0.4 }));
        lamp.position.set(z.x, H, z.y); sc.add(lamp);
        const anel = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.025, 8, 32), this.M.ambar); anel.rotation.x = Math.PI / 2; anel.position.set(z.x, H + 0.06, z.y); sc.add(anel);
        const fio = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, PLANTA.peDireito - H, 6), this.mat('#30383b')); fio.position.set(z.x, (PLANTA.peDireito + H) / 2, z.y); sc.add(fio);
        const luz = new THREE.PointLight('#ffe7a8', 0, 5.5, 1.6); luz.position.set(z.x, H - 0.15, z.y); sc.add(luz);
        const poca = new THREE.Mesh(new THREE.CircleGeometry(1.1, 32), new THREE.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: 0, depthWrite: false }));
        poca.rotation.x = -Math.PI / 2; poca.position.set(z.x, 0.012, z.y); sc.add(poca);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(1.05, H - 0.1, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fff3c4', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
        cone.position.set(z.x, (H - 0.1) / 2, z.y); sc.add(cone);
        o.zonas[z.id] = { lamp, poca, cone, luz, on: false };
      });
    }
    if (S.impressora) {
      const p = S.impressora, r = p.r, w = r[2] - r[0], d = r[3] - r[1];
      const imp = new THREE.Mesh(new THREE.BoxGeometry(w, 0.95, d), this.mat('#d8dcd9', { roughness: 0.5 })); imp.position.set(p.x, 0.475, p.y); imp.castShadow = true; sc.add(imp);
      const tira = new THREE.Mesh(new THREE.BoxGeometry(w + 0.01, 0.04, d + 0.01), this.M.ambar); tira.position.set(p.x, 0.9, p.y); sc.add(tira);
      const fenda = new THREE.Mesh(new THREE.BoxGeometry(w * 0.7, 0.03, 0.06), this.mat('#2b2b2a')); fenda.position.set(p.x, 0.8, r[1] - 0.01); sc.add(fenda);
      const ct = canvasTex(512, 320, (c, w2, h2) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w2, h2); });
      const cartao = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.21), new THREE.MeshBasicMaterial({ map: ct, side: THREE.DoubleSide, toneMapped: false }));
      cartao.rotation.x = -Math.PI / 2; cartao.position.set(p.x, 0.97, p.y); cartao.visible = false; sc.add(cartao);
      o.cartao = cartao; o.cartaoTex = ct; o.imp = p;
    }
  },

  sinalPorta(mid, p) {
    const b = p.box, cx = (b[0] + b[2]) / 2, cz = (b[1] + b[3]) / 2;
    const fora = p.liga.map(id => PLANTA.espacos.find(s => s.id === id)).find(s => s && s.tipoJogo === 'circulacao');
    let n;
    if (p.vertical) { const d = espacoEm(b[0] - 0.3, cz) === fora ? -1 : 1; n = [d, 0]; }
    else { const d = espacoEm(cx, b[1] - 0.3) === fora ? -1 : 1; n = [0, d]; }
    const fx = p.vertical ? (n[0] < 0 ? b[0] : b[2]) : cx, fz = p.vertical ? cz : (n[1] < 0 ? b[1] : b[3]);
    const s = this.placa(fx, fz, n, 1.3, 0.42, 2.48, () => {}, 512);
    s.renderOrder = 1;
    this.salas[mid].sinal = s;
  },

  desenharTerminal(c, w, h, mid) {
    const m = MISSOES.find(x => x.id === mid), st = UI.estadoSala(mid);
    const cor = { bloqueada: '#d1503d', disponivel: '#e2a82c', ligada: '#3fae74' }[st];
    c.fillStyle = '#0f2531'; c.fillRect(0, 0, w, h);
    c.fillStyle = cor; c.fillRect(0, 0, w, 16);
    c.fillStyle = '#9fb7c2'; c.font = `700 ${h * 0.055}px ${FONT}`;
    c.fillText(m.final ? 'DESAFIO FINAL' : m.extra ? 'DESAFIOS EXTRA' : m.n === 0 ? 'TUTORIAL' : 'MISSÃO ' + m.n, 30, h * 0.14);
    c.fillStyle = '#ffffff'; c.font = `700 ${h * 0.085}px ${FONT}`; wrapText(c, m.title, 30, h * 0.3, w - 60, h * 0.1, 3);
    c.fillStyle = '#e2a82c'; c.font = `600 ${h * 0.045}px ${FONT}`; c.fillText('Ponto de descoberta', 30, h * 0.66);
    c.fillStyle = cor; c.font = `700 ${h * 0.065}px ${FONT}`;
    c.fillText(st === 'ligada' ? 'Sala ligada' : st === 'disponivel' ? 'Aproxima-te · E' : 'Bloqueado', 30, h * 0.88);
  },

  desenharQuadroMissoes(c, w, h) {
    c.fillStyle = '#0f2531'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff'; c.font = `700 ${h * 0.085}px ${FONT}`; c.fillText('Quadro de missões', 24, h * 0.12);
    MISSOES.filter(m => m.id !== 'tut').forEach((m, i) => {
      const y = h * 0.2 + i * (h * 0.095), st = UI.estadoSala(m.id);
      c.fillStyle = { bloqueada: '#d1503d', disponivel: '#e2a82c', ligada: '#3fae74' }[st];
      c.beginPath(); c.arc(36, y + h * 0.03, h * 0.022, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#dce7ec'; c.font = `600 ${h * 0.055}px ${FONT}`; c.fillText(`${m.sala} · ${m.title}`, 60, y + h * 0.05);
      const n = m.levels.filter(L => UI.feito(L.id)).length;
      c.fillStyle = '#9fb7c2'; c.textAlign = 'right'; c.fillText(`${n}/${m.levels.length}`, w - 24, y + h * 0.05); c.textAlign = 'left';
    });
  },

  /* ---------- estado das salas ---------- */
  atualizarTrancas() {
    Object.keys(SALAS).forEach(mid => { const pid = PORTA_DE[mid]; if (pid) this.trancar(pid, UI.estadoSala(mid) === 'bloqueada'); });
    this.trancar('p_entrada', !UI.feito('tut1'));
    if (PORTAS.p_31_e3) this.trancar('p_31_e3', UI.estadoSala('extra') === 'bloqueada');
  },
  atualizarSalas() {
    this.atualizarTrancas();
    if (!this.pronto) return;
    Object.keys(SALAS).forEach(mid => {
      const o = this.salas[mid], st = UI.estadoSala(mid), S = SALAS[mid];
      redraw(o.ecraTex, (c, w, h) => this.desenharTerminal(c, w, h, mid));
      if (o.corLupa) { const cor = { bloqueada: '#d1503d', disponivel: '#e2a82c', ligada: '#3fae74' }[st]; o.corLupa.color.set(cor); o.corLupa.emissive.set(cor); o.anel.material.color.set(cor); o.luzLupa.intensity = st === 'disponivel' ? 1.2 : 0.4; }
      const esp = PLANTA.espacos.find(s => s.id === S.espaco);
      if (esp && esp.meshes && esp.tipoJogo === 'sala') esp.meshes.forEach(m => m.material.color.set(st === 'ligada' ? '#ffffff' : st === 'disponivel' ? '#c9cfd1' : '#68737a'));
      if (this.lumMesh[S.espaco]) this.lumMesh[S.espaco].material = st === 'ligada' ? this.lumOn : this.lumOff;
      if (this.luzSala && this.luzSala[S.espaco]) this.luzSala[S.espaco].intensity = st === 'ligada' && this.qualidade !== 'baixa' ? 7 : 0;
      if (this.monitorMesh[S.espaco]) this.monitorMesh[S.espaco].material = st === 'ligada' ? this.matMonOn : this.matMonOff;
      if (o.sinal) {
        const m = MISSOES.find(x => x.id === mid);
        redraw(o.sinal.userData.tex, (c, w, h) => {
          c.fillStyle = '#1f3d50'; c.fillRect(0, 0, w, h);
          c.fillStyle = { bloqueada: '#d1503d', disponivel: '#e2a82c', ligada: '#3fae74' }[st];
          c.beginPath(); c.arc(h * 0.36, h * 0.36, h * 0.15, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#ffffff'; c.font = `700 ${h * 0.3}px ${FONT}`; c.fillText(esp ? esp.nome : m.sala, h * 0.68, h * 0.44);
          c.fillStyle = '#e2a82c'; c.font = `600 ${h * 0.19}px ${FONT}`; c.fillText('No jogo: ' + m.title, h * 0.2, h * 0.82);
        });
      }
      const pid = PORTA_DE[mid];
      if (pid) this.trancar(pid, st === 'bloqueada');
    });
    this.trancar('p_entrada', !UI.feito('tut1'));
    if (PORTAS.p_31_e3) this.trancar('p_31_e3', UI.estadoSala('extra') === 'bloqueada');
    if (this.quadroMissoes) redraw(this.quadroMissoes.userData.tex, (c, w, h) => this.desenharQuadroMissoes(c, w, h));
  },
  trancar(pid, t) { const p = PORTAS[pid]; if (p && p.jogavel !== false) p.trancada = t; },

  /* ---------- efeitos do código do aluno ---------- */
  efeito(mid, snap) {
    const o = this.salas[mid]; if (!o || !snap || !o.quadro) return;
    const find = f => snap.els.find(f), all = f => snap.els.filter(f);
    const hasC = (e, c) => (' ' + e.c + ' ').indexOf(' ' + c + ' ') >= 0;
    const tex = o.quadro.userData.tex;
    if (mid === 'm1') {
      const zonas = ['header', 'nav', 'main', 'footer'];
      redraw(tex, (c, w, h) => {
        c.fillStyle = '#10181b'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#9fb7c2'; c.font = `700 ${h * 0.07}px ${FONT}`; c.fillText('ESTRUTURA DA PÁGINA', w * 0.04, h * 0.12);
        zonas.forEach((z, i) => {
          const on = !!find(e => e.t === z), y = h * 0.18 + i * h * 0.2;
          c.fillStyle = on ? ['#1f6f8b', '#e2a82c', '#3fae74', '#7a5a9e'][i] : '#263238'; c.fillRect(w * 0.04, y, w * 0.4, h * 0.16);
          c.fillStyle = on ? '#ffffff' : '#56666d'; c.font = `700 ${h * 0.08}px ${FONT}`; c.fillText('<' + z + '>', w * 0.07, y + h * 0.11);
        });
        c.save(); c.translate(w * 0.48, h * 0.12); desenharPagina(c, w * 0.5, h * 0.84, snap); c.restore();
      });
    } else if (mid === 'm2') {
      const box = find(e => hasC(e, 'paineis'));
      redraw(tex, (c, w, h) => desenharPagina(c, w, h, snap, box ? { x: box.x - 10, y: box.y - 10, w: box.w + 20, h: box.h + 20 } : null));
    } else if (mid === 'm3') {
      const cont = find(e => hasC(e, 'menu')) || find(e => hasC(e, 'cartoes'));
      redraw(tex, (c, w, h) => desenharPagina(c, w, h, snap, cont ? { x: cont.x, y: cont.y, w: cont.w, h: Math.max(cont.h, 40) } : null));
      if (!cont || !o.caixas || !SALAS.m3.bancada) return;
      let itens = all(e => (e.t === 'a' || hasC(e, 'logo') || hasC(e, 'cartao')) && e.x >= cont.x - 1 && e.x + e.w <= cont.x + cont.w + 1 && e.y >= cont.y - 1 && e.y + e.h <= cont.y + cont.h + 1);
      itens = itens.filter((e, i, arr) => !(e.t === 'a' && hasC(e, 'logo') && arr.some(x => x !== e && hasC(x, 'logo')))).slice(0, 10);
      // bancada observada: o comprimento maior recebe o eixo horizontal do menu
      const b = SALAS.m3.bancada, r = b.r, lx = (r[2] - r[0]) >= (r[3] - r[1]);
      const len = (lx ? r[2] - r[0] : r[3] - r[1]) - 0.06, esc = len / cont.w;
      const n = SALAS.m3.ecra ? SALAS.m3.ecra.n : [1, 0];
      o.caixas.forEach((cx, i) => {
        const e = itens[i]; if (!e) { cx.visible = false; return; }
        const w = Math.max(0.05, e.w * esc), hh = Math.max(0.05, Math.min(0.28, e.h * esc));
        const t = (e.x - cont.x + e.w / 2) * esc;
        // visto do lado da câmara (oposto ao ecrã), a esquerda do menu fica à esquerda
        const along = lx ? (n[1] > 0 ? r[2] - 0.03 - t : r[0] + 0.03 + t) : (n[0] > 0 ? r[3] - 0.03 - t : r[1] + 0.03 + t);
        if (lx) cx.scale.set(w * 0.94, hh, 0.32); else cx.scale.set(0.32, hh, w * 0.94);
        const y = b.alt + hh / 2 + Math.min(0.25, (e.y - cont.y) * esc);
        cx.userData.alvo = lx ? new THREE.Vector3(along, y, (r[1] + r[3]) / 2) : new THREE.Vector3((r[0] + r[2]) / 2, y, along);
        if (!cx.visible) cx.position.copy(cx.userData.alvo).add(new THREE.Vector3(0, 0.8, 0));
        cx.visible = true;
        cx.material.color.set(hasC(e, 'logo') ? '#1f3d50' : hasC(e, 'cartao') ? '#f5f7f6' : '#e2a82c');
      });
    } else if (mid === 'm4') {
      const cont = find(e => hasC(e, 'mural')) || find(e => hasC(e, 'horario'));
      redraw(tex, (c, w, h) => desenharPagina(c, w, h, snap, cont ? { x: cont.x - 8, y: cont.y - 8, w: cont.w + 16, h: cont.h + 16 } : null, { fundo: '#e9eef0' }));
    } else if (mid === 'm5') {
      const tot = find(e => e.id === 'total');
      redraw(tex, (c, w, h) => {
        c.fillStyle = '#10181b'; c.fillRect(0, 0, w, h);
        c.fillStyle = '#9fb7c2'; c.font = `700 ${h * 0.08}px ${FONT}`; c.fillText('SALA E5 · ENERGIA', w * 0.05, h * 0.15);
        const ligadas = Object.values(o.zonas || {}).filter(z => z.on).length;
        c.fillStyle = '#ffd166'; c.font = `700 ${h * 0.2}px ${FONT}`;
        c.fillText(tot ? tot.tx.replace(/^Consumo:\s*/, '') : `${ligadas} de 3 zonas`, w * 0.05, h * 0.5);
        c.fillStyle = '#c9d6dc'; c.font = `500 ${h * 0.08}px ${FONT}`; c.fillText(`Zonas de luz ligadas: ${ligadas}`, w * 0.05, h * 0.8);
      });
    } else if (mid === 'm6') {
      const res = find(e => e.id === 'resumo'), msg = find(e => e.id === 'mensagem');
      redraw(tex, (c, w, h) => desenharPagina(c, w, h, snap));
      if (res && res.tx) this.imprimir(o, res.tx);
      else if (msg && hasC(msg, 'sucesso') && msg.tx) this.imprimir(o, msg.tx);
    } else {
      redraw(tex, (c, w, h) => desenharPagina(c, w, h, snap));
    }
  },
  imprimir(o, texto) {
    if (!o.cartao) return;
    if (o.cartao.userData.texto === texto && o.cartao.visible) return;
    o.cartao.userData.texto = texto;
    const logo = UI.imgLogo;
    redraw(o.cartaoTex, (c, w, h) => {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#1f3d50'; c.fillRect(0, 0, w, h * 0.24);
      c.fillStyle = '#ffffff'; c.font = `700 ${h * 0.11}px ${FONT}`; c.fillText('CARTÃO DE ACESSO · CTE', w * 0.05, h * 0.16);
      if (logo && logo.complete) c.drawImage(logo, w * 0.72, h * 0.32, h * 0.5, h * 0.5);
      c.fillStyle = '#1b2526'; c.font = `700 ${h * 0.1}px ${FONT}`; wrapText(c, texto, w * 0.05, h * 0.45, w * 0.62, h * 0.13, 3);
    });
    o.cartao.visible = true; o.cartao.userData.t0 = this.t;
  },
  luz(mid, id, on) { const o = this.salas[mid]; if (!o || !o.zonas || !o.zonas[id]) return; o.zonas[id].on = on; },

  /* ---------- câmara de destaque (terminal aberto) ---------- */
  trocarModelo(nome) {
    const ud = this.aluno.userData;
    this.pedidoModeloNome = nome;
    if (ud.modelo) { ud.modelo.mixer.stopAllAction(); this.aluno.remove(ud.modelo.cx); ud.modelo = null; }
    this.boneco.visible = true; ud.mats = this.boneco.userData.mats; this.modeloAtual = null;
    const pedido = this.pedidoModelo = (this.pedidoModelo || 0) + 1, uri = MODELOS[nome];
    if (!uri || !THREE.GLTFLoader) return;
    const falhou = e => { if (pedido === this.pedidoModelo) console.warn('Modelo 3D do aluno indisponível; fica o boneco.', e); };
    try {
      const ld = new THREE.GLTFLoader(); if (THREE.MeshoptDecoder) ld.setMeshoptDecoder(THREE.MeshoptDecoder);
      ld.parse(dataUriParaBuffer(uri), '', gltf => {
        if (pedido !== this.pedidoModelo) return;
        try {
          const md = prepararModeloAluno(gltf, this.boneco.getObjectByName('sombra'));
          this.aluno.add(md.cx); this.boneco.visible = false;
          ud.modelo = md; ud.mats = md.mats; this.modeloAtual = nome;
          if (typeof aplicarAvatar === 'function') aplicarAvatar();
        } catch (e) { falhou(e); }
      }, falhou);
    } catch (e) { falhou(e); }
  },
  focar(mid) { this.vistaMid = mid || null; this.vista = mid ? {} : null; if (this.aluno) this.aluno.visible = !mid && !this.primeira; },
  calcVista(mid) {
    const o = this.salas[mid], S = SALAS[mid], asp = this.cam.aspect;
    if (!o.quadroCentro) return { pos: new THREE.Vector3(S.ponto.x, 2.4, S.ponto.y), alvo: new THREE.Vector3(S.consola.x, 1.2, S.consola.y), fov: 60 };
    const n = o.normal, c = o.quadroCentro;
    if (mid === 'm5' && S.zonas) {
      const r = PLANTA.espacos.find(e => e.id === S.espaco).rects[0];
      return { pos: new THREE.Vector3(r[2] - 1.1, 2.45, r[3] - 0.9), alvo: new THREE.Vector3((r[0] + r[2]) / 2 - 0.6, 0.9, (r[1] + r[3]) / 2 - 1.4), fov: asp < 0.9 ? 88 : 72 };
    }
    const r = PLANTA.espacos.find(e => e.id === S.espaco).rects.reduce((a, b) => (inRect(b, c.x, c.z) ? b : a), PLANTA.espacos.find(e => e.id === S.espaco).rects[0]);
    let D = n[0] > 0 ? r[2] - c.x : n[0] < 0 ? c.x - r[0] : n[1] > 0 ? r[3] - c.z : c.z - r[1];
    D = Math.max(2.2, D - 0.35);
    const tanV = Math.tan(THREE.MathUtils.degToRad(29)), w = S.ecra.w * 1.15, need = (w / 2) / (tanV * asp) + 0.2;
    let dist = Math.min(need, D), fov = 58;
    if (need > D) fov = Math.min(96, THREE.MathUtils.radToDeg(2 * Math.atan(((w / 2) / D) / asp)));
    dist = Math.max(dist, Math.min(2.6, D));
    const yy = mid === 'm3' ? 2.3 : 2.05;
    return { pos: new THREE.Vector3(c.x + n[0] * dist, yy, c.z + n[1] * dist), alvo: new THREE.Vector3(c.x, mid === 'm3' ? c.y - 0.35 : c.y, c.z), fov };
  },
  setFaixa(px) { this.faixa = px; this.resize(); },
  setQualidade(q) {
    this.qualidade = q;
    const r = this.r;
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, q === 'alta' ? 2 : q === 'normal' ? 1.25 : 1));
    r.shadowMap.enabled = q !== 'baixa'; this.sol.castShadow = q !== 'baixa';
    const sz = q === 'alta' ? 2048 : 1024;
    if (this.sol.shadow.mapSize.x !== sz) { this.sol.shadow.mapSize.set(sz, sz); if (this.sol.shadow.map) { this.sol.shadow.map.dispose(); this.sol.shadow.map = null; } }
    r.shadowMap.type = THREE.PCFShadowMap; this.sol.shadow.radius = q === 'alta' ? 4 : 2;
    this.scene.environment = q === 'baixa' ? null : this.envMap; this.scene.environmentIntensity = 0.55;
    this.hemi.intensity = q === 'baixa' ? 1.6 : 0.9;
    this.scene.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.needsUpdate = true); });
    this.resize();
  },

  /* ---------- eventos de entrada ---------- */
  ligarEventos() {
    const cv = this.canvas;
    let drag = null;
    cv.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && e.clientX < window.innerWidth * 0.45) return; drag = { x: e.clientX, y: e.clientY, id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now() }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
      this.camYaw -= dx * 0.006; this.camPitch = Math.max(this.primeira ? -0.9 : -0.2, Math.min(this.primeira ? 1.25 : 0.5, this.camPitch + dy * 0.004));
    });
    cv.addEventListener('pointerup', e => {
      // clique curto sem arrastar: o aluno caminha até ao ponto do chão (contorna paredes e mesas)
      if (drag && drag.id === e.pointerId && !this.pausa && !this.vista && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6 && performance.now() - drag.t0 < 350) this.irParaEcra(e.clientX, e.clientY);
      drag = null;
    });
    cv.addEventListener('pointercancel', () => { drag = null; });
    cv.addEventListener('wheel', e => { e.preventDefault(); this.camDist = Math.max(1.6, Math.min(6, this.camDist + e.deltaY * 0.004)); }, { passive: false });
    window.addEventListener('keydown', e => {
      if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable],.offcanvas,.modal')) return;
      this.keys[e.code] = true;
      if (this.pausa || e.repeat) return;
      if ((e.code === 'KeyE' || e.code === 'Enter') && this.foco) { e.preventDefault(); this.keys = {}; UI.abrirTerminal(this.foco.mid); }
      if (e.code === 'KeyV') this.trocarVista();
    });
    window.addEventListener('keyup', e => { this.keys[e.code] = false; });
    window.addEventListener('blur', () => { this.keys = {}; });
  },
  resize() {
    if (!this.r) return;
    const w = window.innerWidth, h = window.innerHeight;
    this.r.setSize(w, h, false);
    const vw = this.faixa > 0 ? this.faixa : w;
    this.cam.aspect = vw / h; this.cam.updateProjectionMatrix();
  },

  livre(x, z, raio = 0.28) {
    for (let a = 0; a < 8; a++) {
      const px = x + Math.cos(a * Math.PI / 4) * raio, pz = z + Math.sin(a * Math.PI / 4) * raio;
      if (gAt(px, pz) !== WALK) return false;
      for (const p of Object.values(PORTAS)) if (p.trancada && inRect(p.box, px, pz)) return false;
    }
    if (this.segFolhas && this.distFolha(x, z) < raio - 0.04) return false;   // folhas abertas: o aluno contorna-as
    return gAt(x, z) === WALK;
  },
  distFolha(x, z) {
    let m = 1e9;
    for (const [ax, az, bx, bz] of this.segFolhas) {
      const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
      m = Math.min(m, Math.hypot(x - ax - t * dx, z - az - t * dz));
    }
    return m;
  },
  solidoCamara(x, z, y) {
    if (y > PLANTA.peDireito + 0.4) return false;
    const v = gAt(x, z);
    if (v === WALL || v === BLOCK || v === WIN || v === ALTO) return true;
    if (y < PLANTA.peDireito + 0.25 && (this.blocosViz || []).some(r => inRect(r, x, z))) return true;
    if (y < PLANTA.alturaPorta + 0.05 && this.segFolhas && this.distFolha(x, z) < 0.2) return true;
    // dentro de uma sala, a câmara fica na sala (perto da porta aproxima-se do ombro em vez de ficar no corredor atrás da porta)
    if (this.espacoCam && this.espacoCam.tipoJogo === 'sala' && !(this.espacoCam.rects.some(r => inRect([r[0] - 0.55, r[1] - 0.55, r[2] + 0.55, r[3] + 0.55], x, z)))) return true;
    for (const p of Object.values(PORTAS)) if (inRect(p.box, x, z) && (y > PLANTA.alturaPorta || p.trancada)) return true;
    return false;
  },
  // três câmaras: atrás do aluno (segue-o), livre (orbita com o rato) e primeira pessoa
  trocarVista() {
    const ordem = ['atras', 'livre', 'primeira'], prox = ordem[(ordem.indexOf(this.modoCam) + 1) % 3];
    this.modoCam = prox; this.primeira = prox === 'primeira'; this.aluno.visible = !this.primeira;
    if (prox === 'atras') { this.camYaw = this.yaw; this.camPitch = 0.14; this.camDist = 3.2; }
    if (prox === 'livre') { this.camPitch = 0.3; this.camDist = 4.2; }
    UI.toast({ atras: 'Câmara atrás do aluno (A/D rodam, W/S andam)', livre: 'Câmara livre (arrasta para rodar à volta)', primeira: 'Vista na primeira pessoa' }[prox]);
  },
  teleporte(x, z, yaw = 0) { this.pararCaminho && this.alvoMarca && this.pararCaminho(); this.pos.x = x; this.pos.z = z; this.yaw = yaw; this.camYaw = yaw; const e = espacoEm(x, z); this.salaAtual = e ? e.nome : 'Exterior'; UI.mostrarSala(this.salaAtual); this.cIni = false; },

  /* ---------- navegação por clique: caminho mais curto na grelha (A*) ---------- */
  marcador() {
    const tex = canvasTex(128, 128, (c, w, h) => { c.strokeStyle = '#e2a82c'; c.lineWidth = 10; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 8, 0, 7); c.stroke(); c.fillStyle = 'rgba(226,168,44,.35)'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 22, 0, 7); c.fill(); });
    const m = this.alvoMarca = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
    m.rotation.x = -Math.PI / 2; m.visible = false; m.renderOrder = 3; this.scene.add(m);
    this.chao = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0); this.raio = new THREE.Raycaster();
  },
  pararCaminho() { this.caminho = null; this.bloqueado = 0; if (this.alvoMarca) this.alvoMarca.visible = false; },
  irParaEcra(cx, cy) {
    const b = this.canvas.getBoundingClientRect(), vw = this.faixa > 0 ? this.faixa : b.width;
    const v = new THREE.Vector2(((cx - b.left) / vw) * 2 - 1, -((cy - b.top) / b.height) * 2 + 1);
    this.raio.setFromCamera(v, this.cam);
    const p = new THREE.Vector3(); if (!this.raio.ray.intersectPlane(this.chao, p)) return false;
    return this.irPara(p.x, p.z);
  },
  irPara(x, z) {
    const C = 0.2, livre = (i, j) => this.livre(GX0 + (i + 0.5) * C, GZ0 + (j + 0.5) * C, 0.26);
    const NI = Math.ceil((GXN - GX0) / C), NJ = Math.ceil((GZN - GZ0) / C);
    const cel = (px, pz) => [Math.floor((px - GX0) / C), Math.floor((pz - GZ0) / C)];
    let [ti, tj] = cel(x, z); const [si, sj] = cel(this.pos.x, this.pos.z);
    const memo = new Int8Array(NI * NJ).fill(-1), ok = (i, j) => { if (i < 0 || j < 0 || i >= NI || j >= NJ) return false; const k = j * NI + i; if (memo[k] < 0) memo[k] = livre(i, j) ? 1 : 0; return memo[k] === 1; };
    // destino ocupado (mesa, parede): procura a célula livre mais próxima
    if (!ok(ti, tj)) { let best = null; for (let r = 1; r <= 4 && !best; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) if (ok(ti + di, tj + dj) && (!best || Math.hypot(di, dj) < best[2])) best = [ti + di, tj + dj, Math.hypot(di, dj)]; if (!best) return false; [ti, tj] = best; }
    const N = NI * NJ, g = new Float32Array(N).fill(1e9), de = new Int32Array(N).fill(-1), fechado = new Uint8Array(N);
    const h = (i, j) => Math.hypot(i - ti, j - tj);
    const heap = []; const push = (f, k) => { heap.push([f, k]); let n = heap.length - 1; while (n > 0) { const p = (n - 1) >> 1; if (heap[p][0] <= heap[n][0]) break; [heap[p], heap[n]] = [heap[n], heap[p]]; n = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let n = 0; for (;;) { const l = 2 * n + 1, r = l + 1; let m = n; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === n) break; [heap[m], heap[n]] = [heap[n], heap[m]]; n = m; } } return top; };
    const k0 = sj * NI + si, kt = tj * NI + ti; g[k0] = 0; push(h(si, sj), k0);
    let n = 0;
    while (heap.length && n++ < 40000) {
      const [, k] = pop(); if (fechado[k]) continue; fechado[k] = 1; if (k === kt) break;
      const i = k % NI, j = (k / NI) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue; const ni = i + di, nj = j + dj;
        if (!ok(ni, nj) || (di && dj && (!ok(i + di, j) || !ok(i, j + dj)))) continue;
        const nk = nj * NI + ni, ng = g[k] + (di && dj ? 1.4142 : 1);
        if (ng < g[nk]) { g[nk] = ng; de[nk] = k; push(ng + h(ni, nj), nk); }
      }
    }
    if (de[kt] < 0 && kt !== k0) { UI.toast && UI.toast('Não há caminho até aí'); return false; }
    const pts = []; for (let k = kt; k !== k0 && k >= 0; k = de[k]) pts.push([GX0 + (k % NI + 0.5) * C, GZ0 + (((k / NI) | 0) + 0.5) * C]);
    pts.reverse();
    // alisar: salta pontos intermédios quando o segmento direto está livre
    const reto = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let t = 0; t <= l; t += 0.08) if (!this.livre(a[0] + (b[0] - a[0]) * t / l, a[1] + (b[1] - a[1]) * t / l, 0.27)) return false; return true; };
    const liso = []; let atual = [this.pos.x, this.pos.z], idx = 0;
    while (idx < pts.length) { let k = pts.length - 1; while (k > idx && !reto(atual, pts[k])) k--; liso.push(pts[k]); atual = pts[k]; idx = k + 1; }
    this.caminho = liso; this.bloqueado = 0;
    const fim = liso[liso.length - 1] || [this.pos.x, this.pos.z];
    this.alvoMarca.position.set(fim[0], 0.015, fim[1]); this.alvoMarca.visible = true; this.alvoMarca.userData.t0 = this.t;
    return true;
  },

  /* ---------- ciclo ---------- */
  loop(now) {
    requestAnimationFrame(t => this.loop(t));
    const dt = Math.min(0.05, (now - this.ultimo) / 1000); this.ultimo = now;
    if (UI.modo === 'planta') return;
    if (this.pausa && !this.vista) return;
    if (UI.terminalAberto && !UI.verSala && this.faixa === 0) return;
    if (this.vista && this.pausa) { this.salto = (this.salto || 0) + 1; if (this.salto % 2) return; }
    this.t += dt;
    if (!this.pausa) this.mover(dt);
    this.animarObjetos(dt);
    this.posicionarCamara(dt);
    const r = this.r, w = window.innerWidth, h = window.innerHeight;
    if (this.faixa > 0) { r.setScissorTest(true); r.setViewport(0, 0, this.faixa, h); r.setScissor(0, 0, this.faixa, h); }
    else { r.setScissorTest(false); r.setViewport(0, 0, w, h); }
    r.render(this.scene, this.cam);
  },
  passo(dt, ix, iz, relativoCamara = true) {
    const len = Math.hypot(ix, iz);
    if (len > 1) { ix /= len; iz /= len; }
    const corre = this.keys.ShiftLeft || this.keys.ShiftRight;
    const vmax = (corre ? 3.6 : 2.1) * Math.min(1, len);
    let dx, dz;
    if (relativoCamara) { const fw = [Math.sin(this.camYaw), Math.cos(this.camYaw)], rt = [-Math.cos(this.camYaw), Math.sin(this.camYaw)]; dx = fw[0] * iz + rt[0] * ix; dz = fw[1] * iz + rt[1] * ix; }
    else { dx = ix; dz = -iz; }
    this.vel += ((len > 0.05 ? vmax : 0) - this.vel) * Math.min(1, dt * 10);
    if (len > 0.05) {
      const alvo = Math.atan2(dx, dz);
      let d = alvo - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
      this.yaw += d * Math.min(1, dt * 12);
      const n = Math.hypot(dx, dz) || 1, sx = dx / n * this.vel * dt, sz = dz / n * this.vel * dt;
      if (this.livre(this.pos.x + sx, this.pos.z + sz)) { this.pos.x += sx; this.pos.z += sz; }
      else if (this.livre(this.pos.x + sx, this.pos.z)) this.pos.x += sx;
      else if (this.livre(this.pos.x, this.pos.z + sz)) this.pos.z += sz;
    }
    let melhor = null, dm = 1e9;
    this.interativos.forEach(it => { const d = Math.hypot(it.x - this.pos.x, it.z - this.pos.z); if (d < it.r && d < dm) { dm = d; melhor = it; } });
    if ((melhor && melhor.mid) !== (this.foco && this.foco.mid)) { this.foco = melhor; UI.mostrarInteracao(melhor); }
    const esp = espacoEm(this.pos.x, this.pos.z);
    const nome = esp ? esp.nome : (this.pos.z < -3.5 ? 'Exterior' : '');
    if (nome !== this.salaAtual) { this.salaAtual = nome; UI.mostrarSala(nome); }
  },
  mover(dt) {
    const k = this.keys;
    const ix = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0) + this.joy.x;
    const iz = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0) + this.joy.y;
    if (Math.hypot(ix, iz) > 0.05 && this.caminho) this.pararCaminho();
    if (this.caminho) {
      // segue o caminho calculado (clique no chão): direção no mundo para o próximo ponto
      let alvo = this.caminho[0];
      while (alvo && Math.hypot(alvo[0] - this.pos.x, alvo[1] - this.pos.z) < 0.18) { this.caminho.shift(); alvo = this.caminho[0]; }
      if (!alvo) { this.pararCaminho(); this.passo(dt, 0, 0, true); }
      else {
        const dx = alvo[0] - this.pos.x, dz = alvo[1] - this.pos.z, l = Math.hypot(dx, dz), lento = this.caminho.length === 1 ? Math.min(1, l / 0.6 + 0.35) : 1;
        const x0 = this.pos.x, z0 = this.pos.z;
        this.passo(dt, dx / l * lento, -dz / l * lento, false);
        if (Math.hypot(this.pos.x - x0, this.pos.z - z0) < 1e-4 && this.vel > 0.5) this.bloqueado = (this.bloqueado || 0) + dt; else this.bloqueado = 0;
        if (this.bloqueado > 0.6) this.pararCaminho();
        // a câmara roda suavemente para trás do aluno
        let d = this.yaw - this.camYaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.camYaw += d * Math.min(1, dt * (this.modoCam === 'atras' ? 3 : 1.5));
      }
    } else if (this.modoCam === 'atras') {
      // câmara atrás: A/D rodam o aluno e a câmara, W/S andam para a frente e para trás
      if (Math.abs(ix) > 0.05) this.camYaw -= Math.max(-1, Math.min(1, ix)) * dt * 2.2;
      this.passo(dt, 0, iz, true);
      if (Math.abs(iz) < 0.05 && Math.abs(ix) > 0.05) { let d = this.camYaw - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * Math.min(1, dt * 12); }
    } else this.passo(dt, ix, iz, true);
    const amp = Math.min(1, this.vel / 2.1);
    this.fase += dt * (5 + this.vel * 2.4) * (amp > 0.05 ? 1 : 0);
    this.aluno.position.set(this.pos.x, 0, this.pos.z);
    this.aluno.rotation.y = this.yaw;
    animarAluno(this.aluno, this.fase, amp, this.t);
    if (k.KeyQ) this.camYaw += dt * 1.8;
    if (k.KeyR) this.camYaw -= dt * 1.8;
  },
  animarObjetos(dt) {
    const red = UI.reduzir;
    if (this.alvoMarca && this.alvoMarca.visible) { const s = 1 + (red ? 0 : Math.sin((this.t - this.alvoMarca.userData.t0) * 6) * 0.12); this.alvoMarca.scale.set(s, s, s); }
    Object.values(this.salas).forEach(o => {
      if (o.lupa) {   // lupa a rodar devagar e a flutuar; o anel pulsa
        if (o.etiqueta) o.etiqueta.visible = this.cam.position.distanceTo(o.terminal.position) > 1.0;
        if (!red) { o.lupa.rotation.y += dt * 0.9; o.terminal.position.y = o.lupaY + Math.sin(this.t * 1.6 + o.lupaY) * 0.05; }
        o.anel.material.opacity = 0.4 + (red ? 0.15 : Math.sin(this.t * 3) * 0.15);
      }
      if (o.caixas) o.caixas.forEach(c => { if (c.visible && c.userData.alvo) c.position.lerp(c.userData.alvo, red ? 1 : Math.min(1, dt * 5)); });
      if (o.zonas) Object.values(o.zonas).forEach(z => {
        const alvo = z.on ? 1 : 0; z.v = (z.v || 0) + (alvo - (z.v || 0)) * (red ? 1 : Math.min(1, dt * 6));
        z.lamp.material.emissive.setRGB(1.0 * z.v, 0.86 * z.v, 0.45 * z.v);
        z.poca.material.opacity = 0.5 * z.v; z.cone.material.opacity = 0.1 * z.v; z.luz.intensity = 6 * z.v;
      });
      if (o.cartao && o.cartao.visible) {
        const k = Math.min(1, (this.t - (o.cartao.userData.t0 || 0)) / (red ? 0.01 : 1.2));
        o.cartao.position.set(o.imp.x, 0.97 - 0.04 * (1 - k), o.imp.y - k * 0.32);
      }
    });
    Object.entries(this.folhas).forEach(([id, leaves]) => {
      const p = PORTAS[id], b = p.box, cx = (b[0] + b[2]) / 2, cz = (b[1] + b[3]) / 2;
      const perto = Math.hypot(this.pos.x - cx, this.pos.z - cz) < 2.3 || (this.vista && this.cam.position.distanceTo(new THREE.Vector3(cx, 1.5, cz)) < 2.5);
      const alvo = p.trancada ? 0 : (p.vistaAberta || perto ? 1 : 0);
      p.abertura += (alvo - p.abertura) * (red ? 1 : Math.min(1, dt * 3));
      leaves.forEach(l => { l.pivot.rotation.y = l.abre * p.abertura; });
    });
    // folhas abertas: segmentos que também travam a câmara (a folha não tapa o aluno à entrada da sala)
    const segs = this.segFolhas || (this.segFolhas = []); segs.length = 0;
    const v0 = this.vTmp0 || (this.vTmp0 = new THREE.Vector3()), v1 = this.vTmp1 || (this.vTmp1 = new THREE.Vector3());
    Object.entries(this.folhas).forEach(([id, leaves]) => {
      if (PORTAS[id].abertura < 0.25) return;
      leaves.forEach(l => { l.pivot.updateMatrixWorld(true); l.orient.localToWorld(v0.set(0, 0, 0)); l.orient.localToWorld(v1.set(l.larg, 0, 0)); segs.push([v0.x, v0.z, v1.x, v1.z]); });
    });
  },
  posicionarCamara(dt) {
    const cam = this.cam;
    const setFov = f => { if (Math.abs(cam.fov - f) > 0.05) { cam.fov = f; cam.updateProjectionMatrix(); } };
    if (this.vista) {
      const v = this.vistaMid ? this.calcVista(this.vistaMid) : this.vista;
      const k = UI.reduzir || cam.position.distanceTo(v.pos) > 5 ? 1 : Math.min(1, dt * 3);
      if (k === 1) this.olhar = v.alvo.clone();
      cam.position.lerp(v.pos, k);
      this.olhar = (this.olhar || v.alvo.clone()).lerp(v.alvo, k);
      setFov(v.fov || 58); cam.lookAt(this.olhar); return;
    }
    setFov(58);
    const alvo = new THREE.Vector3(this.pos.x, 1.45, this.pos.z);
    this.espacoCam = espacoEm(this.pos.x, this.pos.z);
    if (this.primeira) {
      cam.position.set(this.pos.x, 1.58, this.pos.z);
      const p = -Math.max(-0.9, Math.min(0.9, this.camPitch - 0.52));
      cam.lookAt(this.pos.x + Math.sin(this.camYaw) * Math.cos(p), 1.58 + Math.sin(p), this.pos.z + Math.cos(this.camYaw) * Math.cos(p));
      this.olhar = null; return;
    }
    const d = this.camDist;
    const bate = pitch => {
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      for (let s = 0.35; s <= d; s += 0.1) {
        const x = alvo.x - Math.sin(this.camYaw) * cp * s, y = alvo.y + sp * s, z = alvo.z - Math.cos(this.camYaw) * cp * s;
        if (this.solidoCamara(x, z, y)) return s;
      }
      return null;
    };
    let pitch = this.camPitch, hit = bate(pitch);
    // perto de paredes a câmara aproxima-se do aluno (por cima do ombro) em vez de subir para uma vista de cima
    const pitchMax = Math.max(this.camPitch, 0.4);
    while (hit !== null && hit < 1.2 && pitch < pitchMax) { pitch += 0.05; hit = bate(pitch); }
    this.pitchEf = this.pitchEf == null ? pitch : this.pitchEf + (pitch - this.pitchEf) * (UI.reduzir ? 1 : Math.min(1, dt * 6));
    const pe = Math.max(this.pitchEf, pitch - 0.25);
    let dist = d;
    const h2 = bate(pe); if (h2 !== null) dist = Math.max(0.35, h2 - 0.2);   // encostado a um obstáculo, a câmara chega-se ao ombro em vez de o atravessar
    // dentro do edifício, a câmara fica abaixo do teto (aproxima-se em vez de atravessar o teto)
    if (PLANTA.volumes.some(r => inRect(r, this.pos.x, this.pos.z)) && !(espacoEm(this.pos.x, this.pos.z) || {}).id?.startsWith('escadas')) dist = Math.min(dist, Math.max(0.9, (PLANTA.peDireito - 0.25 - alvo.y) / Math.max(0.05, Math.sin(pe))));   // sem nunca afastar a câmara para lá de um obstáculo
    const cp = Math.cos(pe), sp = Math.sin(pe);
    const dir = new THREE.Vector3(-Math.sin(this.camYaw) * cp, sp, -Math.cos(this.camYaw) * cp);
    if (dir.y < 0) dist = Math.max(0.8, Math.min(dist, (alvo.y - 0.3) / -dir.y));   // olhar de baixo: a câmara fica acima do chão
    if (pe < 0.15) alvo.y += (0.15 - pe) * 0.6;
    const want = alvo.clone().addScaledVector(dir, dist);
    const k = UI.reduzir ? 1 : Math.min(1, dt * 9);
    cam.position.lerp(want, this.cIni ? k : 1); this.cIni = true;
    this.olhar = (this.olhar || alvo.clone()).lerp(alvo, Math.min(1, dt * 12));
    cam.lookAt(this.olhar);
    // uma folha aberta mesmo encostada à câmara esconde-se (não enche o ecrã com o vidro da porta)
    if (this.vTmp0 && this.folhas) Object.entries(this.folhas).forEach(([id, leaves]) => leaves.forEach(l => {
      l.orient.localToWorld(this.vTmp0.set(0, 0, 0)); l.orient.localToWorld(this.vTmp1.set(l.larg, 0, 0));
      const ax = this.vTmp0.x, az = this.vTmp0.z, dx = this.vTmp1.x - ax, dz = this.vTmp1.z - az, x = cam.position.x, z = cam.position.z;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
      l.pivot.visible = !(PORTAS[id].abertura > 0.05 && cam.position.y < PLANTA.alturaPorta + 0.3 && Math.hypot(x - ax - t * dx, z - az - t * dz) < 0.45);
    }));
  }
};
