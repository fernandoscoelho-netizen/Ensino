// Utilitários de interface: escape, ícones SVG, números em pt-PT, avisos, janelas e ficheiros.

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const $ = (sel, el = document) => el.querySelector(sel);
export const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

const P = {
  livro: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/>',
  sim: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M6 13l3-4 3 3 3-5 3 6"/><path d="M8 21h8M12 17v4"/>',
  bancada: '<path d="M3 10h18M5 10v10M19 10v10"/><rect x="6" y="4" width="6" height="6" rx="1"/><path d="M14 6h4v4"/>',
  osc: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M6 13c2-6 3-6 4 0s2 6 4 0 2-6 4 0"/>',
  gen: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M6 12h2l1-3 2 6 2-6 1 3h4"/>',
  fonte: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="15" r="1.6"/><circle cx="16" cy="15" r="1.6"/><path d="M7 9h4M15 9h2"/>',
  mult: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><rect x="8.5" y="5" width="7" height="4" rx=".5"/><circle cx="12" cy="14" r="2.6"/><path d="M12 14l1.6-1.6"/>',
  cap: '<path d="M4 12h6M14 12h6M10 6v12M14 6v12"/>',
  formula: '<path d="M7 4h10M7 20h10M8 4l6 8-6 8"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  prof: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  lua: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  projetar: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>', voltar: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  escudo: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',
  camara: '<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', lixo: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  grafico: '<path d="M4 20V4M4 20h16"/><path d="M7 15l4-4 3 3 5-6"/>', copiar: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'
};
export const icon = (n, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;

// números em pt-PT
export function fmt(v, dec = 3) {
  if (v === null || v === undefined || v === "" || !isFinite(v)) return "—";
  const a = Math.abs(v);
  let d = dec;
  if (a !== 0 && a < 1) d = Math.max(dec, Math.ceil(-Math.log10(a)) + 2);
  return Number(v).toLocaleString("pt-PT", { maximumFractionDigits: Math.min(d, 8), useGrouping: a >= 10000 });
}
export function num(txt) {
  if (txt === null || txt === undefined) return NaN;
  let s = String(txt).trim().replace(/\s/g, "").replace("−", "-");
  if (!s) return NaN;
  if (s.includes(",") && s.includes(".")) s = s.replace(/\./g, "");
  s = s.replace(",", ".");
  const m = s.match(/^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)\s*([a-zA-Zµ]*)$/i);
  if (!m) return NaN;
  let v = parseFloat(m[1]); const suf = m[2];
  const mult = { k: 1e3, K: 1e3, M: 1e6, m: 1e-3, u: 1e-6, "µ": 1e-6, n: 1e-9, p: 1e-12 };
  if (suf && suf.length === 1 && mult[suf]) v *= mult[suf];
  return v;
}
export const perto = (v, alvo, tol = 0.02) => isFinite(v) && (alvo === 0 ? Math.abs(v) < 1e-9 : Math.abs(v - alvo) <= Math.abs(alvo) * tol + 1e-12);
export const nota20 = (p, m) => (m ? Math.round((p / m) * 200) / 10 : 0);
export const pct = (p, m) => (m ? Math.round((p / m) * 100) : 0);

export function ucClasse(uc) { return "uc-" + uc; }
export const UCNOME = { UC01988: "Analisar o funcionamento de circuitos", UC01992: "Implementar circuitos com componentes passivos", UC03116: "Desenho esquemático e simulação" };

let toastBox;
export function aviso(msg, tipo = "ok") {
  if (!toastBox) { toastBox = document.createElement("div"); toastBox.className = "toast-container position-fixed bottom-0 end-0 p-3"; document.body.appendChild(toastBox); }
  const t = document.createElement("div");
  t.className = "toast align-items-center border-0 show"; t.setAttribute("role", tipo === "erro" ? "alert" : "status");
  t.style.background = tipo === "erro" ? "var(--bad)" : tipo === "info" ? "var(--accent)" : "var(--ok)"; t.style.color = "#fff";
  t.innerHTML = `<div class="d-flex"><div class="toast-body">${msg}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" aria-label="Fechar"></button></div>`;
  t.querySelector("button").onclick = () => t.remove();
  toastBox.appendChild(t); setTimeout(() => t.remove(), tipo === "erro" ? 7000 : 3500);
}

// janela modal genérica (Bootstrap)
export function janela({ titulo, corpo, botoes = [], grande = false }) {
  const m = document.createElement("div");
  m.className = "modal fade"; m.tabIndex = -1;
  m.innerHTML = `<div class="modal-dialog ${grande ? "modal-xl" : "modal-lg"} modal-dialog-scrollable"><div class="modal-content">
    <div class="modal-header"><h2 class="modal-title h4">${titulo}</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button></div>
    <div class="modal-body">${corpo}</div>
    <div class="modal-footer">${botoes.map((b, i) => `<button type="button" class="btn ${b.classe || "btn-outline-secondary"}" data-i="${i}">${b.texto}</button>`).join("")}
      <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Fechar</button></div></div></div>`;
  document.body.appendChild(m);
  const md = new bootstrap.Modal(m);
  m.querySelectorAll("[data-i]").forEach(b => b.onclick = () => botoes[+b.dataset.i].acao?.(m, md));
  m.addEventListener("hidden.bs.modal", () => m.remove());
  md.show(); return { el: m, md };
}

// guardar ficheiro: tenta descarregar; mostra sempre uma alternativa para copiar
export function guardarFicheiro(nome, conteudo, mime = "text/plain") {
  try {
    const b = new Blob([conteudo], { type: mime + ";charset=utf-8" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = nome;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  } catch (e) { console.warn(e); }
  const curto = conteudo.length < 400000;
  janela({
    titulo: "Ficheiro «" + esc(nome) + "»",
    corpo: `<p>Se o ficheiro não foi descarregado (alguns visualizadores bloqueiam transferências), copie o conteúdo abaixo e guarde-o num ficheiro com o nome <code>${esc(nome)}</code>.</p>
      ${curto ? `<textarea class="form-control mono" rows="10" readonly id="txt-ficheiro">${esc(conteudo)}</textarea>` : "<p>O conteúdo é demasiado grande para mostrar aqui.</p>"}`,
    botoes: curto ? [{ texto: icon("copiar", 18) + " Copiar", classe: "btn-primary", acao: async (m) => {
      const ta = m.querySelector("#txt-ficheiro");
      try { await navigator.clipboard.writeText(ta.value); aviso("Copiado."); } catch { ta.focus(); ta.select(); aviso("Selecionado: use Ctrl+C.", "info"); }
    } }] : []
  });
}

export function csv(linhas) {
  return "﻿" + linhas.map(l => l.map(c => {
    const s = String(c ?? ""); return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }).join(";")).join("\r\n");
}
export function lerFicheiroTexto(file) {
  return new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(f.result); f.onerror = rej; f.readAsText(file); });
}
export const baralhar = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const sorteio = (a) => a[Math.floor(Math.random() * a.length)];
export const dataPt = (iso) => iso ? new Date(iso).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short" }) : "—";
export function tema() { return document.documentElement.getAttribute("data-bs-theme") === "dark" ? "dark" : "light"; }
export function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
