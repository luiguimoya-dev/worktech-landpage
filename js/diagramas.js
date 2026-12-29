// ===== Panel Worktech · Dibujos de los equipos para marcar golpes, rayas, manchas… =====
// Cada vista tiene su tamaño (w, h) y su dibujo. Las marcas se guardan como { v: vista, x, y, c: código } con x, y de 0 a 1.
const DANOS = { A: "Aberturas", D: "Desgaste", E: "Etiquetas", F: "Faltante", G: "Golpes", L: "Líquido", M: "Manchas", R: "Rayas", S: "Suciedad", O: "Otras" };
const VISTAS = (() => {
  const r = (x, y, w, h, rx = 3, c = "d1") => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
  const o = (x, y, q, c = "d2") => `<circle class="${c}" cx="${x}" cy="${y}" r="${q}"/>`;
  const l = d => `<path class="dl" d="${d}"/>`;
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const rejilla = (x, y, w, n, paso = 5) => rep(n, i => l(`M${x} ${y + i * paso}h${w}`));
  const teclas = (x, y, w, h, fil, col) => rep(fil, f => rep(col, c => r(x + c * w / col + .8, y + f * h / fil + .8, w / col - 1.6, h / fil - 1.6, 1.2, "d2")));
  const tornillos = p => p.map(([x, y]) => o(x, y, 2.2)).join("");
  const ventilador = (x, y, q) => o(x, y, q, "d1") + o(x, y, q * .72, "d2") + o(x, y, q * .22, "d1") + rep(6, i => { const a = i * Math.PI / 3; return l(`M${x + Math.cos(a) * q * .24} ${y + Math.sin(a) * q * .24}L${x + Math.cos(a + .5) * q * .68} ${y + Math.sin(a + .5) * q * .68}`); });
  const puertos = (x, y, n, paso, w = 7, h = 4) => rep(n, i => r(x + i * paso, y, w, h, 1, "d3"));

  const laptop = [
    { id: "lap-abierta", t: "Pantalla y teclado", w: 240, h: 170, s: r(38, 6, 164, 98, 6) + r(45, 12, 150, 84, 2, "d3") + o(120, 9, 1.2) + `<path class="d1" d="M38 106h164l28 52q2 6-5 6H15q-7 0-5-6z"/>` + `<g transform="translate(0 0)">${teclas(48, 110, 144, 28, 4, 13)}</g>` + r(94, 143, 52, 16, 2, "d2") },
    { id: "lap-tapa", t: "Tapa", w: 240, h: 170, s: r(18, 14, 204, 138, 10) + r(110, 74, 20, 20, 4, "d2") + r(50, 152, 34, 6, 2, "d2") + r(156, 152, 34, 6, 2, "d2") },
    { id: "lap-base", t: "Base", w: 240, h: 170, s: r(18, 14, 204, 142, 8) + rejilla(48, 34, 62, 5) + rejilla(130, 34, 62, 5) + r(92, 84, 56, 26, 2, "d2") + r(30, 24, 26, 4, 2, "d2") + r(184, 24, 26, 4, 2, "d2") + r(30, 143, 26, 4, 2, "d2") + r(184, 143, 26, 4, 2, "d2") + tornillos([[26, 22], [214, 22], [26, 148], [214, 148], [120, 22], [120, 148]]) },
    { id: "lap-izq", t: "Lado izquierdo", w: 240, h: 40, s: `<path class="d1" d="M12 12h216q4 0 4 5l-3 12q-1 3-5 3H16q-4 0-5-3L8 17q0-5 4-5z"/>` + l("M9 18h222") + o(24, 25, 3, "d3") + r(38, 21, 14, 8, 1, "d3") + puertos(60, 22, 3, 16, 11, 5) },
    { id: "lap-der", t: "Lado derecho", w: 240, h: 40, s: `<path class="d1" d="M12 12h216q4 0 4 5l-3 12q-1 3-5 3H16q-4 0-5-3L8 17q0-5 4-5z"/>` + l("M9 18h222") + puertos(150, 22, 2, 16, 11, 5) + o(196, 25, 2.4, "d3") + r(208, 21, 12, 8, 1, "d3") },
  ];
  const pc = [
    { id: "pc-frente", t: "Frente", w: 110, h: 190, s: r(10, 8, 90, 174, 6) + r(18, 18, 74, 16, 2, "d2") + l("M22 26h60") + o(28, 46, 4, "d3") + puertos(42, 44, 3, 14, 10, 4) + rejilla(22, 66, 66, 18, 6) },
    { id: "pc-lado", t: "Lado (tapa)", w: 190, h: 190, s: r(10, 8, 170, 174, 6) + r(24, 24, 128, 142, 4, "d3") + tornillos([[168, 24], [168, 166]]) },
    { id: "pc-interior", t: "Interior", w: 190, h: 190, s: r(10, 8, 170, 174, 6) + r(20, 18, 96, 108, 3, "d2") + r(48, 30, 32, 32, 3) + ventilador(64, 46, 15) + rep(4, i => r(90 + i * 6, 26, 3.4, 44, 1)) + r(26, 80, 84, 20, 3) + ventilador(48, 90, 8) + ventilador(82, 90, 8) + r(20, 138, 70, 36, 3, "d2") + ventilador(42, 156, 13) + rep(4, i => r(126, 22 + i * 24, 44, 18, 2, "d2")) + r(126, 130, 44, 40, 2, "d2") },
    { id: "pc-atras", t: "Atrás", w: 110, h: 190, s: r(10, 8, 90, 174, 6) + r(18, 16, 26, 58, 2, "d2") + puertos(23, 22, 1, 0, 14, 7) + puertos(23, 34, 1, 0, 14, 5) + puertos(23, 44, 1, 0, 14, 5) + o(26, 60, 2.6, "d3") + o(36, 60, 2.6, "d3") + ventilador(72, 38, 19) + rep(6, i => r(18, 82 + i * 8, 52, 5, 1, "d2")) + r(18, 136, 74, 38, 3, "d2") + ventilador(42, 155, 14) + r(68, 146, 17, 13, 2, "d3") },
  ];
  const aio = [
    { id: "aio-frente", t: "Pantalla", w: 230, h: 170, s: r(12, 8, 206, 118, 5) + r(18, 14, 194, 98, 2, "d3") + o(115, 11, 1.2) + r(102, 126, 26, 24, 0, "d2") + r(70, 148, 90, 10, 4) },
    { id: "aio-atras", t: "Atrás", w: 230, h: 170, s: r(12, 8, 206, 118, 5) + rejilla(60, 22, 110, 4) + r(84, 50, 62, 50, 4, "d2") + puertos(160, 104, 4, 12, 9, 5) + r(102, 100, 26, 50, 3, "d2") + r(70, 148, 90, 10, 4) },
    { id: "aio-lado", t: "Lado", w: 70, h: 170, s: r(26, 8, 14, 118, 4) + puertos(30, 66, 1, 0, 6, 10) + puertos(30, 82, 1, 0, 6, 10) + `<path class="d2" d="M40 84l12 62h-8L34 106z"/>` + r(8, 146, 54, 10, 4) },
    { id: "aio-teclado", t: "Teclado y mouse", w: 230, h: 80, s: r(8, 12, 164, 56, 5) + teclas(13, 17, 154, 46, 5, 15) + r(186, 14, 34, 52, 17) + l("M203 14v20M186 36h34") },
  ];
  const impresora = [
    { id: "imp-frente", t: "Frente", w: 220, h: 160, s: `<path class="d1" d="M52 34l6-26h92l6 26z"/>` + r(14, 32, 160, 84, 8) + r(174, 46, 34, 70, 6) + rep(4, i => r(179 + i * 6.6, 60, 5, 46, 1.5, "d3")) + r(26, 42, 70, 18, 3, "d2") + r(32, 46, 22, 10, 1, "d3") + rep(4, i => o(64 + i * 8, 51, 2.4, "d3")) + r(34, 84, 120, 12, 3, "d2") + `<path class="d1" d="M46 92h96l12 48H34z"/>` },
    { id: "imp-escaner", t: "Escáner abierto", w: 220, h: 160, s: `<path class="d1" d="M22 74l14-64h136l8 64z"/>` + `<path class="d2" d="M36 66l10-48h116l6 48z"/>` + r(14, 74, 160, 76, 7) + r(30, 82, 128, 46, 2, "d3") + r(174, 84, 34, 66, 6) + r(26, 134, 60, 10, 2, "d2") },
    { id: "imp-atras", t: "Atrás", w: 220, h: 160, s: `<path class="d1" d="M56 44l-4-34h116l-4 34z"/>` + r(18, 42, 184, 100, 8) + r(50, 60, 120, 30, 3, "d2") + r(30, 116, 16, 12, 2, "d3") + r(168, 116, 14, 10, 2, "d3") + r(86, 104, 48, 22, 2, "d2") },
    { id: "imp-interior", t: "Interior (cabezal)", w: 220, h: 160, s: r(12, 20, 196, 124, 8) + r(26, 34, 168, 80, 4, "d2") + r(26, 62, 168, 5, 1) + r(112, 44, 48, 44, 4) + rep(4, i => r(117 + i * 10, 50, 8, 24, 1.5, "d3")) + `<path class="dl" d="M112 56C84 40 60 90 34 76"/>` + r(26, 100, 168, 7, 3) + rep(5, i => r(40 + i * 34, 98, 12, 11, 3, "d3")) + r(168, 118, 26, 16, 2, "d3") },
  ];
  const otro = [["otr-frente", "Frente"], ["otr-atras", "Atrás"], ["otr-lado", "Lado"], ["otr-arriba", "Arriba"]].map(([id, t]) => ({ id, t, w: 160, h: 110, s: r(10, 10, 140, 90, 8) + `<text class="dt" x="80" y="59" text-anchor="middle">${t}</text>` }));
  return { Laptop: laptop, "PC de escritorio": pc, "All in One": aio, Impresora: impresora, Otros: otro };
})();
const vistasDe = tipo => VISTAS[tipo] || VISTAS.Otros;
function diagramaHTML(tipo, marcas, editable) {
  const tag = editable ? "button type=\"button\"" : "span";
  return `<div class="dg">${vistasDe(tipo).map(v => `<figure class="dg__v" data-v="${v.id}" style="--w:${v.w};--h:${v.h}"><div class="dg__b"><svg viewBox="0 0 ${v.w} ${v.h}" aria-hidden="true">${v.s}</svg>${
    marcas.map((m, i) => m.v === v.id ? `<${tag} class="dg__m" data-m="${i}" style="left:${m.x * 100}%;top:${m.y * 100}%" ${editable ? `aria-label="Quitar marca: ${DANOS[m.c]}"` : ""}>${m.c}</${editable ? "button" : "span"}>` : "").join("")}</div><figcaption>${v.t}</figcaption></figure>`).join("")}</div>`;
}
const cuentaDanos = marcas => Object.keys(DANOS).map(c => [c, marcas.filter(m => m.c === c).length]).filter(x => x[1]);
