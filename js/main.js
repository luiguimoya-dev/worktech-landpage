// ===== Worktech — interacciones de la página =====
const WA = "https://wa.me/59163077755?text=";
const WA_DEV = "https://wa.me/59173030057?text=";
const esc = s => encodeURIComponent(s);

// ---------- Servicios (de las hojas de recepción + servicios comunes) ----------
const CATS = [
  { id: "rep", name: "Reparación" },
  { id: "mant", name: "Mantenimiento" },
  { id: "imp", name: "Impresoras" },
  { id: "soft", name: "Software y datos" },
  { id: "emp", name: "Empresas" },
];
const SERVICES = [
  { c: "rep", icon: "zap", name: "Servicio Express Premium", desc: "Servicio especial sin esperas: pasa primero, repuestos originales e insumos de primera." },
  { c: "rep", icon: "search", name: "Diagnóstico de fallas", desc: "Encontramos el origen exacto del problema y te lo explicamos antes de reparar." },
  { c: "rep", icon: "board", name: "Reparación de placa y electrónica", desc: "Equipos que no encienden, cortos, soldadura y cambio de componentes." },
  { c: "rep", icon: "laptop", name: "Pantallas, teclados y bisagras", desc: "Cambio de pantallas, teclados, touchpads, carcasas y bisagras de laptops." },
  { c: "rep", icon: "plug", name: "Baterías, cargadores y fuentes", desc: "Problemas de carga y encendido: batería, adaptador y fuente de poder." },
  { c: "mant", icon: "wrench", name: "Mantenimiento preventivo y correctivo", desc: "Alarga la vida de tu equipo y evita fallas costosas." },
  { c: "mant", icon: "fan", name: "Limpieza de componentes electrónicos", desc: "Retiramos polvo y suciedad para evitar el sobrecalentamiento." },
  { c: "mant", icon: "cpu", name: "Cambio de pasta térmica", desc: "Baja la temperatura del procesador y recupera rendimiento." },
  { c: "mant", icon: "ram", name: "Actualización de hardware", desc: "Instalación de SSD, ampliación de RAM y mejoras de rendimiento." },
  { c: "mant", icon: "sparkles", name: "Repotenciamiento de PC y laptop", desc: "Revive tu equipo antiguo con SSD, más RAM, limpieza y sistema optimizado." },
  { c: "mant", icon: "monitor", name: "Mantenimiento de All in One", desc: "Apertura, limpieza interna, pasta térmica y revisión de pantalla y fuente." },
  { c: "mant", icon: "box", name: "Armado de PC a medida", desc: "Te asesoramos y armamos un equipo para oficina, estudio o gaming." },
  { c: "imp", icon: "printer", name: "Recarga de tintas", desc: "Recarga y purga del sistema de tinta continua." },
  { c: "imp", icon: "sparkles", name: "Cabezales", desc: "Limpieza, mantenimiento correctivo y cambio de cabezales." },
  { c: "imp", icon: "settings", name: "Atasco de hoja y flex sensorial", desc: "Reparación de atascos de papel y cambio de flex sensorial." },
  { c: "imp", icon: "receipt", name: "Reseteo de contador de hojas", desc: "Reseteo de almohadillas y contador para que vuelva a imprimir." },
  { c: "imp", icon: "board", name: "Tarjeta lógica y fuente de energía", desc: "Cambio de tarjeta lógica y de fuente de energía de impresoras." },
  { c: "soft", icon: "window", name: "Instalación de sistema operativo", desc: "Windows instalado desde cero, con drivers y actualizaciones." },
  { c: "soft", icon: "zap", name: "Optimización del sistema", desc: "Tu equipo más rápido: arranque, limpieza y ajustes de rendimiento." },
  { c: "soft", icon: "shield", name: "Eliminación de virus, malware y spyware", desc: "Limpieza completa y protección con antivirus." },
  { c: "soft", icon: "lock", name: "Eliminación de contraseñas", desc: "Recupera el acceso a tu equipo (presentando documentos de propiedad)." },
  { c: "soft", icon: "key", name: "Licencias de Windows y Office", desc: "Activación de licencias originales de Windows y Microsoft Office." },
  { c: "soft", icon: "download", name: "Instalación y actualización de software", desc: "Programas de oficina, diseño, navegadores y multimedia." },
  { c: "soft", icon: "database", name: "Copias de seguridad y recuperación de datos", desc: "Respaldamos tu información y recuperamos archivos perdidos." },
  { c: "emp", icon: "home", name: "Servicio externo a domicilio", desc: "Vamos a tu casa u oficina para instalación y soporte." },
  { c: "emp", icon: "briefcase", name: "Soporte TI para empresas", desc: "Planes de mantenimiento periódico para todos tus equipos." },
  { c: "emp", icon: "bulb", name: "Asesoría tecnológica", desc: "Te orientamos para comprar, mejorar o renovar tus equipos." },
];

// ---------- Ilustraciones de servicios (SVG propio, colores del tema) ----------
const IA = (() => {
  const sh = (cx, cy, w) => `<ellipse class="f-sh" cx="${cx}" cy="${cy}" rx="${w}" ry="4"/>`;
  const laptop = (cx, by, w = 92, scr = "") => { const h = w * .6, x = cx - w / 2, y = by - h - 6;
    return `${sh(cx, by + 3, w * .6)}<rect class="f-k" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><rect class="f-scr" x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="3"/>
      <g transform="translate(${x + 5} ${y + 5})">${scr}</g><path class="f-w" d="M${x - 10} ${by - 6}h${w + 20}l-6 7H${x - 4}z"/><rect class="f-l" x="${cx - 9}" y="${by - 6}" width="18" height="2.4" rx="1.2"/>`; };
  const tower = (x, by, h = 70) => `${sh(x + 19, by + 3, 26)}<rect class="f-k" x="${x}" y="${by - h}" width="38" height="${h}" rx="6"/><rect class="f-scr" x="${x + 6}" y="${by - h + 8}" width="26" height="5" rx="2.5"/><circle class="f-a" cx="${x + 19}" cy="${by - h + 26}" r="7"/><circle class="f-k" cx="${x + 19}" cy="${by - h + 26}" r="3"/><rect class="f-scr" x="${x + 6}" y="${by - 16}" width="26" height="3" rx="1.5"/>`;
  const printer = (cx, by, w = 92) => { const x = cx - w / 2;
    return `${sh(cx, by + 3, w * .55)}<rect class="f-w" x="${x + 14}" y="${by - 58}" width="${w - 28}" height="20" rx="2"/><rect class="f-k" x="${x}" y="${by - 44}" width="${w}" height="38" rx="8"/><rect class="f-scr" x="${x + 10}" y="${by - 36}" width="22" height="9" rx="2"/><circle class="f-a" cx="${x + w - 14}" cy="${by - 31}" r="3"/><rect class="f-w" x="${x + 12}" y="${by - 12}" width="${w - 24}" height="10" rx="2"/>`; };
  const chip = (cx, cy, s = 26) => { let p = ""; for (let i = 0; i < 4; i++) { const o = -s / 2 + 5 + i * (s - 10) / 3; p += `<rect class="f-l" x="${cx + o - 1.2}" y="${cy - s / 2 - 5}" width="2.4" height="5"/><rect class="f-l" x="${cx + o - 1.2}" y="${cy + s / 2}" width="2.4" height="5"/><rect class="f-l" x="${cx - s / 2 - 5}" y="${cy + o - 1.2}" width="5" height="2.4"/><rect class="f-l" x="${cx + s / 2}" y="${cy + o - 1.2}" width="5" height="2.4"/>`; }
    return `${p}<rect class="f-k" x="${cx - s / 2}" y="${cy - s / 2}" width="${s}" height="${s}" rx="4"/><rect class="f-b" x="${cx - s / 4}" y="${cy - s / 4}" width="${s / 2}" height="${s / 2}" rx="2"/>`; };
  const board = (x, y, w = 110, h = 62) => `${sh(x + w / 2, y + h + 5, w * .5)}<rect class="f-g" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><path class="f-trace" d="M${x + 8} ${y + 14}h22v18h18M${x + 8} ${y + 48}h30v-10h20M${x + w - 8} ${y + 12}h-20v14M${x + w - 10} ${y + 50}h-24"/>${chip(x + w * .42, y + h / 2, 22)}<rect class="f-k" x="${x + w - 30}" y="${y + 28}" width="20" height="9" rx="2"/><circle class="f-a" cx="${x + 14}" cy="${y + h - 10}" r="4"/>`;
  const ram = (x, y, w = 74) => `<rect class="f-g" x="${x}" y="${y}" width="${w}" height="20" rx="3"/>${[0, 1, 2, 3].map(i => `<rect class="f-k" x="${x + 6 + i * (w - 12) / 4}" y="${y + 4}" width="${(w - 12) / 4 - 4}" height="9" rx="1.5"/>`).join("")}<path class="f-a" d="M${x + 4} ${y + 17}h${w - 8}v3H${x + 4}z"/>`;
  const ssd = (x, y) => `<rect class="f-k" x="${x}" y="${y}" width="46" height="30" rx="5"/><rect class="f-b" x="${x + 6}" y="${y + 6}" width="22" height="6" rx="2"/><text class="t-w" x="${x + 6}" y="${y + 24}" font-size="8" font-weight="800">SSD</text>`;
  const bolt = (x, y, s = 1, c = "f-a") => `<path class="${c}" transform="translate(${x} ${y}) scale(${s})" d="M12 0 0 18h9l-3 14L20 12h-9z"/>`;
  const check = (cx, cy, r = 10) => `<circle class="f-ok" cx="${cx}" cy="${cy}" r="${r}"/><path class="s-w" d="M${cx - r * .45} ${cy}l${r * .32} ${r * .32} ${r * .6}-${r * .62}"/>`;
  const spark = (x, y, s = 1) => `<path class="f-a ia-tw" transform="translate(${x} ${y}) scale(${s})" d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2z"/>`;
  const mag = (cx, cy, r = 14) => `<g class="ia-mv"><circle class="s-k" cx="${cx}" cy="${cy}" r="${r}" fill="rgba(255,255,255,.55)" stroke-width="5"/><path class="s-k" stroke-width="7" stroke-linecap="round" d="M${cx + r * .72} ${cy + r * .72}l${r * .7} ${r * .7}"/></g>`;
  const wrench = (x, y, rot = 0) => `<g class="ia-rot" transform="translate(${x} ${y}) rotate(${rot})"><path class="f-b" d="M-4-26a10 10 0 0 0-6 13l-16 16a4 4 0 0 0 6 6l16-16a10 10 0 0 0 13-6l-6 2-5-5 2-6z" transform="translate(14 14)"/></g>`;
  const gear = (cx, cy, r = 12, c = "f-b") => { let t = ""; for (let i = 0; i < 8; i++) t += `<rect class="${c}" x="${cx - 3}" y="${cy - r - 4}" width="6" height="8" rx="1.5" transform="rotate(${i * 45} ${cx} ${cy})"/>`;
    return `<g class="ia-spin" style="transform-origin:${cx}px ${cy}px">${t}<circle class="${c}" cx="${cx}" cy="${cy}" r="${r}"/><circle class="f-soft" cx="${cx}" cy="${cy}" r="${r * .42}"/></g>`; };
  const shield = (cx, cy, s = 1, inner = "") => `<g transform="translate(${cx} ${cy}) scale(${s})"><path class="f-b" d="M0-24 20-16v12c0 14-9 23-20 28C-11 19-20 10-20-4v-12z"/>${inner}</g>`;
  const bar = (x, y, w, p, cls = "f-b") => `<rect class="f-soft" x="${x}" y="${y}" width="${w}" height="6" rx="3"/><rect class="${cls} ia-grow" x="${x}" y="${y}" width="${w * p}" height="6" rx="3"/>`;
  const drop = (x, y, c, s = 1) => `<path fill="${c}" transform="translate(${x} ${y}) scale(${s})" d="M0-12C5-5 8-1 8 3a8 8 0 0 1-16 0c0-4 3-8 8-15z"/>`;
  const win = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#0078d4" d="M0 2 9 .8v8.6H0zM10.2.6 22-1v10.4H10.2zM0 10.6h9v8.6L0 18zm10.2 0H22v10.6l-11.8-1.6z"/></g>`;
  const scrLines = (w, n = 3) => [...Array(n)].map((_, i) => `<rect class="f-soft" x="6" y="${8 + i * 8}" width="${w * (i % 2 ? .45 : .7)}" height="4" rx="2"/>`).join("");
  return [
    // 0 Express Premium
    () => `${laptop(92, 96, 86, `<rect class="f-b" x="6" y="6" width="${46}" height="5" rx="2.5"/>${bar(6, 30, 66, .92, "f-a")}`)}<g class="ia-zoom">${[0, 1, 2].map(i => `<rect class="f-b" x="${150 + i * 6}" y="${28 + i * 12}" width="${30 - i * 8}" height="4" rx="2" opacity="${.9 - i * .25}"/>`).join("")}</g>${bolt(146, 40, 1.9)}<circle class="f-w" cx="40" cy="30" r="15"/><circle class="s-k" cx="40" cy="30" r="11" fill="none" stroke-width="3"/><path class="s-k ia-hand" stroke-width="3" stroke-linecap="round" d="M40 30v-7" style="transform-origin:40px 30px"/><rect class="f-k" x="36" y="11" width="8" height="5" rx="1.5"/>`,
    // 1 Diagnóstico
    () => `${laptop(96, 98, 96, `<path class="s-b" fill="none" stroke-width="3" stroke-linejoin="round" d="M4 26h18l6-12 8 22 7-14 5 4h30"/>`)}${mag(132, 44, 16)}<circle fill="#ef4444" cx="160" cy="22" r="9"/><text class="t-w" x="160" y="26.5" text-anchor="middle" font-size="12" font-weight="900">!</text>`,
    // 2 Placa y electrónica
    () => `${board(28, 26)}<g class="ia-mv"><path class="f-k" d="M150 18l26-12 4 8-26 12z"/><path class="f-w" d="M128 46l22-28 6 4-22 28z"/><circle class="f-a ia-tw" cx="127" cy="48" r="4"/></g>${spark(118, 40, .8)}`,
    // 3 Pantallas, teclados y bisagras
    () => `${laptop(86, 98, 92, `<rect class="f-b" x="0" y="0" width="82" height="45" opacity=".25"/><path class="s-w" stroke-width="2" d="M58 4 50 18l8 6-6 14" fill="none"/>`)}<g class="ia-mv">${[0, 1, 2].map(i => `<rect class="f-w" x="${146 + (i % 2) * 18}" y="${22 + i * 20}" width="16" height="14" rx="3"/><rect class="f-soft" x="${150 + (i % 2) * 18}" y="${26 + i * 20}" width="8" height="5" rx="1.5"/>`).join("")}</g><circle class="s-a" cx="86" cy="92" r="9" fill="none" stroke-width="3" stroke-dasharray="4 3"/>`,
    // 4 Baterías, cargadores y fuentes
    () => `${sh(70, 95, 46)}<rect class="f-k" x="30" y="40" width="78" height="48" rx="8"/><rect class="f-k" x="108" y="56" width="8" height="16" rx="2"/>${[0, 1, 2, 3].map(i => `<rect class="f-ok ia-cell" style="animation-delay:${i * .2}s" x="${37 + i * 17}" y="47" width="13" height="34" rx="3"/>`).join("")}${bolt(62, 50, 1, "f-a")}<path class="s-k" fill="none" stroke-width="4" stroke-linecap="round" d="M116 64c20 0 18 26 40 26"/><rect class="f-w" x="152" y="76" width="30" height="24" rx="5"/><rect class="f-k" x="160" y="68" width="4" height="9"/><rect class="f-k" x="170" y="68" width="4" height="9"/>`,
    // 5 Mantenimiento preventivo
    () => `${tower(36, 98)}${laptop(126, 98, 80, scrLines(70))}${wrench(92, 22, -20)}${check(170, 30, 11)}`,
    // 6 Limpieza
    () => `${sh(84, 98, 40)}<rect class="f-k" x="44" y="18" width="80" height="80" rx="12"/><circle class="f-w" cx="84" cy="58" r="32"/><g class="ia-spin" style="transform-origin:84px 58px">${[0, 1, 2, 3, 4].map(i => `<path class="f-b" transform="rotate(${i * 72} 84 58)" d="M84 58c-4-14 2-26 14-26-2 10-6 18-14 26z"/>`).join("")}</g><circle class="f-k" cx="84" cy="58" r="7"/>${[[136, 30], [150, 52], [140, 70], [158, 38], [130, 84]].map(([x, y], i) => `<circle class="f-dust ia-dust" style="animation-delay:${i * .25}s" cx="${x}" cy="${y}" r="${3 + (i % 3)}"/>`).join("")}<g class="ia-mv"><rect class="f-a" x="156" y="60" width="10" height="34" rx="3" transform="rotate(30 161 77)"/><path class="f-k" d="M150 58h18l-2 10h-14z" transform="rotate(30 159 63)"/></g>`,
    // 7 Pasta térmica
    () => `${sh(80, 96, 44)}<rect class="f-g" x="36" y="34" width="88" height="60" rx="6"/>${chip(80, 64, 34)}<circle class="f-paste ia-grow" cx="80" cy="64" r="8" style="transform-origin:80px 64px"/><g class="ia-mv"><rect class="f-w" x="128" y="16" width="16" height="50" rx="5" transform="rotate(35 136 41)"/><rect class="f-paste" x="131" y="30" width="10" height="30" rx="3" transform="rotate(35 136 45)"/><path class="f-k" d="M112 58l6-6 4 4-6 6z"/></g><text class="t-k" x="160" y="92" font-size="13" font-weight="900">-15°</text>`,
    // 8 Actualización de hardware
    () => `${ram(26, 30, 80)}${ram(26, 60, 80)}${ssd(124, 44)}<g class="ia-up"><circle class="f-ok" cx="168" cy="26" r="13"/><path class="s-w" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M168 33V20m-6 6 6-6 6 6"/></g>`,
    // 9 Repotenciamiento
    () => `${laptop(54, 98, 64, `<rect fill="#94a3b8" x="0" y="0" width="54" height="28" opacity=".5"/>`)}<path class="s-b" stroke-width="4" stroke-linecap="round" fill="none" d="M92 62h22m-8-8 8 8-8 8"/>${laptop(152, 98, 64, `<rect class="f-b" x="0" y="0" width="54" height="28" opacity=".35"/>${bar(5, 18, 44, .95, "f-a")}`)}${spark(126, 22, 1.2)}${spark(186, 30, .8)}`,
    // 10 All in One
    () => `${sh(90, 100, 42)}<rect class="f-k" x="36" y="14" width="108" height="70" rx="7"/><rect class="f-scr" x="42" y="20" width="96" height="52" rx="3"/><rect class="f-w" x="36" y="72" width="108" height="12" rx="0"/><path class="f-w" d="M80 84h20l6 16H74z"/><g transform="translate(46 26)">${scrLines(80)}</g><g class="ia-mv"><rect class="f-a" x="150" y="40" width="10" height="34" rx="3" transform="rotate(-25 155 57)"/><rect class="f-k" x="160" y="16" width="5" height="28" rx="2" transform="rotate(-25 162 30)"/></g>${spark(170, 84, .9)}`,
    // 11 Armado de PC a medida
    () => `${sh(80, 99, 46)}<rect class="f-k" x="40" y="14" width="80" height="84" rx="8"/><rect class="f-glass" x="46" y="20" width="68" height="72" rx="5"/><circle class="f-rgb ia-spin" style="transform-origin:66px 42px" cx="66" cy="42" r="12" fill="none" stroke-width="4" stroke-dasharray="10 5"/><circle class="f-rgb ia-spin" style="transform-origin:66px 72px" cx="66" cy="72" r="12" fill="none" stroke-width="4" stroke-dasharray="10 5"/><rect class="f-b" x="86" y="32" width="22" height="40" rx="3"/>${chip(97, 46, 12)}<rect class="f-a" x="86" y="76" width="22" height="8" rx="2"/>${ram(134, 30, 52)}${ssd(138, 62)}`,
    // 12 Recarga de tintas
    () => `${printer(68, 98, 96)}${[["#06b6d4", 132], ["#ec4899", 148], ["#facc15", 164], ["#1f2937", 180]].map(([c, x], i) => `<g class="ia-bob" style="animation-delay:${i * .15}s"><rect fill="${c}" x="${x - 6}" y="56" width="12" height="38" rx="3"/><rect class="f-w" x="${x - 4}" y="48" width="8" height="9" rx="2"/></g>`).join("")}${drop(150, 30, "#06b6d4", .9)}${drop(170, 24, "#ec4899", .7)}`,
    // 13 Cabezales
    () => `${sh(90, 96, 44)}<rect class="f-k" x="46" y="28" width="88" height="34" rx="6"/><rect class="f-w" x="56" y="36" width="68" height="8" rx="2"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect class="f-l" x="${60 + i * 11}" y="62" width="5" height="6" rx="1"/>`).join("")}${[["#06b6d4", 62], ["#ec4899", 84], ["#facc15", 106], ["#1f2937", 126]].map(([c, x], i) => `<g class="ia-fall" style="animation-delay:${i * .2}s">${drop(x, 82, c, .7)}</g>`).join("")}${spark(150, 26, 1.1)}${spark(40, 30, .8)}`,
    // 14 Atasco de hoja y flex sensorial
    () => `${printer(84, 98, 100)}<path class="f-w ia-mv" d="M118 40l26-14 10 8-6 6 12 4-14 14-6-6-18 6z"/><path class="s-k" fill="none" stroke-width="1.5" d="M130 36l8 6m2-8 6 8"/>${gear(36, 30, 10)}${gear(56, 22, 7, "f-k")}`,
    // 15 Reseteo de contador
    () => `${printer(78, 98, 100)}<rect class="f-k" x="128" y="18" width="58" height="34" rx="6"/><text class="t-a" x="157" y="41" text-anchor="middle" font-size="16" font-weight="900" font-family="ui-monospace,Consolas,monospace">0000</text><g class="ia-spin" style="transform-origin:157px 76px"><path class="s-b" fill="none" stroke-width="4" stroke-linecap="round" d="M145 72a12 12 0 0 1 22-5m2 9a12 12 0 0 1-22 5"/><path class="f-b" d="M168 60v9h-9zM146 92v-9h9z"/></g>`,
    // 16 Tarjeta lógica y fuente
    () => `${board(22, 24, 100, 58)}<rect class="f-k" x="134" y="34" width="50" height="44" rx="6"/>${[0, 1, 2, 3].map(i => `<rect class="f-scr" x="140" y="${40 + i * 8}" width="38" height="3" rx="1.5"/>`).join("")}${bolt(150, 46, 1, "f-a")}<path class="s-a" fill="none" stroke-width="3" stroke-dasharray="5 4" d="M122 56h12"/>`,
    // 17 Instalación de sistema operativo
    () => `${laptop(96, 98, 104, `${win(30, 6, 1.2)}<text class="t-w" x="47" y="40" text-anchor="middle" font-size="6.5" font-weight="700">Instalando…</text>${bar(10, 44, 74, .7, "f-a")}`)}${check(166, 28, 12)}`,
    // 18 Optimización del sistema
    () => `${sh(90, 98, 46)}<path class="f-k" d="M40 90a50 50 0 0 1 100 0z"/><path class="s-ok" fill="none" stroke-width="9" d="M52 90a38 38 0 0 1 20-33"/><path class="s-a" fill="none" stroke-width="9" d="M74 55a38 38 0 0 1 32 0"/><path fill="none" stroke="#ef4444" stroke-width="9" d="M108 57a38 38 0 0 1 20 33"/><g class="ia-needle" style="transform-origin:90px 90px"><path class="f-w" d="M88 90l2-36 2 36z"/></g><circle class="f-w" cx="90" cy="90" r="6"/>${bolt(150, 30, 1.4)}`,
    // 19 Virus y malware
    () => `${shield(70, 58, 1.7, `<path class="s-w" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M-9 0l6 6 12-12"/>`)}<g class="ia-shake" transform="translate(148 50)"><ellipse fill="#ef4444" rx="14" ry="17"/><circle fill="#ef4444" cy="-20" r="8"/><path stroke="#ef4444" stroke-width="3" d="M-14-6h-10m10 8h-11m11 8h-9M14-6h10m-10 8h11M14 10h9"/><path class="s-w" stroke-width="3" d="M-7-6 7 8M7-6-7 8"/></g><path class="s-k" stroke-width="4" stroke-linecap="round" d="M124 22l48 58" opacity=".85"/>`,
    // 20 Eliminación de contraseñas
    () => `${sh(70, 98, 34)}<path class="s-k ia-unlock" fill="none" stroke-width="8" stroke-linecap="round" d="M54 50V36a16 16 0 0 1 32 0"/><rect class="f-b" x="42" y="48" width="56" height="48" rx="9"/><circle class="f-w" cx="70" cy="68" r="6"/><rect class="f-w" x="67" y="70" width="6" height="14" rx="3"/><rect class="f-w" x="114" y="40" width="72" height="26" rx="13"/>${[0, 1, 2, 3, 4].map(i => `<circle class="f-k" cx="${130 + i * 10}" cy="53" r="3.5"/>`).join("")}${check(176, 82, 11)}`,
    // 21 Licencias Windows y Office
    () => `<rect class="f-w" x="34" y="18" width="96" height="74" rx="8"/>${win(46, 30, 1.2)}<rect fill="#d83b01" x="78" y="30" width="24" height="24" rx="5"/><text class="t-w" x="90" y="47" text-anchor="middle" font-size="14" font-weight="900">O</text><rect class="f-soft" x="46" y="64" width="70" height="5" rx="2.5"/><rect class="f-soft" x="46" y="74" width="48" height="5" rx="2.5"/><g class="ia-mv" transform="translate(150 60) rotate(-30)"><circle class="f-a" r="14"/><circle class="f-soft" r="5"/><rect class="f-a" x="10" y="-4" width="34" height="8" rx="2"/><rect class="f-a" x="34" y="4" width="5" height="8"/><rect class="f-a" x="26" y="4" width="5" height="6"/></g>`,
    // 22 Instalación de software
    () => `${laptop(80, 98, 96, `<rect fill="#31a8ff" x="8" y="8" width="16" height="16" rx="4"/><rect fill="#107c41" x="30" y="8" width="16" height="16" rx="4"/><rect fill="#c43e1c" x="52" y="8" width="16" height="16" rx="4"/><rect class="f-a" x="8" y="30" width="16" height="10" rx="3"/>${bar(30, 33, 46, .6)}`)}<g class="ia-down"><circle class="f-b" cx="162" cy="40" r="18"/><path class="s-w" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M162 30v18m-7-7 7 7 7-7"/></g>`,
    // 23 Copias de seguridad y recuperación
    () => `<path class="f-w" d="M60 66a18 18 0 0 1 4-35 24 24 0 0 1 46-4 20 20 0 0 1 10 39z"/><g class="ia-up"><path class="s-b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M80 58V40m-7 7 7-7 7 7"/></g><g class="ia-down"><path class="s-a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M100 40v18m-7-7 7 7 7-7"/></g>${sh(150, 100, 30)}<rect class="f-k" x="122" y="64" width="56" height="34" rx="6"/><circle class="f-ok" cx="168" cy="81" r="4"/><rect class="f-scr" x="130" y="76" width="26" height="4" rx="2"/><rect class="f-scr" x="130" y="84" width="18" height="4" rx="2"/>${sh(36, 100, 18)}<rect class="f-b" x="22" y="74" width="28" height="24" rx="4"/><text class="t-w" x="36" y="90" text-anchor="middle" font-size="8" font-weight="800">USB</text>`,
    // 24 Servicio externo a domicilio
    () => `${sh(70, 100, 50)}<path class="f-b" d="M22 56 70 18l48 38z"/><rect class="f-w" x="30" y="54" width="80" height="44" rx="3"/><rect class="f-k" x="62" y="70" width="16" height="28" rx="2"/><rect class="f-scr" x="38" y="62" width="16" height="14" rx="2"/><rect class="f-scr" x="86" y="62" width="16" height="14" rx="2"/><g class="ia-drive"><rect class="f-k" x="126" y="64" width="50" height="26" rx="6"/><path class="f-k" d="M176 70h10l6 10v10h-16z"/><rect class="f-scr" x="178" y="72" width="7" height="7" rx="1.5"/><circle class="f-w" cx="140" cy="92" r="6"/><circle class="f-w" cx="180" cy="92" r="6"/><rect class="f-a" x="132" y="70" width="30" height="5" rx="2.5"/></g><g class="ia-bob"><path fill="#ef4444" d="M156 18a12 12 0 0 1 12 12c0 9-12 22-12 22s-12-13-12-22a12 12 0 0 1 12-12z"/><circle class="f-w" cx="156" cy="30" r="4"/></g>`,
    // 25 Soporte TI para empresas
    () => `${[0, 1, 2].map(i => `${sh(40 + i * 56, 100, 22)}<rect class="f-k" x="${16 + i * 56}" y="38" width="48" height="34" rx="4"/><rect class="f-scr" x="${20 + i * 56}" y="42" width="40" height="26" rx="2"/><rect class="f-w" x="${36 + i * 56}" y="72" width="8" height="14"/><rect class="f-w" x="${28 + i * 56}" y="86" width="24" height="5" rx="2"/>${check(58 + i * 56, 40, 8)}`).join("")}<rect class="f-b" x="66" y="10" width="68" height="18" rx="9"/><text class="t-w" x="100" y="22.5" text-anchor="middle" font-size="9" font-weight="800">PLAN MENSUAL</text>`,
    // 26 Asesoría tecnológica
    () => `<g class="ia-glow"><circle class="f-a" cx="62" cy="44" r="26" opacity=".25"/></g><path class="f-a" d="M62 22a20 20 0 0 1 12 36v8H50v-8a20 20 0 0 1 12-36z"/><rect class="f-k" x="51" y="68" width="22" height="6" rx="2"/><rect class="f-k" x="54" y="76" width="16" height="6" rx="2"/><path class="s-w" fill="none" stroke-width="2.5" d="M56 52l6-10 6 10"/><rect class="f-w" x="106" y="22" width="72" height="28" rx="12"/><path class="f-w" d="M118 48l-6 10 16-8z"/>${scrLines(50, 2).replace(/x="6"/g, 'x="116"').replace(/y="(\d+)"/g, (m, y) => `y="${+y + 20}"`)}<rect class="f-b" x="122" y="62" width="58" height="26" rx="12"/><path class="f-b" d="M166 86l8 10-14-8z"/><rect class="f-w" x="132" y="72" width="38" height="5" rx="2.5"/>`,
  ];
})();
let svcCat = "rep";
const svcTabs = document.getElementById("svcTabs");
const svcGrid = document.getElementById("svcGrid");
svcTabs.innerHTML = CATS.map(c => `<button class="chip" data-c="${c.id}">${c.name}</button>`).join("");
function showCat(id) {
  svcCat = id;
  svcTabs.querySelectorAll(".chip").forEach(b => b.classList.toggle("is-on", b.dataset.c === id));
  svcGrid.innerHTML = SERVICES.filter(s => s.c === id).map((s, i) => `
    <article class="svc-card" style="animation-delay:${i * 50}ms">
      <div class="svc-card__art" aria-hidden="true"><svg viewBox="0 0 200 110">${(IA[SERVICES.indexOf(s)] || (() => ""))()}</svg></div>
      <span class="svc-card__i"><svg class="i" data-i="${s.icon}"></svg></span>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
      <a class="svc-card__link" href="${WA + esc("Hola Worktech, quiero información sobre: " + s.name)}" target="_blank" rel="noopener">Consultar <svg class="i" data-i="arrow"></svg></a>
    </article>`).join("");
  paintIcons(svcGrid);
}
svcTabs.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) showCat(b.dataset.c); });
showCat("rep");

// ---------- ¿Qué necesitas hoy? (atajos) ----------
const NEEDS = [
  { t: "Express Premium", go: "express" },
  { t: "Revivir mi PC antigua", go: "repotenciar" },
  { t: "Reparar mi equipo", go: "servicios", c: "rep" },
  { t: "Mantenimiento", go: "servicios", c: "mant" },
  { t: "Mi impresora", go: "servicios", c: "imp" },
  { t: "Quitar virus", go: "servicios", c: "soft" },
  { t: "Página web", go: "desarrollo" },
  { t: "Sistema para mi negocio", go: "desarrollo" },
  { t: "Comprar en la tienda", href: "tienda.html" },
  { t: "Repuesto a pedido", go: "apedido" },
  { t: "Licencias originales", go: "licencias" },
  { t: "Técnico a domicilio", go: "domicilio" },
  { t: "Soporte IT para empresas", go: "empresas" },
];
const needsEl = document.getElementById("needs");
needsEl.innerHTML = NEEDS.map((n, i) => `<button class="need" data-n="${i}">${n.t}</button>`).join("");
needsEl.addEventListener("click", e => {
  const b = e.target.closest(".need"); if (!b) return;
  const n = NEEDS[+b.dataset.n];
  if (n.href) { location.href = n.href; return; }
  if (n.c) showCat(n.c);
  document.getElementById(n.go).scrollIntoView({ behavior: "smooth" });
});

// ---------- Equipos (hojas de recepción: portátiles, escritorio, impresoras) ----------
const DEVICES = [
  { icon: "laptop", name: "Laptops", sub: "Portátiles de todas las marcas", say: "¡Laptops son mi especialidad! 💻",
    services: ["Diagnóstico de fallas", "Mantenimiento preventivo y correctivo", "Cambio de pasta térmica", "Limpieza de componentes electrónicos", "Actualización de hardware (SSD / RAM)", "Instalación y optimización de sistema operativo", "Eliminación de virus y contraseñas", "Copias de seguridad y recuperación de datos"],
    bring: ["Batería (interna/externa)", "Adaptador de energía", "Cable de alimentación", "Maletín o estuche", "Unidad de almacenamiento externo", "Receptor inalámbrico"] },
  { icon: "tower", name: "PC de escritorio", sub: "Torres de oficina, hogar y gaming", say: "¡PC lista en poco tiempo! 🖥️",
    services: ["Diagnóstico de fallas", "Mantenimiento preventivo y correctivo", "Cambio de pasta térmica", "Actualización de hardware", "Armado de PC a medida", "Instalación de software adicional", "Activación de licencias Windows y Office", "Configuración de dispositivos"],
    bring: ["Cable de alimentación", "Sello de garantía", "Caja original", "Cable HDMI o VGA", "Unidad de almacenamiento externo", "Receptor inalámbrico"] },
  { icon: "monitor", name: "All in One", low: "All in One", sub: "Computadoras todo en uno", say: "¡Abrimos tu All in One con cuidado! 🖥️",
    services: ["Diagnóstico de fallas", "Mantenimiento preventivo: apertura y limpieza interna", "Cambio de pasta térmica", "Limpieza de ventilador y disipador", "Cambio de pantalla o panel táctil", "Actualización a SSD y más RAM", "Instalación y optimización de sistema operativo", "Revisión de fuente o adaptador de energía"],
    bring: ["Cable o adaptador de energía", "Teclado y mouse", "Receptor inalámbrico", "Base o soporte", "Unidad de almacenamiento externo"] },
  { icon: "printer", name: "Impresoras", sub: "Tinta continua, láser y multifuncionales", say: "¡Tu impresora como nueva! 🖨️",
    services: ["Diagnóstico", "Recarga de tintas", "Limpieza y cambio de cabezales", "Reparación de atasco de hoja", "Reseteo de contador de hojas", "Cambio de flex sensorial", "Cambio de tarjeta lógica", "Cambio de fuente de energía"],
    bring: ["Caja original", "Cable USB", "Cable de alimentación", "Disco de instalación", "Tintas cargadas"] },
];
const devicesEl = document.getElementById("devices");
const deviceEl = document.getElementById("deviceDetail");
devicesEl.innerHTML = DEVICES.map((d, i) => `
  <button class="dv" data-d="${i}">
    <span class="dv__i"><svg class="i" data-i="${d.icon}"></svg></span>
    <b>${d.name}</b><small>${d.sub}</small>
  </button>`).join("");
paintIcons(devicesEl);
function showDevice(i) {
  const d = DEVICES[i];
  devicesEl.querySelectorAll(".dv").forEach((b, j) => b.classList.toggle("is-on", i === j));
  deviceEl.classList.remove("swap"); void deviceEl.offsetWidth; deviceEl.classList.add("swap");
  deviceEl.innerHTML = `
    <div class="device__col">
      <h3>Servicios para ${d.low || d.name.toLowerCase()}</h3>
      <ul class="ticks">${d.services.map(s => `<li><svg class="i" data-i="check"></svg>${s}</li>`).join("")}</ul>
    </div>
    <div class="device__col device__col--stage">
      <h3>${d.remote ? "Para tu cotización" : "Qué traer con tu equipo"}</h3>
      <p>${d.remote ? "Te visitamos para evaluar el trabajo." : "Lo registramos en tu hoja de recepción junto al número de serie."}</p>
      <ul class="bring">${d.bring.map(s => `<li>${s}</li>`).join("")}</ul>
      <a class="btn btn--accent" href="${WA + esc("Hola Worktech, necesito servicio para: " + d.name)}" target="_blank" rel="noopener"><svg class="i" data-i="message"></svg> Cotizar ${d.low || d.name.toLowerCase()}</a>
    </div>`;
  paintIcons(deviceEl);
}
devicesEl.addEventListener("click", e => {
  const b = e.target.closest(".dv"); if (!b) return;
  showDevice(+b.dataset.d);
});
showDevice(0);

// ---------- Desarrollo de software ----------
// Mini vistas previas (SVG) de cada tipo de proyecto
const DEV_ART = {
  web: `<rect class="da-win" x="10" y="8" width="220" height="96" rx="10"/><path class="da-bar" d="M10 18a10 10 0 0 1 10-10h200a10 10 0 0 1 10 10v6H10z"/>
    <circle class="da-dot" cx="22" cy="16" r="2.6"/><circle class="da-dot" cx="31" cy="16" r="2.6"/><circle class="da-dot" cx="40" cy="16" r="2.6"/><rect class="da-url" x="54" y="12" width="110" height="8" rx="4"/>
    ${[0, 1, 2, 3].map(i => `<g class="da-pop" style="--d:${i * .15}s"><rect class="da-tile" x="${22 + i * 52}" y="34" width="44" height="58" rx="6"/><rect class="da-img" x="${26 + i * 52}" y="38" width="36" height="24" rx="4"/><rect class="da-ln" x="${26 + i * 52}" y="67" width="30" height="4" rx="2"/><rect class="da-btn" x="${26 + i * 52}" y="78" width="36" height="9" rx="4.5"/></g>`).join("")}
    <g class="da-cart"><circle cx="212" cy="16" r="9"/><text x="212" y="19.5" text-anchor="middle">3</text></g>`,
  sys: `<rect class="da-win" x="10" y="8" width="220" height="96" rx="10"/><rect class="da-side" x="10" y="8" width="44" height="96" rx="10"/>
    ${[0, 1, 2, 3].map(i => `<rect class="da-ln${i === 1 ? " da-ln--on" : ""}" x="18" y="${22 + i * 16}" width="28" height="6" rx="3"/>`).join("")}
    ${[0, 1, 2].map(i => `<g class="da-pop" style="--d:${i * .15}s"><rect class="da-kpi" x="${64 + i * 54}" y="18" width="48" height="26" rx="6"/><rect class="da-ln" x="${70 + i * 54}" y="24" width="20" height="4" rx="2"/><rect class="da-num" x="${70 + i * 54}" y="32" width="32" height="7" rx="3"/></g>`).join("")}
    ${[0, 1, 2].map(i => `<g><rect class="da-row" x="64" y="${52 + i * 16}" width="156" height="12" rx="4"/><rect class="da-ln" x="70" y="${56 + i * 16}" width="${60 - i * 10}" height="4" rx="2"/><rect class="da-chip${i === 0 ? " da-chip--ok" : ""}" x="186" y="${55 + i * 16}" width="28" height="6" rx="3"/></g>`).join("")}`,
  app: `<rect class="da-phone" x="84" y="4" width="72" height="104" rx="13"/><rect class="da-scr" x="89" y="12" width="62" height="88" rx="7"/>
    <rect class="da-img" x="95" y="18" width="50" height="26" rx="5"/>
    ${[0, 1, 2].map(i => `<g class="da-pop" style="--d:${i * .15}s"><rect class="da-row" x="95" y="${50 + i * 15}" width="50" height="11" rx="4"/><circle class="da-av" cx="101" cy="${55.5 + i * 15}" r="3"/><rect class="da-ln" x="108" y="${53.5 + i * 15}" width="30" height="4" rx="2"/></g>`).join("")}
    <g class="da-notif"><rect x="148" y="20" width="76" height="24" rx="8"/><circle cx="160" cy="32" r="5"/><path d="M170 28h44M170 35h30"/></g>
    <g class="da-notif da-notif--b"><rect x="16" y="62" width="72" height="22" rx="8"/><path d="M26 70h40M26 76h28"/></g>`,
  ai: `<rect class="da-win" x="10" y="8" width="220" height="96" rx="10"/>
    <g class="da-msg" style="--d:0s"><rect class="da-in" x="22" y="18" width="104" height="18" rx="8"/><path class="da-txt" d="M30 27h70"/></g>
    <g class="da-msg" style="--d:.6s"><rect class="da-out" x="96" y="42" width="122" height="26" rx="8"/><path class="da-txt da-txt--o" d="M104 51h96M104 59h70"/></g>
    <g class="da-msg" style="--d:1.2s"><rect class="da-in" x="22" y="74" width="70" height="18" rx="8"/><g class="da-typing"><circle cx="38" cy="83" r="2.5"/><circle cx="47" cy="83" r="2.5"/><circle cx="56" cy="83" r="2.5"/></g></g>
    <g class="da-bot"><circle cx="206" cy="84" r="13"/><rect x="199" y="80" width="14" height="9" rx="3"/><circle class="da-eye" cx="203" cy="84.5" r="1.5"/><circle class="da-eye" cx="209" cy="84.5" r="1.5"/><path d="M206 71v5"/></g>`,
  bi: `<rect class="da-win" x="10" y="8" width="220" height="96" rx="10"/>
    ${[34, 52, 40, 66, 58, 78].map((h, i) => `<rect class="da-col" x="${24 + i * 20}" y="${94 - h}" width="12" height="${h}" rx="3" style="--d:${i * .1}s"/>`).join("")}
    <path class="da-trend" d="M30 64 L50 52 L70 58 L90 38 L110 44 L130 24"/>
    <g class="da-donut"><circle cx="186" cy="46" r="22"/><circle class="da-donut-v" cx="186" cy="46" r="22"/><text x="186" y="50" text-anchor="middle">72%</text></g>
    <rect class="da-ln" x="164" y="80" width="44" height="5" rx="2.5"/><rect class="da-ln" x="164" y="90" width="30" height="5" rx="2.5"/>`,
};
const DEV = [
  { art: "web", icon: "globe", name: "Páginas web y tiendas en línea", desc: "Sitios modernos, rápidos y adaptados al celular, con catálogo, carrito y pedidos por WhatsApp.", tags: ["Catálogo", "Carrito", "WhatsApp"] },
  { art: "sys", icon: "layers", name: "Sistemas a medida", desc: "Control de ventas, inventario, punto de venta (POS), clientes y reportes para tu negocio.", tags: ["Ventas", "Inventario", "POS"] },
  { art: "app", icon: "smartphone", name: "Aplicaciones móviles", desc: "Apps para Android y iOS conectadas a tu sistema o a tus clientes.", tags: ["Android", "iOS"] },
  { art: "ai", icon: "bot", name: "Automatización e IA", desc: "Chatbots de WhatsApp, asistentes con inteligencia artificial y tareas que se hacen solas.", tags: ["Chatbots", "Asistentes IA"] },
  { art: "bi", icon: "chart", name: "Reportes e inteligencia de negocios", desc: "Tableros con tus datos para tomar mejores decisiones.", tags: ["Tableros", "Indicadores"] },
];
const devGrid = document.getElementById("devGrid");
devGrid.innerHTML = DEV.map((d, i) => `
  <article class="dv-card">
    <div class="dv-card__art"><svg viewBox="0 0 240 112" aria-hidden="true">${DEV_ART[d.art]}</svg><span class="dv-card__n">${String(i + 1).padStart(2, "0")}</span></div>
    <div class="dv-card__body">
      <div class="dv-card__head"><span class="dv-card__i"><svg class="i" data-i="${d.icon}"></svg></span><h3>${d.name}</h3></div>
      <p>${d.desc}</p>
      <div class="dv-card__tags">${d.tags.map(t => `<span>${t}</span>`).join("")}</div>
      <a href="${WA_DEV + esc("Hola Worktech, me interesa: " + d.name)}" target="_blank" rel="noopener">Quiero saber más <svg class="i" data-i="arrow"></svg></a>
    </div>
  </article>`).join("");

// Metodología ágil Scrum: rueda del sprint + panel ilustrado de cada etapa
(function scrum() {
  const wheel = document.getElementById("scrumWheel"), panel = document.getElementById("scrumStage"); if (!wheel || !panel) return;
  const card = (x, y, w, c, cls = "") => `<g class="s-card ${cls}"><rect x="${x}" y="${y}" width="${w}" height="24" rx="6"/><rect class="s-pri s-pri--${c}" x="${x + 8}" y="${y + 8}" width="8" height="8" rx="2"/><rect class="s-ln" x="${x + 22}" y="${y + 9}" width="${w * .55}" height="6" rx="3"/></g>`;
  const ART = [
    // 1 · Backlog: tu idea se convierte en una lista ordenada por prioridad
    `<g class="s-bubble"><rect x="196" y="22" width="108" height="58" rx="14"/><path d="M214 80 l-6 12 l18 -12z"/><circle class="s-bulb" cx="222" cy="46" r="10"/><path class="s-bulb-b" d="M218 58h8M219 62h6"/>
      <rect class="s-ln s-ln--d" x="240" y="40" width="50" height="6" rx="3"/><rect class="s-ln s-ln--d" x="240" y="52" width="36" height="6" rx="3"/><text class="s-cap" x="250" y="74" text-anchor="middle">Tu idea</text></g>
     <path class="s-flow" d="M196 96 C176 100 176 110 166 112"/>
     <rect class="s-board" x="16" y="14" width="150" height="166" rx="14"/><text class="s-h" x="30" y="36">BACKLOG</text>
     ${card(28, 46, 126, "hi", "s-up")}${card(28, 78, 126, "hi")}${card(28, 110, 126, "mid")}${card(28, 142, 126, "lo")}
     <g class="s-prio"><path d="M184 168 V122"/><path d="M178 130 l6 -8 l6 8"/><text class="s-cap" x="196" y="128">Más importante</text><text class="s-cap" x="196" y="170">Puede esperar</text></g>`,
    // 2 · Planning: elegimos tareas del backlog para el sprint
    `<rect class="s-board" x="16" y="14" width="128" height="166" rx="14"/><text class="s-h" x="30" y="36">BACKLOG</text>
     ${card(26, 46, 108, "hi", "s-go s-go--1")}${card(26, 78, 108, "hi", "s-go s-go--2")}${card(26, 110, 108, "mid")}${card(26, 142, 108, "lo")}
     <rect class="s-sprint" x="176" y="30" width="128" height="134" rx="14"/><text class="s-h s-h--b" x="190" y="52">SPRINT</text>
     <g class="s-target"><circle cx="282" cy="47" r="12"/><circle cx="282" cy="47" r="6"/><circle cx="282" cy="47" r="1.8"/></g>
     <g class="s-land s-land--1">${card(186, 64, 108, "hi")}</g><g class="s-land s-land--2">${card(186, 96, 108, "hi")}</g>
     <text class="s-cap" x="240" y="150" text-anchor="middle">Objetivo del sprint</text>
     <path class="s-arrow" d="M146 96 h24"/><path class="s-arrow-h" d="M166 90 l7 6 l-7 6"/>`,
    // 3 · Sprint + Daily: programamos y nos sincronizamos cada día
    `<rect class="s-lap" x="18" y="22" width="170" height="108" rx="10"/><rect class="s-code-bg" x="26" y="30" width="154" height="92" rx="4"/>
     ${[[0, 60], [14, 90], [14, 70], [28, 50], [14, 96], [0, 30]].map(([x, w], i) => `<rect class="s-type s-type--${i % 3}" x="${36 + x}" y="${40 + i * 13}" width="${w}" height="6" rx="3" style="--d:${(i * .35).toFixed(2)}s"/>`).join("")}
     <path class="s-lap-b" d="M6 132 h194 l-10 12 H16z"/>
     <g class="s-daily"><circle class="s-ring" cx="254" cy="74" r="44"/><circle class="s-clock" cx="254" cy="74" r="28"/><path class="s-hand" d="M254 74 V56"/><path class="s-hand s-hand--m" d="M254 74 L266 80"/>
       ${[0, 1, 2].map(i => { const a = (-90 + i * 120) * Math.PI / 180; return `<circle class="s-team" cx="${254 + 44 * Math.cos(a)}" cy="${74 + 44 * Math.sin(a)}" r="7"/>`; }).join("")}</g>
     <text class="s-cap s-cap--b" x="254" y="138" text-anchor="middle">Daily · cada día</text>
     <rect class="s-bar" x="18" y="160" width="286" height="10" rx="5"/><rect class="s-bar-fill" x="18" y="160" width="286" height="10" rx="5"/><text class="s-cap" x="18" y="186">Avance del sprint</text>`,
    // 4 · Review: ves la versión funcionando y das tu opinión
    `<rect class="s-lap" x="16" y="16" width="176" height="116" rx="10"/><rect class="s-app" x="24" y="24" width="160" height="100" rx="4"/>
     <rect class="s-app-top" x="24" y="24" width="160" height="16" rx="4"/><circle class="s-dot" cx="34" cy="32" r="3"/><circle class="s-dot" cx="43" cy="32" r="3"/>
     ${[0, 1, 2].map(i => `<g class="s-pop" style="--d:${i * .2}s"><rect class="s-tile" x="${32 + i * 50}" y="50" width="44" height="40" rx="6"/><rect class="s-tile-in" x="${37 + i * 50}" y="56" width="34" height="14" rx="3"/><rect class="s-ln" x="${37 + i * 50}" y="76" width="26" height="5" rx="2.5"/></g>`).join("")}
     <rect class="s-btn" x="32" y="100" width="70" height="14" rx="7"/>
     <path class="s-lap-b" d="M84 132 h40 l6 14 H78z"/><rect class="s-lap-b" x="66" y="144" width="76" height="6" rx="3"/>
     <g class="s-fb s-fb--1"><rect x="204" y="20" width="104" height="44" rx="12"/><text x="218" y="38" class="s-cap s-cap--d">¡Me gusta!</text><g class="s-stars">${[0, 1, 2, 3, 4].map(i => `<path d="M${222 + i * 15} 46 l2.2 4.6 5 .6 -3.7 3.4 1 4.9 -4.5 -2.5 -4.5 2.5 1 -4.9 -3.7 -3.4 5 -.6z"/>`).join("")}</g></g>
     <g class="s-fb s-fb--2"><rect x="204" y="76" width="104" height="44" rx="12"/><text x="218" y="94" class="s-cap s-cap--d">Ajustar:</text><text x="218" y="109" class="s-cap s-cap--d">el reporte</text></g>
     <path class="s-flow" d="M256 124 C256 160 200 172 150 170"/><text class="s-cap" x="210" y="188">al próximo sprint</text>`,
    // 5 · Retrospectiva: qué salió bien, qué mejorar
    `<rect class="s-board" x="16" y="14" width="138" height="128" rx="14"/><text class="s-h" x="30" y="36">BIEN ✓</text>
     ${[0, 1, 2].map(i => `<rect class="s-note s-note--ok" x="${28 + (i % 2) * 58}" y="${46 + Math.floor(i / 2) * 46}" width="50" height="38" rx="4" style="--d:${i * .2}s"/>`).join("")}
     <rect class="s-board" x="166" y="14" width="138" height="128" rx="14"/><text class="s-h" x="180" y="36">MEJORAR ↑</text>
     ${[0, 1].map(i => `<rect class="s-note s-note--up" x="${178 + i * 58}" y="46" width="50" height="38" rx="4" style="--d:${.6 + i * .2}s"/>`).join("")}
     <path class="s-chart" d="M24 182 L80 172 L140 166 L200 156 L260 150 L300 142"/>${[24, 80, 140, 200, 260, 300].map((x, i) => `<circle class="s-chart-dot" cx="${x}" cy="${[182, 172, 166, 156, 150, 142][i]}" r="3.5"/>`).join("")}
     <text class="s-cap" x="300" y="130" text-anchor="end">Cada sprint, mejor</text>`,
  ];
  const STEPS = [
    { icon: "layers", t: "Product Backlog", short: "Lista de lo que necesitas", d: "Convertimos tu idea en una lista de funciones ordenada por lo que más le importa a tu negocio.", you: "Nos cuentas tu idea y tus prioridades", we: "Armamos y ordenamos la lista de funciones" },
    { icon: "calendar", t: "Sprint Planning", short: "Planificamos el ciclo", d: "Elegimos las funciones más importantes y definimos qué estará listo al terminar el sprint.", you: "Confirmas qué es lo más urgente", we: "Definimos el objetivo y las tareas del sprint" },
    { icon: "code", t: "Sprint + Daily", short: "Desarrollamos", d: "Programamos en ciclos cortos. El equipo se sincroniza cada día para avanzar sin bloqueos.", you: "Recibes avances y resuelves dudas", we: "Programamos, probamos y te informamos" },
    { icon: "users", t: "Sprint Review", short: "Te mostramos el avance", d: "Pruebas una versión funcionando. Tus comentarios entran directo al siguiente sprint.", you: "Pruebas la versión y das tu feedback", we: "Anotamos tus cambios para el siguiente ciclo" },
    { icon: "refresh", t: "Retrospectiva", short: "Mejoramos el proceso", d: "Revisamos qué salió bien y qué mejorar, para que cada sprint sea mejor que el anterior.", you: "Nos dices qué podemos mejorar", we: "Ajustamos nuestra forma de trabajar" },
  ];
  const N = STEPS.length, R = 40;
  const pos = i => { const a = (-90 + i * 360 / N) * Math.PI / 180; return [50 + R * Math.cos(a), 50 + R * Math.sin(a)]; };
  wheel.innerHTML = `
    <svg class="sw-svg" viewBox="0 0 100 100" aria-hidden="true">
      <defs><linearGradient id="swG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#9fb6ff"/></linearGradient></defs>
      <circle class="sw-track" cx="50" cy="50" r="${R}"/>
      <circle class="sw-prog" cx="50" cy="50" r="${R}" pathLength="100" transform="rotate(-90 50 50)"/>
      <g class="sw-orbit"><circle class="sw-comet" cx="50" cy="${50 - R}" r="1.6"/></g>
      <circle class="sw-inner" cx="50" cy="50" r="24"/>
    </svg>
    <div class="sw-center"><span class="sw-num"></span><b class="sw-t"></b><small>Ciclo de sprint</small></div>
    ${STEPS.map((s, i) => { const [x, y] = pos(i); return `<button type="button" class="sw-node" style="left:${x}%;top:${y}%" data-k="${i}" aria-label="Etapa ${i + 1}: ${s.t}"><span class="sw-node__i"><svg class="i" data-i="${s.icon}"></svg></span><span class="sw-node__t"><em>${i + 1}</em>${s.t}</span></button>`; }).join("")}`;
  panel.innerHTML = `
    <div class="sp__art"><svg viewBox="0 0 320 196" aria-hidden="true"></svg></div>
    <div class="sp__body" aria-live="polite">
      <div class="sp__top"><span class="sp__step"></span><div class="sp__nav"><button type="button" data-d="-1" aria-label="Etapa anterior"><svg class="i" data-i="arrow"></svg></button><button type="button" data-d="1" aria-label="Etapa siguiente"><svg class="i" data-i="arrow"></svg></button></div></div>
      <h4 class="sp__t"></h4><p class="sp__d"></p>
      <div class="sp__roles"><div><small><svg class="i" data-i="users"></svg> Tú</small><b class="sp__you"></b></div><div><small><svg class="i" data-i="code"></svg> Worktech</small><b class="sp__we"></b></div></div>
      <div class="sp__timer"><i></i></div>
    </div>`;
  paintIcons(wheel); paintIcons(panel);
  const nodes = [...wheel.querySelectorAll(".sw-node")], prog = wheel.querySelector(".sw-prog"), art = panel.querySelector(".sp__art svg"), timerBar = panel.querySelector(".sp__timer i");
  const $ = s => panel.querySelector(s);
  let k = 0, timer = 0, visible = false, hold = 0;
  const DUR = 6500;
  const set = i => {
    k = (i + N) % N; const s = STEPS[k];
    nodes.forEach((n, j) => { n.classList.toggle("is-on", j === k); n.classList.toggle("is-done", j < k); n.setAttribute("aria-pressed", j === k); });
    prog.style.strokeDashoffset = 100 - (k / N) * 100 - 1;
    wheel.querySelector(".sw-num").textContent = String(k + 1).padStart(2, "0");
    wheel.querySelector(".sw-t").textContent = s.short;
    $(".sp__step").textContent = `Etapa ${k + 1} de ${N}`; $(".sp__t").textContent = s.t; $(".sp__d").textContent = s.d;
    $(".sp__you").textContent = s.you; $(".sp__we").textContent = s.we;
    art.innerHTML = ART[k];
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
    timerBar.style.animation = "none"; void timerBar.offsetWidth; timerBar.style.animation = hold ? "none" : `spTimer ${DUR}ms linear forwards`;
  };
  const tick = () => { clearTimeout(timer); timer = setTimeout(() => { if (visible && !hold) set(k + 1); tick(); }, DUR); };
  const pick = i => { clearTimeout(hold); hold = setTimeout(() => { hold = 0; set(k); tick(); }, 12000); set(i); clearTimeout(timer); };
  nodes.forEach(n => n.addEventListener("click", () => pick(+n.dataset.k)));
  panel.querySelectorAll("[data-d]").forEach(b => b.addEventListener("click", () => pick(k + +b.dataset.d)));
  new IntersectionObserver(es => es.forEach(e => { const was = visible; visible = e.isIntersecting; if (visible && !was && !hold) { set(k); tick(); } })).observe(panel);
  set(0);
})();

// ---------- Rubros ----------
const USERS_ART = {
  home: `<path class="u-roof" d="M40 58 L110 16 L180 58"/><rect class="u-wall" x="52" y="54" width="116" height="62" rx="3"/><rect class="u-door" x="62" y="78" width="22" height="38" rx="2"/><circle class="u-knob" cx="79" cy="98" r="1.6"/>
    <rect class="u-win" x="96" y="66" width="62" height="38" rx="3"/><rect class="u-scr" x="108" y="72" width="38" height="22" rx="2"/><path class="u-dev" d="M102 96h50l-4 5h-42z"/>
    <rect class="u-chim" x="146" y="24" width="12" height="20"/><path class="u-ground" d="M14 116h192"/><rect class="u-pr" x="174" y="98" width="28" height="18" rx="3"/><rect class="u-pr-p" x="180" y="92" width="16" height="7" rx="1"/>`,
  student: `<rect class="u-desk" x="20" y="92" width="180" height="8" rx="3"/><path class="u-leg" d="M32 100v18M188 100v18"/>
    <rect class="u-book u-book--a" x="30" y="70" width="40" height="9" rx="2"/><rect class="u-book u-book--b" x="34" y="61" width="34" height="9" rx="2"/><rect class="u-book u-book--c" x="28" y="79" width="44" height="13" rx="2"/>
    <rect class="u-lap" x="86" y="46" width="70" height="44" rx="4"/><rect class="u-scr" x="91" y="51" width="60" height="34" rx="2"/><path class="u-lap" d="M80 90h82l-4 4H84z"/>
    <path class="u-ln-s" d="M98 60h30M98 68h44M98 76h22"/><path class="u-cap" d="M150 30 l28 -10 l28 10 l-28 10z"/><path class="u-cap-b" d="M162 34v10c0 5 32 5 32 0V34"/><path class="u-tassel" d="M206 30v14"/>
    <rect class="u-bag" x="166" y="62" width="28" height="30" rx="8"/><rect class="u-bag-p" x="172" y="74" width="16" height="10" rx="3"/>`,
  gamer: `<rect class="u-mon" x="26" y="26" width="104" height="64" rx="5"/><rect class="u-scr u-scr--g" x="31" y="31" width="94" height="54" rx="2"/><path class="u-mount" d="M70 90h16l4 12H66z"/><rect class="u-mount" x="56" y="100" width="44" height="5" rx="2"/>
    <path class="u-peak" d="M40 78 L62 54 L76 66 L92 46 L114 78z"/><circle class="u-sun" cx="104" cy="44" r="6"/>
    <rect class="u-tower" x="146" y="22" width="48" height="86" rx="5"/><circle class="u-rgb" cx="170" cy="46" r="11"/><circle class="u-rgb" cx="170" cy="76" r="11"/><rect class="u-led" x="152" y="100" width="36" height="3" rx="1.5"/>
    <path class="u-pad" d="M30 116 q-6 -14 8 -16 h36 q14 2 8 16 q-4 6 -12 0 h-28 q-8 6 -12 0z"/><circle class="u-pad-b" cx="68" cy="106" r="2.4"/><path class="u-pad-b2" d="M40 103v6M37 106h6"/>`,
  office: `<rect class="u-desk" x="14" y="90" width="192" height="8" rx="3"/><path class="u-leg" d="M28 98v20M192 98v20"/>
    <rect class="u-mon" x="60" y="22" width="100" height="62" rx="5"/><rect class="u-scr" x="65" y="27" width="90" height="52" rx="2"/>
    ${[0, 1, 2].map(i => `<rect class="u-bar" x="${76 + i * 22}" y="${60 - i * 12}" width="14" height="${14 + i * 12}" rx="2"/>`).join("")}
    <path class="u-mount" d="M102 84h16l3 6H99z"/>
    <path class="u-plant-p" d="M176 90h22l-3 -18h-16z"/><path class="u-leaf" d="M187 72 c-12 -6 -12 -22 -2 -26 c4 10 6 18 2 26z M187 72 c10 -6 14 -18 6 -24 c-6 8 -8 16 -6 24z"/>
    <rect class="u-cup" x="28" y="74" width="16" height="16" rx="3"/><path class="u-cup-h" d="M44 78h4v8h-4"/>`,
  shop: `<rect class="u-wall" x="24" y="44" width="172" height="72" rx="3"/><path class="u-awn" d="M18 44 L32 18 H188 L202 44z"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path class="u-awn-s${i % 2 ? " u-awn-s--b" : ""}" d="M${18 + i * 30.7} 44 q15.35 12 30.7 0"/>`).join("")}
    <rect class="u-win" x="36" y="64" width="64" height="40" rx="3"/><rect class="u-pos" x="124" y="70" width="40" height="28" rx="3"/><rect class="u-scr" x="128" y="74" width="32" height="18" rx="1.5"/>
    <path class="u-pos-b" d="M118 98h52v6h-52z"/><rect class="u-tag" x="46" y="72" width="18" height="12" rx="2"/><rect class="u-tag u-tag--b" x="70" y="82" width="20" height="14" rx="2"/><path class="u-ground" d="M10 116h200"/>`,
  food: `<rect class="u-counter" x="14" y="80" width="192" height="36" rx="4"/><rect class="u-counter-t" x="10" y="74" width="200" height="8" rx="3"/>
    <rect class="u-pos" x="34" y="40" width="54" height="34" rx="4"/><rect class="u-scr" x="38" y="44" width="46" height="24" rx="2"/>${[0, 1, 2].map(i => `<rect class="u-ln-s2" x="42" y="${48 + i * 6}" width="${30 - i * 6}" height="3" rx="1.5"/>`).join("")}
    <rect class="u-ticketp" x="108" y="52" width="40" height="22" rx="4"/><path class="u-ticket" d="M116 52 V26 h24 V52 l-4 -3 -4 3 -4 -3 -4 3 -4 -3z"/><path class="u-ln-s" d="M120 32h16M120 38h12M120 44h14"/>
    <path class="u-dome" d="M162 72 a22 22 0 0 1 44 0z"/><path class="u-dome-h" d="M184 50v-5"/><circle class="u-dome-k" cx="184" cy="44" r="2.6"/>`,
  school: `<path class="u-roof" d="M30 50 L110 18 L190 50"/><rect class="u-wall" x="40" y="48" width="140" height="68" rx="3"/><path class="u-flag" d="M110 18 V2"/><path class="u-flag-f" d="M110 2 h16 l-4 5 l4 5 h-16z"/>
    ${[0, 1, 2, 3].map(i => `<rect class="u-win" x="${52 + i * 32}" y="60" width="22" height="18" rx="2"/><rect class="u-scr" x="${55 + i * 32}" y="63" width="16" height="10" rx="1"/>`).join("")}
    <rect class="u-door" x="98" y="86" width="24" height="30" rx="2"/><circle class="u-clock" cx="110" cy="38" r="7"/><path class="u-clock-h" d="M110 34v4l3 2"/><path class="u-ground" d="M10 116h200"/>`,
  corp: `<rect class="u-tower-b" x="30" y="30" width="56" height="86" rx="3"/><rect class="u-tower-b u-tower-b--t" x="96" y="10" width="52" height="106" rx="3"/><rect class="u-tower-b" x="158" y="46" width="40" height="70" rx="3"/>
    ${[...Array(12)].map((_, i) => `<rect class="u-win u-win--s" x="${38 + (i % 3) * 15}" y="${40 + Math.floor(i / 3) * 18}" width="10" height="10" rx="1.5" style="--d:${(i * .27 % 2).toFixed(2)}s"/>`).join("")}
    ${[...Array(15)].map((_, i) => `<rect class="u-win u-win--s" x="${104 + (i % 3) * 13}" y="${20 + Math.floor(i / 3) * 18}" width="9" height="10" rx="1.5" style="--d:${(i * .31 % 2).toFixed(2)}s"/>`).join("")}
    ${[...Array(6)].map((_, i) => `<rect class="u-win u-win--s" x="${166 + (i % 2) * 14}" y="${56 + Math.floor(i / 2) * 18}" width="10" height="10" rx="1.5" style="--d:${(i * .43 % 2).toFixed(2)}s"/>`).join("")}
    <path class="u-ground" d="M10 116h200"/>`,
};
const RUBROS = [
  { art: "home", name: "Hogar", d: "Reparación y mantenimiento de laptops, PC e impresoras, también a domicilio.", go: "domicilio", cta: "Servicio a domicilio" },
  { art: "student", name: "Estudiantes", d: "Formateo, Office, más RAM y SSD para que tu equipo rinda en clases y tareas.", go: "repotenciar", cta: "Mejorar mi equipo" },
  { art: "gamer", name: "Gamers y creadores", d: "PC gamer armada a tu medida, mantenimiento y mejoras para más rendimiento.", go: "gamer", cta: "Ver PC gamer" },
  { art: "office", name: "Oficinas y profesionales", d: "Mantenimiento, licencias originales y equipos configurados para tu trabajo.", go: "licencias", cta: "Ver licencias" },
  { art: "shop", name: "Comercios y tiendas", d: "Sistema de ventas, inventario y punto de venta (POS) a medida.", go: "desarrollo", cta: "Ver software" },
  { art: "food", name: "Restaurantes y servicios", d: "Sistema de pedidos y caja con impresora térmica para tu atención.", go: "desarrollo", cta: "Ver software" },
  { art: "school", name: "Colegios e institutos", d: "Mantenimiento de salas de computación y sistemas para tu institución.", go: "empresas", cta: "Soporte para instituciones" },
  { art: "corp", name: "Empresas e instituciones", d: "Soporte IT con visitas programadas y desarrollo de software a medida.", go: "empresas", cta: "Soporte IT empresas" },
];
document.getElementById("rubrosList").innerHTML = RUBROS.map((r, i) => `
  <a class="rubro" href="#${r.go}" style="--k:${i}">
    <span class="rubro__art"><svg viewBox="0 0 220 124" aria-hidden="true">${USERS_ART[r.art]}</svg></span>
    <span class="rubro__body"><b>${r.name}</b><small>${r.d}</small><em>${r.cta} <svg class="i" data-i="arrow"></svg></em></span>
  </a>`).join("");


// ---------- Cómo trabajamos (hoja de recepción) ----------
// ---------- Cómo trabajamos: escenas animadas de cada paso ----------
const FLOW = [
  { icon: "ticket", t: "Recepción", d: "Registramos tus datos, el equipo, su número de serie y los accesorios. Recibes tu número de ticket.", say: "¡Bienvenido! Tu ticket ya está listo 🎫" },
  { icon: "search", t: "Inspección y diagnóstico", d: "Anotamos el estado físico y encontramos la falla.", say: "Mmm… revisando cada detalle 🔍" },
  { icon: "receipt", t: "Cotización", d: "Te enviamos el detalle y precio. Válida por 7 días hábiles.", say: "Cotización enviada a tu WhatsApp 📲" },
  { icon: "wrench", t: "Reparación", d: "Trabajamos con tu aprobación y te mantenemos informado.", say: "¡Manos a la obra! 🔧" },
  { icon: "check", t: "Entrega", d: "Pruebas finales, firma de entrega y pago al finalizar.", say: "¡Listo y probado! Como nuevo ✨" },
];
const SCENES = [
  // 1 · Recepción: recibe la laptop, la registra y entrega el ticket
  () => `
    <rect class="sc-desk" x="112" y="98" width="120" height="34" rx="6"/><rect class="sc-desk-top" x="106" y="92" width="132" height="8" rx="4"/>
    <rect class="sc-dev" x="150" y="56" width="58" height="36" rx="4"/><rect class="sc-scr" x="154" y="60" width="50" height="28" rx="2"/><rect class="sc-dev" x="142" y="90" width="74" height="4" rx="2"/>
    <g class="sc-pop"><rect class="sc-paper" x="186" y="22" width="44" height="26" rx="4"/><path class="sc-perf" d="M198 22 V48"/>
      <text class="sc-txt" x="214" y="33" text-anchor="middle">TICKET</text><text class="sc-txt sc-txt--b" x="214" y="43" text-anchor="middle">#0247</text></g>
    <g class="sc-write"><rect class="sc-paper" x="86" y="70" width="24" height="31" rx="3"/><rect class="sc-clip" x="93" y="67" width="10" height="5" rx="2"/>
      <path class="sc-line sc-draw" d="M91 80 H105 M91 86 H103 M91 92 H100"/></g>`,
  // 2 · Inspección: lupa sobre la pantalla, línea de escaneo y falla encontrada
  () => `
    <rect class="sc-dev" x="116" y="40" width="92" height="60" rx="5"/><rect class="sc-scr" x="122" y="46" width="80" height="48" rx="2"/>
    <rect class="sc-scan" x="122" y="46" width="80" height="3" rx="1.5"/>
    <path class="sc-dev" d="M108 100 H216 L226 112 H98 Z"/>
    <g class="sc-alert"><circle cx="196" cy="52" r="9"/><path d="M196 47 V53 M196 56.5 V57"/></g>
    <g class="sc-mag"><line class="sc-handle" x1="118" y1="94" x2="134" y2="80"/><circle class="sc-lens" cx="146" cy="68" r="15"/></g>`,
  // 3 · Cotización: imprime la cotización y la envía por WhatsApp
  () => `
    <rect class="sc-phone" x="168" y="30" width="50" height="96" rx="9"/><rect class="sc-phone-scr" x="172" y="38" width="42" height="80" rx="4"/>
    <g class="sc-msg sc-msg--1"><rect x="176" y="46" width="30" height="14" rx="5"/><path d="M180 51 H200 M180 55 H194"/></g>
    <g class="sc-msg sc-msg--2"><rect x="176" y="66" width="34" height="20" rx="5"/><text x="193" y="76" text-anchor="middle">Bs</text><path d="M181 81 H205"/></g>
    <g class="sc-msg sc-msg--3"><circle cx="205" cy="102" r="7"/><path d="M201.5 102 l2.5 2.5 l4.5 -5"/></g>
    <g class="sc-receipt"><path class="sc-paper" d="M88 54 H122 V104 l-4 -3 l-4 3 l-4 -3 l-4 3 l-4 -3 l-4 3 l-4 -3 l-4 3 Z"/>
      <path class="sc-line" d="M94 64 H116 M94 71 H110 M94 78 H114 M94 88 H104"/><text class="sc-txt sc-txt--b" x="116" y="91" text-anchor="end">Bs</text></g>
    <g class="sc-badge"><circle cx="128" cy="50" r="11"/><text x="128" y="49" text-anchor="middle">7</text><text class="sc-badge-s" x="128" y="56" text-anchor="middle">DÍAS</text></g>`,
  // 4 · Reparación: engranajes girando, chispas y barra de progreso
  () => `
    <rect class="sc-dev" x="118" y="44" width="92" height="58" rx="5"/><rect class="sc-scr" x="124" y="50" width="80" height="46" rx="2"/>
    <circle class="sc-gear" cx="152" cy="73" r="13" stroke-dasharray="5 3.2"/><circle class="sc-gear-c" cx="152" cy="73" r="5"/>
    <circle class="sc-gear sc-gear--b" cx="176" cy="64" r="8" stroke-dasharray="3.6 2.6"/><circle class="sc-gear-c" cx="176" cy="64" r="3"/>
    <path class="sc-dev" d="M110 102 H218 L228 114 H100 Z"/>
    <rect class="sc-bar" x="124" y="120" width="80" height="6" rx="3"/><rect class="sc-bar-fill" x="124" y="120" width="80" height="6" rx="3"/>
    <g class="sc-spark"><path d="M114 82 l-8 -4 M115 88 l-9 2 M118 77 l-4 -8"/></g>
    <g class="sc-tool"><path class="sc-wrench" d="M88 92 L112 84"/><circle class="sc-wrench-h" cx="114" cy="83" r="5.5"/></g>`,
  // 5 · Entrega: firma, check verde y confeti
  () => `
    <rect class="sc-paper" x="150" y="50" width="62" height="74" rx="5"/><rect class="sc-clip" x="172" y="46" width="18" height="7" rx="3"/>
    <path class="sc-line" d="M158 64 H204 M158 72 H196 M158 80 H200"/>
    <path class="sc-sign" d="M158 106 c6 -14 10 6 15 -4 s8 -8 10 2 s6 2 12 -6"/><path class="sc-line" d="M156 112 H206"/>
    <g class="sc-check"><circle cx="206" cy="44" r="13"/><path d="M200 44 l4.5 4.5 l8 -9"/></g>
    <g class="sc-conf"><rect x="120" y="30" width="5" height="5" rx="1"/><rect x="140" y="20" width="4" height="7" rx="1"/><circle cx="230" cy="70" r="3"/><rect x="226" y="98" width="5" height="5" rx="1"/><circle cx="132" cy="44" r="2.5"/></g>
    <g class="sc-box"><rect class="sc-dev" x="84" y="74" width="46" height="30" rx="4"/><rect class="sc-scr" x="88" y="78" width="38" height="22" rx="2"/>
      <path class="sc-ok" d="M100 89 l4 4 l9 -9"/></g>`,
];
const flowEl = document.getElementById("flow");
flowEl.innerHTML = FLOW.map((f, i) => `
  <li style="--k:${i}">
    <div class="flow__scene"><svg viewBox="76 14 162 118" aria-hidden="true">${SCENES[i]()}</svg></div>
    <span class="flow__bar"><i></i></span>
    <div class="flow__head"><span class="flow__i"><svg class="i" data-i="${f.icon}"></svg></span><span class="flow__n">${i + 1}</span></div>
    <b>${f.t}</b><p>${f.d}</p></li>`).join("");
(function flowCycle() {
  const steps = [...flowEl.children]; let k = 0, timer = null, seen = false, paused = false;
  const rail = document.getElementById("flowRail");
  rail.innerHTML = `<div class="hiw__track"><i></i></div><div class="hiw__dots">${FLOW.map((f, i) => `<button type="button" data-step="${i}"><span>${i + 1}</span><em>${f.t}</em></button>`).join("")}</div>
    <button type="button" class="hiw__play" aria-label="Pausar recorrido" aria-pressed="false"><svg viewBox="0 0 24 24"><path class="p1" d="M8 5v14M16 5v14"/><path class="p2" d="M8 5l11 7-11 7z"/></svg></button>`;
  const dots = [...rail.querySelectorAll("[data-step]")], play = rail.querySelector(".hiw__play");
  const set = i => {
    k = i;
    steps.forEach((s, j) => { s.classList.toggle("is-on", j === i); s.classList.toggle("is-done", j < i); s.setAttribute("aria-current", j === i ? "step" : "false"); });
    dots.forEach((d, j) => { d.classList.toggle("is-on", j === i); d.classList.toggle("is-done", j < i); });
    rail.style.setProperty("--p", i / (steps.length - 1));
  };
  const small = matchMedia("(max-width: 960px)");
  const run = () => { clearInterval(timer); if (!paused && !small.matches) timer = setInterval(() => set((k + 1) % steps.length), 4200); };
  const stop = () => clearInterval(timer);
  steps.forEach((s, i) => { s.addEventListener("mouseenter", () => { if (matchMedia("(hover: hover)").matches) { stop(); set(i); } }); s.addEventListener("click", () => { set(i); run(); }); });
  dots.forEach((d, i) => d.addEventListener("click", () => { set(i); run(); }));
  play.addEventListener("click", () => { paused = !paused; play.setAttribute("aria-pressed", paused); play.setAttribute("aria-label", paused ? "Reproducir recorrido" : "Pausar recorrido"); flowEl.classList.toggle("is-paused", paused); paused ? stop() : run(); });
  flowEl.addEventListener("mouseleave", () => seen && run());
  set(0);
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen) { seen = true; run(); } }, { threshold: .2 }).observe(flowEl);
})();

const CODES = [["A", "Aberturas"], ["D", "Desgaste"], ["E", "Etiquetas"], ["F", "Faltante"], ["G", "Golpes"], ["L", "Líquido"], ["M", "Manchas"], ["R", "Rayas"], ["S", "Suciedad"], ["O", "Otras"]];
document.getElementById("codes").innerHTML = CODES.map(([k, v], i) => `<span class="code" style="--i:${i}"><b>${k}</b>${v}</span>`).join("");
const POLICIES = [
  { icon: "receipt", v: "Al final", t: "Pagas al terminar", d: "Pago completo cuando el servicio está listo." },
  { icon: "calendar", v: "7 días", t: "Vigencia de cotización", d: "Días hábiles para aprobar el precio." },
  { icon: "clock", v: "30 días", t: "Plazo de retiro", d: "Máximo para recoger tu equipo terminado." },
];
document.getElementById("policies").innerHTML = POLICIES.map(p => `
  <div class="policy"><span><svg class="i" data-i="${p.icon}"></svg></span><strong>${p.v}</strong><div><b>${p.t}</b><p>${p.d}</p></div></div>`).join("");
document.getElementById("trackForm").addEventListener("submit", e => {
  e.preventDefault();
  const t = new FormData(e.target).get("ticket").trim();
  window.open(WA + esc(`Hola Worktech, quiero consultar el estado de mi equipo. Nro. de ticket: ${t}`), "_blank", "noopener");
});

// ---------- Beneficios ----------
const PERKS = [
  { icon: "search", t: "Diagnóstico profesional", d: "Te explicamos la falla" },
  { icon: "shield", t: "Garantía", d: "Con tu comprobante" },
  { icon: "ticket", t: "Seguimiento por ticket", d: "Siempre sabes el estado" },
  { icon: "home", t: "Servicio externo", d: "En tu casa u oficina" },
  { icon: "zap", t: "Servicio Express", d: "Reparación en tiempo récord" },
];
document.getElementById("perks").innerHTML = PERKS.map(p => `
  <div class="perk"><span class="perk__i"><svg class="i" data-i="${p.icon}"></svg></span><div><b>${p.t}</b><small>${p.d}</small></div></div>`).join("");

// ---------- Campo de cubos isométricos (estilo Datec) ----------
function cubeField(svg, cols, rows, size) {
  const w = size * .866, out = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = c * w * 2 + (r % 2 ? w : 0), y = r * size * 1.5;
    const lift = Math.random() < .25 ? -size * (.3 + Math.random() * .6) : 0;
    const o = (.25 + Math.random() * .75).toFixed(2);
    out.push(`<g opacity="${o}" transform="translate(0 ${lift.toFixed(1)})">${cubeFaces(x, y, size, "cf-")}</g>`);
  }
  svg.setAttribute("viewBox", `0 ${-size} ${cols * w * 2} ${rows * size * 1.5 + size}`);
  svg.setAttribute("preserveAspectRatio", "xMaxYMid slice");
  svg.innerHTML = out.join("");
}
cubeField(document.getElementById("heroCubes"), 12, 9, 46);
cubeField(document.getElementById("devCubes"), 12, 9, 46);
paintIcons();


// ---------- Servicio Técnico Express ----------
const EXPRESS = [
  "Formateo e instalación de Windows",
  "Limpieza interna y cambio de pasta térmica",
  "Cambio de pantalla, teclado o batería",
  "Instalación de SSD y memoria RAM",
  "Eliminación de virus y optimización",
  "Recarga de tintas y limpieza de cabezales",
];
document.getElementById("expressList").innerHTML = EXPRESS.map(e => `<li><svg class="i" data-i="check"></svg>${e}</li>`).join("");

// ---------- Servicio Express Premium ----------
const PREMIUM = [
  { icon: "zap", t: "Pasa primero, sin colas" },
  { icon: "clock", t: "Entrega en tiempo récord" },
  { icon: "award", t: "Repuestos originales" },
  { icon: "cpu", t: "Pasta térmica de alto rendimiento" },
  { icon: "users", t: "Técnico dedicado a tu equipo" },
  { icon: "shield", t: "Garantía por escrito" },
];
document.getElementById("premiumPerks").innerHTML = PREMIUM.map(p => `<li><svg class="i" data-i="${p.icon}"></svg>${p.t}</li>`).join("");
const COMPARE = [
  ["Turno de atención", "Por orden de llegada", "Pasa primero"],
  ["Tiempo de entrega", "Según carga del taller", "Tiempo récord"],
  ["Repuestos", "Según disponibilidad", "Originales"],
  ["Pasta térmica", "Estándar", "Alto rendimiento"],
  ["Avance del trabajo", "Al finalizar", "Te avisamos por WhatsApp"],
];
document.getElementById("expressCompare").innerHTML = COMPARE.map(([k, a, b]) => `
  <div class="compare__row"><span>${k}</span><em>${a}</em><b><svg class="i" data-i="check"></svg>${b}</b></div>`).join("");

// Barras comparativas Estándar vs Express (índice referencial 0–100)
const METER = [
  ["Prioridad de atención", 40, 100],
  ["Rapidez de entrega", 45, 95],
  ["Calidad de repuestos", 65, 100],
  ["Rendimiento térmico", 60, 95],
  ["Seguimiento del avance", 35, 100],
];
(function meter() {
  const rows = document.getElementById("meterRows"); if (!rows) return;
  rows.innerHTML = METER.map(([k, s, p]) => `
    <div class="meter__row"><span>${k}</span>
      <div class="meter__bars">
        <div class="meter__bar is-std"><i style="--v:${s}%"></i><em>${s}%</em></div>
        <div class="meter__bar is-pro"><i style="--v:${p}%"></i><em>${p}%</em></div>
      </div></div>`).join("");
  const avg = i => Math.round(METER.reduce((t, r) => t + r[i], 0) / METER.length);
  rows.insertAdjacentHTML("beforeend", `<div class="meter__row meter__row--total"><span>Índice general</span><div class="meter__bars"><div class="meter__bar is-std"><i style="--v:${avg(1)}%"></i><em>${avg(1)}%</em></div><div class="meter__bar is-pro"><i style="--v:${avg(2)}%"></i><em>${avg(2)}%</em></div></div></div>`);
  const box = document.getElementById("expressMeter");
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { box.classList.add("is-in"); o.disconnect(); } }, { threshold: .3 }).observe(box);
  paintIcons(box);
})();

// ---------- Repotenciamiento: revive tu equipo ----------
const REVIVE_STEPS = [
  { icon: "drive", t: "Disco SSD", d: "Enciende en segundos" },
  { icon: "ram", t: "Más memoria RAM", d: "Multitarea sin congelarse" },
  { icon: "fan", t: "Limpieza y pasta térmica", d: "Menos calor y ruido" },
  { icon: "zap", t: "Sistema optimizado", d: "Windows limpio y compatible" },
  { icon: "plug", t: "Batería o ventilador", d: "Si tu equipo lo necesita" },
  { icon: "database", t: "Tus archivos a salvo", d: "Respaldo antes de empezar" },
];
document.getElementById("reviveSteps").innerHTML = REVIVE_STEPS.map(s => `
  <li><span><svg class="i" data-i="${s.icon}"></svg></span><div><b>${s.t}</b><small>${s.d}</small></div></li>`).join("");
// pct = largo de la barra; good = el valor es bueno
const REVIVE_METERS = [
  { label: "Tiempo de encendido", icon: "clock", v: ["2 a 3 min", "15 a 25 s"], pct: [95, 16] },
  { label: "Velocidad del disco", icon: "drive", v: ["~100 MB/s (HDD)", "~500 MB/s (SSD)"], pct: [18, 92] },
  { label: "Memoria para programas", icon: "ram", v: ["4 GB", "8 a 16 GB"], pct: [28, 86] },
  { label: "Temperatura en uso", icon: "fan", v: ["85–95 °C", "60–70 °C"], pct: [90, 58] },
];
let reviveState = 1;
function showRevive(s) {
  reviveState = s;
  document.querySelectorAll("#reviveToggle [data-r]").forEach(b => { const on = +b.dataset.r === s; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
  const card = document.querySelector(".revive__card");
  card.classList.toggle("is-before", s === 0);
  document.querySelectorAll("#reviveMeters .meter").forEach((el, i) => {
    el.querySelector("b").textContent = REVIVE_METERS[i].v[s];
    el.querySelector("i").style.width = REVIVE_METERS[i].pct[s] + "%";
  });
}
document.getElementById("reviveMeters").innerHTML = REVIVE_METERS.map(m => `
  <div class="meter">
    <div class="meter__top"><span><svg class="i" data-i="${m.icon}"></svg>${m.label}</span><b></b></div>
    <div class="meter__bar"><i></i></div>
  </div>`).join("");
document.getElementById("reviveToggle").addEventListener("click", e => {
  const b = e.target.closest("[data-r]"); if (b) { reviveAuto = false; showRevive(+b.dataset.r); }
});
let reviveAuto = true;
showRevive(1);
setInterval(() => { if (reviveAuto) showRevive(reviveState ? 0 : 1); }, 3200);
paintIcons(document.getElementById("express"));
paintIcons(document.getElementById("repotenciar"));

// ---------- Vista explotada: PC gamer, laptop, All in One e impresora ----------
(function explodedViews() {
  const art = document.getElementById("xvArt"); if (!art) return;
  // Losa 2.5D (proyección oblicua): cara frontal + techo + lateral
  const slab = (x, y, w, h, t, m, extra = "", rx = 4) => {
    const dx = t * .7, dy = -t * .5;
    return `<g class="m-${m}">
      <polygon class="x-top" points="${x},${y} ${x + w},${y} ${x + w + dx},${y + dy} ${x + dx},${y + dy}"/>
      <polygon class="x-side" points="${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y + h + dy} ${x + w},${y + h}"/>
      <rect class="x-front" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>${extra}</g>`;
  };
  // Dibuja sobre el techo de una losa: coordenadas locales (u hacia la derecha, v hacia el fondo)
  const top = (x, y, inner) => `<g transform="matrix(1 0 .7 -.5 ${x} ${y})">${inner}</g>`;
  const fan = (cx, cy, r) => `<g class="x-fan">
      <circle class="x-ring" cx="${cx}" cy="${cy}" r="${r}"/>
      <circle class="x-blades" cx="${cx}" cy="${cy}" r="${r * .62}" stroke-dasharray="${(r * .62 * 2 * Math.PI / 14).toFixed(1)} ${(r * .62 * 2 * Math.PI / 14).toFixed(1)}"/>
      <circle class="x-hub" cx="${cx}" cy="${cy}" r="${r * .26}"/></g>`;
  const part = (id, delay, inner) => `<g class="xv-part" data-x="${id}" style="animation-delay:${delay}s">${inner}</g>`;
  const fixed = (id, inner) => `<g class="xv-fixed" data-x="${id}">${inner}</g>`;
  const logo = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${cubeFaces(54, 66, 44, "mk-")}<g class="mark__piece">${cubeFaces(99, 25, 14, "mp-")}</g></g>`;
  const guides = d => `<g class="xv-guides">${d.map(p => `<path d="${p}"/>`).join("")}</g>`;
  const tool = (x, y, rot, screws) => `<g class="xv-tool">
      <g transform="translate(${x} ${y}) rotate(${rot})"><rect class="x-handle" x="0" y="-9" width="58" height="18" rx="9"/><rect class="x-shaft" x="56" y="-3" width="62" height="6" rx="2"/><path class="x-shaft" d="M118 -3 L130 0 L118 3 Z"/></g>
      ${screws.map(([cx, cy, r]) => `<circle class="x-screw" cx="${cx}" cy="${cy}" r="${r}"/>`).join("")}</g>`;
  const keys = () => { let k = ""; for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) k += `<rect class="x-key" x="${16 + c * 18.6}" y="${76 + r * 19}" width="15" height="15" rx="2"/>`; return k; };

  const MODELS = {
    // ===== PC gamer =====
    pc: {
      name: "PC gamer", tab: "PC gamer", icon: "tower", wa: "reparar mi PC gamer",
      sub: "Ocho componentes, un diagnóstico preciso. La desarmamos, limpiamos y reparamos pieza por pieza.",
      art: () => `
        ${guides(["M330 120 L452 200", "M425 120 L470 175", "M415 300 L442 300", "M420 525 L462 458", "M690 140 L585 200", "M722 250 L700 250", "M600 398 L585 372"])}
        ${fixed("case", `
          ${slab(430, 150, 200, 320, 96, "case", `
            <rect class="x-inner" x="442" y="162" width="176" height="296" rx="3"/>
            <line class="x-led-line" x1="664" y1="142" x2="664" y2="405"/><line class="x-led-line" x1="682" y1="130" x2="682" y2="393"/>`)}
          ${slab(452, 172, 150, 196, 6, "pcb", `
            <rect class="x-socket" x="500" y="200" width="42" height="42" rx="3"/>
            <rect class="x-slot" x="562" y="190" width="6" height="74" rx="2"/><rect class="x-slot" x="574" y="190" width="6" height="74" rx="2"/>
            <rect class="x-slot" x="468" y="296" width="116" height="7" rx="2"/>
            <rect class="x-heat" x="468" y="318" width="42" height="34" rx="3"/><rect class="x-heat" x="462" y="180" width="30" height="80" rx="3"/>
            <path class="x-trace" d="M545 250 H560 V285 M520 245 V285 H500 M555 300 V330 H530"/>`)}
          <rect class="x-shroud" x="442" y="400" width="176" height="58" rx="3"/>${logo(518, 414, .27)}`)}
        ${part("glass", 0, slab(245, 175, 170, 280, 5, "glass", `<polygon class="x-shine" points="265,190 300,190 260,300 250,300"/><polygon class="x-shine" points="315,190 330,190 280,330 268,330"/>`, 6))}
        ${part("nvme", .4, slab(318, 108, 92, 22, 4, "pcb", `<rect class="x-gold" x="318" y="110" width="6" height="18" rx="1"/><rect class="x-chip" x="332" y="112" width="22" height="14" rx="2"/><rect class="x-chip" x="360" y="112" width="22" height="14" rx="2"/><rect class="x-chip x-chip--s" x="388" y="113" width="14" height="12" rx="2"/>`, 2))}
        ${part("pump", .8, `<path class="x-tube" d="M466 98 C510 86 520 150 515 175"/><path class="x-tube" d="M466 128 C505 128 505 168 540 176"/>
          ${slab(395, 86, 64, 64, 26, "metal", `<circle class="x-ring x-ring--pump" cx="427" cy="118" r="21"/><circle class="x-hub" cx="427" cy="118" r="13"/>`, 10)}`)}
        ${part("ram", 1.2, slab(652, 96, 12, 96, 46, "ram", "", 2) + slab(674, 104, 12, 96, 46, "ram", "", 2))}
        ${part("fans", 1.6, [150, 222, 294].map(y => slab(722, y, 58, 58, 12, "fan", fan(751, y + 29, 24), 6)).join(""))}
        ${part("gpu", 2, slab(505, 398, 206, 64, 34, "gpu", `<rect class="x-led" x="505" y="398" width="206" height="4" rx="2"/>${fan(558, 431, 23)}${fan(627, 431, 23)}<rect class="x-gold" x="545" y="462" width="90" height="5" rx="1"/>`, 6))}
        ${part("psu", 2.4, slab(290, 508, 130, 62, 56, "psu", `<circle class="x-grill" cx="355" cy="539" r="22"/><circle class="x-hub" cx="355" cy="539" r="7"/><rect class="x-plug" x="296" y="518" width="14" height="10" rx="2"/>`, 6))}
        ${tool(236, 520, -32, [[470, 555, 5], [500, 548, 4], [752, 492, 5]])}`,
      parts: [
        { side: "l", y: 78, a: [395, 110], x: "pump", name: "Refrigeración líquida", desc: "Bomba, mangueras y pasta térmica." },
        { side: "l", y: 196, a: [322, 122], x: "nvme", name: "Almacenamiento NVMe", desc: "SSD rápido, clonación y respaldo." },
        { side: "l", y: 344, a: [252, 330], x: "glass", name: "Case y vidrio templado", desc: "Limpieza, cables ordenados y flujo de aire." },
        { side: "l", y: 492, a: [310, 538], x: "psu", name: "Fuente de poder", desc: "Voltajes estables, sin apagones." },
        { side: "r", y: 78, a: [700, 92], x: "ram", name: "Memoria RAM", desc: "Pruebas, dual channel y ampliación." },
        { side: "r", y: 196, a: [776, 179], x: "fans", name: "Ventiladores RGB", desc: "Flujo de aire, ruido y control de luces." },
        { side: "r", y: 316, a: [575, 255], x: "case", name: "Placa madre", desc: "BIOS, puertos, cortos y componentes." },
        { side: "r", y: 452, a: [690, 436], x: "gpu", name: "Tarjeta gráfica", desc: "Temperaturas, artefactos y mantenimiento." },
      ],
    },

    // ===== Laptop: capas apiladas =====
    laptop: {
      name: "laptop", tab: "Laptop", icon: "laptop", wa: "reparar mi laptop",
      sub: "La abrimos capa por capa: pantalla, teclado, placa, batería y carcasa. Diagnóstico preciso, sin sorpresas.",
      art: () => `
        ${guides(["M455 150 L455 168", "M455 258 L455 277", "M455 362 L455 380", "M470 458 L470 470", "M330 330 L380 330", "M320 418 L380 400"])}
        ${part("bottom", 2, slab(320, 548, 270, 10, 190, "alu", "", 3) + top(320, 548, `
          ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect class="x-vent" x="${150 + i * 10}" y="120" width="5" height="48" rx="2"/>`).join("")}
          <circle class="x-foot" cx="18" cy="16" r="6"/><circle class="x-foot" cx="252" cy="16" r="6"/><circle class="x-foot" cx="18" cy="172" r="6"/><circle class="x-foot" cx="252" cy="172" r="6"/>`))}
        ${part("battery", 1.6, slab(360, 458, 190, 14, 120, "bat", "", 3) + top(360, 458, `
          <rect class="x-cell" x="10" y="14" width="52" height="92" rx="4"/><rect class="x-cell" x="69" y="14" width="52" height="92" rx="4"/><rect class="x-cell" x="128" y="14" width="52" height="92" rx="4"/>
          <rect class="x-led" x="10" y="108" width="40" height="5" rx="2"/>`))}
        ${part("mobo", 1.2, slab(335, 362, 240, 7, 170, "pcb", "", 2) + top(335, 362, `
          <path class="x-pipe" d="M78 78 C110 80 130 100 160 108"/>
          <rect class="x-socket" x="60" y="60" width="36" height="36" rx="3"/>
          <circle class="x-ring" cx="170" cy="112" r="34"/><circle class="x-hub" cx="170" cy="112" r="10"/>
          <rect class="x-slot" x="18" y="20" width="7" height="64" rx="2"/><rect class="x-slot" x="30" y="20" width="7" height="64" rx="2"/>
          <rect class="x-slot" x="120" y="22" width="64" height="9" rx="2"/>
          <rect class="x-chip" x="104" y="56" width="26" height="22" rx="2"/><rect class="x-chip" x="200" y="30" width="24" height="18" rx="2"/>
          <path class="x-trace" d="M96 70 H104 M130 66 H150 V40 M40 100 H60 M210 50 V80 H200"/>`))}
        ${part("keyboard", .8, slab(320, 258, 270, 10, 190, "alu", "", 3) + top(320, 258, `
          <rect class="x-pad" x="98" y="14" width="74" height="50" rx="5"/>${keys()}`))}
        ${part("screen", .4, slab(320, 150, 270, 9, 190, "lid", "", 3) + top(320, 150, `
          <rect class="x-display" x="10" y="12" width="250" height="168" rx="4"/>
          <polygon class="x-shine" points="30,170 70,170 130,20 90,20" opacity=".12"/>`))}
        ${part("ram", .2, slab(236, 330, 72, 5, 36, "pcb", "", 1) + top(236, 330, `<rect class="x-gold" x="2" y="2" width="68" height="4" rx="1"/><rect class="x-chip" x="8" y="12" width="14" height="18" rx="1"/><rect class="x-chip" x="28" y="12" width="14" height="18" rx="1"/><rect class="x-chip" x="48" y="12" width="14" height="18" rx="1"/>`))}
        ${part("ssd", 1, slab(244, 422, 74, 4, 22, "pcb", "", 1) + top(244, 422, `<rect class="x-gold" x="0" y="2" width="5" height="18" rx="1"/><rect class="x-chip" x="12" y="4" width="20" height="14" rx="2"/><rect class="x-chip" x="38" y="4" width="20" height="14" rx="2"/>`))}
        ${tool(640, 560, -150, [[300, 520, 5], [700, 470, 4], [270, 250, 4]])}`,
      parts: [
        { side: "l", y: 78, a: [388, 128], x: "screen", name: "Pantalla y bisagras", desc: "Cambio de pantalla, flex y bisagras." },
        { side: "l", y: 196, a: [380, 238], x: "keyboard", name: "Teclado y touchpad", desc: "Teclas que fallan, derrames y cambio." },
        { side: "l", y: 316, a: [262, 322], x: "ram", name: "Memoria RAM", desc: "Ampliación y pruebas de memoria." },
        { side: "l", y: 452, a: [262, 414], x: "ssd", name: "SSD M.2", desc: "Más velocidad, clonación y respaldo." },
        { side: "r", y: 160, a: [577, 306], x: "mobo", name: "Ventilador y disipador", desc: "Limpieza, pasta térmica y menos calor." },
        { side: "r", y: 296, a: [445, 338], x: "mobo", name: "Placa madre", desc: "No enciende, cortos y puertos dañados." },
        { side: "r", y: 420, a: [555, 428], x: "battery", name: "Batería", desc: "No carga o dura poco: cambio y prueba." },
        { side: "r", y: 540, a: [600, 520], x: "bottom", name: "Carcasa inferior", desc: "Tornillos, rejillas y patas de goma." },
      ],
    },

    // ===== All in One: capas frontales =====
    aio: {
      name: "All in One", tab: "All in One", icon: "monitor", wa: "reparar mi All in One",
      sub: "Separamos el vidrio, el panel y la placa con herramientas especiales para no dañar la pantalla.",
      art: () => `
        ${guides(["M560 290 L575 280", "M310 230 L330 215", "M340 160 L370 175", "M300 330 L320 320", "M700 350 L680 330"])}
        ${fixed("stand", slab(545, 270, 28, 230, 10, "alu", "", 3))}
        ${part("back", 1.6, slab(430, 110, 270, 180, 14, "aiob", `<rect class="x-vent-h" x="470" y="130" width="190" height="6" rx="3"/><rect class="x-vent-h" x="470" y="142" width="190" height="6" rx="3"/>${logo(548, 205, .3)}`, 10))}
        ${part("mobo", 1.2, slab(390, 140, 270, 180, 10, "frame", `
          <rect class="x-board" x="404" y="156" width="150" height="100" rx="4"/>
          <rect class="x-socket" x="430" y="180" width="30" height="30" rx="3"/>
          <rect class="x-slot" x="478" y="172" width="6" height="56" rx="2"/><rect class="x-slot" x="490" y="172" width="6" height="56" rx="2"/>
          <path class="x-pipe" d="M455 195 C520 200 560 210 600 222"/>
          <rect class="x-chip" x="508" y="226" width="30" height="18" rx="2"/>
          <rect class="x-spk" x="410" y="292" width="90" height="12" rx="6"/><rect class="x-spk" x="550" y="292" width="90" height="12" rx="6"/>`, 10))}
        ${part("lcd", .8, slab(350, 170, 270, 180, 8, "lcd", `<rect class="x-lcd-edge" x="356" y="176" width="258" height="168" rx="4"/>`, 8))}
        ${part("glass", .4, slab(310, 200, 270, 180, 5, "front", `
          <rect class="x-display" x="320" y="210" width="250" height="150" rx="5"/>
          <polygon class="x-shine" points="340,350 380,350 450,215 410,215" opacity=".14"/>
          <rect class="x-chin" x="310" y="362" width="270" height="18" rx="0"/>${logo(436, 364, .12)}`, 10))}
        ${part("stand", 2, slab(470, 505, 130, 10, 90, "alu", "", 5))}
        ${part("ram", 0, slab(245, 140, 66, 5, 34, "pcb", "", 1) + top(245, 140, `<rect class="x-gold" x="2" y="2" width="62" height="4" rx="1"/><rect class="x-chip" x="8" y="12" width="14" height="16" rx="1"/><rect class="x-chip" x="28" y="12" width="14" height="16" rx="1"/><rect class="x-chip" x="46" y="12" width="14" height="16" rx="1"/>`))}
        ${part("ssd", 1, slab(250, 320, 62, 12, 44, "metal", `<rect class="x-gold" x="252" y="324" width="10" height="5" rx="1"/>`, 3) + top(250, 320, `<rect class="x-label" x="10" y="8" width="42" height="28" rx="3"/>`))}
        ${part("fan", 1.4, slab(712, 330, 52, 52, 12, "fan", fan(738, 356, 21), 6))}
        ${part("fan", 2.2, `<path class="x-cable" d="M705 492 C680 520 640 520 620 555"/>` + slab(690, 470, 56, 26, 40, "psu", `<rect class="x-led" x="696" y="480" width="10" height="4" rx="2"/>`, 5))}
        ${tool(250, 520, -28, [[420, 560, 5], [640, 470, 4]])}`,
      parts: [
        { side: "l", y: 78, a: [262, 134], x: "ram", name: "Memoria RAM", desc: "Ampliación para trabajar más fluido." },
        { side: "l", y: 220, a: [322, 245], x: "glass", name: "Pantalla y vidrio táctil", desc: "Cambio de pantalla o panel táctil." },
        { side: "l", y: 356, a: [262, 330], x: "ssd", name: "Disco SSD", desc: "Cambio de disco duro a SSD." },
        { side: "l", y: 500, a: [480, 510], x: "stand", name: "Base y soporte", desc: "Bisagra floja o base dañada." },
        { side: "r", y: 78, a: [690, 120], x: "back", name: "Tapa trasera", desc: "Apertura segura y limpieza interna." },
        { side: "r", y: 196, a: [614, 186], x: "lcd", name: "Panel LCD", desc: "Líneas, manchas o sin imagen." },
        { side: "r", y: 316, a: [648, 262], x: "mobo", name: "Placa madre", desc: "Diagnóstico de fallas de encendido." },
        { side: "r", y: 452, a: [760, 352], x: "fan", name: "Ventilador y fuente", desc: "Calor, ruido y problemas de energía." },
      ],
    },

    // ===== Impresora de tinta continua =====
    printer: {
      name: "impresora", tab: "Impresora", icon: "printer", wa: "reparar mi impresora",
      sub: "Desarmamos la impresora por módulos: escáner, cabezal, tinta, rodillos y electrónica.",
      art: () => `
        ${guides(["M440 118 L440 140", "M440 212 L440 230", "M465 318 L465 330", "M330 250 L355 290", "M690 360 L680 350", "M705 470 L690 450"])}
        ${part("body", 1.6, slab(345, 400, 230, 95, 150, "printer", `
          <rect class="x-slot" x="372" y="452" width="176" height="9" rx="4"/>
          <circle class="x-btn-on" cx="548" cy="418" r="5"/><circle class="x-btn" cx="532" cy="418" r="4"/>${logo(358, 410, .13)}`, 8) + top(345, 400, `
          <rect class="x-rail" x="12" y="70" width="206" height="6" rx="3"/><rect class="x-slot" x="24" y="128" width="180" height="8" rx="3"/>`))}
        ${part("output", 2.4, slab(420, 548, 160, 6, 80, "printer", "", 2) + top(420, 548, `<rect class="x-paper" x="20" y="10" width="110" height="60" rx="2"/>`))}
        ${part("pads", 2, slab(252, 560, 118, 9, 60, "felt", "", 3))}
        ${part("head", 1.2, slab(430, 292, 72, 26, 40, "metal", `<rect class="x-led" x="438" y="300" width="18" height="4" rx="2"/>`, 5) + top(430, 292, `<rect x="6" y="6" width="12" height="26" rx="2" fill="#0ea5e9"/><rect x="22" y="6" width="12" height="26" rx="2" fill="#ec4899"/><rect x="38" y="6" width="12" height="26" rx="2" fill="#facc15"/><rect x="54" y="6" width="12" height="26" rx="2" fill="#111827"/>`))}
        ${part("scanner", .8, slab(345, 212, 230, 24, 150, "printer", "", 4) + top(345, 212, `<rect class="x-glass" x="10" y="10" width="210" height="130" rx="3"/>`))}
        ${part("scanner", .4, slab(345, 118, 230, 12, 150, "lid", "", 4))}
        ${part("rollers", 0, `<rect class="x-roller" x="244" y="232" width="96" height="15" rx="7.5"/><rect class="x-roller" x="252" y="254" width="96" height="15" rx="7.5"/><line class="x-axle" x1="236" y1="239" x2="350" y2="239"/><line class="x-axle" x1="244" y1="261" x2="358" y2="261"/>`)}
        ${part("tanks", 1, slab(700, 300, 40, 100, 30, "tank", `<rect x="705" y="312" width="6" height="80" rx="3" fill="#0ea5e9"/><rect x="713" y="324" width="6" height="68" rx="3" fill="#ec4899"/><rect x="721" y="306" width="6" height="86" rx="3" fill="#facc15"/><rect x="729" y="318" width="6" height="74" rx="3" fill="#111827"/>`, 6))}
        ${part("psu", 1.8, slab(690, 150, 50, 40, 40, "psu", `<rect class="x-plug" x="696" y="160" width="12" height="9" rx="2"/>`, 4))}
        ${part("board", 2.2, slab(705, 455, 56, 40, 5, "pcb", `<rect class="x-chip" x="712" y="462" width="18" height="14" rx="2"/><rect class="x-chip x-chip--s" x="736" y="466" width="14" height="10" rx="2"/><path class="x-trace" d="M712 486 H750 M730 476 V486"/>`, 2))}
        ${tool(600, 600, -160, [[300, 530, 5], [640, 520, 4]])}`,
      parts: [
        { side: "l", y: 78, a: [420, 88], x: "scanner", name: "Tapa y escáner", desc: "Vidrio, sensor de imagen y bisagras." },
        { side: "l", y: 196, a: [436, 305], x: "head", name: "Cabezal y carro", desc: "Limpieza, desobstrucción o cambio." },
        { side: "l", y: 316, a: [262, 246], x: "rollers", name: "Rodillos de papel", desc: "Atascos y hojas que no ingresan." },
        { side: "l", y: 470, a: [282, 562], x: "pads", name: "Almohadillas", desc: "Cambio y reseteo del contador." },
        { side: "r", y: 78, a: [716, 168], x: "psu", name: "Fuente de poder", desc: "No enciende o se apaga sola." },
        { side: "r", y: 220, a: [720, 330], x: "tanks", name: "Tanques de tinta", desc: "Recarga, purga de aire y mangueras." },
        { side: "r", y: 380, a: [740, 470], x: "board", name: "Placa lógica", desc: "Errores, luces parpadeando y fallas." },
        { side: "r", y: 540, a: [560, 534], x: "output", name: "Bandeja de salida", desc: "Rieles, sensores y salida del papel." },
      ],
    },
  };

  const labels = document.getElementById("xvLabels");
  let mode = "pc", xi = 0, auto = true;
  function render(m) {
    mode = m; const M = MODELS[m];
    document.querySelectorAll("#xvTabs [data-xm]").forEach(b => { const on = b.dataset.xm === m; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
    document.getElementById("xvName").textContent = M.name;
    document.getElementById("xvSub").textContent = M.sub;
    document.getElementById("xvCta").href = WA + esc("Hola Worktech, necesito " + M.wa);
    document.getElementById("xvCtaText").textContent = "Cotizar reparación de " + (m === "aio" ? "All in One" : M.name);
    art.setAttribute("aria-label", M.tab + " desarmada mostrando sus componentes");
    art.innerHTML = `<defs><linearGradient id="rgb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="rgb-a"/><stop offset="1" class="rgb-b"/></linearGradient>
        <linearGradient id="disp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="disp-a"/><stop offset="1" class="disp-b"/></linearGradient></defs>
      <ellipse class="xv-shadow" cx="510" cy="600" rx="300" ry="13"/>
      <g class="xv-scene">${M.art()}</g>
      <g class="xv-leaders">${M.parts.map((p, i) => {
        const ex = p.side === "l" ? 226 : 774, kx = p.side === "l" ? ex + 20 : ex - 20;
        return `<g class="xv-lead" data-i="${i}"><polyline points="${ex},${p.y} ${kx},${p.y} ${p.a[0]},${p.a[1]}"/><circle cx="${p.a[0]}" cy="${p.a[1]}" r="4.5"/></g>`;
      }).join("")}</g>`;
    labels.innerHTML = M.parts.map((p, i) => `
      <button class="xv-label xv-label--${p.side}" data-i="${i}" style="top:${(p.y / 620 * 100).toFixed(2)}%">
        <small>${String(i + 1).padStart(2, "0")}</small><b>${p.name}</b><span>${p.desc}</span>
      </button>`).join("");
    prepScroll(); focus(0);
  }
  function focus(i) {
    xi = i; const P = MODELS[mode].parts;
    labels.querySelectorAll(".xv-label").forEach((l, j) => l.classList.toggle("is-on", j === i));
    art.querySelectorAll(".xv-lead").forEach((l, j) => l.classList.toggle("is-on", j === i));
    art.querySelectorAll("[data-x]").forEach(g => g.classList.toggle("is-on", g.dataset.x === P[i].x));
    document.getElementById("xvStep").textContent = P[i].name;
  }
  document.getElementById("xvTabs").innerHTML = Object.entries(MODELS).map(([k, M]) =>
    `<button role="tab" data-xm="${k}" aria-selected="false"><svg class="i" data-i="${M.icon}"></svg>${M.tab}</button>`).join("");
  document.getElementById("xvTabs").addEventListener("click", e => {
    const b = e.target.closest("[data-xm]"); if (b && b.dataset.xm !== mode) { auto = true; render(b.dataset.xm); }
  });
  labels.addEventListener("mouseover", e => { const b = e.target.closest(".xv-label"); if (b) { auto = false; focus(+b.dataset.i); } });
  labels.addEventListener("click", e => { const b = e.target.closest(".xv-label"); if (b) { auto = false; focus(+b.dataset.i); } });
  // Al hacer scroll el equipo empieza armado y sus piezas se separan (storytelling con scroll)
  const stage = art.closest(".xv__stage"), still = matchMedia("(prefers-reduced-motion: reduce)");
  let pieces = [];
  function prepScroll() {
    pieces = [...art.querySelectorAll(".xv-part")].map(g => {
      const b = g.getBBox(); return { g, dx: b.x + b.width / 2 - 510, dy: b.y + b.height / 2 - 330 };
    });
    explode();
  }
  function explode() {
    const r = stage.getBoundingClientRect();
    const p = still.matches ? 1 : Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .85)));
    const k = 1 - p * p * (3 - 2 * p); // suavizado
    pieces.forEach(({ g, dx, dy }) => { g.style.translate = `${(-dx * .8 * k).toFixed(1)}px ${(-dy * .8 * k).toFixed(1)}px`; });
    stage.style.setProperty("--xp", Math.max(0, (p - .55) / .45).toFixed(3));
  }
  addEventListener("scroll", () => requestAnimationFrame(explode), { passive: true });
  addEventListener("resize", explode);
  render("pc");
  setInterval(() => { if (auto) focus((xi + 1) % MODELS[mode].parts.length); }, 2400);

  // En celular se recorta el lienzo para que el equipo se vea más grande
  const mq = matchMedia("(max-width: 760px)");
  const fit = () => art.setAttribute("viewBox", mq.matches ? "225 30 560 585" : "0 0 1000 620");
  fit(); mq.addEventListener("change", fit);
  paintIcons(document.getElementById("gamer"));
})();

// ---------- Personaliza tu equipo (a medida): uso + sistema operativo + hardware ----------
(function tailor() {
  const uses = document.getElementById("tailorUses"); if (!uses) return;
  const USES = {
    office: { name: "Oficina y estudio", icon: "briefcase", os: "w11", office: true, note: "Ideal para Office, navegación, clases virtuales y sistemas de facturación.",
      pc:  [["cpu", "Procesador", "Intel Core i3 / Ryzen 3 de generación reciente"], ["ram", "Memoria", "8 a 16 GB DDR4"], ["drive", "Almacenamiento", "SSD 500 GB"], ["monitor", "Video", "Gráficos integrados"]],
      lap: [["cpu", "Procesador", "Intel Core i3 / Ryzen 3"], ["ram", "Memoria", "8 a 16 GB"], ["drive", "Almacenamiento", "SSD 512 GB"], ["monitor", "Pantalla", '14" o 15.6" Full HD']] },
    design: { name: "Diseño y edición", icon: "palette", os: "w11", office: false, note: "Para Photoshop, Illustrator, AutoCAD, Premiere y edición de video.",
      pc:  [["cpu", "Procesador", "Intel Core i7 / Ryzen 7"], ["ram", "Memoria", "32 GB DDR4/DDR5"], ["drive", "Almacenamiento", "SSD NVMe 1 TB + disco de respaldo"], ["monitor", "Video", "Tarjeta gráfica dedicada 8 GB"]],
      lap: [["cpu", "Procesador", "Intel Core i7 / Ryzen 7"], ["ram", "Memoria", "16 a 32 GB"], ["drive", "Almacenamiento", "SSD NVMe 1 TB"], ["monitor", "Video", "Gráfica dedicada"]] },
    gaming: { name: "Gaming", icon: "zap", os: "w11", office: false, note: "Pensada para jugar en Full HD con buena tasa de FPS y streaming.",
      pc:  [["cpu", "Procesador", "Intel Core i5 / Ryzen 5 de última generación"], ["ram", "Memoria", "16 a 32 GB en dual channel"], ["drive", "Almacenamiento", "SSD NVMe 1 TB"], ["monitor", "Video", "Tarjeta gráfica dedicada de gama media/alta"], ["fan", "Refrigeración", "Case con buen flujo de aire y fuente certificada"]],
      lap: [["cpu", "Procesador", "Intel Core i5/i7 / Ryzen 5/7"], ["ram", "Memoria", "16 GB en dual channel"], ["drive", "Almacenamiento", "SSD NVMe 1 TB"], ["monitor", "Video", "Gráfica dedicada"], ["monitor", "Pantalla", "Full HD de 144 Hz"]] },
    pro: { name: "Ingeniería y profesional", icon: "layers", os: "w11p", office: true, note: "Para modelado 3D, simulación, programación, máquinas virtuales y bases de datos.",
      pc:  [["cpu", "Procesador", "Intel Core i7/i9 / Ryzen 7/9"], ["ram", "Memoria", "32 a 64 GB"], ["drive", "Almacenamiento", "SSD NVMe 1-2 TB"], ["monitor", "Video", "Gráfica dedicada para render y CAD"], ["plug", "Energía", "Fuente certificada 80 Plus y UPS recomendado"]],
      lap: [["cpu", "Procesador", "Intel Core i7 / Ryzen 7 de alto rendimiento"], ["ram", "Memoria", "32 GB"], ["drive", "Almacenamiento", "SSD NVMe 1 TB"], ["monitor", "Video", "Gráfica dedicada"]] },
    business: { name: "Negocio y punto de venta", icon: "receipt", os: "w11p", office: true, note: "Equipo confiable para caja, inventario y facturación, con respaldo de datos.",
      pc:  [["cpu", "Procesador", "Intel Core i3/i5 / Ryzen 3/5"], ["ram", "Memoria", "8 a 16 GB"], ["drive", "Almacenamiento", "SSD 500 GB + respaldo automático"], ["printer", "Periféricos", "Impresora térmica y lector de código de barras"], ["database", "Software", "Sistema de ventas e inventario a medida"]],
      lap: [["cpu", "Procesador", "Intel Core i3/i5 / Ryzen 3/5"], ["ram", "Memoria", "8 a 16 GB"], ["drive", "Almacenamiento", "SSD 512 GB"], ["printer", "Periféricos", "Impresora térmica y lector de código de barras"]] },
  };
  const OS = {
    w11: { name: "Windows 11 Home", tip: "Para hogar, estudio y gaming" },
    w11p: { name: "Windows 11 Pro", tip: "Para empresas: BitLocker, escritorio remoto y dominio" },
    ubu: { name: "Linux Ubuntu", tip: "Gratuito, ideal para programación y servidores" },
  };
  const HW = [
    { k: "Memoria", icon: "ram", opts: ["8 GB", "16 GB", "32 GB", "64 GB"] },
    { k: "Almacenamiento", icon: "drive", opts: ["SSD 512 GB", "SSD 1 TB", "SSD 2 TB", "SSD 1 TB + disco 2 TB"] },
    { k: "Video", icon: "monitor", opts: ["Gráficos integrados", "Dedicada gama media", "Dedicada gama alta"] },
  ];
  let kind = "pc", use = "office", os = "w11", office = true;
  const hw = {};
  const osEl = document.getElementById("tailorOs"), hwEl = document.getElementById("tailorHw");
  uses.innerHTML = Object.entries(USES).map(([k, u]) =>
    `<button data-u="${k}" class="${k === use ? "is-on" : ""}"><svg class="i" data-i="${u.icon}"></svg>${u.name}</button>`).join("");
  osEl.innerHTML = Object.entries(OS).map(([k, o]) =>
    `<button data-os="${k}"><i class="os-logo os-logo--${k === "ubu" ? "ubu" : "win"}"></i><span>${o.name}<small>${o.tip}</small></span></button>`).join("") +
    `<label class="tailor__office"><input type="checkbox" id="tailorOffice" checked><span></span>Incluir Microsoft Office</label>`;
  hwEl.innerHTML = HW.map(h => `<label><span><svg class="i" data-i="${h.icon}"></svg>${h.k}</span>
      <select data-hw="${h.k}"><option value="">Recomendado</option>${h.opts.map(o => `<option>${o}</option>`).join("")}</select></label>`).join("");
  const offEl = document.getElementById("tailorOffice");

  // Ilustración del equipo con el sistema operativo en pantalla
  const screen = (x, y, w, h) => os === "ubu"
    ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#2c001e"/><circle cx="${x + w / 2}" cy="${y + h / 2}" r="${h * .26}" fill="none" stroke="#e95420" stroke-width="${h * .12}"/><circle cx="${x + w / 2}" cy="${y + h / 2}" r="${h * .07}" fill="#e95420"/>`
    : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="url(#tvWin)"/>${[[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => `<rect x="${x + w / 2 - h * .2 + i * h * .21}" y="${y + h / 2 - h * .2 + j * h * .21}" width="${h * .19}" height="${h * .19}" fill="#fff"/>`).join("")}`;
  const viz = () => `<svg viewBox="0 0 120 80" aria-hidden="true"><defs><linearGradient id="tvWin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#1e40af"/></linearGradient></defs>${kind === "pc"
    ? `<rect x="4" y="8" width="80" height="54" rx="5" fill="#0f1d57"/>${screen(8, 12, 72, 44)}<path d="M38 62h12l3 9H35z" fill="#0f1d57"/><rect x="28" y="70" width="32" height="4" rx="2" fill="#0f1d57"/>
       <rect x="92" y="14" width="24" height="60" rx="4" fill="#0f1d57"/><circle cx="104" cy="26" r="5" fill="none" stroke="#dce6f5" stroke-width="1.6"/><circle cx="104" cy="42" r="5" fill="none" stroke="#dce6f5" stroke-width="1.6"/><rect x="97" y="58" width="14" height="2" rx="1" fill="#3ddc97"/>`
    : `<rect x="18" y="8" width="84" height="54" rx="5" fill="#0f1d57"/>${screen(22, 12, 76, 46)}<path d="M8 64h104l-6 8H14z" fill="#0f1d57"/><rect x="50" y="64" width="20" height="2.5" rx="1.2" fill="#dce6f5"/>`}</svg>`;

  function show() {
    const u = USES[use], label = (kind === "pc" ? "PC de escritorio" : "Laptop") + " para " + u.name.toLowerCase();
    uses.querySelectorAll("[data-u]").forEach(b => b.classList.toggle("is-on", b.dataset.u === use));
    osEl.querySelectorAll("[data-os]").forEach(b => b.classList.toggle("is-on", b.dataset.os === os));
    offEl.checked = office; offEl.disabled = os === "ubu"; offEl.closest("label").classList.toggle("is-off", os === "ubu");
    document.querySelectorAll("#tailorKind [data-k]").forEach(b => { const on = b.dataset.k === kind; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
    const rows = u[kind].map(r => [...r, 0]);
    HW.forEach(h => {
      if (!hw[h.k]) return;
      const i = rows.findIndex(r => r[1] === h.k);
      if (i >= 0) rows[i] = [rows[i][0], h.k, hw[h.k], 1]; else rows.splice(3, 0, [h.icon, h.k, hw[h.k], 1]);
    });
    const osTxt = OS[os].name + (office && os !== "ubu" ? " + Office" : "");
    rows.push(["window", "Sistema operativo", osTxt, 2]);
    document.getElementById("tailorIc").innerHTML = viz();
    document.getElementById("tailorTitle").textContent = label;
    document.getElementById("tailorNote").textContent = u.note;
    document.getElementById("tailorSpecs").innerHTML = rows.map(([ic, k, v, m]) =>
      `<li class="${m === 1 ? "is-custom" : m === 2 ? "is-os" : ""}"><span><svg class="i" data-i="${ic}"></svg></span><div><small>${k}${m === 1 ? " · <em>a tu elección</em>" : ""}</small><b>${v}</b></div></li>`).join("");
    const custom = HW.filter(h => hw[h.k]).map(h => `${h.k}: ${hw[h.k]}`);
    document.getElementById("tailorCta").href = WA + esc([`Hola Worktech, quiero cotizar una ${label}.`, `Sistema operativo: ${osTxt}`,
      ...(custom.length ? ["Hardware que prefiero: " + custom.join(", ")] : []), "Mi presupuesto aproximado es: "].join("\n"));
    paintIcons(document.getElementById("amedida"));
  }
  uses.addEventListener("click", e => { const b = e.target.closest("[data-u]"); if (!b) return; use = b.dataset.u; os = USES[use].os; office = USES[use].office; show(); });
  osEl.addEventListener("click", e => { const b = e.target.closest("[data-os]"); if (b) { os = b.dataset.os; show(); } });
  offEl.addEventListener("change", () => { office = offEl.checked; show(); });
  hwEl.addEventListener("change", e => { const s = e.target.closest("[data-hw]"); if (s) { hw[s.dataset.hw] = s.value; s.closest("label").classList.toggle("is-set", !!s.value); show(); } });
  document.getElementById("tailorKind").addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) { kind = b.dataset.k; show(); } });
  show();
})();

// ---------- Vitrina del hero: "Elige tu equipo" (palabra gigante + equipo + partículas) ----------
(function showcase() {
  const root = document.getElementById("show"); if (!root) return;
  const logo = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${cubeFaces(54, 66, 44, "mk-")}<g class="mark__piece">${cubeFaces(99, 25, 14, "mp-")}</g></g>`;
  const ui = (x, y, w) => `<rect x="${x}" y="${y}" width="${w * .5}" height="7" rx="3.5" fill="#fff" opacity=".75"/><rect x="${x}" y="${y + 14}" width="${w * .32}" height="5" rx="2.5" fill="#fff" opacity=".4"/>
    <rect x="${x}" y="${y + 30}" width="${w * .3}" height="${w * .2}" rx="6" fill="#fff" opacity=".14"/><rect x="${x + w * .34}" y="${y + 30}" width="${w * .3}" height="${w * .2}" rx="6" fill="#fff" opacity=".14"/><rect x="${x + w * .68}" y="${y + 30}" width="${w * .3}" height="${w * .2}" rx="6" fill="#fff" opacity=".14"/>`;
  const fan = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#0b1020" stroke="url(#sdRgb)" stroke-width="${r * .16}"/>
    <circle class="sd-spin" cx="${cx}" cy="${cy}" r="${r * .6}" fill="none" stroke="#3a4560" stroke-width="${r * .55}" stroke-dasharray="${(r * .21).toFixed(1)} ${(r * .17).toFixed(1)}" style="transform-origin:${cx}px ${cy}px"/>
    <circle cx="${cx}" cy="${cy}" r="${r * .22}" fill="#cfd8ea"/>`;
  const DEV = {
    laptop: { word: "LAPTOP", tab: "Laptop", icon: "laptop", tint: "#4f8cff", cap: "Pantalla, teclado, batería, SSD y RAM",
      parts: ["ram", "drive", "cpu", "zap", "settings", "sparkles", "fan", "wrench"],
      svg: `<ellipse cx="200" cy="300" rx="150" ry="12" class="sd-shadow"/>
        <rect x="78" y="34" width="244" height="168" rx="12" fill="#1a2132"/>
        <rect x="88" y="44" width="224" height="148" rx="6" fill="url(#sdScreen)"/>
        ${ui(104, 62, 190)}${logo(178, 132, .38)}
        <polygon points="104,192 140,192 200,44 164,44" fill="#fff" opacity=".07"/>
        <path d="M78 202 H322 L372 268 H28 Z" fill="#c9d2e4"/>
        <path d="M96 210 H304 L336 250 H64 Z" fill="#2a3246"/>
        <g fill="#3d475f">${Array.from({ length: 4 }, (_, r) => Array.from({ length: 12 }, (_, k) => { const y = 214 + r * 9, sh = (y - 210) * .8, x0 = 100 - sh + k * ((200 + sh * 2) / 12); return `<rect x="${x0.toFixed(1)}" y="${y}" width="${((200 + sh * 2) / 12 - 3).toFixed(1)}" height="6" rx="1.5"/>`; }).join("")).join("")}</g>
        <path d="M168 254 H232 L236 264 H164 Z" fill="#b3bdd2"/>
        <path d="M28 268 H372 a8 8 0 0 1 -8 10 H36 a8 8 0 0 1 -8 -10 Z" fill="#8f9bb4"/>` },
    pc: { word: "GAMER", tab: "PC gamer", icon: "tower", tint: "#a855f7", cap: "Armado, upgrade, limpieza y RGB",
      parts: ["cpu", "fan", "ram", "zap", "drive", "sparkles", "board", "settings"],
      svg: `<ellipse cx="200" cy="304" rx="128" ry="12" class="sd-shadow"/>
        <polygon points="120,40 282,40 310,22 148,22" fill="#2a3246"/>
        <polygon points="282,40 310,22 310,272 282,290" fill="#141a28"/>
        <rect x="120" y="40" width="162" height="250" rx="8" fill="#0d1220"/>
        <rect x="128" y="48" width="146" height="234" rx="5" fill="#151c2e" stroke="#2c3650"/>
        <rect x="140" y="62" width="88" height="118" rx="4" fill="#1d2a2a"/>
        <rect x="160" y="84" width="36" height="36" rx="5" fill="#2b364d"/>${fan(178, 102, 15)}
        <rect x="206" y="72" width="6" height="58" rx="2" fill="url(#sdRgb)"/><rect x="216" y="72" width="6" height="58" rx="2" fill="url(#sdRgb)"/>
        ${fan(252, 84, 17)}${fan(252, 128, 17)}${fan(252, 172, 17)}
        <rect x="138" y="196" width="104" height="30" rx="5" fill="#262f45"/><rect x="138" y="196" width="104" height="3" rx="1.5" fill="url(#sdRgb)"/>
        ${fan(166, 211, 11)}${fan(206, 211, 11)}
        <rect x="138" y="240" width="130" height="34" rx="4" fill="#0b0f1a"/>${logo(186, 244, .2)}
        <polygon points="132,52 158,52 132,140" fill="#fff" opacity=".06"/>` },
    printer: { word: "IMPRESORA", tab: "Impresora", icon: "printer", tint: "#ec4899", cap: "Cabezales, tinta continua, rodillos y reseteo",
      parts: ["drop", "drop", "printer", "settings", "sparkles", "wrench", "drop", "zap"],
      svg: `<ellipse cx="200" cy="298" rx="160" ry="12" class="sd-shadow"/>
        <path d="M120 112 L136 36 H264 L280 112 Z" fill="#fff" stroke="#d5dceb"/>
        <path d="M150 60 H250 M146 76 H254" stroke="#cdd5e6" stroke-width="4" stroke-linecap="round"/>
        <rect x="56" y="104" width="288" height="30" rx="10" fill="#2a3246"/>
        <rect x="48" y="128" width="304" height="122" rx="16" fill="#353f59"/>
        <rect x="48" y="128" width="304" height="10" rx="5" fill="#424d6a"/>
        <rect x="70" y="150" width="88" height="34" rx="6" fill="url(#sdScreen)"/>${logo(76, 154, .2)}
        <circle cx="176" cy="160" r="6" fill="#12b886"/><circle cx="194" cy="160" r="5" fill="#8b97b0"/>
        <rect x="92" y="216" width="216" height="12" rx="6" fill="#151b2b"/>
        <path d="M112 222 H288 L300 280 H100 Z" fill="#fff" stroke="#d5dceb"/>
        <path d="M128 240 H230 M124 254 H262" stroke="#cdd5e6" stroke-width="4" stroke-linecap="round"/>
        <rect x="352" y="140" width="34" height="96" rx="6" fill="rgba(255,255,255,.55)" stroke="#b6c1d6"/>
        <rect x="356" y="168" width="5" height="62" rx="2.5" fill="#06b6d4"/><rect x="364" y="156" width="5" height="74" rx="2.5" fill="#ec4899"/>
        <rect x="372" y="176" width="5" height="54" rx="2.5" fill="#facc15"/><rect x="380" y="162" width="4" height="68" rx="2" fill="#111827"/>` },
    aio: { word: "ALL IN ONE", tab: "All in One", icon: "monitor", tint: "#14b8a6", cap: "Pantalla, apertura segura y mantenimiento",
      parts: ["monitor", "ram", "drive", "fan", "sparkles", "settings", "cpu", "zap"],
      svg: `<ellipse cx="200" cy="300" rx="120" ry="11" class="sd-shadow"/>
        <path d="M176 236 H224 L236 288 H164 Z" fill="#b8c2d6"/>
        <rect x="118" y="284" width="164" height="12" rx="6" fill="#9aa6bd"/>
        <rect x="36" y="26" width="328" height="214" rx="14" fill="#141a28"/>
        <rect x="44" y="34" width="312" height="180" rx="6" fill="url(#sdScreen)"/>
        ${ui(64, 56, 270)}${logo(182, 150, .32)}
        <polygon points="70,214 120,214 210,34 160,34" fill="#fff" opacity=".07"/>
        <rect x="36" y="214" width="328" height="26" fill="#dfe5f0"/><rect x="36" y="232" width="328" height="8" rx="4" fill="#dfe5f0"/>
        ${logo(192, 218, .14)}` },
  };
  const word = document.getElementById("showWord"), art = document.getElementById("showArt"), parts = document.getElementById("showParts"),
    cap = document.getElementById("showCap"), tabs = document.getElementById("showTabs");
  const keys = Object.keys(DEV);
  let cur = 0, timer;
  tabs.innerHTML = keys.map((k, i) => `<button class="show__tab" data-s="${i}" aria-label="${DEV[k].tab}" style="--t:${DEV[k].tint}"><span><svg class="i" data-i="${DEV[k].icon}"></svg></span><small>${DEV[k].tab}</small></button>`).join("");
  // Posiciones de las partículas alrededor del equipo (porcentajes) y su tamaño
  const SPOTS = [[8, 18, 1], [86, 12, .8], [92, 52, 1.1], [4, 62, .9], [18, 86, .7], [80, 84, 1], [48, 4, .7], [66, 30, .6]];
  function go(i, user) {
    cur = (i + keys.length) % keys.length; const d = DEV[keys[cur]];
    root.style.setProperty("--tint", d.tint);
    word.classList.remove("is-in"); void word.offsetWidth;
    word.textContent = d.word; word.style.setProperty("--len", d.word.length); word.classList.add("is-in");
    art.classList.remove("is-in"); void art.getBoundingClientRect();
    art.innerHTML = `<defs><linearGradient id="sdScreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${d.tint}"/><stop offset="1" stop-color="#172f96"/></linearGradient>
      <linearGradient id="sdRgb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset=".5" stop-color="${d.tint}"/><stop offset="1" stop-color="#f472b6"/></linearGradient></defs>${d.svg}`;
    art.classList.add("is-in");
    parts.innerHTML = SPOTS.map(([x, y, s], j) => `<span class="show__p${s < .75 ? " show__p--far" : ""}" style="left:${x}%;top:${y}%;--s:${s};--d:${(j * .07).toFixed(2)}s;--f:${(3 + (j % 4) * .7).toFixed(1)}s">
      <svg class="i" data-i="${d.parts[j]}"></svg></span>`).join("") +
      [[30, 14], [72, 70], [14, 40], [90, 32]].map(([x, y], j) => `<i class="show__bead" style="left:${x}%;top:${y}%;--d:${(.1 + j * .08).toFixed(2)}s"></i>`).join("");
    cap.innerHTML = `<b>${d.tab}</b>${d.cap}`;
    tabs.querySelectorAll(".show__tab").forEach((b, j) => { b.classList.toggle("is-on", j === cur); b.setAttribute("aria-pressed", j === cur); });
    paintIcons(root);
    if (user) restart();
  }
  const restart = () => { clearInterval(timer); timer = setInterval(() => go(cur + 1), 4800); };
  tabs.addEventListener("click", e => { const b = e.target.closest("[data-s]"); if (b) go(+b.dataset.s, true); });
  document.getElementById("showPrev").addEventListener("click", () => go(cur - 1, true));
  document.getElementById("showNext").addEventListener("click", () => go(cur + 1, true));
  root.addEventListener("mouseenter", () => clearInterval(timer));
  root.addEventListener("mouseleave", restart);
  go(0); restart();
})();

// ---------- Productos y repuestos ----------
const SHOP_CAT = {"Cargadores y adaptadores":"cargadores","Baterías":"baterias","Pantallas":"pantallas","Repuestos de laptop":"repuestos","Memorias RAM":"ram","Almacenamiento":"almacenamiento","Repuestos de impresoras":"impresoras","Insumos":"impresoras","Accesorios":"accesorios"};
const PRODUCTS = [
  { icon: "plug", name: "Cargadores y adaptadores", items: ["Laptops de todas las marcas", "Cargadores universales", "Cables de poder"] },
  { icon: "zap", name: "Baterías", items: ["Baterías para laptop", "Baterías internas y externas", "Pilas CMOS"] },
  { icon: "monitor", name: "Pantallas", items: ["Pantallas para laptop", "Monitores", "Cables flex de video"] },
  { icon: "laptop", name: "Repuestos de laptop", items: ["Teclados y touchpads", "Bisagras y carcasas", "Ventiladores y disipadores"] },
  { icon: "ram", name: "Memorias RAM", items: ["DDR3, DDR4 y DDR5", "Para laptop y PC", "Asesoría de compatibilidad"] },
  { icon: "drive", name: "Almacenamiento", items: ["Discos SSD y M.2", "Discos duros", "Memorias USB y micro SD"] },
  { icon: "printer", name: "Repuestos de impresoras", items: ["Almohadillas", "Cabezales y flex sensorial", "Tarjetas lógicas y fuentes"] },
  { icon: "sparkles", name: "Insumos", items: ["Tintas y tóner", "Pasta térmica", "Productos de limpieza"] },
  { icon: "box", name: "Accesorios", items: ["Mouse y teclados", "Cables HDMI, VGA y USB", "Adaptadores y hubs"] },
];

// ---------- Ilustraciones de repuestos, accesorios e insumos ----------
const PA = (() => {
  const sh = (cx, cy, w) => `<ellipse class="f-sh" cx="${cx}" cy="${cy}" rx="${w}" ry="4"/>`;
  const tw = (x, y, s = 1) => `<path class="f-a ia-tw" transform="translate(${x} ${y}) scale(${s})" d="M0-7 2-2 7 0 2 2 0 7-2 2-7 0-2-2z"/>`;
  const ramStick = (x, y, w, c = "f-g") => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="22" rx="3"/>${[0, 1, 2, 3].map(i => `<rect class="f-k" x="${x + 6 + i * (w - 12) / 4}" y="${y + 4}" width="${(w - 12) / 4 - 4}" height="10" rx="1.5"/>`).join("")}<rect class="f-a" x="${x + 4}" y="${y + 18}" width="${w - 8}" height="4" rx="1"/>`;
  const drop = (x, y, c, s = 1) => `<path fill="${c}" transform="translate(${x} ${y}) scale(${s})" d="M0-12C5-5 8-1 8 3a8 8 0 0 1-16 0c0-4 3-8 8-15z"/>`;
  return [
    // Cargadores y adaptadores
    () => `${sh(70, 96, 36)}<rect class="f-k" x="40" y="44" width="62" height="44" rx="9"/><rect class="f-scr" x="48" y="52" width="30" height="5" rx="2.5"/><circle class="f-ok ia-tw" cx="92" cy="54" r="3.5"/><text class="t-w" x="50" y="78" font-size="10" font-weight="800">65W</text><path class="s-k" fill="none" stroke-width="4" stroke-linecap="round" d="M102 66c24 0 22-34 50-34"/><rect class="f-k" x="150" y="26" width="18" height="12" rx="3"/><rect class="f-l" x="168" y="29" width="12" height="6" rx="3"/><path class="s-k" fill="none" stroke-width="4" stroke-linecap="round" d="M40 66c-14 0-12 20-24 20"/><rect class="f-w" x="4" y="80" width="16" height="16" rx="3"/><g class="ia-bob"><path class="f-a" d="M134 64l-12 18h9l-3 14 14-20h-9z"/></g>`,
    // Baterías
    () => `${sh(84, 96, 52)}<rect class="f-k" x="26" y="40" width="116" height="48" rx="8"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect class="f-scr" x="${32 + i * 18}" y="46" width="14" height="36" rx="3"/>`).join("")}<rect class="f-w" x="34" y="56" width="58" height="16" rx="3"/><text class="t-k" x="38" y="68" font-size="10" font-weight="800">Li-ion 11.1V</text>${sh(166, 96, 18)}<rect class="f-k" x="150" y="54" width="32" height="34" rx="6"/><rect class="f-k" x="160" y="48" width="12" height="7" rx="2"/>${[0, 1, 2].map(i => `<rect class="f-ok ia-cell" style="animation-delay:${i * .25}s" x="155" y="${76 - i * 9}" width="22" height="6" rx="2"/>`).join("")}<circle class="f-l" cx="160" cy="26" r="10"/><text class="t-w" x="160" y="29.5" text-anchor="middle" font-size="8" font-weight="800">CR</text>`,
    // Pantallas
    () => `${sh(80, 98, 46)}<rect class="f-k" x="28" y="16" width="104" height="66" rx="5"/><rect class="f-scr" x="33" y="21" width="94" height="56" rx="2"/><path class="f-b" d="M33 77l40-34 22 18 14-10 18 26z" opacity=".6"/><circle class="f-a" cx="108" cy="36" r="7"/><g class="ia-mv"><rect class="f-w" x="140" y="28" width="46" height="8" rx="2"/><rect fill="#f59e0b" x="140" y="36" width="46" height="18" rx="2" opacity=".85"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect class="f-k" x="${143 + i * 7}" y="40" width="4" height="10" rx="1"/>`).join("")}</g><text class="t-k" x="140" y="72" font-size="8.5" font-weight="800">FLEX</text>`,
    // Repuestos de laptop
    () => `${sh(62, 98, 44)}<rect class="f-w" x="16" y="44" width="96" height="50" rx="6"/>${[0, 1, 2].map(r => [...Array(9)].map((_, c) => `<rect class="f-k" x="${21 + c * 10}" y="${49 + r * 10}" width="8" height="8" rx="1.5"/>`).join("")).join("")}<rect class="f-k" x="44" y="80" width="40" height="10" rx="2"/><g class="ia-spin" style="transform-origin:156px 38px">${[0, 1, 2, 3, 4].map(i => `<path class="f-b" transform="rotate(${i * 72} 156 38)" d="M156 38c-3-11 1-20 11-20-1 8-5 14-11 20z"/>`).join("")}</g><circle class="s-k" cx="156" cy="38" r="22" fill="none" stroke-width="4"/><circle class="f-k" cx="156" cy="38" r="5"/><rect class="f-l" x="128" y="76" width="54" height="8" rx="4"/><circle class="f-k" cx="134" cy="80" r="6"/><circle class="f-k" cx="176" cy="80" r="6"/>`,
    // Memorias RAM
    () => `<g class="ia-bob">${ramStick(22, 24, 112)}</g><g class="ia-bob" style="animation-delay:.2s">${ramStick(36, 56, 112, "f-b")}</g>${sh(90, 98, 50)}<rect class="f-k" x="140" y="80" width="46" height="16" rx="4"/><text class="t-w" x="163" y="91.5" text-anchor="middle" font-size="9" font-weight="800">DDR5</text>${tw(170, 24, 1.1)}`,
    // Almacenamiento
    () => `${sh(56, 96, 34)}<rect class="f-k" x="22" y="34" width="70" height="56" rx="7"/><rect class="f-b" x="30" y="42" width="38" height="9" rx="2"/><text class="t-w" x="30" y="78" font-size="13" font-weight="900">SSD</text><rect class="f-g" x="102" y="30" width="62" height="16" rx="2"/><rect class="f-k" x="116" y="33" width="14" height="10" rx="1.5"/><rect class="f-k" x="134" y="33" width="12" height="10" rx="1.5"/><rect class="f-a" x="158" y="33" width="4" height="10"/><text class="t-k" x="102" y="58" font-size="7.5" font-weight="800">M.2 NVMe</text><g class="ia-bob"><rect class="f-b" x="108" y="66" width="30" height="16" rx="4"/><rect class="f-l" x="138" y="70" width="10" height="8" rx="1"/></g><path class="f-k" d="M162 66h16l6 6v18h-22z"/><rect class="f-a" x="165" y="69" width="3" height="5"/><rect class="f-a" x="170" y="69" width="3" height="5"/>`,
    // Repuestos de impresoras
    () => `${sh(60, 96, 40)}<rect class="f-k" x="24" y="36" width="72" height="30" rx="5"/>${[0, 1, 2, 3].map(i => `<rect fill="${["#06b6d4", "#ec4899", "#facc15", "#1f2937"][i]}" x="${30 + i * 16}" y="42" width="12" height="18" rx="2"/>`).join("")}${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect class="f-l" x="${30 + i * 9}" y="66" width="4" height="5" rx="1"/>`).join("")}<rect class="f-w" x="20" y="80" width="80" height="12" rx="4"/><rect class="f-soft" x="26" y="83" width="68" height="6" rx="3"/><g class="ia-mv"><rect class="f-g" x="114" y="22" width="68" height="44" rx="4"/><rect class="f-k" x="126" y="32" width="18" height="14" rx="2"/><rect class="f-k" x="150" y="34" width="10" height="8" rx="1"/><path class="f-trace" d="M118 54h30v-8M170 30v16h-8"/></g><path fill="#f59e0b" d="M118 76h60v6h-60z" opacity=".85"/><text class="t-k" x="118" y="96" font-size="8" font-weight="800">FLEX SENSOR</text>`,
    // Insumos
    () => `${[["#06b6d4", 30], ["#ec4899", 52], ["#facc15", 74], ["#1f2937", 96]].map(([c, x], i) => `${sh(x + 8, 98, 10)}<g class="ia-bob" style="animation-delay:${i * .15}s"><rect fill="${c}" x="${x}" y="40" width="18" height="56" rx="4"/><rect class="f-w" x="${x + 3}" y="30" width="12" height="11" rx="2"/><rect class="f-w" x="${x + 3}" y="58" width="12" height="16" rx="2" opacity=".9"/></g>`).join("")}${drop(62, 18, "#ec4899", .8)}<g transform="rotate(-30 160 56)"><rect class="f-w" x="150" y="26" width="16" height="56" rx="5"/><rect class="f-paste" x="153" y="40" width="10" height="36" rx="3"/><path class="f-k" d="M154 82h8l-2 12h-4z"/></g><rect class="f-b" x="130" y="80" width="22" height="16" rx="4"/><rect class="f-w" x="134" y="72" width="8" height="9" rx="2"/>`,
    // Accesorios
    () => `${sh(52, 96, 24)}<path class="f-w" d="M52 30c16 0 24 12 24 30s-8 34-24 34-24-16-24-34 8-30 24-30z"/><path class="s-k" fill="none" stroke-width="2" d="M52 30v24M28 54h48"/><rect class="f-b" x="49" y="38" width="6" height="12" rx="3"/><path class="s-k" fill="none" stroke-width="3" stroke-linecap="round" d="M52 30c0-14 18-12 34-12s20 8 32 8"/><g class="ia-mv"><path class="f-k" d="M118 20h30l-4 14h-22z"/><rect class="f-l" x="124" y="14" width="18" height="8" rx="2"/><text class="t-k" x="118" y="46" font-size="8.5" font-weight="800">HDMI</text></g><rect class="f-k" x="102" y="62" width="80" height="30" rx="8"/>${[0, 1, 2, 3].map(i => `<rect class="f-scr" x="${110 + i * 17}" y="72" width="12" height="9" rx="2"/>`).join("")}<circle class="f-ok ia-tw" cx="176" cy="68" r="2.5"/>`,
  ];
})();
document.getElementById("prods").innerHTML = PRODUCTS.map((p, i) => `
  <article class="prod" style="animation-delay:${i * 40}ms">
    <div class="svc-card__art prod__art" aria-hidden="true"><svg viewBox="0 0 200 110">${PA[i] ? PA[i]() : ""}</svg></div>
    <span class="prod__i"><svg class="i" data-i="${p.icon}"></svg></span>
    <div class="prod__body">
      <h3>${p.name}</h3>
      <ul>${p.items.map(it => `<li>${it}</li>`).join("")}</ul>
      <a href="tienda.html?cat=${SHOP_CAT[p.name] || ""}">Ver en la tienda <svg class="i" data-i="arrow"></svg></a>
    </div>
  </article>`).join("");

// ---------- Licencias originales ----------
const LICS = [
  { icon: "window", name: "Windows", sub: "Windows 10 y 11 · Home y Pro", list: ["Licencia original y permanente", "Instalación y activación incluida", "Actualizaciones oficiales"] },
  { icon: "receipt", name: "Microsoft Office", sub: "Office 2021, 2024 y Microsoft 365", list: ["Word, Excel, PowerPoint y más", "Instalación y activación incluida", "Para hogar, estudiantes y empresas"], top: true },
  { icon: "shield", name: "Antivirus", sub: "ESET NOD32, McAfee, Kaspersky y más", list: ["Para Windows y Mac", "Protección contra virus y ransomware", "Planes por 1 año o más"] },
];
document.getElementById("lics").innerHTML = LICS.map(l => `
  <article class="lic${l.top ? " lic--top" : ""}">
    ${l.top ? '<span class="lic__badge">Más solicitado</span>' : ""}
    <span class="lic__i"><svg class="i" data-i="${l.icon}"></svg></span>
    <h3>${l.name}</h3>
    <p class="lic__sub">${l.sub}</p>
    <ul>${l.list.map(x => `<li><svg class="i" data-i="check"></svg>${x}</li>`).join("")}</ul>
    <a class="btn ${l.top ? "btn--accent" : "btn--line"} btn--block" href="${WA + esc("Hola Worktech, quiero cotizar una licencia de " + l.name)}" target="_blank" rel="noopener">Cotizar licencia</a>
  </article>`).join("");
paintIcons();

document.getElementById("formService").innerHTML =
  CATS.map(c => `<optgroup label="${c.name}">${SERVICES.filter(s => s.c === c.id).map(s => `<option>${s.name}</option>`).join("")}</optgroup>`).join("")
  + `<optgroup label="Productos y repuestos">${PRODUCTS.map(p => `<option>Compra: ${p.name}</option>`).join("")}</optgroup><optgroup label="Licencias">${LICS.map(l => `<option>Licencia: ${l.name}</option>`).join("")}</optgroup><optgroup label="Desarrollo de software">${DEV.map(d => `<option>${d.name}</option>`).join("")}</optgroup><option>Garantía</option><option>Otro</option>`;

// ---------- Qué revisamos dentro (hardware, software e impresoras) ----------
const INSIDE = {
  hw: {
    eyebrow: "Hardware", sub: "Seis puntos clave. Diagnóstico preciso, pieza por pieza.",
    cta: "Revisión de hardware", parts: [
      { icon: "cpu", name: "Procesador", desc: "Temperatura, pasta térmica y rendimiento.", x: 150, y: 212 },
      { icon: "board", name: "Placa madre", desc: "Diagnóstico de fallas específicas.", x: 82, y: 236 },
      { icon: "drive", name: "Disco duro y SSD", desc: "Revisión, respaldo y recuperación.", x: 200, y: 240 },
      { icon: "ram", name: "Memoria RAM", desc: "Pruebas y asesoría para ampliación.", x: 250, y: 212 },
      { icon: "fan", name: "Limpieza y ventilación", desc: "Adiós al polvo y al sobrecalentamiento.", x: 318, y: 236 },
      { icon: "plug", name: "Fuente y cargador", desc: "Problemas de encendido y carga.", x: 360, y: 214 },
    ],
  },
  sw: {
    eyebrow: "Software y sistema operativo", sub: "Revisamos tu sistema y lo dejamos rápido, seguro y compatible con tu equipo.",
    cta: "Revisión de software y sistema operativo", parts: [
      { icon: "search", name: "Versión del sistema", desc: "Identificamos tu Windows, su edición, compilación y si está activado.", x: 226, y: 71 },
      { icon: "cpu", name: "Versión compatible", desc: "Elegimos Windows 10 u 11, 32 o 64 bits según tu procesador, RAM y disco.", x: 296, y: 74 },
      { icon: "download", name: "Instalación limpia", desc: "Sistema original con drivers y actualizaciones al día.", x: 296, y: 108 },
      { icon: "zap", name: "Optimización", desc: "Arranque rápido, menos procesos en segundo plano y disco ordenado.", x: 104, y: 128 },
      { icon: "shield", name: "Bloatware y virus", desc: "Quitamos programas basura, publicidad, virus y apps preinstaladas innecesarias.", x: 244, y: 142 },
      { icon: "database", name: "Programas y respaldo", desc: "Office, navegador y antivirus instalados; tus archivos respaldados.", x: 200, y: 222 },
    ],
  },
  pr: {
    eyebrow: "Impresoras", sub: "Tinta continua, láser y multifuncionales. Diagnóstico y reparación de cada sistema.",
    cta: "Revisión de impresora", parts: [
      { icon: "printer", name: "Cabezal de impresión", desc: "Limpieza, desobstrucción o cambio; líneas y colores faltantes.", x: 196, y: 120 },
      { icon: "drop", name: "Tinta y cartuchos", desc: "Recarga, purga de aire y sistema de tinta continua.", x: 360, y: 92 },
      { icon: "refresh", name: "Almohadillas y contador", desc: "Cambio de almohadillas y reseteo del contador (error de servicio).", x: 84, y: 160 },
      { icon: "layers", name: "Atasco y arrastre de papel", desc: "Rodillos, bandejas y hojas que no ingresan.", x: 200, y: 36 },
      { icon: "board", name: "Placa lógica y fuente", desc: "Impresoras que no encienden o muestran errores.", x: 282, y: 120 },
      { icon: "zap", name: "Flex y sensores", desc: "Cable flex del cabezal y sensores de papel y tinta.", x: 116, y: 120 },
    ],
  },
};
// ---------- Anatomía: dibujo técnico isométrico que se desarma pieza por pieza ----------
let ANAT_P;
const ANAT = (() => {
  const P = (x, y, z) => [(x - y) * 0.82, (x + y) * 0.32 - z];
  const B = (x, y, z, w, d, h, tone = "case") => ({ x, y, z, w, d, h, tone });
  const keys = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) keys.push(B(12 + c * 13.5, 12 + r * 14, 14, 11, 11, 1.5, "key"));
  const fanRing = (cx, cy, z, r) => ({ circle: [cx, cy, z, r] });
  ANAT_P = P;
  return {
    hw: { fig: "FIG. 01 · LAPTOP · VISTA EXPLOSIONADA", pieces: [
      { z: 0, d: [0, 0, 0], boxes: [B(0, 0, 0, 200, 130, 6)] },
      { p: 5, z: 0, d: [18, 0, 0], boxes: [B(222, 92, 0, 46, 30, 16, "case2")], line: [[222, 107, 6], [210, 107, 4], [200, 107, 4]] },
      { z: 6, d: [0, 0, 40], boxes: [B(16, 84, 0, 100, 40, 6, "green")] },
      { p: 1, z: 6, d: [0, 0, 74], boxes: [B(10, 6, 0, 180, 74, 3, "board")] },
      { p: 2, z: 9, d: [0, 0, 118], boxes: [B(18, 50, 0, 44, 20, 4, "green2")] },
      { p: 0, z: 9, d: [0, 0, 118], boxes: [B(56, 14, 0, 36, 36, 5, "chip"), B(65, 23, 5, 18, 18, 3, "gold")] },
      { p: 4, z: 9, d: [0, 0, 118], boxes: [B(136, 12, 0, 50, 50, 9, "fan")], extra: [fanRing(161, 37, 18, 20)] },
      { p: 3, z: 9, d: [0, 0, 118], boxes: [B(100, 10, 0, 13, 62, 7, "gold"), B(118, 10, 0, 13, 62, 7, "gold")] },
      { z: 6, d: [0, 0, 236], boxes: [B(0, 0, 0, 200, 130, 14), ...keys.map(k => ({ ...k, z: 14 })), B(70, 90, 14, 60, 32, 0.6, "pad")] },
    ] },
    sw: { fig: "FIG. 02 · CAPAS DEL SISTEMA", pieces: [
      { z: 0, d: [0, 0, 0], boxes: [B(0, 0, 0, 170, 110, 8, "board"), ...[0, 1, 2, 3].map(i => B(20 + i * 34, 70, 8, 24, 24, 3, "chip"))] },
      { p: 1, z: 10, d: [0, 0, 46], boxes: [B(0, 0, 0, 170, 110, 8), B(66, 58, 8, 34, 34, 5, "chip"), B(74, 66, 13, 18, 18, 2, "gold")] },
      { p: 0, z: 20, d: [0, 0, 92], boxes: [B(0, 0, 0, 170, 110, 8, "sky"), B(56, 52, 8, 22, 22, 2, "blue"), B(80, 52, 8, 22, 22, 2, "blue"), B(56, 76, 8, 22, 22, 2, "blue"), B(80, 76, 8, 22, 22, 2, "blue")] },
      { p: 2, z: 30, d: [0, 0, 138], boxes: [B(0, 0, 0, 170, 110, 8), B(72, 60, 8, 14, 14, 22, "green"), B(62, 84, 8, 34, 10, 4, "green2")] },
      { p: 3, z: 40, d: [0, 0, 184], boxes: [B(0, 0, 0, 170, 110, 8, "sky"), ...[8, 14, 20, 28, 36].map((h, i) => B(36 + i * 20, 70, 8, 12, 14, h, i > 2 ? "blue" : "case2"))] },
      { p: 4, z: 50, d: [0, 0, 230], boxes: [B(0, 0, 0, 170, 110, 8), B(66, 62, 8, 30, 30, 16, "green2"), ...[[24, 70], [126, 58], [118, 84]].map(([x, y]) => B(x, y, 8, 12, 12, 10, "red"))] },
      { p: 5, z: 60, d: [0, 0, 276], boxes: [B(0, 0, 0, 170, 110, 8, "sky"), ...[0, 1, 2].map(i => B(30 + i * 26, 70, 8, 20, 20, 8, i === 1 ? "gold" : "blue")), B(118, 62, 8, 28, 28, 26, "case2")] },
    ] },
    pr: { fig: "FIG. 03 · IMPRESORA · VISTA EXPLOSIONADA", pieces: [
      { z: 0, d: [0, 0, 0], boxes: [B(0, 0, 0, 200, 120, 16)] },
      { p: 1, z: 0, d: [46, 0, 0], boxes: [["ink-c", 0], ["ink-m", 1], ["ink-y", 2], ["ink-k", 3]].map(([t, i]) => B(204, 8 + i * 27, 0, 18, 22, 36, t)) },
      { p: 2, z: 16, d: [0, 0, 26], boxes: [B(14, 72, 0, 62, 36, 5, "pad")] },
      { p: 4, z: 16, d: [0, 0, 44], boxes: [B(136, 58, 0, 54, 50, 3, "board"), B(150, 70, 3, 14, 14, 3, "chip"), B(170, 86, 3, 10, 10, 6, "gold")] },
      { p: 5, z: 26, d: [0, 0, 80], boxes: [B(108, 52, 0, 56, 4, 1, "flex"), B(160, 52, 0, 4, 34, 1, "flex"), B(178, 16, 0, 8, 8, 6, "green")] },
      { p: 0, z: 26, d: [0, 0, 112], boxes: [B(6, 40, 0, 188, 6, 4, "rail"), B(66, 28, 4, 40, 32, 18, "case2"), B(72, 34, 22, 28, 10, 2, "chip")] },
      { p: 3, z: 46, d: [0, 0, 150], boxes: [B(10, 2, 0, 180, 8, 8, "rail"), B(30, -64, 8, 140, 74, 1, "paper")] },
      { z: 16, d: [0, 0, 196], boxes: [B(0, 0, 0, 200, 120, 30), B(10, 10, 30, 180, 100, 1, "glass"), B(150, 96, 30, 36, 12, 2, "chip")] },
    ] },
  };
})();
function anatSVG(mode) {
  const M = ANAT[mode], P = ANAT_P, names = INSIDE[mode].parts;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const grow = ([x, y], dx = 0, dy = 0) => { x0 = Math.min(x0, x + dx); x1 = Math.max(x1, x + dx); y0 = Math.min(y0, y + dy); y1 = Math.max(y1, y + dy); };
  const pts = a => a.map(p => p.map(n => n.toFixed(1)).join(",")).join(" ");
  const sorted = M.pieces.map((pc, i) => ({ ...pc, i })).sort((a, b) => (a.z + a.d[2]) - (b.z + b.d[2]) || a.i - b.i);
  const body = sorted.map((pc, k) => {
    const [tx, ty] = P(pc.d[0], pc.d[1], pc.d[2]);
    const boxes = [...pc.boxes].sort((a, b) => a.z - b.z || (a.x + a.y) - (b.x + b.y));
    const poly = boxes.map(b => {
      const z = pc.z + b.z, c = (x, y, zz) => { const p = P(x, y, zz); grow(p); grow(p, tx, ty); return p; };
      const top = [c(b.x, b.y, z + b.h), c(b.x + b.w, b.y, z + b.h), c(b.x + b.w, b.y + b.d, z + b.h), c(b.x, b.y + b.d, z + b.h)];
      const left = [c(b.x, b.y + b.d, z), c(b.x + b.w, b.y + b.d, z), c(b.x + b.w, b.y + b.d, z + b.h), c(b.x, b.y + b.d, z + b.h)];
      const right = [c(b.x + b.w, b.y, z), c(b.x + b.w, b.y + b.d, z), c(b.x + b.w, b.y + b.d, z + b.h), c(b.x + b.w, b.y, z + b.h)];
      return `<g class="bx t-${b.tone}"><polygon class="f-l" points="${pts(left)}"/><polygon class="f-r" points="${pts(right)}"/><polygon class="f-t" points="${pts(top)}"/></g>`;
    }).join("");
    const extra = (pc.extra || []).map(e => {
      const [cx, cy, z, r] = e.circle, z2 = pc.z + z;
      const ring = [...Array(24)].map((_, j) => { const a = j / 24 * Math.PI * 2; return P(cx + r * Math.cos(a), cy + r * Math.sin(a), z2); });
      const blades = [0, 1, 2, 3, 4, 5].map(j => { const a = j / 6 * Math.PI * 2, o = P(cx, cy, z2), q = P(cx + r * .9 * Math.cos(a), cy + r * .9 * Math.sin(a), z2); return `<line x1="${o[0].toFixed(1)}" y1="${o[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/>`; }).join("");
      return `<g class="an-fan"><polygon points="${pts(ring)}"/>${blades}</g>`;
    }).join("");
    const line = pc.line ? `<polyline class="an-cable" points="${pts(pc.line.map(([x, y, z]) => P(x, y, z)))}"/>` : "";
    let badge = "";
    if (pc.p != null) {
      const b = pc.boxes[0], [bx, by] = P(b.x + b.w / 2, b.y + b.d / 2, pc.z + b.z + b.h), n = names[pc.p].name, w = n.length * 6.4 + 34;
      badge = `<g class="an-bd" transform="translate(${bx.toFixed(1)} ${(by - 14).toFixed(1)})"><line y1="0" y2="14"/><g class="an-bd__lbl"><rect x="-10" y="-11" width="${w.toFixed(0)}" height="22" rx="11"/><text x="${(w / 2 + 4).toFixed(0)}" y="4">${n}</text></g><circle r="9"/><text class="an-bd__n" y="3.5">${pc.p + 1}</text></g>`;
      grow([bx + w, by - 30], tx, ty); grow([bx, by - 30]);
    }
    return `<g class="pc${pc.p == null ? " pc--deco" : ""}"${pc.p != null ? ` data-p="${pc.p}"` : ""} style="--tx:${tx.toFixed(1)}px;--ty:${ty.toFixed(1)}px;--k:${k}">${poly}${extra}${line}${badge}</g>`;
  }).join("");
  const pad = 14, vb = [x0 - pad, y0 - pad, x1 - x0 + pad * 2, y1 - y0 + pad * 2].map(n => n.toFixed(0)).join(" ");
  return `<svg class="anat__svg" viewBox="${vb}" role="img" aria-label="${M.fig}">${body}</svg>`;
}
let insideMode = "hw", partI = 0, partAuto = true;
const partHTML = (p, i) => `
  <li class="part" data-p="${i}">
    <span class="part__n">${String(i + 1).padStart(2, "0")}</span>
    <div><b><svg class="i" data-i="${p.icon}"></svg>${p.name}</b><p>${p.desc}</p></div>
  </li>`;
function showInside(mode) {
  insideMode = mode; const M = INSIDE[mode], P = M.parts;
  document.querySelectorAll("#insideTabs [data-m]").forEach(b => { const on = b.dataset.m === mode; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
  document.getElementById("insideEyebrow").textContent = M.eyebrow;
  document.getElementById("insideSub").textContent = M.sub;
  document.getElementById("partsLeft").innerHTML = P.slice(0, 3).map(partHTML).join("");
  document.getElementById("partsRight").innerHTML = P.slice(3).map((p, i) => partHTML(p, i + 3)).join("");
  const an = document.getElementById("anat"), wasOpen = an.classList.contains("is-open");
  document.getElementById("anatStage").innerHTML = anatSVG(mode);
  document.getElementById("anatFig").textContent = ANAT[mode].fig;
  if (wasOpen) { setAnat(false); requestAnimationFrame(() => requestAnimationFrame(() => setAnat(true))); }
  document.getElementById("insideCta").innerHTML = `<a class="btn btn--dark" href="${WA + esc("Hola Worktech, quiero una " + M.cta.toLowerCase() + " para mi equipo")}" target="_blank" rel="noopener"><svg class="i" data-i="message"></svg> Solicitar ${M.cta.toLowerCase()}</a>`;
  paintIcons(document.getElementById("revisamos"));
  showPart(0);
}
function showPart(i) {
  partI = i;
  const pn = INSIDE[insideMode].parts[i]; document.getElementById("anatCap").innerHTML = `<b>${i + 1}</b>${pn.name}`;
  document.getElementById("anat").classList.add("has-sel");
  document.querySelectorAll("#revisamos [data-p]").forEach(el => el.classList.toggle("is-on", +el.dataset.p === i));
}
document.getElementById("insideTabs").addEventListener("click", e => {
  const b = e.target.closest("[data-m]"); if (b && b.dataset.m !== insideMode) { partAuto = true; showInside(b.dataset.m); }
});
document.getElementById("revisamos").addEventListener("mouseover", e => {
  const el = e.target.closest("[data-p]"); if (el) { partAuto = false; showPart(+el.dataset.p); }
});
document.getElementById("revisamos").addEventListener("click", e => {
  const el = e.target.closest("[data-p]"); if (el) { partAuto = false; showPart(+el.dataset.p); }
});
function setAnat(open) {
  const an = document.getElementById("anat"), t = document.getElementById("anatToggle");
  an.classList.toggle("is-open", open); t.setAttribute("aria-pressed", open); t.querySelector("span").textContent = open ? "Armar" : "Desarmar";
}
document.getElementById("anatToggle").addEventListener("click", e => { e.stopPropagation(); setAnat(!document.getElementById("anat").classList.contains("is-open")); });
new IntersectionObserver((es, ob) => es.forEach(en => { if (en.isIntersecting) { setTimeout(() => setAnat(true), 500); ob.disconnect(); } }), { threshold: .45 }).observe(document.getElementById("anat"));
showInside("hw");
setInterval(() => { if (partAuto) showPart((partI + 1) % INSIDE[insideMode].parts.length); }, 2200);

// ---------- Cabecera ----------
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
document.getElementById("menuBtn").addEventListener("click", () => header.classList.toggle("is-open"));
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => header.classList.remove("is-open")));
const navLinks = [...document.querySelectorAll(".nav a")];
const spy = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) navLinks.forEach(l => l.classList.toggle("is-on", l.getAttribute("href") === "#" + en.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

// ---------- Abierto / cerrado (hora de Bolivia, UTC-4) ----------
function updateStatus() {
  const now = new Date(Date.now() + (new Date().getTimezoneOffset() - 240) * 60000);
  const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
  let open = false;
  if (d >= 1 && d <= 5) open = (m >= 510 && m < 780) || (m >= 840 && m < 1200);
  else if (d === 6) open = m >= 510 && m < 1200;
  const st = document.getElementById("status");
  st.textContent = open ? "● Abierto ahora" : "● Cerrado en este momento";
  st.className = "status " + (open ? "open" : "closed");
  document.getElementById("heroStatus").textContent = open ? "● Abierto ahora · respuesta rápida" : "Lunes a sábado · escríbenos y te respondemos";
}
updateStatus(); setInterval(updateStatus, 60000);

// ---------- Formulario → WhatsApp ----------
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Hola Worktech, soy ${f.get("nombre")}.\nServicio: ${f.get("servicio")}\nEquipo / proyecto: ${f.get("equipo") || "-"}\nDetalle: ${f.get("detalle") || "-"}${f.get("externo") ? "\n*Necesito servicio externo (a domicilio)*" : ""}`;
  window.open("https://wa.me/59163077755?text=" + encodeURIComponent(msg), "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Buscador de la portada: lleva a la tienda con precio y detalle ----------
(function finder() {
  const input = document.getElementById("finderQ"); if (!input) return;
  const list = document.getElementById("finderList"), box = input.closest(".finder");
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const STOP = new Set("mi mis se de del la el los las un una para no me tengo quiero necesito busco con y que por es".split(" "));
  let items = [], cats = {};
  (async () => {
    let db = null;
    try { const r = await fetch("/api/catalogo"); if (r.ok) db = await r.json(); } catch (e) {}
    if (!db) try { db = await (await fetch("data/productos.json")).json(); } catch (e) {}
    if (!db || !db.productos) return;
    cats = Object.fromEntries((db.categorias || []).map(c => [c.id, c]));
    items = db.productos.map(p => ({ p, hay: norm(`${p.name} ${p.brand} ${p.desc} ${(cats[p.cat] || {}).nombre || ""}`) }));
    if (input.value.trim()) show();
  })();
  const esc2 = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const toShop = q => "tienda.html?q=" + encodeURIComponent(q);
  function search(q) {
    const toks = norm(q).split(/\s+/).filter(t => t.length > 1 && !STOP.has(t));
    if (!toks.length) return [];
    const has = (s, t) => s.includes(t) || (t.length >= 6 && s.includes(t.slice(0, 5)));
    return items.filter(x => toks.every(t => has(x.hay, t)))
      .sort((a, b) => toks.filter(t => norm(b.p.name).includes(t)).length - toks.filter(t => norm(a.p.name).includes(t)).length)
      .slice(0, 5).map(x => x.p);
  }
  let sel = -1;
  function show() {
    const q = input.value.trim(); if (!q) return close();
    const found = search(q); sel = -1;
    list.innerHTML = found.map((p, i) => {
      const c = cats[p.cat] || {}, st = p.service ? "Servicio" : p.digital ? "Entrega digital" : p.stock > 0 ? "Disponible" : "A pedido";
      return `<li role="option" id="fo${i}" aria-selected="false"><a href="tienda.html?p=${encodeURIComponent(p.id)}">
        <span class="finder__ic"><svg class="i" data-i="${c.icono || "box"}"></svg></span>
        <span class="finder__txt"><b>${esc2(p.name)}</b><small>${esc2(c.nombre || "")} · <em class="${p.stock > 0 || p.service || p.digital ? "ok" : "low"}">${st}</em></small></span>
        <span class="finder__price">Bs ${p.price}</span></a></li>`;
    }).join("") + `<li role="option" id="fo${found.length}" aria-selected="false" class="finder__all"><a href="${toShop(q)}">
        <span class="finder__ic"><svg class="i" data-i="cart"></svg></span>
        <span class="finder__txt"><b>${found.length ? "Ver todos los resultados" : "Buscar"} “${esc2(q)}” en la tienda</b><small>Precios, detalle y stock de cada producto</small></span>
        <span class="finder__price"><svg class="i" data-i="arrow"></svg></span></a></li>`;
    paintIcons(list); box.classList.add("is-open"); input.setAttribute("aria-expanded", "true");
  }
  function close() { box.classList.remove("is-open"); input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); }
  function move(d) {
    const opts = list.querySelectorAll("[role=option]"); if (!opts.length) return;
    sel = (sel + d + opts.length) % opts.length;
    opts.forEach((o, i) => o.setAttribute("aria-selected", i === sel)); input.setAttribute("aria-activedescendant", "fo" + sel);
  }
  input.addEventListener("input", show);
  input.addEventListener("focus", () => { if (input.value.trim()) show(); });
  input.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); if (!box.classList.contains("is-open")) show(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Escape") close();
    else if (e.key === "Enter" && sel >= 0) { e.preventDefault(); location.href = list.querySelectorAll("[role=option] a")[sel].href; }
  });
  // Enviar el formulario (Enter o botón) abre la tienda con la búsqueda
  document.getElementById("finderForm").addEventListener("submit", e => { e.preventDefault(); const q = input.value.trim(); location.href = q ? toShop(q) : "tienda.html"; });
  document.addEventListener("click", e => { if (!box.contains(e.target)) close(); });
})();

// ---------- Repuestos y componentes a pedido (cualquier equipo) ----------
(function pedido() {
  const f = document.getElementById("pedForm"); if (!f) return;
  const KINDS = [
    { id: "Laptop", icon: "laptop", low: "laptop", model: "Ej: HP 15-dw1000, Lenovo IdeaPad 3", tip: "El modelo está en la etiqueta debajo de la laptop.",
      parts: [["monitor", "Pantalla"], ["layers", "Teclado"], ["zap", "Batería"], ["plug", "Cargador"], ["wrench", "Bisagras y carcasa"], ["plug", "Puerto de carga"], ["board", "Placa madre"], ["fan", "Ventilador"], ["ram", "Memoria RAM"], ["drive", "SSD"]] },
    { id: "PC de escritorio", icon: "tower", low: "PC de escritorio", model: "Ej: placa ASUS B550M, PC HP ProDesk 400", tip: "Si no sabes el modelo, envíanos una foto de la pieza o de la etiqueta de la placa.",
      parts: [["board", "Placa madre"], ["cpu", "Procesador"], ["ram", "Memoria RAM"], ["drive", "SSD o disco"], ["monitor", "Tarjeta de video"], ["plug", "Fuente de poder"], ["fan", "Disipador y ventiladores"], ["tower", "Case"]] },
    { id: "All in One", icon: "monitor", low: "All in One", model: "Ej: Lenovo IdeaCentre AIO 3, HP 24-df", tip: "El modelo está en la etiqueta trasera o en la base del equipo.",
      parts: [["monitor", "Pantalla"], ["smartphone", "Panel táctil"], ["board", "Placa madre"], ["plug", "Fuente o adaptador"], ["ram", "Memoria RAM"], ["drive", "SSD"], ["fan", "Ventilador"]] },
    { id: "Impresora", icon: "printer", low: "impresora", model: "Ej: Epson L3150, Canon G3110, HP 2775", tip: "El modelo está en la parte frontal o trasera de la impresora.",
      parts: [["printer", "Cabezal"], ["board", "Tarjeta lógica"], ["plug", "Fuente"], ["refresh", "Rodillos"], ["drop", "Almohadillas"], ["zap", "Sensores y flex"], ["settings", "Engranajes"]] },
    { id: "Monitor", icon: "monitor", low: "monitor", model: "Ej: Samsung S24F350, LG 22MK400", tip: "El modelo está en la etiqueta trasera del monitor.",
      parts: [["monitor", "Panel"], ["plug", "Tarjeta de poder"], ["board", "Placa principal"], ["zap", "Cables y flex"], ["box", "Base o soporte"]] },
    { id: "Otro", icon: "box", low: "otros equipos", model: "Ej: marca y modelo del equipo", tip: "Cuéntanos la marca, el modelo y para qué equipo es el componente.",
      parts: [["plug", "Cargadores"], ["zap", "Cables y adaptadores"], ["layers", "Teclados y mouse"], ["drive", "Discos externos"], ["drive", "Memorias USB"]] },
  ];
  const kindEl = document.getElementById("pedKind"), tagsEl = document.getElementById("pedTags"), nameEl = document.getElementById("pedKindName");
  kindEl.innerHTML = KINDS.map((k, i) => `<label><input type="radio" name="tipo" value="${k.id}"${i ? "" : " checked"}><span><svg class="i" data-i="${k.icon}"></svg>${k.id}</span></label>`).join("");
  function setKind(id) {
    const k = KINDS.find(x => x.id === id) || KINDS[0];
    f.modelo.placeholder = k.model;
    f.repuesto.placeholder = "Ej: " + k.parts.slice(0, 3).map(p => p[1].toLowerCase()).join(", ") + "…";
    document.getElementById("pedTip").textContent = k.tip;
    nameEl.textContent = k.low;
    tagsEl.innerHTML = k.parts.map(([ic, t], i) => `<li style="--k:${i}"><button type="button" data-part="${t}"><svg class="i" data-i="${ic}"></svg>${t}</button></li>`).join("");
    paintIcons(document.getElementById("apedido"));
  }
  kindEl.addEventListener("change", e => setKind(e.target.value));
  tagsEl.addEventListener("click", e => {
    const b = e.target.closest("[data-part]"); if (!b) return;
    const cur = f.repuesto.value.split(",").map(s => s.trim()).filter(Boolean);
    if (!cur.includes(b.dataset.part)) cur.push(b.dataset.part);
    f.repuesto.value = cur.join(", "); f.repuesto.classList.remove("is-err");
    b.classList.add("is-added"); setTimeout(() => b.classList.remove("is-added"), 900);
    if (matchMedia("(max-width: 900px)").matches) f.repuesto.scrollIntoView({ block: "center", behavior: "smooth" });
  });
  setKind(KINDS[0].id);
  f.addEventListener("submit", e => {
    e.preventDefault();
    const bad = ["modelo", "repuesto"].filter(n => !f[n].value.trim());
    f.querySelectorAll("input").forEach(i => i.classList.toggle("is-err", bad.includes(i.name)));
    if (bad.length) { f[bad[0]].focus(); return; }
    const d = new FormData(f), v = k => (d.get(k) || "").trim();
    const msg = ["Hola Worktech 👋, quiero pedir un repuesto o componente:", `*Equipo:* ${v("tipo")}`, `*Marca y modelo:* ${v("modelo")}`, `*Repuesto:* ${v("repuesto")}`,
      v("codigo") ? `*Código / N° de parte:* ${v("codigo")}` : null, v("nombre") ? `*Nombre:* ${v("nombre")}` : null, "¿Me pueden cotizar?"].filter(Boolean).join("\n");
    window.open(WA + esc(msg), "_blank", "noopener");
  });
  f.addEventListener("input", e => e.target.classList.remove("is-err"));
})();

// ---------- Sistemas y programas con los que trabajamos (franja de marcas) ----------
const MARKS = {
  win: `<svg viewBox="0 0 32 32"><path fill="#0078d4" d="M4 6.2 14 4.8v9.7H4zM15.4 4.6 28 3v11.5H15.4zM4 16h10v9.8L4 24.4zm11.4 0H28v13l-12.6-1.7z"/></svg>`,
  mac: `<svg viewBox="0 0 32 32"><path fill="currentColor" d="M22.2 17.1c0-2.9 2.4-4.3 2.5-4.4-1.4-2-3.5-2.3-4.2-2.3-1.8-.2-3.5 1-4.4 1-.9 0-2.3-1-3.8-1-2 0-3.8 1.2-4.8 2.9-2 3.6-.5 8.9 1.5 11.8 1 1.4 2.1 3 3.6 3 1.4-.1 2-.9 3.7-.9s2.2.9 3.7.9c1.6 0 2.6-1.4 3.5-2.9 1.1-1.6 1.6-3.2 1.6-3.3-.1 0-2.9-1.1-2.9-4.8ZM19.4 8.5c.8-1 1.3-2.3 1.2-3.6-1.1.1-2.5.8-3.3 1.7-.7.8-1.4 2.2-1.2 3.5 1.3.1 2.5-.6 3.3-1.6Z"/></svg>`,
  linux: `<svg viewBox="0 0 32 32"><ellipse cx="16" cy="19" rx="8" ry="10" fill="#222"/><ellipse cx="16" cy="21" rx="5.2" ry="7" fill="#fff"/><circle cx="13.6" cy="11.5" r="1.6" fill="#fff"/><circle cx="18.4" cy="11.5" r="1.6" fill="#fff"/><circle cx="13.8" cy="11.8" r=".7" fill="#222"/><circle cx="18.2" cy="11.8" r=".7" fill="#222"/><path fill="#f5b400" d="M13.4 14h5.2L16 16.6zM8 28.5c0-1.6 1.6-2.6 3.4-2.6 1.5 0 2 1.4 2 2.6zm16 0c0-1.6-1.6-2.6-3.4-2.6-1.5 0-2 1.4-2 2.6z"/></svg>`,
  android: `<svg viewBox="0 0 32 32"><path fill="#3ddc84" d="M7 14.5a9 9 0 0 1 18 0zm-1.5 2h21v8.5a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2zM10.4 6.2l1.3-.7 1.8 3.2-1.3.7zm11.2 0-1.3-.7-1.8 3.2 1.3.7z"/><circle cx="12" cy="11.6" r="1.1" fill="#fff"/><circle cx="20" cy="11.6" r="1.1" fill="#fff"/></svg>`,
};
// Monograma estilo "ícono de app": [letras, color de letras, fondo]
const mono = (t, fg, bg, r = 8) => `<svg viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="${r}" fill="${bg}"/><text x="16" y="21.5" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="${t.length > 2 ? 10 : 13}" fill="${fg}">${t}</text></svg>`;
const BRANDS = [
  { k: "os", n: "Windows 10 y 11", s: "Sistema operativo", m: MARKS.win },
  { k: "os", n: "macOS", s: "MacBook e iMac", m: MARKS.mac, dark: true },
  { k: "os", n: "Linux", s: "Ubuntu y otros", m: MARKS.linux },
  { k: "os", n: "Windows Server", s: "Servidores y oficinas", m: MARKS.win },
  { k: "os", n: "Android", s: "Respaldo y datos", m: MARKS.android },
  { k: "of", n: "Microsoft Office", s: "2021 · 2024", m: mono("O", "#fff", "#d83b01") },
  { k: "of", n: "Microsoft 365", s: "Suscripción", m: mono("365", "#fff", "#0f6cbd") },
  { k: "of", n: "Word", s: "Documentos", m: mono("W", "#fff", "#185abd") },
  { k: "of", n: "Excel", s: "Hojas de cálculo", m: mono("X", "#fff", "#107c41") },
  { k: "of", n: "PowerPoint", s: "Presentaciones", m: mono("P", "#fff", "#c43e1c") },
  { k: "av", n: "ESET NOD32", s: "Antivirus", m: mono("eset", "#fff", "#0096a1") },
  { k: "av", n: "McAfee", s: "Antivirus", m: mono("M", "#fff", "#c01818", 14) },
  { k: "av", n: "Kaspersky", s: "Antivirus", m: mono("K", "#fff", "#00a88e") },
  { k: "av", n: "Avast", s: "Antivirus", m: mono("a", "#fff", "#ff7800", 14) },
  { k: "ds", n: "Adobe Photoshop", s: "Edición de fotos", m: mono("Ps", "#31a8ff", "#001e36") },
  { k: "ds", n: "Adobe Illustrator", s: "Diseño vectorial", m: mono("Ai", "#ff9a00", "#330000") },
  { k: "ds", n: "Adobe Premiere Pro", s: "Edición de video", m: mono("Pr", "#9999ff", "#00005b") },
  { k: "ds", n: "Adobe Acrobat", s: "PDF", m: mono("Ac", "#fff", "#b30b00") },
  { k: "ds", n: "AutoCAD", s: "Planos y diseño", m: mono("A", "#fff", "#e51050") },
  { k: "ds", n: "CorelDRAW", s: "Diseño gráfico", m: mono("Cd", "#fff", "#2e7d32") },
  { k: "ut", n: "WinRAR", s: "Compresión", m: mono("RAR", "#fff", "#5b2c83") },
  { k: "ut", n: "Google Chrome", s: "Navegador", m: mono("G", "#fff", "#1a73e8", 14) },
  { k: "ut", n: "Zoom", s: "Videollamadas", m: mono("Z", "#fff", "#0b5cff") },
  { k: "ut", n: "Drivers y utilidades", s: "Controladores", m: mono("⚙", "#fff", "#475569") },
];
(function brands() {
  const host = document.getElementById("brands"); if (!host) return;
  const tile = b => `<li class="swb"><span class="swb__m">${b.m}</span><span><b>${b.n}</b><small>${b.s}</small></span></li>`;
  const half = Math.ceil(BRANDS.length / 2);
  const rows = [BRANDS.slice(0, half), BRANDS.slice(half)];
  host.innerHTML = rows.map((r, i) => `<div class="brands__row${i ? " brands__row--rev" : ""}"><ul class="brands__track">${r.map(tile).join("")}${r.map(tile).join("").replace(/<li class="swb"/g, '<li aria-hidden="true" class="swb"')}</ul></div>`).join("");
})();

// ---------- Catálogo de software por categoría (inspirado en tiendas de licencias) ----------
const SOFT = [
  { id: "os", t: "Sistemas operativos", i: "window", items: [
    ["Windows 11 Home / Pro", ["win"], "OEM o Retail", "Instalación limpia, activación y controladores."],
    ["Windows 10 Home / Pro", ["win"], "OEM o Retail", "Para equipos que aún no soportan Windows 11."],
    ["Windows Server 2022 / 2025", ["win"], "Retail", "Para servidores y oficinas."],
    ["macOS", ["mac"], "Gratuito de Apple", "Instalación, actualización y migración de datos."],
    ["Linux (Ubuntu)", ["linux"], "Libre", "Instalación en equipos antiguos o de trabajo."],
  ]},
  { id: "of", t: "Ofimática", i: "receipt", items: [
    ["Office 2021 / 2024 Professional Plus", ["win"], "Licencia permanente", "Word, Excel, PowerPoint, Outlook y más."],
    ["Office Hogar y Empresas (Mac)", ["mac"], "Licencia permanente", "Office para MacBook e iMac."],
    ["Microsoft 365 Personal / Familia", ["win", "mac"], "Suscripción anual", "Office siempre actualizado y 1 TB en OneDrive."],
    ["Project y Visio", ["win"], "Licencia permanente", "Gestión de proyectos y diagramas."],
  ]},
  { id: "av", t: "Antivirus y seguridad", i: "shield", items: [
    ["ESET NOD32 Antivirus", ["win", "mac"], "1 o 2 años", "Ligero, ideal para equipos de trabajo."],
    ["ESET Home Security", ["win", "mac"], "1 año · 1 a 3 equipos", "Protección completa: banca, contraseñas y más."],
    ["McAfee Antivirus / Total Protection", ["win", "mac"], "1 año", "Protección contra virus, phishing y ransomware."],
    ["Kaspersky / Avast", ["win", "mac"], "1 año", "Otras marcas según disponibilidad."],
  ]},
  { id: "ds", t: "Diseño y creatividad", i: "palette", items: [
    ["Adobe Creative Cloud", ["win", "mac"], "Suscripción", "Photoshop, Illustrator, Premiere Pro y más."],
    ["Adobe Acrobat Pro", ["win", "mac"], "Suscripción", "Editar, firmar y convertir PDF."],
    ["AutoCAD", ["win", "mac"], "Suscripción", "Planos y diseño técnico."],
    ["CorelDRAW Graphics Suite", ["win", "mac"], "Permanente o suscripción", "Diseño gráfico y vectorial."],
  ]},
  { id: "ut", t: "Utilidades", i: "wrench", items: [
    ["Editores de PDF (Nitro, Foxit)", ["win"], "Permanente", "Alternativas a Acrobat para editar PDF."],
    ["WinRAR", ["win"], "Permanente", "Comprimir y descomprimir archivos."],
    ["Recuperación de datos y respaldo", ["win", "mac"], "Según el programa", "Recupera archivos borrados y haz copias de seguridad."],
    ["Drivers, navegadores y programas básicos", ["win", "mac"], "Gratuitos", "Te dejamos el equipo listo para usar."],
  ]},
];
(function softCatalog() {
  const host = document.getElementById("soft"); if (!host) return;
  const PLAT = { win: ["Windows", MARKS.win], mac: ["Mac", MARKS.mac], linux: ["Linux", MARKS.linux] };
  host.innerHTML = `
    <div class="soft__tabs" role="tablist" aria-label="Categorías de software">${SOFT.map((c, k) => `<button role="tab" aria-selected="${!k}" data-soft="${c.id}"><svg class="i" data-i="${c.i}"></svg>${c.t}</button>`).join("")}</div>
    ${SOFT.map((c, k) => `<div class="soft__grid" role="tabpanel" data-panel="${c.id}"${k ? " hidden" : ""}>${c.items.map(([n, p, l, d]) => `
      <article class="soft__item">
        <div class="soft__plat">${p.map(x => `<span title="${PLAT[x][0]}">${PLAT[x][1]}${PLAT[x][0]}</span>`).join("")}</div>
        <h4>${n}</h4><p>${d}</p>
        <div class="soft__foot"><small><svg class="i" data-i="key"></svg>${l}</small>
        <a href="${WA + esc(`Hola Worktech 👋, quiero cotizar: *${n}* (${l}). ¿Incluye instalación y activación?`)}" target="_blank" rel="noopener">Cotizar <svg class="i" data-i="arrow"></svg></a></div>
      </article>`).join("")}</div>`).join("")}`;
  host.addEventListener("click", e => {
    const b = e.target.closest("[data-soft]"); if (!b) return;
    host.querySelectorAll("[data-soft]").forEach(x => x.setAttribute("aria-selected", x === b));
    host.querySelectorAll("[data-panel]").forEach(p => p.hidden = p.dataset.panel !== b.dataset.soft);
  });
  paintIcons(host);
})();

// ---------- Así reparamos: recorrido con scroll por tipo de equipo (laptop, PC, All in One, impresora) ----------
(function repairFilm() {
  const sec = document.getElementById("proceso"); if (!sec) return;
  const $ = id => document.getElementById(id);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  const RW = "https://wa.me/59163077755?text=";
  const F = `font-family="Inter, Arial, sans-serif"`;
  const CH = [0, .10, .24, .40, .54, .70, .84];

  // ===== Piezas SVG reutilizables =====
  const DEFS = `<svg class="rp__defs" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="rpScr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e3a8a"/><stop offset="1" stop-color="#0b1023"/></linearGradient>
    <linearGradient id="rpMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4256"/><stop offset="1" stop-color="#1c2130"/></linearGradient>
    <linearGradient id="rpDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3144"/><stop offset="1" stop-color="#3a4256"/></linearGradient>
    <linearGradient id="rpCoverG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b3246"/><stop offset="1" stop-color="#171b27"/></linearGradient>
    <linearGradient id="rpCopper" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8743a"/><stop offset=".5" stop-color="#e2a065"/><stop offset="1" stop-color="#b8743a"/></linearGradient>
    <radialGradient id="rpGlow"><stop offset="0" stop-color="#3b6cff" stop-opacity=".42"/><stop offset="1" stop-color="#3b6cff" stop-opacity="0"/></radialGradient>
    <clipPath id="rpPaperC"><rect x="290" y="298" width="220" height="200"/></clipPath>
    <clipPath id="rpRollC"><rect x="196" y="276" width="408" height="18" rx="9"/></clipPath>
  </defs></svg>`;
  const GLOW = `<ellipse cx="400" cy="250" rx="390" ry="235" fill="url(#rpGlow)"/>`;
  const LOGO = (cx, top, s = .7) => `<g transform="translate(${cx - 54 * s} ${top}) scale(${s})"><polygon fill="#fff" points="54,22 92.1,44 54,66 15.9,44"/><polygon fill="#c3c0f0" points="15.9,44 54,66 54,110 15.9,88"/><polygon fill="#7d77d9" points="54,66 92.1,44 92.1,88 54,110"/></g><text x="${cx}" y="${top + 124 * s}" fill="#fff" ${F} font-weight="800" font-size="${(48.6 * s).toFixed(1)}" letter-spacing="-1.5" text-anchor="middle">worktech</text>`;
  const screw = (x, y) => `<g data-screw="${x},${y}"><circle cx="${x}" cy="${y}" r="7" fill="#a3aab5" stroke="#0b0e14" stroke-width="1.5"/><path d="M${x - 4} ${y}h8M${x} ${y - 4}v8" stroke="#0b0e14" stroke-width="1.8"/></g>`;
  const pill = (x, y, c, t) => `<g data-ob opacity="0" transform="translate(${x} ${y})"><rect width="${Math.round(52 + t.length * 8.2)}" height="36" rx="18" fill="#fff"/><rect x="5" y="5" width="26" height="26" rx="13" fill="#f59e0b"/><text x="18" y="23" text-anchor="middle" fill="#111">${c}</text><text x="40" y="23" fill="#111">${t}</text></g>`;
  const ticket = (x, y, n) => `<g data-ob opacity="0" transform="translate(${x} ${y})"><rect width="124" height="62" rx="12" fill="#fff"/><text x="14" y="24" fill="#64748b" font-size="11" letter-spacing="1.5">TICKET</text><text x="14" y="49" fill="#1e3a8a" font-size="22" font-weight="900">#${n}</text></g>`;
  const obs = items => `<g ${F} font-weight="700" font-size="14">${items}</g>`;
  const fan = (cx, cy, r, col = "#3b4a66", n = 9) => {
    const s = r / 76; let b = "";
    for (let i = 0; i < n; i++) b += `<path d="M${cx} ${cy}c${(-6 * s).toFixed(2)} ${(-26 * s).toFixed(2)} ${(4 * s).toFixed(2)} ${(-50 * s).toFixed(2)} ${(26 * s).toFixed(2)} ${(-58 * s).toFixed(2)}c${(-2 * s).toFixed(2)} ${(22 * s).toFixed(2)} ${(-10 * s).toFixed(2)} ${(40 * s).toFixed(2)} ${(-26 * s).toFixed(2)} ${(58 * s).toFixed(2)}z" fill="${col}" transform="rotate(${(i * 360 / n).toFixed(1)} ${cx} ${cy})"/>`;
    return `<g data-fan="${cx} ${cy}">${b}<circle cx="${cx}" cy="${cy}" r="${(r * .24).toFixed(1)}" fill="#1f2738"/></g>`;
  };
  const smd = (x0, y0, w, h, seed = 1, n = 36) => { let s = ""; for (let i = 0; i < n; i++) { const x = x0 + ((i * 47 + seed * 13) % 101) / 101 * (w - 8), y = y0 + ((i * 29 + seed * 23) % 97) / 97 * (h - 6), big = i % 5 === 0; s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${big ? 7 : 4}" height="${big ? 4 : 2.5}" rx=".6" fill="${i % 3 ? "#1f2937" : "#b08d57"}"/>`; } return s; };
  const scatter = (n, x0, y0, w, h, seed = 1) => Array.from({ length: n }, (_, i) => [x0 + ((i * 53 + seed * 17) % 97) / 97 * w, y0 + ((i * 31 + seed * 7) % 89) / 89 * h]);
  const ring = (n, cx, cy, r) => Array.from({ length: n }, (_, i) => { const a = i * 2.39, rr = r * (.3 + ((i * 37) % 70) / 100); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .9]; });
  const dust = pts => pts.map(([x, y], i) => `<circle data-dust="${((x - 400) / 200 + (i % 5 - 2) * .2).toFixed(2)},${(-1 - (i % 4) * .3).toFixed(2)}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${2 + i % 4}" fill="${i % 3 ? "#a8a29e" : "#78716c"}"/>`).join("");
  const tag = (k, x, y, txt, col, lx, ly) => { const w = 34 + txt.length * 8; return `<g data-k="${k}" opacity="0" ${F} font-weight="800"><path d="M${lx} ${ly}L${x + 18} ${y + 30}" stroke="${col}" stroke-width="2"/><circle cx="${lx}" cy="${ly}" r="4" fill="${col}"/><rect x="${x}" y="${y}" width="${w}" height="32" rx="16" fill="${col}"/><text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" fill="#fff" font-size="14">${txt}</text></g>`; };
  const checks = (x, y, w, title, items, bg = true) => `<g data-k="checks" opacity="0" ${F}>${bg ? `<rect x="${x}" y="${y}" width="${w}" height="${66 + items.length * 30 + 30}" rx="16" fill="#0b1023" stroke="#3b6cff" stroke-opacity=".55"/>` : ""}<text x="${x + 18}" y="${y + 30}" font-size="12" font-weight="800" fill="#93c5fd" letter-spacing="2">${title}</text>${items.map((t, i) => `<g data-chk opacity="0"><circle cx="${x + 26}" cy="${y + 54 + i * 30}" r="9" fill="#22c55e"/><path d="M${x + 21} ${y + 54 + i * 30}l4 4 6-7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><text x="${x + 44}" y="${y + 59 + i * 30}" font-size="14" font-weight="700" fill="#fff">${t}</text></g>`).join("")}<g data-chk opacity="0"><rect x="${x + 18}" y="${y + 44 + items.length * 30}" width="104" height="28" rx="14" fill="#22c55e"/><text x="${x + 70}" y="${y + 63 + items.length * 30}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">Listo ✓</text></g></g>`;
  // herramientas (la punta queda en 0,0)
  const DRIVER = `<g data-k="driver" opacity="0"><path d="M0 0 20-56" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/><rect x="11" y="-114" width="20" height="62" rx="8" fill="#f5b301" transform="rotate(20 21 -83)"/><rect x="15" y="-104" width="12" height="4" rx="2" fill="#0b0e14" opacity=".35" transform="rotate(20 21 -83)"/></g>`;
  const BRUSH = `<g data-k="brush" opacity="0"><path d="M-15 0h30l-4-26h-22z" fill="#e5e7eb"/><path d="M-9 0v-22M-3 0v-24M3 0v-24M9 0v-22" stroke="#cbd5e1" stroke-width="1.2"/><rect x="-9" y="-40" width="18" height="15" rx="2" fill="#94a3b8"/><rect x="-6" y="-100" width="12" height="62" rx="6" fill="#3b6cff"/></g>`;
  const SYRINGE = `<g data-k="syringe" opacity="0"><path d="M0 0v-14" stroke="#cbd5e1" stroke-width="3"/><rect x="-9" y="-70" width="18" height="56" rx="4" fill="#e5e7eb" opacity=".92"/><rect x="-6" y="-58" width="12" height="38" rx="2" fill="#9ca3af"/><rect x="-3" y="-96" width="6" height="28" fill="#64748b"/><rect x="-13" y="-101" width="26" height="6" rx="3" fill="#64748b"/></g>`;
  const BLOWER = `<g data-k="blower" opacity="0"><g data-k="spray" stroke="#bfdbfe" stroke-width="2.4" stroke-linecap="round" opacity=".85"><path d="M-8-4l-30-14M-8 0h-34M-8 4l-30 14"/></g><path d="M0 0h22" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/><rect x="20" y="-12" width="16" height="16" rx="3" fill="#cbd5e1"/><rect x="16" y="2" width="26" height="78" rx="8" fill="#3b6cff"/><rect x="16" y="26" width="26" height="22" fill="#fff" opacity=".2"/></g>`;
  const PROBE = `<g data-k="probe" opacity="0"><path d="M0 0 70-110" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/><rect x="62" y="-170" width="22" height="64" rx="8" fill="#ef4444" transform="rotate(32 73 -138)"/><circle r="5" fill="#fca5a5"/></g>`;

  // ===== Laptop =====
  function keyboard() {
    const L = y => 196 - (y - 292) * 1.05, R = y => 604 + (y - 292) * 1.05; let s = "";
    for (let r = 0; r < 5; r++) {
      const ya = 298 + r * 11.6, yb = ya + 10;
      const la = L(ya) + 30, ra = R(ya) - 30, lb = L(yb) + 30, rb = R(yb) - 30;
      const W = r === 4 ? [1, 1, 1, 1.3, 6, 1.3, 1, 1, 1] : r === 0 ? Array(15).fill(1) : Array(14).fill(1);
      const tot = W.reduce((a, b) => a + b); let acc = 0;
      W.forEach(w => {
        const f0 = acc / tot + .003, f1 = (acc + w) / tot - .003; acc += w;
        s += `<path d="M${lerp(la, ra, f0).toFixed(1)} ${ya.toFixed(1)}H${lerp(la, ra, f1).toFixed(1)}L${lerp(lb, rb, f1).toFixed(1)} ${yb.toFixed(1)}H${lerp(lb, rb, f0).toFixed(1)}Z"/>`;
      });
    }
    return s;
  }
  const SVG_LAPTOP = () => `${GLOW}
  <g data-k="front">
    <ellipse cx="400" cy="396" rx="300" ry="14" fill="#000" opacity=".55"/>
    <g data-k="lid">
      <rect x="210" y="40" width="380" height="252" rx="16" fill="url(#rpMetal)" stroke="#4a5370" stroke-width="1.5"/>
      <rect x="224" y="54" width="352" height="224" rx="6" fill="#05070d"/>
      <g data-k="screen" opacity="0">
        <rect x="224" y="54" width="352" height="224" rx="6" fill="url(#rpScr)"/>
        <path d="M224 54h120L240 278h-16z" fill="#fff" opacity=".04"/>
        <g data-k="logo">${LOGO(400, 72)}</g>
        ${checks(240, 54, 320, "PRUEBAS FINALES", ["Temperatura · 48 °C", "Batería · 100 %", "Teclado y touchpad", "Pantalla y puertos"], false)}
        <rect data-k="scan" x="224" y="54" width="352" height="4" fill="#60a5fa" opacity="0"/>
      </g>
      <circle cx="400" cy="47" r="2.5" fill="#0b0e14"/>
    </g>
    <path d="M196 292H604L688 372H112Z" fill="url(#rpDeck)" stroke="#4a5370" stroke-width="1.5"/>
    <path d="M112 372H688V378Q688 386 678 386H122Q112 386 112 378Z" fill="#161a25" stroke="#4a5370"/>
    <g data-k="keys" fill="#0d1018">${keyboard()}</g>
    <path d="M338 357H462L468 369H332Z" fill="#2a3142" stroke="#4a5370"/>
    <rect x="356" y="289" width="88" height="5" rx="2.5" fill="#141824"/>
    <circle cx="640" cy="378" r="2" fill="#22c55e" data-k="led" opacity="0"/>
    ${obs(pill(62, 96, "G", "Golpes") + pill(612, 112, "R", "Rayas") + pill(612, 210, "S", "Suciedad") + ticket(46, 196, "0247"))}
  </g>
  <g data-k="in">
    <ellipse cx="400" cy="440" rx="260" ry="12" fill="#000" opacity=".55"/>
    <rect x="150" y="70" width="500" height="362" rx="22" fill="#121620" stroke="#2c3242" stroke-width="2"/>
    ${[[166, 86], [634, 86], [166, 416], [634, 416], [400, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#0b0e14" stroke="#2c3242"/>`).join("")}
    <rect x="172" y="92" width="304" height="206" rx="10" fill="#0d4f46"/>
    <path d="M186 110h60v30h40M186 280h90v-24h30M460 110h-50v40M456 280h-60v-30M190 214h40M420 214h40M240 120v20" stroke="#2dd4bf" stroke-width="2" fill="none" opacity=".4"/>
    ${smd(176, 96, 296, 198, 1, 44)}
    <circle cx="200" cy="130" r="5" fill="#f5b301"/><circle cx="446" cy="270" r="5" fill="#f5b301"/>
    <rect x="186" y="150" width="30" height="40" rx="3" fill="#1f2937" stroke="#334155"/><text x="201" y="173" text-anchor="middle" font-size="7.5" font-weight="800" fill="#94a3b8" ${F}>Wi-Fi</text>
    <path d="M194 150V100Q194 86 180 86H160" stroke="#0b0e14" stroke-width="2.5" fill="none"/><path d="M208 150V106Q208 98 216 98H236" stroke="#e5e7eb" stroke-width="2" fill="none"/>
    <rect x="400" y="116" width="56" height="26" rx="3" fill="#0b0e14"/><text x="428" y="133" text-anchor="middle" font-size="8" font-weight="800" fill="#475569" ${F}>PCH</text>
    <rect x="258" y="138" width="84" height="84" rx="6" fill="#0b0e14"/>
    <rect data-k="chip" class="rp-chip" x="270" y="150" width="60" height="60" rx="6" fill="#3b4252"/>
    <circle data-k="pasteOld" cx="300" cy="180" r="21" fill="#8b929c"/>
    <circle data-k="pasteNew" cx="300" cy="180" r="23" fill="#e5e7eb" transform="translate(300 180) scale(.0001) translate(-300 -180)"/>
    <rect x="370" y="176" width="46" height="46" rx="4" fill="#0b0e14"/><rect x="381" y="187" width="24" height="24" rx="3" fill="#3b4252"/>
    <path d="M330 168C380 148 440 148 500 164" stroke="url(#rpCopper)" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M405 190C440 180 470 180 500 190" stroke="url(#rpCopper)" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="548" cy="186" r="76" fill="#0b0e14" stroke="#2c3242" stroke-width="3"/>
    ${fan(548, 186, 76)}
    <rect x="626" y="138" width="18" height="96" rx="3" fill="#4b5563"/><path d="M626 ${[146, 154, 162, 170, 178, 186, 194, 202, 210, 218, 226].join("h18M626 ")}h18" stroke="#1f2937" stroke-width="2"/>
    <g><rect x="190" y="232" width="122" height="22" rx="3" fill="#166534"/>${[196, 220, 244, 268].map(x => `<rect x="${x}" y="236" width="18" height="12" rx="2" fill="#0b0e14"/>`).join("")}<rect x="192" y="251" width="118" height="3" fill="#f5b301"/></g>
    <g data-k="ram" opacity="0"><rect x="190" y="260" width="122" height="22" rx="3" fill="#2563eb"/>${[196, 220, 244, 268].map(x => `<rect x="${x}" y="264" width="18" height="12" rx="2" fill="#0b0e14"/>`).join("")}<rect x="192" y="279" width="118" height="3" fill="#f5b301"/><text x="318" y="276" fill="#93c5fd" ${F} font-size="11" font-weight="800">+16 GB</text></g>
    <rect x="360" y="240" width="100" height="30" rx="4" fill="none" stroke="#2dd4bf" stroke-opacity=".5" stroke-dasharray="5 4"/>
    <g data-k="ssd" opacity="0"><rect x="360" y="240" width="100" height="30" rx="4" fill="#0b0e14" stroke="#3b6cff" stroke-width="2"/><rect x="368" y="247" width="26" height="16" rx="2" fill="#1f2738"/><text x="402" y="260" fill="#fff" ${F} font-size="11" font-weight="800">SSD 1TB</text></g>
    <rect x="288" y="296" width="36" height="20" rx="2" fill="#d97706" opacity=".85"/>
    <rect x="180" y="314" width="440" height="98" rx="12" fill="#0b0e14" stroke="#2c3242" stroke-width="2"/>
    <g>${[192, 264, 336, 408, 480, 552].map((x, i) => `<rect data-cell class="rp-cell" x="${x}" y="326" width="${i === 5 ? 58 : 62}" height="74" rx="7"/>`).join("")}</g>
    <g>${dust([...scatter(20, 186, 100, 280, 190, 1), ...ring(16, 548, 186, 70)])}</g>
    ${tag("fault", 318, 84, "Componente dañado", "#ef4444", 300, 152)}
    ${tag("fixed", 318, 84, "Reparado ✓", "#22c55e", 300, 152)}
    <g data-k="cover">
      <rect x="150" y="70" width="500" height="362" rx="22" fill="url(#rpCoverG)" stroke="#3a4256" stroke-width="2"/>
      <g stroke="#0b0e14" stroke-width="5" stroke-linecap="round"><path d="M470 130h130M470 148h130M470 166h130M470 184h130M470 202h130M470 220h130"/></g>
      <rect x="200" y="360" width="400" height="34" rx="6" fill="none" stroke="#3a4256" stroke-width="2" stroke-dasharray="6 6"/>
      <text x="250" y="200" fill="#4a5370" ${F} font-size="26" font-weight="800">worktech</text>
      <rect x="166" y="96" width="34" height="10" rx="5" fill="#0b0e14"/><rect x="600" y="96" width="34" height="10" rx="5" fill="#0b0e14"/><rect x="166" y="400" width="34" height="10" rx="5" fill="#0b0e14"/><rect x="600" y="400" width="34" height="10" rx="5" fill="#0b0e14"/>
    </g>
    <g>${[[172, 92], [400, 82], [628, 92], [160, 250], [640, 250], [172, 410], [310, 420], [490, 420], [628, 410]].map(([x, y]) => screw(x, y)).join("")}</g>
    ${PROBE}${BRUSH}${SYRINGE}${DRIVER}
  </g>
  <g data-k="meter" opacity="0" ${F}>
    <path data-k="mwire" d="M112 278C190 330 250 280 300 182" stroke="#ef4444" stroke-width="2.5" fill="none" opacity="0"/>
    <rect x="8" y="112" width="130" height="174" rx="16" fill="#f5b301"/>
    <rect x="20" y="126" width="106" height="54" rx="6" fill="#0f2a1f"/>
    <text data-k="mread" x="116" y="162" text-anchor="end" font-size="22" font-weight="800" fill="#86efac">— —</text>
    <text x="73" y="200" text-anchor="middle" font-size="10" font-weight="800" fill="#1c1917" letter-spacing="1.5">MULTÍMETRO</text>
    <circle cx="73" cy="240" r="26" fill="#1c1917"/><path d="M73 240l15-13" stroke="#f5b301" stroke-width="4" stroke-linecap="round"/>
  </g>`;
  function laptop(S, p) {
    const k = S.k, open = ease(seg(p, 0, .08));
    sY(k.lid, .05 + .95 * open, 292); op(k.screen, open); op(k.led, open);
    scan(k.scan, p, 220);
    obsAnim(S, p);
    flip(S, p, sY, 190, 251);
    unscrew(S, p, .335, .38, .86, .90);
    const ck = ease(seg(p, .38, .40)) * (1 - ease(seg(p, .84, .86)));
    at(k.cover, `translate(${40 * ck} ${-430 * ck}) rotate(${-8 * ck} 400 250)`); op(k.cover, 1 - ck * .95);
    const pr = ease(seg(p, .41, .46)) * (1 - ease(seg(p, .53, .56)));
    at(k.probe, `translate(${300 + 420 * (1 - pr)} ${180 - 200 * (1 - pr)})`); op(k.probe, pr); op(k.mwire, pr * .85);
    op(k.meter, seg(p, .405, .43) * (1 - seg(p, .585, .61)));
    const ok = p >= .555;
    k.mread.textContent = p < .455 ? "— —" : ok ? "3.30 V" : "0.02 V"; k.mread.setAttribute("fill", p < .455 ? "#86efac" : ok ? "#22c55e" : "#ef4444");
    op(k.fault, seg(p, .46, .48) * (1 - seg(p, .535, .555)));
    op(k.fixed, seg(p, .56, .575) * (1 - seg(p, .61, .63)));
    k.chip.classList.toggle("is-bad", p >= .46 && p < .56); k.chip.classList.toggle("is-ok", p >= .56);
    dusting(S, p, .58, .64, k.brush);
    spin(S, p);
    paste(S, p, .615, 300, 180);
    const rm = ease(seg(p, .71, .76)), sd = ease(seg(p, .75, .80));
    at(k.ram, `translate(${(1 - rm) * 460} 0)`); op(k.ram, rm);
    at(k.ssd, `translate(${(1 - sd) * 380} 0)`); op(k.ssd, sd);
    S.cells.forEach((c, i) => c.classList.toggle("is-full", p > .785 + i * .01));
    const fin = seg(p, .955, .975);
    op(k.logo, p > .935 ? 1 - fin : 1); op(k.checks, p > .935 ? fin : 0); checksAnim(S, p, .962);
    k.keys.setAttribute("fill", p > .945 ? "#1d3fa8" : "#0d1018");
  }

  // ===== PC de escritorio =====
  const SVG_PC = () => `${GLOW}
  <ellipse cx="400" cy="458" rx="230" ry="12" fill="#000" opacity=".55"/>
  <rect x="236" y="440" width="40" height="12" rx="4" fill="#0b0e14"/><rect x="524" y="440" width="40" height="12" rx="4" fill="#0b0e14"/>
  <rect x="220" y="36" width="360" height="410" rx="16" fill="url(#rpMetal)" stroke="#4a5370" stroke-width="1.5"/>
  <rect x="254" y="52" width="314" height="380" rx="6" fill="#090c13"/>
  <rect x="220" y="36" width="30" height="410" rx="12" fill="#151a26" stroke="#4a5370"/>
  <circle data-k="power" cx="235" cy="62" r="7" fill="#0b0e14" stroke="#334155" stroke-width="2"/>
  <rect x="230" y="80" width="10" height="5" rx="1" fill="#0b0e14"/><rect x="230" y="90" width="10" height="5" rx="1" fill="#0b0e14"/><circle cx="235" cy="104" r="3" fill="#0b0e14"/>
  ${[118, 204, 290].map(y => `<circle cx="290" cy="${y}" r="31" fill="#0b0e14" stroke="#1f2937" stroke-width="3"/><circle data-rgb="stroke" cx="290" cy="${y}" r="28" fill="none" stroke="#3b6cff" stroke-width="3" opacity="0"/>${fan(290, y, 26, "#334155", 7)}`).join("")}
  <rect x="330" y="64" width="184" height="252" rx="6" fill="#101826" stroke="#1f2a3d"/>
  <path d="M340 90h30v18M500 300h-50v-14M344 300h30v-30M500 84h-20M340 232h20" stroke="#3b6cff" stroke-opacity=".35" stroke-width="2" fill="none"/>
  ${smd(334, 70, 176, 240, 3, 40)}
  <rect x="514" y="70" width="18" height="84" rx="2" fill="#2a3040"/>${[80, 96, 112, 128].map(y => `<rect x="518" y="${y}" width="10" height="8" rx="1" fill="#0b0e14"/>`).join("")}
  <circle cx="546" cy="196" r="20" fill="#0b0e14" stroke="#1f2937" stroke-width="2"/>${fan(546, 196, 17, "#334155", 7)}
  <rect x="384" y="120" width="44" height="44" rx="3" fill="#0b0e14"/>
  <rect data-k="chip" class="rp-chip" x="391" y="127" width="30" height="30" rx="3" fill="#3b4252"/>
  <circle data-k="pasteOld" cx="406" cy="142" r="11" fill="#8b929c"/>
  <circle data-k="pasteNew" cx="406" cy="142" r="12" fill="#e5e7eb" transform="translate(406 142) scale(.0001) translate(-406 -142)"/>
  ${[454, 466, 478, 490].map(x => `<rect x="${x}" y="92" width="8" height="100" rx="2" fill="#1f2937"/>`).join("")}
  ${[454, 478].map(x => `<rect x="${x}" y="90" width="8" height="100" rx="2" fill="#64748b"/><rect x="${x}" y="90" width="8" height="8" rx="2" fill="#94a3b8"/>`).join("")}
  <g data-k="ram" opacity="0">${[466, 490].map(x => `<rect x="${x}" y="90" width="8" height="100" rx="2" fill="#334155"/><rect data-rgb="fill" x="${x}" y="90" width="8" height="9" rx="2" fill="#a78bfa"/>`).join("")}</g>
  <rect x="460" y="206" width="40" height="22" rx="3" fill="#000"/><text data-k="post" x="480" y="222.5" text-anchor="middle" font-family="ui-monospace, Consolas, monospace" font-size="15" font-weight="800" fill="#334155">--</text>
  <rect x="350" y="206" width="80" height="14" rx="2" fill="none" stroke="#475569" stroke-dasharray="4 3"/>
  <g data-k="m2" opacity="0"><rect x="350" y="206" width="80" height="14" rx="2" fill="#0b0e14" stroke="#3b6cff"/><rect x="356" y="209" width="20" height="8" fill="#1f2937"/><text x="402" y="216.5" font-size="8" font-weight="800" fill="#fff" ${F}>NVMe</text></g>
  <rect x="340" y="250" width="160" height="6" rx="1" fill="#1f2937"/>
  <g data-k="gpu" opacity="0">
    <rect x="326" y="240" width="214" height="56" rx="8" fill="#1c2130" stroke="#334155" stroke-width="1.5"/>
    <rect data-rgb="fill" x="330" y="240" width="206" height="4" rx="2" fill="#3b6cff"/>
    <circle cx="384" cy="268" r="23" fill="#0b0e14"/>${fan(384, 268, 21, "#475569", 7)}
    <circle cx="474" cy="268" r="23" fill="#0b0e14"/>${fan(474, 268, 21, "#475569", 7)}
    <text x="520" y="290" text-anchor="end" font-size="8" font-weight="800" fill="#64748b" ${F}>GPU</text>
  </g>
  <rect x="254" y="326" width="314" height="106" rx="4" fill="#121722"/>
  <g data-k="psu">
    <rect x="266" y="340" width="160" height="82" rx="6" fill="#1c2130" stroke="#334155" stroke-width="1.5"/>
    <circle cx="322" cy="381" r="30" fill="#0b0e14"/>
    <path d="M292 381h60M322 351v60M301 360l42 42M343 360l-42 42" stroke="#334155" stroke-width="2"/>
    <text x="388" y="377" text-anchor="middle" font-size="11" font-weight="800" fill="#94a3b8" ${F}>PSU</text>
    <text data-k="psuW" x="388" y="394" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b" ${F}>500W</text>
    <rect data-k="psuBad" class="rp-blink" x="264" y="338" width="164" height="86" rx="7" fill="none" stroke="#ef4444" stroke-width="3" style="visibility:hidden"/>
  </g>
  <rect x="446" y="340" width="110" height="82" rx="6" fill="#161b27" stroke="#2a3142"/><rect x="456" y="352" width="90" height="26" rx="3" fill="#9ca3af"/><rect x="456" y="386" width="90" height="26" rx="3" fill="#9ca3af"/>
  <g data-k="mess" fill="none" stroke-width="4" stroke-linecap="round">
    <path d="M340 334C318 282 382 262 420 298S502 252 470 204" stroke="#ef4444"/>
    <path d="M362 334C424 300 300 222 352 182S440 122 470 112" stroke="#f5b301"/>
    <path d="M404 334C380 292 520 302 500 232" stroke="#e5e7eb"/>
    <path d="M304 334C262 300 342 242 332 190" stroke="#0b0e14" stroke-width="5"/>
  </g>
  <g data-k="tidy" fill="none" stroke-linecap="round" opacity="0">
    <path d="M520 326V168" stroke="#0b0e14" stroke-width="7"/><path d="M530 326V176" stroke="#e5e7eb" stroke-width="3"/><path d="M342 326V302" stroke="#0b0e14" stroke-width="6"/>
  </g>
  <g data-k="cooler">
    <rect x="368" y="98" width="76" height="88" rx="5" fill="#9ca3af"/>
    <path d="M372 ${[106, 113, 120, 127, 134, 141, 148, 155, 162, 169, 176].join("h68M372 ")}h68" stroke="#6b7280" stroke-width="2"/>
    <circle cx="406" cy="142" r="34" fill="#0b0e14"/>${fan(406, 142, 30, "#475569", 7)}
    <circle data-rgb="stroke" cx="406" cy="142" r="32" fill="none" stroke="#3b6cff" stroke-width="2.5" opacity="0"/>
  </g>
  <g>${dust([...scatter(14, 264, 92, 52, 226, 2), ...ring(12, 406, 142, 34), ...scatter(14, 336, 70, 176, 240, 5)])}</g>
  ${tag("fault", 34, 296, "Fuente dañada", "#ef4444", 300, 356)}
  ${tag("fixed", 34, 296, "Fuente nueva ✓", "#22c55e", 300, 356)}
  <g data-k="panel">
    <rect x="250" y="48" width="322" height="388" rx="8" fill="#141a28" opacity=".8" stroke="#64748b" stroke-opacity=".5" stroke-width="2"/>
    <path d="M300 48L250 116V170L352 48ZM430 48L250 318V372L482 48Z" fill="#fff" opacity=".05"/>
  </g>
  <rect data-k="scan" x="220" y="36" width="360" height="4" fill="#60a5fa" opacity="0"/>
  <g>${[[574, 62], [574, 240], [574, 420]].map(([x, y]) => screw(x, y)).join("")}</g>
  ${obs(pill(40, 84, "S", "Suciedad") + pill(600, 110, "R", "Rayas") + pill(600, 200, "G", "Golpes") + ticket(52, 300, "0251"))}
  <g data-k="tester" opacity="0" ${F}>
    <rect x="16" y="116" width="190" height="170" rx="16" fill="#0b1023" stroke="#334155"/>
    <text x="34" y="144" font-size="11" font-weight="800" fill="#93c5fd" letter-spacing="1.6">PROBADOR DE FUENTE</text>
    <text x="34" y="180" font-size="15" font-weight="700" fill="#cbd5e1">+12 V</text><text data-k="v12" x="188" y="180" text-anchor="end" font-size="18" font-weight="800" fill="#ef4444">9.1 V</text>
    <text x="34" y="212" font-size="15" font-weight="700" fill="#cbd5e1">+5 V</text><text x="188" y="212" text-anchor="end" font-size="18" font-weight="800" fill="#22c55e">5.0 V</text>
    <text x="34" y="244" font-size="15" font-weight="700" fill="#cbd5e1">+3.3 V</text><text x="188" y="244" text-anchor="end" font-size="18" font-weight="800" fill="#22c55e">3.3 V</text>
    <text data-k="tstat" x="34" y="272" font-size="11" font-weight="800" fill="#ef4444" letter-spacing="1">✗ FUERA DE RANGO</text>
  </g>
  ${checks(596, 112, 192, "PRUEBA DE ESTRÉS", ["CPU · 62 °C", "GPU · 68 °C", "RAM · 32 GB", "SSD NVMe"])}
  ${BLOWER}${SYRINGE}${DRIVER}`;
  function pc(S, p) {
    const k = S.k, on = seg(p, .02, .08);
    k.power.setAttribute("stroke", on > .5 ? "#60a5fa" : "#334155"); k.power.setAttribute("fill", on > .5 ? "#1e3a8a" : "#0b0e14");
    const col = `hsl(${Math.round(220 + Math.sin(p * 12) * 60 + (p > .76 ? p * 900 : 0)) % 360} 90% 62%)`;
    S.rgb.forEach(e => { e.setAttribute(e.dataset.rgb, col); op(e, on); });
    scan(k.scan, p, 406);
    obsAnim(S, p);
    unscrew(S, p, .26, .31, .90, .94);
    const pn = ease(seg(p, .31, .37)) * (1 - ease(seg(p, .86, .90)));
    at(k.panel, `translate(${300 * pn} ${-16 * pn})`); op(k.panel, 1 - pn);
    op(k.tester, seg(p, .41, .44) * (1 - seg(p, .61, .635)));
    const fixed = p >= .565;
    vis(k.psuBad, p >= .45 && !fixed);
    k.v12.textContent = fixed ? "12.0 V" : "9.1 V"; k.v12.setAttribute("fill", fixed ? "#22c55e" : "#ef4444");
    k.tstat.textContent = fixed ? "✓ VOLTAJES CORRECTOS" : "✗ FUERA DE RANGO"; k.tstat.setAttribute("fill", fixed ? "#22c55e" : "#ef4444");
    k.post.textContent = p < .43 ? "--" : fixed ? "A0" : "00"; k.post.setAttribute("fill", p < .43 ? "#334155" : fixed ? "#22c55e" : "#ef4444");
    k.chip.classList.toggle("is-ok", p >= .7);
    op(k.fault, seg(p, .46, .48) * (1 - seg(p, .53, .55)));
    const sw = seg(p, .545, .585), ox = sw < .5 ? ease(sw * 2) : 1 - ease((sw - .5) * 2);
    at(k.psu, `translate(${-300 * ox} 0)`); op(k.psu, 1 - ox);
    k.psuW.textContent = sw >= .5 ? "650W 80+" : "500W";
    op(k.fixed, seg(p, .585, .6) * (1 - seg(p, .625, .645)));
    dusting(S, p, .595, .655, k.blower);
    spin(S, p);
    const cl = ease(seg(p, .64, .655)) * (1 - ease(seg(p, .69, .70)));
    at(k.cooler, `translate(${-6 * cl} ${-96 * cl})`); op(k.cooler, 1 - .85 * cl);
    paste(S, p, .652, 406, 142, .45);
    const tc = seg(p, .66, .69); op(k.mess, 1 - tc); op(k.tidy, tc);
    const rm = ease(seg(p, .71, .75)); at(k.ram, `translate(0 ${-170 * (1 - rm)})`); op(k.ram, rm);
    const m2 = ease(seg(p, .74, .77)); at(k.m2, `translate(${-220 * (1 - m2)} 0)`); op(k.m2, m2);
    const g = ease(seg(p, .76, .81)); at(k.gpu, `translate(${330 * (1 - g)} 0)`); op(k.gpu, g);
    op(k.checks, seg(p, .945, .96)); checksAnim(S, p, .955);
  }

  // ===== All in One =====
  const SVG_AIO = () => `${GLOW}
  <g data-k="front">
    <ellipse cx="400" cy="462" rx="200" ry="10" fill="#000" opacity=".55"/>
    <path d="M372 388L360 448H440L428 388Z" fill="url(#rpMetal)" stroke="#4a5370"/>
    <rect x="290" y="444" width="220" height="12" rx="6" fill="url(#rpMetal)" stroke="#4a5370"/>
    <rect x="130" y="30" width="540" height="362" rx="18" fill="url(#rpMetal)" stroke="#4a5370" stroke-width="1.5"/>
    <rect x="142" y="42" width="516" height="300" rx="6" fill="#05070d"/>
    <g data-k="screen" opacity="0">
      <rect x="142" y="42" width="516" height="300" rx="6" fill="url(#rpScr)"/>
      <path d="M142 42h150L170 342h-28z" fill="#fff" opacity=".04"/>
      <g data-k="logo">${LOGO(400, 98, .85)}</g>
      ${checks(262, 66, 300, "PRUEBAS FINALES", ["Pantalla y cámara", "Disco SSD · 100 %", "Wi-Fi y audio", "Temperatura · 45 °C"], false)}
      <rect data-k="scan" x="142" y="42" width="516" height="4" fill="#60a5fa" opacity="0"/>
    </g>
    <circle cx="400" cy="36" r="2.5" fill="#0b0e14"/>
    <text x="400" y="373" text-anchor="middle" fill="#64748b" font-size="13" font-weight="800" ${F}>worktech</text>
    <circle data-k="led" cx="640" cy="368" r="2.5" fill="#22c55e" opacity="0"/>
    ${obs(pill(8, 70, "G", "Golpes") + pill(674, 104, "R", "Rayas") + pill(674, 236, "M", "Manchas") + ticket(4, 186, "0263"))}
  </g>
  <g data-k="in">
    <ellipse cx="400" cy="462" rx="200" ry="10" fill="#000" opacity=".55"/>
    <path d="M372 388L360 448H440L428 388Z" fill="#1c2130" stroke="#4a5370"/>
    <rect x="290" y="444" width="220" height="12" rx="6" fill="#1c2130" stroke="#4a5370"/>
    <rect x="130" y="30" width="540" height="362" rx="18" fill="#121620" stroke="#2c3242" stroke-width="2"/>
    <rect x="142" y="42" width="516" height="338" rx="10" fill="#1a1f2c"/>
    <rect x="384" y="42" width="32" height="44" fill="#d97706" opacity=".85"/>
    <rect x="160" y="196" width="118" height="140" rx="6" fill="#13171f" stroke="#2a3142"/>
    <circle cx="186" cy="226" r="12" fill="#1e3a8a" stroke="#0b0e14" stroke-width="2"/><circle cx="218" cy="224" r="9" fill="#1e3a8a" stroke="#0b0e14" stroke-width="2"/><circle cx="186" cy="262" r="9" fill="#1e3a8a" stroke="#0b0e14" stroke-width="2"/>
    <rect x="212" y="248" width="48" height="50" rx="4" fill="#c2a35a"/><path d="M216 ${[256, 264, 272, 280, 288].join("h40M216 ")}h40" stroke="#8a7440" stroke-width="2"/>
    <rect x="172" y="308" width="94" height="18" rx="3" fill="#4b5563"/><text x="219" y="321" text-anchor="middle" font-size="8" font-weight="800" fill="#cbd5e1" ${F}>FUENTE</text>
    <g data-k="hdd">
      <rect x="300" y="84" width="140" height="96" rx="6" fill="#9ca3af" stroke="#6b7280"/>
      <circle cx="350" cy="132" r="30" fill="#b6bcc6" stroke="#6b7280"/><circle cx="350" cy="132" r="5" fill="#6b7280"/><path d="M350 132l28-18" stroke="#4b5563" stroke-width="3" stroke-linecap="round"/>
      <rect x="390" y="96" width="40" height="52" rx="3" fill="#e5e7eb"/><text x="410" y="126" font-size="9" text-anchor="middle" fill="#334155" font-weight="800" ${F}>HDD</text>
      <rect data-k="hddBad" class="rp-blink" x="297" y="81" width="146" height="102" rx="8" fill="none" stroke="#ef4444" stroke-width="3" style="visibility:hidden"/>
    </g>
    <g data-k="ssd" opacity="0"><rect x="300" y="84" width="140" height="96" rx="6" fill="#0b1023" stroke="#3b6cff" stroke-width="2"/><rect x="314" y="100" width="40" height="64" rx="4" fill="#1f2738"/><text x="398" y="130" text-anchor="middle" font-size="18" font-weight="900" fill="#fff" ${F}>SSD</text><text x="398" y="150" text-anchor="middle" font-size="11" font-weight="800" fill="#93c5fd" ${F}>1 TB</text></g>
    <rect x="300" y="210" width="230" height="140" rx="8" fill="#0d4f46"/>
    <path d="M312 226h40v20M520 340h-50v-20M312 338h40v-24M450 222h60" stroke="#2dd4bf" stroke-width="2" fill="none" opacity=".4"/>
    ${smd(304, 214, 222, 132, 5, 36)}
    <rect x="360" y="246" width="50" height="50" rx="4" fill="#0b0e14"/>
    <rect data-k="chip" class="rp-chip" x="368" y="254" width="34" height="34" rx="4" fill="#3b4252"/>
    <circle data-k="pasteOld" cx="385" cy="271" r="12" fill="#8b929c"/>
    <circle data-k="pasteNew" cx="385" cy="271" r="13" fill="#e5e7eb" transform="translate(385 271) scale(.0001) translate(-385 -271)"/>
    <path d="M398 266C470 248 520 260 560 276" stroke="url(#rpCopper)" stroke-width="10" fill="none" stroke-linecap="round"/>
    <rect x="450" y="222" width="30" height="34" rx="3" fill="#1f2937"/><text x="465" y="242" text-anchor="middle" font-size="7" font-weight="800" fill="#94a3b8" ${F}>Wi-Fi</text>
    <path d="M458 222V122Q458 62 520 58H640" stroke="#0b0e14" stroke-width="2.5" fill="none"/><path d="M472 222V132Q472 80 520 78H600" stroke="#e5e7eb" stroke-width="2" fill="none"/>
    <circle cx="586" cy="282" r="44" fill="#0b0e14" stroke="#2c3242" stroke-width="3"/>${fan(586, 282, 40)}
    <rect x="632" y="238" width="18" height="90" rx="3" fill="#4b5563"/><path d="M632 ${[246, 254, 262, 270, 278, 286, 294, 302, 310, 318].join("h18M632 ")}h18" stroke="#1f2937" stroke-width="2"/>
    <g><rect x="440" y="300" width="80" height="18" rx="2" fill="#166534"/>${[446, 464, 482, 500].map(x => `<rect x="${x}" y="303" width="13" height="10" rx="1.5" fill="#0b0e14"/>`).join("")}</g>
    <g data-k="ram" opacity="0"><rect x="440" y="324" width="80" height="18" rx="2" fill="#2563eb"/>${[446, 464, 482, 500].map(x => `<rect x="${x}" y="327" width="13" height="10" rx="1.5" fill="#0b0e14"/>`).join("")}<text x="440" y="356" font-size="10" font-weight="800" fill="#93c5fd" ${F}>+8 GB</text></g>
    <rect x="160" y="350" width="118" height="22" rx="8" fill="#0b0e14"/><rect x="540" y="350" width="110" height="22" rx="8" fill="#0b0e14"/>
    <g fill="#334155">${Array.from({ length: 12 }, (_, i) => `<circle cx="${170 + i * 9}" cy="361" r="2"/><circle cx="${549 + i * 8.4}" cy="361" r="2"/>`).join("")}</g>
    <g>${dust([...scatter(16, 306, 216, 216, 126, 4), ...ring(14, 586, 282, 40), ...scatter(8, 166, 202, 104, 100, 6)])}</g>
    ${tag("fault", 150, 52, "Disco dañado", "#ef4444", 302, 98)}
    ${tag("fixed", 150, 52, "SSD instalado ✓", "#22c55e", 302, 98)}
    <g data-k="cover">
      <rect x="130" y="30" width="540" height="362" rx="18" fill="url(#rpCoverG)" stroke="#3a4256" stroke-width="2"/>
      <g stroke="#0b0e14" stroke-width="4" stroke-linecap="round"><path d="M290 64h220M290 78h220M290 92h220"/></g>
      <rect x="350" y="170" width="100" height="100" rx="8" fill="none" stroke="#3a4256" stroke-width="2"/>
      <text x="400" y="340" text-anchor="middle" fill="#4a5370" ${F} font-size="24" font-weight="800">worktech</text>
    </g>
    <g>${[[152, 52], [648, 52], [152, 370], [648, 370], [400, 44], [400, 378], [365, 185], [435, 185], [365, 255], [435, 255]].map(([x, y]) => screw(x, y)).join("")}</g>
    ${BRUSH}${SYRINGE}${DRIVER}
  </g>
  <g data-k="diag" opacity="0" ${F}>
    <rect x="4" y="110" width="122" height="160" rx="14" fill="#0b1023" stroke="#334155"/>
    <text x="16" y="134" font-size="9.5" font-weight="800" fill="#93c5fd" letter-spacing="1.2">SALUD DEL DISCO</text>
    <text data-k="health" x="16" y="178" font-size="32" font-weight="900" fill="#22c55e">100 %</text>
    <rect x="16" y="192" width="98" height="8" rx="4" fill="#1f2937"/><rect data-k="hbar" x="16" y="192" width="98" height="8" rx="4" fill="#22c55e"/>
    <text x="16" y="224" font-size="10.5" font-weight="700" fill="#cbd5e1">Sectores dañados</text>
    <text data-k="hnote" x="16" y="248" font-size="11" font-weight="800" fill="#94a3b8">Analizando…</text>
  </g>`;
  function aio(S, p) {
    const k = S.k, on = ease(seg(p, 0, .08));
    op(k.screen, on); op(k.led, on);
    scan(k.scan, p, 296);
    obsAnim(S, p);
    flip(S, p, sX, 400, 400);
    unscrew(S, p, .335, .375, .865, .90);
    const ck = ease(seg(p, .375, .40)) * (1 - ease(seg(p, .84, .865)));
    at(k.cover, `translate(${30 * ck} ${-460 * ck}) rotate(${-6 * ck} 400 210)`); op(k.cover, 1 - ck * .95);
    op(k.diag, seg(p, .405, .43) * (1 - seg(p, .56, .59)));
    const h = Math.round(lerp(100, 12, seg(p, .43, .47))), hc = h > 50 ? "#22c55e" : h > 25 ? "#f59e0b" : "#ef4444";
    k.health.textContent = h + " %"; k.health.setAttribute("fill", hc); k.hbar.setAttribute("width", Math.max(8, 98 * h / 100)); k.hbar.setAttribute("fill", hc);
    k.hnote.textContent = h > 12 ? "Analizando…" : "✗ Reemplazar disco"; k.hnote.setAttribute("fill", h > 12 ? "#94a3b8" : "#ef4444");
    vis(k.hddBad, p >= .46 && p < .71);
    op(k.fault, seg(p, .46, .48) * (1 - seg(p, .535, .555)));
    k.chip.classList.toggle("is-ok", p >= .69);
    dusting(S, p, .56, .62, k.brush);
    spin(S, p);
    paste(S, p, .615, 385, 271);
    const ho = ease(seg(p, .71, .74)); at(k.hdd, `translate(${-20 * ho} ${-280 * ho})`); op(k.hdd, clamp(1 - ho * 1.3));
    const si = ease(seg(p, .74, .77)); at(k.ssd, `translate(0 ${-280 * (1 - si)})`); op(k.ssd, si);
    const rm = ease(seg(p, .765, .80)); at(k.ram, `translate(${(1 - rm) * 300} 0)`); op(k.ram, rm);
    op(k.fixed, seg(p, .775, .79) * (1 - seg(p, .82, .838)));
    const fin = seg(p, .955, .975);
    op(k.logo, p > .935 ? 1 - fin : 1); op(k.checks, p > .935 ? fin : 0); checksAnim(S, p, .962);
  }

  // ===== Impresora =====
  const INK = ["#06b6d4", "#db2777", "#facc15", "#111827"];
  const bars = good => { let s = `<rect x="296" y="300" width="208" height="150" fill="#f8fafc"/><rect x="314" y="312" width="90" height="6" rx="3" fill="#94a3b8"/>`;
    INK.forEach((c, i) => { s += `<rect x="314" y="${326 + i * 20}" width="172" height="14" rx="2" fill="${c}"/>`; if (!good) [3, 7, 11].forEach(o => { s += `<rect x="314" y="${326 + i * 20 + o}" width="172" height="1.6" fill="#f8fafc"/>`; }); });
    if (good) s += `<rect x="314" y="408" width="172" height="12" rx="2" fill="url(#rpRainbow)"/><circle cx="476" cy="436" r="8" fill="#22c55e"/><path d="M472 436l3 3 5-6" stroke="#fff" stroke-width="2" fill="none"/>`;
    else s += `<rect x="314" y="408" width="120" height="5" rx="2.5" fill="#cbd5e1"/><rect x="314" y="418" width="150" height="5" rx="2.5" fill="#cbd5e1"/><path d="M320 432c20-6 40 6 60 0s40-6 60 0" stroke="#111827" stroke-opacity=".25" stroke-width="5" fill="none"/>`;
    return s; };
  const nozzle = good => { let s = ""; INK.forEach((c, j) => { for (let i = 0; i < 14; i++) { const miss = !good && ((i * 7 + j * 3) % 5 === 0); s += `<rect x="${22 + i * 8.6}" y="${196 + j * 24}" width="3" height="16" fill="${miss ? "#1f2937" : c === "#111827" ? "#e5e7eb" : c}"/>`; } }); return s; };
  const SVG_PRINTER = () => `${GLOW}
  <defs><linearGradient id="rpRainbow" x1="0" x2="1"><stop offset="0" stop-color="#06b6d4"/><stop offset=".35" stop-color="#3b6cff"/><stop offset=".65" stop-color="#db2777"/><stop offset="1" stop-color="#facc15"/></linearGradient></defs>
  <ellipse cx="400" cy="420" rx="300" ry="12" fill="#000" opacity=".55"/>
  <path d="M282 132L300 54H500L518 132Z" fill="#232a3a" stroke="#4a5370"/><rect x="316" y="62" width="168" height="70" fill="#e5e7eb"/><rect x="316" y="62" width="168" height="4" fill="#cbd5e1"/>
  <rect x="160" y="128" width="480" height="236" rx="18" fill="url(#rpMetal)" stroke="#4a5370" stroke-width="1.5"/>
  <g data-k="inner">
    <rect x="176" y="172" width="448" height="176" rx="8" fill="#0a0d14"/>
    <rect x="186" y="200" width="428" height="7" rx="3" fill="#9ca3af"/><path d="M186 218H614" stroke="#1f2937" stroke-width="3"/>
    <rect data-k="roller" x="196" y="276" width="408" height="18" rx="9" fill="#374151"/>
    <g clip-path="url(#rpRollC)"><g data-k="rstripes" stroke="#4b5563" stroke-width="3">${Array.from({ length: 19 }, (_, i) => `<path d="M${190 + i * 24} 276v18"/>`).join("")}</g></g>
    <rect x="216" y="300" width="368" height="10" rx="5" fill="#2b3442"/>
    <g data-k="pad"><rect x="186" y="316" width="110" height="24" rx="4" fill="#3b1d2a" data-k="padR"/><text x="241" y="331" text-anchor="middle" font-size="8" font-weight="800" fill="#94a3b8" ${F}>ALMOHADILLAS</text></g>
    <rect x="510" y="316" width="104" height="24" rx="4" fill="#0d4f46"/>${smd(514, 319, 96, 18, 7, 14)}
    <g data-k="carr">
      <rect x="-52" y="182" width="104" height="66" rx="8" fill="#1c2130" stroke="#475569" stroke-width="1.5"/>
      ${INK.map((c, i) => `<rect x="${-44 + i * 23}" y="190" width="19" height="30" rx="3" fill="${c === "#111827" ? "#e5e7eb" : c}" opacity=".9"/>`).join("")}
      <rect x="-46" y="246" width="92" height="7" rx="2" fill="#475569"/>
      <rect data-k="headBad" class="rp-blink" x="-49" y="243" width="98" height="13" rx="3" fill="none" stroke="#ef4444" stroke-width="2.5" style="visibility:hidden"/>
      <g data-k="drops" opacity="0">${INK.map((c, i) => `<circle cx="${-30 + i * 20}" cy="${264 + (i % 2) * 8}" r="3" fill="${c === "#111827" ? "#94a3b8" : c}"/>`).join("")}</g>
    </g>
    <g>${dust([...scatter(22, 186, 180, 424, 150, 3)])}</g>
  </g>
  <g data-k="fpanel">
    <rect x="168" y="166" width="464" height="188" rx="12" fill="url(#rpCoverG)" stroke="#3a4256" stroke-width="1.5"/>
    <rect x="186" y="186" width="122" height="40" rx="8" fill="#0b0e14"/><rect x="194" y="194" width="66" height="24" rx="3" fill="#0b1023"/>
    <text data-k="lcd" x="227" y="210" text-anchor="middle" font-size="10" font-weight="800" fill="#334155" ${F}>—</text>
    <circle data-k="power" cx="286" cy="206" r="8" fill="#0b0e14" stroke="#334155" stroke-width="2"/>
    <rect x="270" y="292" width="260" height="8" rx="4" fill="#05070d"/>
    <text x="614" y="210" text-anchor="end" fill="#4a5370" font-size="16" font-weight="800" ${F}>worktech</text>
  </g>
  <g data-k="lid"><rect x="152" y="116" width="496" height="44" rx="12" fill="#2b3246" stroke="#4a5370" stroke-width="1.5"/><rect x="170" y="126" width="460" height="6" rx="3" fill="#1c2130"/></g>
  <path d="M262 356H538L566 378H234Z" fill="#232a3a" stroke="#4a5370"/>
  <g clip-path="url(#rpPaperC)"><g data-k="paper" transform="translate(0 -150)"><g data-k="printBad">${bars(false)}</g><g data-k="printGood" opacity="0">${bars(true)}</g></g></g>
  <g data-k="tanks"><rect x="640" y="196" width="72" height="156" rx="10" fill="#1c2130" stroke="#475569"/>${INK.map((c, i) => `<rect x="${648 + i * 15.5}" y="208" width="11" height="128" rx="3" fill="#3b4456"/><rect data-tank="${i}" x="${648 + i * 15.5}" y="${208 + 128 * .8}" width="11" height="${128 * .2}" rx="3" fill="${c}"/>`).join("")}<text x="676" y="347" text-anchor="middle" font-size="7.5" font-weight="800" fill="#64748b" ${F}>TINTA</text></g>
  <g>${[[178, 176], [622, 176], [178, 344], [622, 344], [170, 138], [630, 138]].map(([x, y]) => screw(x, y)).join("")}</g>
  ${obs(pill(20, 60, "S", "Suciedad") + pill(560, 40, "R", "Rayas") + ticket(10, 250, "0272"))}
  ${tag("fault", 466, 92, "Cabezal obstruido", "#ef4444", 420, 250)}
  ${tag("fixed", 466, 92, "Cabezal limpio ✓", "#22c55e", 420, 250)}
  ${tag("roll", 466, 92, "Rodillos nuevos ✓", "#22c55e", 540, 285)}
  <g data-k="noz" opacity="0" ${F}>
    <rect x="8" y="150" width="144" height="190" rx="14" fill="#0b1023" stroke="#334155"/>
    <text x="20" y="174" font-size="8.5" font-weight="800" fill="#93c5fd" letter-spacing="1">PATRÓN DE INYECTORES</text>
    <g data-k="nozBad">${nozzle(false)}</g><g data-k="nozGood" opacity="0">${nozzle(true)}</g>
    <text data-k="nozT" x="20" y="316" font-size="11" font-weight="800" fill="#ef4444">✗ Inyectores tapados</text>
  </g>
  <g data-k="ctr" opacity="0" ${F}>
    <rect x="8" y="150" width="144" height="150" rx="14" fill="#0b1023" stroke="#334155"/>
    <text x="20" y="174" font-size="8.5" font-weight="800" fill="#93c5fd" letter-spacing="1">CONTADOR DE TINTA</text>
    <text x="20" y="188" font-size="8.5" font-weight="800" fill="#93c5fd" letter-spacing="1">RESIDUAL</text>
    <text data-k="ctrv" x="20" y="236" font-size="34" font-weight="900" fill="#ef4444">100 %</text>
    <rect x="20" y="252" width="120" height="8" rx="4" fill="#1f2937"/><rect data-k="ctrb" x="20" y="252" width="120" height="8" rx="4" fill="#ef4444"/>
    <text data-k="ctrt" x="20" y="284" font-size="11" font-weight="800" fill="#ef4444">Saturado</text>
  </g>
  ${checks(6, 130, 150, "PRUEBA FINAL", ["Inyectores", "Papel", "Colores", "Wi-Fi y USB"])}
  ${BRUSH}${DRIVER}`;
  function printer(S, p) {
    const k = S.k, on = p > .04;
    k.power.setAttribute("stroke", on ? "#22c55e" : "#334155"); k.power.setAttribute("fill", on ? "#14532d" : "#0b0e14");
    k.lcd.textContent = !on ? "—" : p < .45 ? "Listo" : p < .62 ? "Limpieza" : "Listo"; k.lcd.setAttribute("fill", on ? "#93c5fd" : "#334155");
    const pb = ease(seg(p, .11, .17)), ph = seg(p, .225, .245), pg = ease(seg(p, .935, .97));
    at(k.paper, `translate(0 ${p < .5 ? -150 * (1 - pb) : -150 * (1 - pg)})`); op(k.paper, p < .5 ? 1 - ph : 1);
    op(k.printBad, p < .5 ? 1 : 0); op(k.printGood, p < .5 ? 0 : 1);
    obsAnim(S, p, .14, .23);
    unscrew(S, p, .26, .30, .885, .925);
    const ld = ease(seg(p, .30, .34)) * (1 - ease(seg(p, .865, .885)));
    at(k.lid, `translate(0 ${-96 * ld})`); op(k.lid, 1 - .55 * ld);
    const fp = ease(seg(p, .335, .38)) * (1 - ease(seg(p, .84, .865)));
    at(k.fpanel, `translate(0 ${190 * fp})`); op(k.fpanel, 1 - fp);
    let cx = 520; const sw = seg(p, .56, .68);
    if (p > .40) cx = lerp(520, 400, ease(seg(p, .40, .44)));
    if (sw > 0 && sw < 1) cx = 400 + Math.sin(sw * Math.PI * 4) * 165;
    if (p > .80) cx = lerp(400, 520, ease(seg(p, .80, .84)));
    at(k.carr, `translate(${cx.toFixed(1)} 0)`);
    vis(k.headBad, p >= .45 && p < .60);
    op(k.drops, sw > 0 && sw < 1 ? 1 : 0); at(k.drops, `translate(0 ${(p * 5000) % 14})`);
    at(k.rstripes, `translate(${(p * 4000) % 24} 0)`);
    op(k.noz, seg(p, .41, .44) * (1 - seg(p, .665, .69)));
    const good = p >= .62; op(k.nozBad, good ? 0 : 1); op(k.nozGood, good ? 1 : 0);
    k.nozT.textContent = good ? "✓ Patrón completo" : "✗ Inyectores tapados"; k.nozT.setAttribute("fill", good ? "#22c55e" : "#ef4444");
    op(k.fault, seg(p, .46, .48) * (1 - seg(p, .535, .555)));
    op(k.fixed, seg(p, .62, .635) * (1 - seg(p, .665, .68)));
    dusting(S, p, .565, .625, k.brush);
    const pd = seg(p, .64, .69), px = pd < .5 ? ease(pd * 2) : 1 - ease((pd - .5) * 2);
    at(k.pad, `translate(${-240 * px} 0)`); op(k.pad, 1 - px); k.padR.setAttribute("fill", pd >= .5 ? "#e5e7eb" : "#3b1d2a");
    op(k.ctr, seg(p, .71, .73) * (1 - seg(p, .80, .82)));
    const cv = Math.round(100 * (1 - seg(p, .735, .765))), cc = cv > 0 ? "#ef4444" : "#22c55e";
    k.ctrv.textContent = cv + " %"; k.ctrv.setAttribute("fill", cc); k.ctrb.setAttribute("width", Math.max(8, 1.2 * cv)); k.ctrb.setAttribute("fill", cc);
    k.ctrt.textContent = cv > 0 ? "Saturado" : "✓ Reseteado"; k.ctrt.setAttribute("fill", cc);
    S.tanks.forEach((t, i) => { const lv = lerp(.2 - i * .03, .94, ease(seg(p, .745 + i * .012, .79 + i * .012))); t.setAttribute("y", (208 + 128 * (1 - lv)).toFixed(1)); t.setAttribute("height", (128 * lv).toFixed(1)); });
    k.roller.setAttribute("fill", p > .785 ? "#111827" : "#374151");
    op(k.roll, seg(p, .785, .80) * (1 - seg(p, .825, .84)));
    op(k.checks, seg(p, .95, .965)); checksAnim(S, p, .958);
  }

  // ===== Motor común =====
  const at = (el, t) => el && el.setAttribute("transform", t);
  const op = (el, o) => el && el.setAttribute("opacity", +(+o).toFixed(3));
  const vis = (el, on) => el && (el.style.visibility = on ? "visible" : "hidden");
  const sY = (el, s, c) => at(el, `translate(0 ${c}) scale(1 ${Math.max(s, .0001)}) translate(0 ${-c})`);
  const sX = (el, s, c) => at(el, `translate(${c} 0) scale(${Math.max(s, .0001)} 1) translate(${-c} 0)`);
  const sc = (el, s, x, y) => at(el, `translate(${x} ${y}) scale(${Math.max(s, .0001)}) translate(${-x} ${-y})`);
  const scan = (el, p, h) => { const s = seg(p, .11, .22); at(el, `translate(0 ${(h * s).toFixed(1)})`); op(el, s > 0 && s < 1 ? .9 : 0); };
  const obsAnim = (S, p, a = .12, h = .23) => S.obs.forEach((o, i) => op(o, seg(p, a + i * .02, a + .02 + i * .02) * (1 - seg(p, h, h + .03))));
  const checksAnim = (S, p, a) => S.chks.forEach((c, i) => op(c, seg(p, a + i * .005, a + .005 + i * .005)));
  const spin = (S, p) => S.fans.forEach(g => at(g, `rotate(${((p * 2600) % 360).toFixed(1)} ${g.dataset.fan})`));
  function flip(S, p, f, cF, cI) {
    const k = S.k, out = ease(seg(p, .24, .29)), inn = ease(seg(p, .29, .34)), b1 = ease(seg(p, .90, .935)), b2 = ease(seg(p, .935, .97));
    f(k.front, p < .5 ? 1 - out : b2, cF); f(k.in, p < .5 ? inn : 1 - b1, cI);
    vis(k.front, p <= .29 || p >= .935); vis(k.in, p > .29 && p < .935);
  }
  function unscrew(S, p, a, b, ra, rb) {
    const n = S.screws.length; if (!n) return;
    const o = seg(p, a, b) * n, r = seg(p, ra, rb) * n;
    S.screws.forEach((g, i) => { const t = ease(clamp(o - i) * (1 - clamp(r - (n - 1 - i)))); at(g, `translate(${(g._d[0] * 60 * t).toFixed(1)} ${(g._d[1] * 60 * t - 46 * t).toFixed(1)})`); op(g, 1 - t); });
    const d = S.k.driver; if (!d) return;
    let idx = -1, f = 0;
    if (o > 0 && o < n) { idx = Math.floor(o); f = o - idx; } else if (r > 0 && r < n) { idx = n - 1 - Math.floor(r); f = r - Math.floor(r); }
    if (idx < 0) return op(d, 0);
    const [x, y] = S.screws[idx]._p; op(d, 1);
    at(d, `translate(${x} ${(y - 5 * Math.sin(f * Math.PI)).toFixed(1)}) rotate(${(f * 50).toFixed(1)})`);
  }
  function dusting(S, p, a, b, tool) {
    if (!S.dust.length) return;
    const d = seg(p, a, b), x = lerp(S.dx0 - 10, S.dx1 + 100, d);
    S.dust.forEach(c => { const t = ease(clamp((x - c._x) / 90)); at(c, `translate(${(c._v[0] * 130 * t).toFixed(1)} ${(c._v[1] * 110 * t).toFixed(1)})`); op(c, 1 - t); });
    if (tool) { at(tool, `translate(${(x - 45).toFixed(1)} ${(S.dym + Math.sin(d * Math.PI * 7) * S.dyr).toFixed(1)})`); op(tool, seg(p, a, a + .008) * (1 - seg(p, b - .008, b))); }
  }
  function paste(S, p, a, x, y, z = 1) {
    const k = S.k, po = 1 - seg(p, a, a + .02 * z), sg = ease(seg(p, a + .015 * z, a + .035 * z)) * (1 - ease(seg(p, a + .07 * z, a + .085 * z))), pn = ease(seg(p, a + .03 * z, a + .065 * z));
    sc(k.pasteOld, po, x, y); sc(k.pasteNew, pn, x, y);
    at(k.syringe, `translate(${x + 8} ${(y - 12 - 120 * (1 - sg)).toFixed(1)})`); op(k.syringe, sg);
  }

  const L7 = (...a) => ["Inicio", ...a];
  const DEV = {
    laptop: { who: "tu laptop.", aria: "Animación: una laptop se abre, se revisa, se limpia, se mejora y se vuelve a armar", svg: SVG_LAPTOP, render: laptop, cta: "Reparar mi laptop", msg: "quiero reparar mi laptop",
      labels: L7("Inspección", "Desarmado", "Diagnóstico", "Mantenimiento", "Mejoras", "Pruebas"),
      caps: [["Inspección al recibir.", "Registramos el estado físico, los accesorios y el número de serie. Te entregamos tu ticket."], ["La abrimos pieza por pieza.", "Retiramos cada tornillo y la tapa con herramientas de precisión, sin forzar nada."], ["Encontramos la falla.", "Medimos la placa con multímetro hasta llegar al componente exacto. Te explicamos qué pasa antes de reparar."], ["Mantenimiento profundo.", "Reparamos, retiramos el polvo, limpiamos el ventilador y ponemos pasta térmica nueva."], ["Mejoras y repuestos.", "Más memoria RAM, un SSD veloz o una batería nueva si tu equipo lo necesita."], ["Armado y pruebas.", "Lo cerramos y probamos temperatura, batería, teclado y pantalla antes de entregártelo."]] },
    pc: { who: "tu PC de escritorio.", aria: "Animación: una PC de escritorio se abre, se prueba la fuente, se limpia, se mejora y se somete a prueba de estrés", svg: SVG_PC, render: pc, cta: "Reparar mi PC", msg: "quiero reparar mi PC de escritorio",
      labels: L7("Inspección", "Apertura", "Diagnóstico", "Limpieza", "Mejoras", "Estrés"),
      caps: [["Inspección al recibir.", "Encendemos el equipo y registramos su estado, accesorios y número de serie. Te damos tu ticket."], ["Abrimos el gabinete.", "Retiramos los tornillos y la tapa lateral para trabajar con todo a la vista."], ["Probamos cada componente.", "Medimos la fuente, la placa y la memoria hasta encontrar la pieza que falla."], ["Limpieza y orden.", "Cambiamos lo dañado, sacamos el polvo, renovamos la pasta térmica y ordenamos los cables."], ["Mejoras a tu medida.", "Más RAM, un SSD NVMe o una tarjeta de video para juegos, diseño o trabajo."], ["Prueba de estrés.", "Lo cerramos y lo exigimos al máximo: temperaturas, estabilidad y rendimiento."]] },
    aio: { who: "tu All in One.", aria: "Animación: una computadora All in One se gira, se abre, se cambia el disco por un SSD y se prueba", svg: SVG_AIO, render: aio, cta: "Reparar mi All in One", msg: "quiero reparar mi All in One",
      labels: L7("Inspección", "Apertura", "Diagnóstico", "Limpieza", "SSD y RAM", "Pruebas"),
      caps: [["Inspección al recibir.", "Revisamos pantalla, carcasa, puertos y accesorios. Todo queda en tu hoja de recepción."], ["La abrimos con cuidado.", "Giramos el equipo, retiramos los tornillos y la tapa trasera sin dañar la pantalla."], ["Diagnóstico completo.", "Revisamos disco, memoria, fuente y placa. Te decimos qué falla antes de reparar."], ["Limpieza interna.", "Quitamos el polvo del ventilador, limpiamos la placa y cambiamos la pasta térmica."], ["Disco SSD y más RAM.", "Cambiamos el disco lento o dañado por un SSD y ampliamos la memoria."], ["Armado y pruebas.", "Probamos pantalla, cámara, audio, Wi-Fi y temperatura antes de entregártelo."]] },
    printer: { who: "tu impresora.", aria: "Animación: una impresora imprime con fallas, se desarma, se limpia el cabezal, se recarga tinta e imprime perfecto", svg: SVG_PRINTER, render: printer, cta: "Reparar mi impresora", msg: "quiero reparar mi impresora",
      labels: L7("Hoja de prueba", "Desarmado", "Diagnóstico", "Cabezal", "Repuestos", "Impresión"),
      caps: [["Hoja de prueba.", "Imprimimos una prueba para ver la falla y registramos el estado de tu impresora."], ["La desarmamos.", "Retiramos tornillos, escáner y carcasa para llegar al mecanismo."], ["Diagnóstico.", "Revisamos el patrón de inyectores, el contador de tinta residual y la alimentación de papel."], ["Limpieza del cabezal.", "Destapamos inyectores, limpiamos rodillos y cambiamos las almohadillas saturadas."], ["Repuestos y tinta.", "Reseteamos el contador, cambiamos rodillos gastados y recargamos tinta."], ["Impresión perfecta.", "La armamos y comprobamos colores, alimentación de papel y conexión."]] }
  };
  const ORDER = ["laptop", "pc", "aio", "printer"];
  const box = $("rpScenes");
  box.innerHTML = DEFS + ORDER.map(id => `<svg class="rp__svg" data-scene="${id}" viewBox="0 0 800 500" role="img" aria-label="${DEV[id].aria}">${DEV[id].svg()}</svg>`).join("");
  ORDER.forEach(id => {
    const el = box.querySelector(`[data-scene="${id}"]`), S = { el, k: {} };
    el.querySelectorAll("[data-k]").forEach(n => { S.k[n.dataset.k] = n; });
    S.screws = [...el.querySelectorAll("[data-screw]")].map(g => { const [x, y] = g.dataset.screw.split(",").map(Number); g._p = [x, y]; g._d = [(x - 400) / 250, (y - 250) / 200]; return g; });
    S.fans = [...el.querySelectorAll("[data-fan]")];
    S.dust = [...el.querySelectorAll("[data-dust]")].map(c => { c._v = c.dataset.dust.split(",").map(Number); c._x = +c.getAttribute("cx"); c._y = +c.getAttribute("cy"); return c; });
    if (S.dust.length) { const xs = S.dust.map(c => c._x), ys = S.dust.map(c => c._y); S.dx0 = Math.min(...xs); S.dx1 = Math.max(...xs); const y0 = Math.min(...ys), y1 = Math.max(...ys); S.dym = (y0 + y1) / 2; S.dyr = (y1 - y0) / 2; }
    S.obs = [...el.querySelectorAll("[data-ob]")]; S.chks = [...el.querySelectorAll("[data-chk]")]; S.cells = [...el.querySelectorAll("[data-cell]")];
    S.rgb = [...el.querySelectorAll("[data-rgb]")]; S.tanks = [...el.querySelectorAll("[data-tank]")];
    DEV[id].S = S;
  });

  const capsBox = $("rpCaps"), dots = [...$("rpDots").children], tabs = [...sec.querySelectorAll(".rp__tab")];
  let dev = "", caps = [], cur = -1, raf = 0;
  function buildCaps(d) {
    capsBox.innerHTML = `<div class="rp__cap" data-cap="0"><p class="rp__kicker">Servicio técnico Worktech</p><h2 id="rpT">Así reparamos <span>${d.who}</span></h2><p>Desliza para ver, paso a paso, lo que hacemos con tu equipo.</p></div>` +
      d.caps.map(([t, x], i) => `<div class="rp__cap" data-cap="${i + 1}"><span class="rp__n">0${i + 1}</span><h3>${t}</h3><p>${x}</p>${i === 5 ? `<div class="rp__cta"><a class="btn btn--accent" href="${RW}${encodeURIComponent("Hola Worktech, " + d.msg)}" target="_blank" rel="noopener">${d.cta}</a><a class="btn rp__ghost" href="#recepcion">Cómo trabajamos</a></div>` : ""}</div>`).join("");
    caps = [...capsBox.children];
  }
  function setDev(id, jump) {
    if (!DEV[id] || id === dev) return;
    dev = id;
    tabs.forEach(t => { const on = t.dataset.dev === id; t.classList.toggle("is-on", on); t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
    ORDER.forEach(o => DEV[o].S.el.classList.toggle("is-on", o === id));
    buildCaps(DEV[id]); void capsBox.offsetWidth; cur = -1; render(true);
    const r = sec.getBoundingClientRect();
    if (jump && r.top > 2) scrollTo({ top: scrollY + r.top, behavior: "smooth" });
  }
  function render(force) {
    raf = 0;
    const r = sec.getBoundingClientRect();
    if (force !== true && (r.bottom < -40 || r.top > innerHeight + 40)) return;
    const p = clamp(-r.top / ((sec.offsetHeight - innerHeight) || 1)), d = DEV[dev];
    d.render(d.S, p);
    let k = 0; CH.forEach((c, i) => { if (p >= c) k = i; });
    if (k !== cur) {
      cur = k;
      caps.forEach((c, i) => c.classList.toggle("is-on", i === k));
      dots.forEach((dd, i) => { dd.classList.toggle("is-on", i === k - 1); dd.classList.toggle("is-done", i < k - 1); });
      $("rpStep").textContent = `0${k} / 06`; $("rpLabel").textContent = d.labels[k];
    }
    $("rpBar").style.transform = `scaleX(${p.toFixed(4)})`;
  }
  tabs.forEach(t => t.addEventListener("click", () => setDev(t.dataset.dev, true)));
  sec.querySelector(".rp__tabs").addEventListener("keydown", e => {
    const i = ORDER.indexOf(dev), n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!n) return;
    e.preventDefault(); const id = ORDER[(i + n + ORDER.length) % ORDER.length]; setDev(id, false); tabs[ORDER.indexOf(id)].focus();
  });
  document.querySelectorAll("[data-rp-dev]").forEach(a => a.addEventListener("click", () => setDev(a.dataset.rpDev, false)));
  const req = () => { if (!raf) raf = requestAnimationFrame(render); };
  addEventListener("scroll", req, { passive: true }); addEventListener("resize", req);
  if (typeof paintIcons === "function") paintIcons(sec);
  setDev("laptop", false);
})();

// ---------- Servicio a domicilio y Soporte IT para empresas: formularios a WhatsApp ----------
(function domBiz() {
  const go = msg => window.open(WA + esc(msg), "_blank", "noopener");
  const check = (f, names) => {
    const bad = names.filter(n => !f[n].value.trim());
    f.querySelectorAll("input, select").forEach(i => i.classList.toggle("is-err", bad.includes(i.name)));
    if (bad.length) f[bad[0]].focus();
    return !bad.length;
  };
  const dom = document.getElementById("domForm");
  if (dom) {
    dom.addEventListener("submit", e => {
      e.preventDefault(); if (!check(dom, ["nombre", "zona", "detalle"])) return;
      const v = n => dom[n].value.trim();
      go(["Hola Worktech 👋, quiero agendar un *servicio a domicilio*:", `*Nombre:* ${v("nombre")}`, `*Zona / dirección:* ${v("zona")}`, `*Equipo:* ${v("equipo")}`, `*¿Cuándo?:* ${v("cuando")}`, `*Necesito:* ${v("detalle")}`].join("\n"));
    });
    dom.addEventListener("input", e => e.target.classList.remove("is-err"));
  }
  const biz = document.getElementById("bizForm");
  if (biz) {
    biz.addEventListener("submit", e => {
      e.preventDefault(); if (!check(biz, ["empresa", "nombre"])) return;
      const v = n => biz[n].value.trim(), nec = [...biz.querySelectorAll("[name=nec]:checked")].map(i => i.value);
      go(["Hola Worktech 👋, quiero una propuesta de *soporte IT para empresa*:", `*Empresa:* ${v("empresa")}`, `*Contacto:* ${v("nombre")}`, `*Cantidad de equipos:* ${v("equipos")}`, `*Necesitamos:* ${nec.length ? nec.join(", ") : "Por definir"}`].join("\n"));
    });
    biz.addEventListener("input", e => e.target.classList.remove("is-err"));
  }
  // calendario del panel de ejemplo (mes actual, visita marcada)
  const days = document.querySelector("#empresas .b-days");
  if (days) {
    const NS = "http://www.w3.org/2000/svg", now = new Date(), first = (new Date(now.getFullYear(), now.getMonth(), 1).getDay() + 6) % 7, total = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const visit = Math.min(total, now.getDate() + 3);
    let s = ["L", "M", "M", "J", "V", "S", "D"].map((d, i) => `<text class="is-wd" x="${12 + i * 20}" y="15">${d}</text>`).join("");
    for (let d = 1; d <= total; d++) {
      const c = (first + d - 1) % 7, r = Math.floor((first + d - 1) / 7), x = 12 + c * 20, y = 30 + r * 15.5;
      if (d === visit) s += `<rect x="${x - 8}" y="${y - 10.5}" width="16" height="14" rx="5"/>`;
      s += `<text x="${x}" y="${y}"${d === visit ? ' class="is-h"' : ""}>${d}</text>`;
    }
    days.innerHTML = s;
  }
})();

// ---------- Video de presentación: escenas animadas + música original (Web Audio) ----------
(function promo() {
  const root = document.getElementById("promo"); if (!root) return;
  // Escenas cinematográficas: palabra gigante de fondo + ilustración animada + subtítulo
  const CUBE = `<svg class="pv-cube" viewBox="0 0 120 120" aria-hidden="true">
    <polygon class="f1" fill="#a7a2f3" points="54,22 92.1,44 54,66 15.9,44"/><polygon class="f2" fill="#4f46e5" points="15.9,44 54,66 54,110 15.9,88"/><polygon class="f3" fill="#241f67" points="54,66 92.1,44 92.1,88 54,110"/>
    <g class="f4"><polygon fill="#ffc21a" points="99,11 111.12,18 99,25 86.88,18"/><polygon fill="#cc9b15" points="86.88,18 99,25 99,39 86.88,32"/><polygon fill="#997410" points="99,25 111.12,18 111.12,32 99,39"/></g></svg>`;
  const keys = [...Array(4)].map((_, r) => [...Array(12 - (r === 3 ? 0 : 0))].map((_, c) => `<rect x="${92 + c * 18.5 + r * 3}" y="${178 + r * 12}" width="15" height="9" rx="1.6"/>`).join("")).join("");
  const LAPTOP = `<svg class="pv-lap" viewBox="0 0 400 260" aria-hidden="true">
    <defs><linearGradient id="pvScr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a4bd6"/><stop offset="1" stop-color="#0b1440"/></linearGradient>
      <radialGradient id="pvGlow"><stop offset="0" stop-color="#3b5bff" stop-opacity=".55"/><stop offset="1" stop-color="#3b5bff" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="200" cy="140" rx="190" ry="120" fill="url(#pvGlow)" class="pv-lap-glow"/>
    <g class="pv-lid"><rect x="80" y="20" width="240" height="150" rx="10" fill="#2b3550" stroke="#4b5878"/><rect x="90" y="30" width="220" height="130" rx="4" fill="url(#pvScr)"/>
      <path d="M150 30 L200 30 L140 160 L90 160Z" fill="#fff" opacity=".05"/><circle cx="200" cy="25" r="1.8" fill="#0b0f1c"/>
      <g class="pv-lap-logo"><g transform="translate(184 62) scale(.28)">${CUBE.replace(/<\/?svg[^>]*>/g, "")}</g><text x="200" y="118" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="22" fill="#fff" letter-spacing="-1">worktech</text></g>
      <rect class="pv-scan" x="90" y="30" width="220" height="3" fill="#7fb0ff"/></g>
    <path d="M60 172 H340 L372 214 H28 Z" fill="#3a4563" stroke="#56628a"/><g fill="#0f1424">${keys}</g>
    <rect x="166" y="230" width="68" height="0" fill="#0f1424"/><path d="M28 214 H372 V222 Q372 226 368 226 H32 Q28 226 28 222Z" fill="#283048"/><circle cx="340" cy="220" r="2" fill="#3ddc97" class="pv-led"/></svg>`;
  const plate = (cls, y, fill, inner = "", label = "", dy = 0, side = "l") => `<g class="pv-ex ${cls}" style="--dy:${dy}px">
      <path d="M110 ${y} L290 ${y} L340 ${y + 34} L160 ${y + 34} Z" fill="${fill}" stroke="rgba(255,255,255,.25)"/>${inner}
      ${label ? `<g class="pv-ex-lbl pv-ex-lbl--${side}"><path d="M${side === "l" ? 120 : 330} ${y + 17} H${side === "l" ? 62 : 372}" stroke="#7fb0ff" stroke-width="1.2" stroke-dasharray="3 3"/><circle cx="${side === "l" ? 62 : 372}" cy="${y + 17}" r="3" fill="#7fb0ff"/>
        <text x="${side === "l" ? 56 : 378}" y="${y + 21}" text-anchor="${side === "l" ? "end" : "start"}" font-family="Inter,sans-serif" font-weight="700" font-size="12" fill="#dce6f5">${label}</text></g>` : ""}</g>`;
  const EXPLODE = `<svg class="pv-explode" viewBox="0 0 440 300" aria-hidden="true">
    ${plate("e1", 196, "#283048", "", "Carcasa", 70, "l")}
    ${plate("e2", 196, "#1b3fae", `<rect x="190" y="204" width="34" height="18" rx="2" fill="#0b1440"/><g fill="#ffc21a"><rect x="236" y="206" width="22" height="6" rx="1"/><rect x="236" y="215" width="22" height="6" rx="1"/></g><circle cx="290" cy="216" r="10" fill="none" stroke="#9fb6ff" stroke-width="2" stroke-dasharray="3 2" class="pv-fan"/>`, "Placa", 20, "r")}
    ${plate("e3", 196, "rgba(61,220,151,.25)", `<rect x="170" y="206" width="70" height="12" rx="2" fill="#3ddc97" opacity=".85"/>`, "Batería", -30, "l")}
    ${plate("e4", 196, "#3a4563", `<g fill="#0f1424">${[...Array(10)].map((_, c) => `<rect x="${150 + c * 15}" y="${203 + (c % 2)}" width="11" height="7" rx="1"/><rect x="${156 + c * 15}" y="${213}" width="11" height="7" rx="1"/>`).join("")}</g>`, "Teclado", -80, "r")}
    <g class="pv-ex-tag"><rect x="150" y="8" width="140" height="28" rx="14" fill="#3ddc97"/><text x="220" y="27" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="13" fill="#05210f">✓ Diagnóstico</text></g></svg>`;
  const ROUTE = `<svg class="pv-map" viewBox="0 0 440 260" aria-hidden="true">
    <g class="pv-grid">${[...Array(9)].map((_, i) => `<path d="M${i * 55} 0 V260"/>`).join("")}${[...Array(6)].map((_, i) => `<path d="M0 ${i * 52} H440"/>`).join("")}</g>
    <path class="pv-road" d="M40 210 C120 210 120 120 200 120 S300 60 400 60"/><path class="pv-road pv-road--b" d="M200 120 C250 160 300 200 380 200"/>
    <path class="pv-route-l" d="M40 210 C120 210 120 120 200 120 S300 60 400 60" pathLength="100"/><path class="pv-route-l pv-route-l--b" d="M200 120 C250 160 300 200 380 200" pathLength="100"/>
    <g class="pv-pin pv-pin--a"><path d="M40 210 c-14 -14 -14 -34 0 -34 s14 20 0 34z" fill="#3b82f6"/><circle cx="40" cy="190" r="5" fill="#fff"/><text x="40" y="236" text-anchor="middle" class="pv-pin-t">Worktech</text></g>
    <g class="pv-pin pv-pin--b"><rect x="378" y="30" width="44" height="30" rx="4" fill="#dce6f5"/><path d="M372 32 L400 12 L428 32" fill="#2343c4"/><rect x="394" y="44" width="12" height="16" fill="#2343c4"/><text x="400" y="80" text-anchor="middle" class="pv-pin-t">Tu casa</text></g>
    <g class="pv-pin pv-pin--c">${[0, 1, 2].map(i => `<rect x="${360 + i * 14}" y="${170 - i * 10}" width="12" height="${30 + i * 10}" rx="1.5" fill="${["#9fb6ff", "#2343c4", "#dce6f5"][i]}"/>`).join("")}<text x="380" y="224" text-anchor="middle" class="pv-pin-t">Tu empresa</text></g>
    <circle class="pv-van" r="7" fill="#3ddc97"><animateMotion dur="3s" repeatCount="indefinite" path="M40 210 C120 210 120 120 200 120 S300 60 400 60"/></circle></svg>`;
  const CODE = `<svg class="pv-code" viewBox="0 0 440 260" aria-hidden="true">
    <rect x="10" y="20" width="250" height="200" rx="12" fill="#0d1430" stroke="#2b3a7a"/><rect x="10" y="20" width="250" height="26" rx="12" fill="#16205a"/><circle cx="28" cy="33" r="4" fill="#ff6b6b"/><circle cx="42" cy="33" r="4" fill="#ffc84a"/><circle cx="56" cy="33" r="4" fill="#3ddc97"/>
    ${[[0, 90, "#8fb0ff"], [16, 140, "#dce6f5"], [16, 70, "#ffc84a"], [32, 120, "#3ddc97"], [16, 150, "#dce6f5"], [0, 60, "#8fb0ff"], [16, 110, "#3ddc97"], [0, 40, "#8fb0ff"]].map(([x, w, c], i) => `<rect class="pv-type" x="${30 + x}" y="${62 + i * 18}" width="${w}" height="7" rx="3.5" fill="${c}" style="--d:${(.3 + i * .22).toFixed(2)}s"/>`).join("")}
    <g class="pv-dash"><rect x="230" y="70" width="200" height="150" rx="14" fill="#fff"/><rect x="230" y="70" width="200" height="26" rx="14" fill="#2343c4"/><text x="246" y="88" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#fff">Ventas del mes</text>
      ${[40, 62, 50, 80, 70, 96].map((h, i) => `<rect class="pv-col" x="${248 + i * 28}" y="${206 - h}" width="18" height="${h}" rx="3" fill="${i % 2 ? "#2343c4" : "#9fb6ff"}" style="--d:${(1.4 + i * .1).toFixed(2)}s"/>`).join("")}</g>
    <g class="pv-sprint"><circle cx="400" cy="40" r="26" fill="#05070d" stroke="#3ddc97" stroke-width="3" stroke-dasharray="8 6"/><text x="400" y="45" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="12" fill="#3ddc97">Sprint</text></g></svg>`;
  const TOWER = `<svg class="pv-tower" viewBox="0 0 440 260" aria-hidden="true">
    <rect x="130" y="10" width="180" height="240" rx="14" fill="#141a2e" stroke="#3a4563" stroke-width="2"/><rect x="146" y="26" width="148" height="208" rx="8" fill="#0a0e1a" stroke="#26304c"/>
    <g class="pv-pc pv-pc--mb"><rect x="160" y="40" width="96" height="120" rx="4" fill="#1b3fae"/><rect x="190" y="60" width="34" height="34" rx="3" fill="#0b1440" stroke="#9fb6ff"/></g>
    <g class="pv-pc pv-pc--ram">${[0, 1].map(i => `<rect x="${236 + i * 9}" y="52" width="6" height="56" rx="1.5" fill="#ffc84a"/>`).join("")}</g>
    <g class="pv-pc pv-pc--gpu"><rect x="156" y="170" width="120" height="26" rx="4" fill="#2b3550" stroke="#56628a"/><circle cx="186" cy="183" r="9" fill="none" stroke="#7fb0ff" stroke-width="2" stroke-dasharray="3 2" class="pv-fan"/><circle cx="216" cy="183" r="9" fill="none" stroke="#7fb0ff" stroke-width="2" stroke-dasharray="3 2" class="pv-fan"/></g>
    <g class="pv-pc pv-pc--ssd"><rect x="160" y="206" width="56" height="18" rx="3" fill="#dce6f5"/></g>
    ${[0, 1, 2].map(i => `<g class="pv-rgb" style="--d:${i * .3}s"><circle cx="276" cy="${62 + i * 54}" r="18" fill="none" stroke="hsl(${210 + i * 40} 90% 65%)" stroke-width="3"/><circle cx="276" cy="${62 + i * 54}" r="9" fill="none" stroke="hsl(${210 + i * 40} 90% 65%)" stroke-width="2" stroke-dasharray="4 3" class="pv-fan"/></g>`).join("")}
    ${[["Procesador", 40, "l"], ["Memoria RAM", 82, "r"], ["Gráfica", 176, "l"], ["SSD NVMe", 214, "r"]].map(([t, y, s], i) => `<g class="pv-spec" style="--k:${i}"><rect x="${s === "l" ? 6 : 324}" y="${y}" width="110" height="26" rx="13" fill="rgba(255,255,255,.1)" stroke="rgba(255,255,255,.25)"/><text x="${s === "l" ? 61 : 379}" y="${y + 17}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11.5" fill="#fff">${t}</text></g>`).join("")}</svg>`;
  const CARDS = [["zap", "Batería"], ["drive", "SSD"], ["ram", "RAM"], ["monitor", "Pantalla"], ["plug", "Cargador"], ["printer", "Tintas"], ["layers", "Teclado"], ["window", "Licencias"]];
  const SCENES = [
    { t: 3600, word: "WORKTECH", cap: "Worktech · tecnología que trabaja para ti.", html: `
      <div class="pv-intro">${CUBE}<div class="pv-brand"><b>worktech</b><span>El Alto · La Paz</span></div></div>` },
    { t: 4200, word: "REPARAMOS", cap: "Reparamos laptops, PC, All in One e impresoras.", html: `
      <div class="pv-split"><div class="pv-copy"><small>Servicio técnico</small><h3>Así cuidamos<br><em>tu equipo.</em></h3>
        <div class="pv-tags">${[["laptop", "Laptops"], ["tower", "PC"], ["monitor", "All in One"], ["printer", "Impresoras"]].map(([i, t], k) => `<span style="--k:${k}"><svg class="i" data-i="${i}"></svg>${t}</span>`).join("")}</div></div>${LAPTOP}</div>` },
    { t: 4600, word: "DIAGNÓSTICO", cap: "Abrimos, revisamos pieza por pieza y te cotizamos antes de reparar.", html: `
      <div class="pv-split pv-split--rev">${EXPLODE}<div class="pv-copy"><small>Paso a paso</small><h3>Revisamos<br><em>cada pieza.</em></h3><p>Cotización antes de reparar y avance por WhatsApp.</p></div></div>` },
    { t: 4200, word: "REPUESTOS", cap: "Repuestos, accesorios, licencias y tienda en línea.", html: `
      <div class="pv-ring-wrap"><div class="pv-ring">${CARDS.map(([i, t], k) => `<span style="--k:${k}"><svg class="i" data-i="${i}"></svg>${t}</span>`).join("")}</div>
        <div class="pv-center"><small>Tienda en línea</small><h3>Repuestos <em>y más</em></h3></div></div>` },
    { t: 4200, word: "DOMICILIO", cap: "Vamos a tu casa, oficina o empresa en La Paz y El Alto.", html: `
      <div class="pv-split"><div class="pv-copy"><small>Servicio externo</small><h3>Vamos<br><em>a donde estés.</em></h3><p>Hogares, oficinas y soporte IT para empresas.</p></div>${ROUTE}</div>` },
    { t: 4800, word: "SOFTWARE", cap: "Software comercial a medida con metodología ágil Scrum.", html: `
      <div class="pv-split pv-split--rev">${CODE}<div class="pv-copy"><small>Desarrollo a medida</small><h3>Software<br><em>con Scrum.</em></h3><p>Webs, sistemas, apps e IA, con avances en cada sprint.</p></div></div>` },
    { t: 4200, word: "A TU MEDIDA", cap: "Armamos tu PC o laptop según tu uso, sistema operativo y presupuesto.", html: `
      <div class="pv-split"><div class="pv-copy"><small>Equipos a medida</small><h3>Tu PC,<br><em>a tu manera.</em></h3><p>Gaming, diseño, oficina o negocio.</p></div>${TOWER}</div>` },
    { t: 5600, word: "CONTACTO", cap: "Escríbenos: 63077755 · 73030057 · Villa Dolores, El Alto.", html: `
      <div class="pv-outro">${CUBE}<h3>Escríbenos <em>por WhatsApp</em></h3>
        <div class="pv-phones"><span><svg class="i" data-i="phone"></svg>63077755<small>Servicio técnico</small></span><span><svg class="i" data-i="code"></svg>73030057<small>Software</small></span></div>
        <p class="pv-addr"><svg class="i" data-i="pin"></svg> Villa Dolores, El Alto · La Paz · Lunes a sábado</p></div>` },
  ];
  const TOTAL = SCENES.reduce((a, s) => a + s.t, 0);
  const stage = root.querySelector(".pv-stage"), capEl = root.querySelector(".pv-cap"), segs = root.querySelector(".pv-segs");
  stage.innerHTML = `<div class="pv-bg"><i></i><i></i><i></i></div><div class="pv-grain"></div>` + SCENES.map((s, i) => `<div class="pv-word" data-w="${i}" style="--t:${s.t}ms" aria-hidden="true">${s.word}</div><div class="pv-scene" data-s="${i}">${s.html}</div>`).join("") + `<div class="pv-vignette"></div><div class="pv-flash"></div>`;
  segs.innerHTML = SCENES.map(s => `<span style="flex:${s.t}"><i></i></span>`).join("");
  paintIcons(root);
  const words = [...stage.querySelectorAll(".pv-word")], flash = stage.querySelector(".pv-flash");
  const scenes = [...stage.querySelectorAll(".pv-scene")], bars = [...segs.querySelectorAll("i")];
  const playBtn = root.querySelector(".pv-play"), sndBtn = root.querySelector(".pv-snd"), bigPlay = root.querySelector(".pv-big-play");
  let t = 0, last = 0, playing = false, raf = 0, cur = -1, inView = false, userPaused = false;

  function sceneAt(ms) { let acc = 0; for (let i = 0; i < SCENES.length; i++) { if (ms < acc + SCENES[i].t) return [i, ms - acc]; acc += SCENES[i].t; } return [SCENES.length - 1, 0]; }
  function render() {
    const [i, local] = sceneAt(t);
    if (i !== cur) { cur = i; scenes.forEach((s, j) => s.classList.toggle("is-on", j === i)); words.forEach((w, j) => w.classList.toggle("is-on", j === i)); flash.classList.remove("go"); void flash.offsetWidth; flash.classList.add("go"); capEl.textContent = SCENES[i].cap; capEl.classList.remove("swap"); void capEl.offsetWidth; capEl.classList.add("swap"); }
    bars.forEach((b, j) => b.style.transform = `scaleX(${j < i ? 1 : j > i ? 0 : local / SCENES[i].t})`);
  }
  function loop(now) {
    if (!playing) return;
    t += Math.min(100, now - last); last = now;
    if (t >= TOTAL) { t = 0; music.restart(); }
    render(); raf = requestAnimationFrame(loop);
  }
  function play() { if (playing) return; playing = true; root.classList.add("is-playing"); last = performance.now(); raf = requestAnimationFrame(loop); music.resume(); playBtn.setAttribute("aria-label", "Pausar video"); }
  function pause() { playing = false; root.classList.remove("is-playing"); cancelAnimationFrame(raf); music.pause(); playBtn.setAttribute("aria-label", "Reproducir video"); }
  playBtn.addEventListener("click", () => { if (playing) { userPaused = true; pause(); } else { userPaused = false; play(); } });
  bigPlay.addEventListener("click", () => { userPaused = false; root.classList.add("was-started"); music.enable(true); sndBtn.classList.add("is-on"); t = 0; cur = -1; render(); play(); });
  sndBtn.addEventListener("click", () => { const on = music.enable(!music.on); sndBtn.classList.toggle("is-on", on); sndBtn.setAttribute("aria-label", on ? "Silenciar música" : "Activar música"); if (on && !playing) play(); });
  segs.addEventListener("click", e => { const r = segs.getBoundingClientRect(); t = Math.max(0, Math.min(TOTAL - 1, (e.clientX - r.left) / r.width * TOTAL)); cur = -1; render(); });
  new IntersectionObserver(es => es.forEach(e => { inView = e.isIntersecting; if (inView && !userPaused && root.classList.contains("was-started")) play(); else if (!inView) pause(); }), { threshold: .35 }).observe(root);
  render();

  // Música original generada en el navegador (sin archivos ni derechos de autor): pad + bajo + batería + arpegio a 112 BPM
  const music = (() => {
    let ctx = null, master = null, on = false, timerId = 0, step = 0, nextT = 0;
    const BPM = 112, SPB = 60 / BPM / 4; // semicorcheas
    const CH = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]; // Am F C G
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    function init() {
      if (ctx) return;
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    }
    function env(node, at, a, d, peak) { node.gain.setValueAtTime(0, at); node.gain.linearRampToValueAtTime(peak, at + a); node.gain.exponentialRampToValueAtTime(.0001, at + a + d); }
    function osc(type, f, at, dur, peak, filt) {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f;
      let out = o; if (filt) { const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = filt; o.connect(lp); out = lp; }
      out.connect(g); g.connect(master); env(g, at, .01, dur, peak); o.start(at); o.stop(at + dur + .05);
    }
    function kick(at) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(140, at); o.frequency.exponentialRampToValueAtTime(42, at + .18); o.connect(g); g.connect(master); env(g, at, .002, .28, .9); o.start(at); o.stop(at + .32); }
    let noiseBuf = null;
    function hat(at, v) {
      if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate * .2, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      const s = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; hp.type = "highpass"; hp.frequency.value = 7000;
      s.connect(hp); hp.connect(g); g.connect(master); env(g, at, .001, .05, v); s.start(at); s.stop(at + .08);
    }
    function schedule() {
      while (nextT < ctx.currentTime + .15) {
        const bar = Math.floor(step / 16) % 4, s = step % 16, ch = CH[bar];
        if (s % 4 === 0) kick(nextT);
        if (s % 4 === 2) hat(nextT, .12); else if (s % 2 === 1) hat(nextT, .04);
        if (s === 0) ch.forEach(n => { osc("sawtooth", hz(n), nextT, SPB * 15, .035, 1400); osc("triangle", hz(n + 12), nextT, SPB * 15, .02); });
        if (s % 8 === 0 || s === 11) osc("triangle", hz(ch[0] - 24), nextT, SPB * 3, .32, 600);
        if (s % 2 === 0) osc("square", hz(ch[(s / 2) % 3] + 12 + (s >= 8 ? 12 : 0)), nextT, SPB * 1.2, .035, 3000);
        nextT += SPB; step++;
      }
    }
    const fade = (v, dt = .4) => { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(v, ctx.currentTime, dt / 3); };
    return {
      get on() { return on; },
      enable(v) { on = v; if (v) { init(); ctx.resume(); if (playing) this.resume(); } else if (ctx) { fade(0); clearInterval(timerId); timerId = 0; } return on; },
      resume() { if (!on || !ctx) return; ctx.resume(); if (!timerId) { nextT = ctx.currentTime + .05; timerId = setInterval(schedule, 50); } fade(.55); },
      pause() { if (!ctx) return; fade(0, .25); clearInterval(timerId); timerId = 0; },
      restart() { step = 0; },
    };
  })();
})();

// ---------- Navegación: barra de progreso de lectura y botón "volver arriba" ----------
(function navExtras() {
  const bar = document.getElementById("readBar"), top = document.getElementById("toTop");
  const upd = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    if (top) top.classList.toggle("is-show", scrollY > innerHeight * 1.2);
  };
  addEventListener("scroll", () => requestAnimationFrame(upd), { passive: true }); upd();
  if (top) top.addEventListener("click", () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
})();
