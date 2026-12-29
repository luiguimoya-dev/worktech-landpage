// ===== Panel Worktech · Cotizaciones: un ticket por equipo, con sus servicios y repuestos =====
// Se carga después de admin.js, diagramas.js y documento.js; usa sus utilidades ($, api, esc, fecha, toast, paintIcons).
const COT_ESTADO = { recibido: "Recibido", cotizado: "Cotizado", aprobado: "Aprobado", reparacion: "En reparación", listo: "Listo para retirar", entregado: "Entregado", cancelado: "Cancelado" };
const SERVICIOS = [...new Set([...Object.values(FICHA).flatMap(f => f.serv), "Ampliación de memoria RAM", "Instalación de disco SSD", "Cambio de batería", "Cambio de rodillos", "Reseteo de almohadillas", "Instalación de tinta continua"])];
const REPUESTOS = [...new Set(Object.values(FICHA).flatMap(f => f.rep))];

let cot = null, cotDirty = false, cotFiltro = "", cotVista = null, cotDoc = "cotizacion", cotCatalogo = [], cotPedido = 0, cotAyuda = { precios: {}, clientes: [] }, codigoDano = "G";
const nuevoEquipo = () => ({ tipo: "Laptop", marca: "", modelo: "", serie: "", falla: "", accesorios: "", estado_fisico: "", detalle: {}, marcas: [], abierto: true });
// Sin datos en "Otros" el cliente no dejó equipo: solo compra repuestos o pide un servicio
const equipoVacio = e => e.tipo === "Otros" && ![e.marca, e.modelo, e.serie, e.falla, e.accesorios, e.estado_fisico, e.detalle.capacidad].some(v => v?.trim()) && !e.marcas.length;
// Solo lo que corresponde al tipo elegido (una PC de escritorio no guarda serie, una impresora no guarda RAM)
function limpiarEquipo(e) {
  const f = ficha(e.tipo), d = {};
  f.campos.forEach(k => { const v = k === "discos" ? (e.detalle.discos || []).map(s => s.trim()).filter(Boolean) : (e.detalle[k] || "").trim(); if (v.length) d[k] = v; });
  return { tipo: e.tipo, marca: e.marca, modelo: e.modelo, serie: f.serie ? e.serie : "", falla: e.falla, accesorios: e.accesorios, estado_fisico: e.estado_fisico, detalle: d, marcas: e.marcas };
}


// ---------- Lista ----------
async function loadCotizaciones() {
  const turno = ++cotPedido, q = $("cotQ").value.trim();
  try {
    const r = await api("admin/cotizaciones?" + new URLSearchParams({ estado: cotFiltro, q }));
    if (turno !== cotPedido) return; // llegó una búsqueda más nueva
    const total = Object.values(r.cuenta).reduce((a, n) => a + n, 0);
    $("cotFilter").innerHTML = [["", "Todas", total], ...Object.entries(COT_ESTADO).map(([k, t]) => [k, t, r.cuenta[k] || 0])]
      .map(([k, t, n]) => `<button data-ce="${k}" class="${k === cotFiltro ? "is-on" : ""}">${t}${n ? ` <b>${n}</b>` : ""}</button>`).join("");
    $("cotList").innerHTML = r.lista.map(c => `<article class="order cotc" data-id="${c.id}">
        <div class="order__head">
          <div><b>${c.codigo}</b> <span class="pill pill--c-${c.estado}">${COT_ESTADO[c.estado]}</span><small>Recibido ${fecha(c.creado)}</small></div>
          <b class="order__total">${c.total ? bs(c.total) : "Por cotizar"}</b>
        </div>
        <div class="order__client"><span><svg class="i" data-i="users"></svg>${esc(c.cliente)}</span>
          ${c.telefono ? `<a href="https://wa.me/${waNum(c.telefono)}" target="_blank" rel="noopener"><svg class="i" data-i="phone"></svg>${esc(c.telefono)}</a>` : ""}</div>
        ${c.equipos.length ? `<ul class="order__items">${c.equipos.map(e => `<li><svg class="i" data-i="${ficha(e.tipo).icono}"></svg><div><b>${esc(eqNombre(e))}</b>${e.falla ? `<small>${esc(e.falla)}</small>` : ""}</div></li>`).join("")}</ul>` : `<p class="muted">Sin equipo en taller.</p>`}
        <div class="cotc__foot">
          <select class="cot-state" aria-label="Estado de ${c.codigo}">${Object.entries(COT_ESTADO).map(([k, t]) => `<option value="${k}" ${k === c.estado ? "selected" : ""}>${t}</option>`).join("")}</select>
          <button class="btn btn--line btn--sm cot-edit">Editar</button>
          ${c.equipos.length ? '<button class="btn btn--line btn--sm cot-view" data-doc="recepcion">Hoja de recepción</button>' : ""}
          <button class="btn btn--dark btn--sm cot-view" data-doc="cotizacion">Cotización</button>
        </div>
      </article>`).join("") || `<p class="muted center">${q || cotFiltro ? "No hay cotizaciones con ese filtro." : "Aún no hay cotizaciones. Pulsa “+ Nueva cotización” cuando un cliente deje su equipo."}</p>`;
    if (r.encontradas > r.lista.length) $("cotList").insertAdjacentHTML("beforeend", `<p class="muted center">Se muestran las ${r.lista.length} más recientes de ${r.encontradas}. Usa el buscador para encontrar las demás.</p>`);
    paintIcons($("cotList"));
  } catch (err) { toast(err.message, true); }
}
const waNum = t => { const n = String(t).replace(/\D/g, ""); return n.length === 8 ? "591" + n : n; };
let cotQT;
$("cotQ").addEventListener("input", () => { clearTimeout(cotQT); cotQT = setTimeout(loadCotizaciones, 250); });
$("cotFilter").addEventListener("click", e => { const b = e.target.closest("[data-ce]"); if (b) { cotFiltro = b.dataset.ce; loadCotizaciones(); } });
$("cotNew").addEventListener("click", () => abrirEditor(null));
$("cotList").addEventListener("click", async e => {
  const id = e.target.closest(".cotc")?.dataset.id; if (!id) return;
  const editar = e.target.closest(".cot-edit"), ver = e.target.closest(".cot-view"); if (!editar && !ver) return;
  try { const c = await api("admin/cotizaciones/" + id); editar ? abrirEditor(c) : verDocumento(c, ver.dataset.doc); } catch (err) { toast(err.message, true); }
});
$("cotList").addEventListener("change", async e => {
  if (!e.target.classList.contains("cot-state")) return;
  try { await api("admin/cotizaciones/" + e.target.closest(".cotc").dataset.id, { method: "PATCH", body: { estado: e.target.value } }); toast("Estado: " + COT_ESTADO[e.target.value]); }
  catch (err) { toast(err.message, true); }
  loadCotizaciones();
});

// ---------- Editor ----------
async function abrirEditor(c) {
  cot = c ? { ...structuredClone(c), equipo: structuredClone(c.equipos[0] || { ...nuevoEquipo(), tipo: "Otros" }) } : { equipo: nuevoEquipo(), items: [], estado: "recibido", descuento: 0 };
  cotDirty = false; $("cotErr").textContent = "";
  const f = $("cotForm");
  $("cotTitle").textContent = c ? "Editar " + c.codigo : "Nueva cotización";
  $("cotDelete").hidden = !c;
  ["cliente", "carnet", "telefono", "direccion", "entrega", "nota", "nota_interna"].forEach(k => { f[k].value = cot[k] || ""; });
  f.garantia.checked = !!cot.garantia; f.externo.checked = !!cot.externo;
  f.descuento.value = cot.descuento || "";
  f.estado.innerHTML = Object.entries(COT_ESTADO).map(([k, t]) => `<option value="${k}" ${k === cot.estado ? "selected" : ""}>${t}</option>`).join("");
  pintarEquipo(); pintarItems();
  avisoCelular(); $("cotModal").showModal(); $("cotMain").scrollTop = 0; marcarPaso(); if (!c) f.cliente.focus();
  const [prods, ayuda] = await Promise.all([api("admin/productos").catch(() => []), api("admin/cotizaciones/ayuda").catch(() => ({ precios: {}, clientes: [] }))]);
  cotCatalogo = prods.filter(p => p.activo); cotAyuda = ayuda;
  const lista = (id, nombres, prod) => { $(id).innerHTML = [...nombres.map(n => [n, ayuda.precios[n]]), ...prod.map(p => [p.name, p.price])].map(([n, p]) => `<option value="${esc(n)}">${p === undefined ? "" : bs(p)}</option>`).join(""); };
  lista("listaServ", SERVICIOS, cotCatalogo.filter(p => p.service)); lista("listaRep", REPUESTOS, cotCatalogo.filter(p => !p.service));
  $("listaCli").innerHTML = ayuda.clientes.map(x => `<option value="${esc(x.cliente)}">${esc(x.telefono)}</option>`).join("");
}
const chips = (lista, valor, campo) => { const v = partes(valor); return `<div class="eq__chips" data-campo="${campo}">${lista.map(t => `<button type="button" class="${v.includes(t) ? "is-on" : ""}" aria-pressed="${v.includes(t)}">${t}</button>`).join("")}</div>`; };
const partes = v => String(v || "").split(",").map(s => s.trim()).filter(Boolean);
// Opciones de un toque para las características: reemplaza la del mismo grupo y respeta lo escrito a mano
const enTexto = (v, o) => new RegExp("(^|[\\s,])" + o.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?=$|[\\s,-])", "i").exec(v);
function tocarOpcion(v, grupo, o, varios) {
  if (varios) { const p = partes(v); return (p.includes(o) ? p.filter(x => x !== o) : [...p, o]).join(", "); }
  const actual = grupo.find(x => enTexto(v, x));
  if (!actual) return (v.trim() + " " + o).trim();
  const m = enTexto(v, actual), i = m.index + m[1].length;
  return (v.slice(0, i) + (actual === o ? "" : o) + v.slice(i + actual.length)).replace(/\s+/g, " ").trim();
}
const sugerencias = (e, k) => ficha(e.tipo).sug?.[k] || CAMPO[k].sug || [];
const opciones = (e, k, v) => sugerencias(e, k).length ? `<div class="sp__op">${sugerencias(e, k).map((g, gi) => `<span>${g.map(o => `<button type="button" data-g="${gi}" data-o="${esc(o)}" class="${enTexto(v, o) ? "is-on" : ""}" aria-pressed="${!!enTexto(v, o)}">${esc(o)}</button>`).join("")}</span>`).join("")}</div>` : "";
function campoHTML(e, k) {
  const c = CAMPO[k];
  if (k !== "discos") return `<div class="sp" data-sp="${k}"><label>${c.t}<input value="${esc(e.detalle[k])}" maxlength="100" placeholder="${c.ph}"></label>${opciones(e, k, e.detalle[k] || "")}</div>`;
  const d = e.detalle.discos?.length ? e.detalle.discos : [""];
  return d.map((v, n) => `<div class="sp" data-sp="discos" data-n="${n}"><label>${c.t}${d.length > 1 ? " " + (n + 1) : ""}<input value="${esc(v)}" maxlength="100" placeholder="${c.ph}"></label>${opciones(e, k, v)}
    ${n === d.length - 1 && n < 7 ? '<button type="button" class="link sp-mas">+ Otro disco</button>' : ""}${d.length > 1 ? '<button type="button" class="link danger sp-menos">Quitar disco</button>' : ""}</div>`).join("");
}
const resumen = e => caracteristicas(e).map(x => x[1]).join(" · ") || "Opcional: " + ficha(e.tipo).campos.slice(0, 3).map(k => CAMPO[k].t).join(", ");
const pintaChip = (t, on) => `<button type="button" class="${on ? "is-on" : ""}" aria-pressed="${on}">${t}</button>`;
const miniatura = t => { const v = vistasDe(t)[0]; return `<svg class="mini" viewBox="0 0 ${v.w} ${v.h}" aria-hidden="true">${t === "Otros" ? '<rect class="d1" x="24" y="28" width="112" height="70" rx="7"/><path class="d2" d="M24 40 44 12h72l20 28z"/><rect class="d3" x="66" y="40" width="28" height="20" rx="2"/>' : v.s}</svg>`; };
function pintarEquipo() {
  const e = cot.equipo, f = ficha(e.tipo);
  $("cotEquipo").innerHTML = `
      <div class="eq__tipos" role="group" aria-label="Tipo de equipo">${[...new Set([...Object.keys(FICHA), e.tipo])].map(t => `<button type="button" data-tipo="${esc(t)}" class="${t === e.tipo ? "is-on" : ""}" aria-pressed="${t === e.tipo}">${miniatura(t)}<span>${esc(t)}</span></button>`).join("")}</div>
      ${e.tipo === "Otros" ? '<p class="muted full">Si el cliente no deja equipo y solo compra un repuesto, deja estos datos vacíos.</p>' : ""}
      <div class="eq__datos ${f.serie ? "" : "sin-serie"}">
        <label>${f.marcaT || "Marca"}<input data-k="marca" value="${esc(e.marca)}" maxlength="60" placeholder="${f.marca}"></label>
        <label>${f.modeloT || "Modelo"}<input data-k="modelo" value="${esc(e.modelo)}" maxlength="80" placeholder="${f.modelo}"></label>
        ${f.serie ? `<label>N.º de serie<input data-k="serie" value="${esc(e.serie)}" maxlength="60" placeholder="Opcional"></label>` : ""}
      </div>
      <details class="full eq__spec" ${e.abierto ? "open" : ""}><summary><b>Características</b><small>${esc(resumen(e))}</small></summary><div class="eq__grid">${f.campos.map(k => campoHTML(e, k)).join("")}</div></details>
      <label class="full">¿Qué falla tiene?<textarea data-k="falla" rows="2" maxlength="400" placeholder="Cuéntalo como lo dice el cliente">${esc(e.falla)}</textarea></label>
      <div class="full"><b class="eq__t">Accesorios que deja</b>${chips(f.acc, e.accesorios, "accesorios")}<input data-k="accesorios" value="${esc(e.accesorios)}" maxlength="300" placeholder="Otros: escríbelos aquí" aria-label="Accesorios que deja"></div>`;
  $("cotEstadoFisico").value = e.estado_fisico;
  pintarDanos(); paintIcons($("cotEquipo"));
}
function pintarDanos() {
  const m = cot.equipo.marcas, n = Object.fromEntries(cuentaDanos(m));
  $("cotDanos").innerHTML = `<p class="dn__guia"><b>1.</b> Elige qué tiene. <b>2.</b> Toca en el dibujo dónde está. Toca una marca para quitarla.</p>
    <div class="dn__cod" role="group" aria-label="Tipo de daño">${Object.entries(DANOS).map(([c, t]) => `<button type="button" data-c="${c}" class="${c === codigoDano ? "is-on" : ""}" aria-pressed="${c === codigoDano}"><b>${c}</b>${t}${n[c] ? `<i>${n[c]}</i>` : ""}</button>`).join("")}</div>
    ${diagramaHTML(cot.equipo.tipo, m, true)}
    ${m.length ? '<button type="button" class="link" id="danoUndo">Deshacer la última marca</button>' : ""}`;
  pintarResumen();
}
// Resumen al costado y pasos completados
function pintarResumen() {
  const e = cot.equipo, f = $("cotForm"), vacio = equipoVacio(e), danos = cuentaDanos(e.marcas);
  const con = t => cot.items.filter(i => i.tipo === t && i.descripcion.trim());
  const lista = (t, titulo) => con(t).length ? `<h4>${titulo}</h4><ul>${con(t).map(i => `<li><span>${esc(nombreItem(i))}</span><b>${sinPrecio(i) ? "Por definir" : bs((Number(i.cantidad) || 0) * Number(i.precio))}</b></li>`).join("")}</ul>` : "";
  $("cotResumen").innerHTML = `<div class="res__eq">${miniatura(e.tipo)}</div>
    <b class="res__n">${vacio ? "Sin equipo" : esc(eqNombre(e))}</b><span class="res__c">${esc(f.cliente.value.trim() || "Cliente sin nombre")}</span>
    ${danos.length ? `<div class="res__d">${danos.map(([c, n]) => `<span><b>${c}</b>${DANOS[c]}${n > 1 ? " × " + n : ""}</span>`).join("")}</div>` : ""}
    ${lista("servicio", "Servicios")}${lista("repuesto", "Repuestos")}
    ${con("servicio").length + con("repuesto").length ? "" : '<p>Los servicios y repuestos que elijas aparecerán aquí.</p>'}`;
  const ok = { sCliente: f.cliente.value.trim(), sEquipo: e.marca || e.modelo || e.falla, sDanos: e.marcas.length || e.estado_fisico, sServ: con("servicio").length, sRep: con("repuesto").length, sCierre: f.entrega.value };
  $("cotPasos").querySelectorAll("[data-ir]").forEach(b => b.classList.toggle("is-ok", !!ok[b.dataset.ir]));
}
function marcarPaso() {
  const main = $("cotMain"), tope = main.getBoundingClientRect().top + 90, secs = [...main.querySelectorAll(".sec")];
  const fin = main.scrollTop + main.clientHeight >= main.scrollHeight - 4;
  const act = fin && main.scrollTop > 0 ? secs.at(-1) : secs.filter(s => s.getBoundingClientRect().top <= tope).at(-1) || secs[0];
  $("cotPasos").querySelectorAll("[data-ir]").forEach(b => { const on = b.dataset.ir === act.id; if (on && !b.classList.contains("is-on")) b.parentElement.scrollTo({ left: b.offsetLeft - 60 }); b.classList.toggle("is-on", on); if (on) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
}
$("cotMain").addEventListener("scroll", marcarPaso, { passive: true });
$("cotPasos").addEventListener("click", e => { const b = e.target.closest("[data-ir]"); if (b) $("cotMain").scrollTo({ top: $(b.dataset.ir).offsetTop - $("cotMain").offsetTop - 12, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
// Celular boliviano (8 dígitos que empiezan en 6 o 7) o número con código de país
const celOk = t => { const n = String(t).replace(/\D/g, ""); return /^(591)?[67]\d{7}$/.test(n) || (String(t).trim().startsWith("+") && n.length >= 10 && !n.startsWith("591")); };
function avisoCelular() { const v = $("cotForm").telefono.value.trim(); $("celAviso").hidden = !v || celOk(v); }
// Lista larga de servicios en tres grupos, para encontrarlos de un vistazo
function gruposServ(l) {
  if (l.length < 10) return [["", l]];
  const soft = /licencia|sistema operativo|virus|software|contraseñas|Copias|Configuración/, rev = /Diagn|Manten|Limpieza|pasta/;
  return [["Revisión y mantenimiento", l.filter(s => rev.test(s) && !soft.test(s))], ["Sistema, programas y datos", l.filter(s => soft.test(s))], ["Cambios y reparaciones", l.filter(s => !rev.test(s) && !soft.test(s))]].filter(g => g[1].length);
}
// Servicios y repuestos: un toque agrega la fila; el precio puede quedar vacío hasta el diagnóstico
const GRUPO = { servicio: { caja: "cotServ", lista: "listaServ", mas: "+ Otro servicio", ph: "Escribe el servicio", op: f => gruposServ(f.serv) }, repuesto: { caja: "cotRep", lista: "listaRep", mas: "+ Otro repuesto", ph: "Escribe o busca en tu tienda", op: f => [["", f.rep]] } };
function pintarItems() {
  for (const [tipo, g] of Object.entries(GRUPO)) {
    const f = ficha(cot.equipo.tipo), puestos = cot.items.filter(i => i.tipo === tipo).map(i => i.descripcion), op = g.op(f);
    $(g.caja).innerHTML = `${op.filter(x => x[1].length).map(([titulo, l]) => `${titulo ? `<h4 class="cot__sub">${titulo}</h4>` : ""}<div class="eq__chips mas" data-rapido="${tipo}">${l.map(t => pintaChip(t, puestos.includes(t))).join("")}</div>`).join("")}
      <div class="cits">${cot.items.map((it, i) => it.tipo !== tipo ? "" : `<div class="cit" data-it="${i}">
        <input class="cit__d" data-k="descripcion" list="${g.lista}" value="${esc(it.descripcion)}" maxlength="200" placeholder="${g.ph}" aria-label="Nombre">
        <label class="cit__c">Cant.<input data-k="cantidad" type="number" min="1" max="999" step="1" inputmode="numeric" value="${esc(it.cantidad)}"></label>
        <label class="cit__p">Bs<input data-k="precio" type="number" min="0" step="any" inputmode="decimal" value="${esc(it.precio)}" placeholder="Por definir" aria-label="Precio unitario en bolivianos"></label>
        <b class="cit__t"></b><button type="button" class="x cit-del" aria-label="Quitar">✕</button>
        <small class="cit__hint" ${it.origen ? "" : "hidden"}>${esc(it.origen)}</small>
      </div>`).join("")}</div>
      <button type="button" class="btn btn--line btn--sm" data-mas="${tipo}">${g.mas}</button>`;
  }
  pintarTotales();
}
function pintarTotales() {
  document.querySelectorAll("#cotForm .cit").forEach(r => { const it = cot.items[r.dataset.it]; r.querySelector(".cit__t").textContent = sinPrecio(it) ? "—" : bs((Number(it.cantidad) || 0) * (Number(it.precio) || 0)); });
  const sub = cotSub(cot), d = Number($("cotForm").descuento.value) || 0, faltan = cot.items.filter(sinPrecio).length;
  $("cotTotales").innerHTML = `${d ? `<span>Subtotal <b>${bs(sub)}</b></span><span>Descuento <b>− ${bs(d)}</b></span>` : ""}<strong>Total <b>${bs(Math.max(sub - d, 0))}</b></strong>${faltan ? `<small>${faltan === 1 ? "Falta 1 precio" : `Faltan ${faltan} precios`} por definir</small>` : ""}`;
  pintarResumen();
}
// Precio sugerido: el último que usaste o, si no hay, el de la tienda
function sugerirPrecio(it) {
  if (!sinPrecio(it) && !it.origen) return;
  const p = cotCatalogo.find(x => x.name === it.descripcion), u = cotAyuda.precios[it.descripcion];
  if (u !== undefined) { it.precio = u; it.origen = "Último precio que usaste. Revísalo."; }
  else if (p) { it.precio = p.price; it.origen = "Precio de tu tienda. Revísalo."; }
  else if (it.origen) { it.precio = ""; it.origen = ""; }
}
function agregarItem(tipo, descripcion) {
  const it = { tipo, descripcion, cantidad: 1, precio: "", origen: "" }; if (descripcion) sugerirPrecio(it);
  cot.items.push(it); cotDirty = true; pintarItems();
  if (!descripcion) $(GRUPO[tipo].caja).querySelector(".cit:last-child .cit__d").focus();
}
$("cotForm").addEventListener("input", e => {
  cotDirty = true; $("cotErr").textContent = ""; const t = e.target, k = t.dataset.k, q = cot.equipo;
  const it = t.closest("[data-it]"), sp = t.closest("[data-sp]");
  if (sp) { ponerCampo(q, sp, t.value); marcarOpciones(sp, t.value); }
  else if (it && k) {
    const o = cot.items[it.dataset.it]; o[k] = t.value;
    if (k === "precio") o.origen = "";
    if (k === "descripcion") {
      sugerirPrecio(o); it.querySelector('[data-k="precio"]').value = o.precio ?? "";
      const caja = it.closest(".cot__grupo"), puestos = cot.items.filter(i => i.tipo === o.tipo).map(i => i.descripcion);
      caja.querySelectorAll("[data-rapido] button").forEach(b => { const on = puestos.includes(b.textContent); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    }
    const h = it.querySelector(".cit__hint"); h.textContent = o.origen || ""; h.hidden = !o.origen;
  } else if (t.name === "telefono") avisoCelular();
  else if (k) { q[k] = t.value; if (k === "accesorios") marcarChips(k, t.value); }
  else if (t.name === "cliente") { // cliente que ya vino: completa sus datos si están vacíos
    const c = cotAyuda.clientes.find(x => x.cliente === t.value), f = $("cotForm");
    if (c) ["telefono", "carnet", "direccion"].forEach(n => { if (!f[n].value) f[n].value = c[n]; }); avisoCelular();
  }
  pintarTotales();
});
// Enter pasa por los campos sin guardar por accidente (también con lectores de código de barras)
$("cotForm").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("input")) e.preventDefault(); });
function ponerCampo(e, sp, v) {
  if (sp.dataset.sp === "discos") { e.detalle.discos = e.detalle.discos?.length ? e.detalle.discos : [""]; e.detalle.discos[sp.dataset.n] = v; } else e.detalle[sp.dataset.sp] = v;
}
function marcarOpciones(sp, v) {
  sp.querySelectorAll("[data-o]").forEach(b => { const on = !!enTexto(v, b.dataset.o); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
  $("cotEquipo").querySelector(".eq__spec summary small").textContent = resumen(cot.equipo);
}
function marcarChips(campo, valor) {
  $("cotEquipo").querySelectorAll(`[data-campo="${campo}"] button`).forEach(b => { const on = partes(valor).includes(b.textContent); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
}
$("cotEquipo").addEventListener("toggle", e => { if (e.target.isConnected) cot.equipo.abierto = e.target.open; }, true);
function cambiarTipo(t) {
  const e = cot.equipo; if (e.tipo === t) return;
  const vistas = vistasDe(t).map(v => v.id), quedan = e.marcas.filter(m => vistas.includes(m.v));
  if (quedan.length < e.marcas.length && !confirm("El dibujo cambia con el tipo de equipo y se borrarán las marcas. ¿Continuar?")) return;
  const f = ficha(t), conocidos = Object.values(FICHA).flatMap(x => x.acc);
  e.tipo = t; e.marcas = quedan; e.accesorios = partes(e.accesorios).filter(a => f.acc.includes(a) || !conocidos.includes(a)).join(", ");
  cotDirty = true; pintarEquipo(); pintarItems(); $("cotEquipo").querySelector(".eq__tipos .is-on").focus({ preventScroll: true });
}
$("cotForm").addEventListener("click", e => {
  const en = s => e.target.closest(s), q = cot.equipo; let b;
  if (b = en("[data-tipo]")) cambiarTipo(b.dataset.tipo);
  else if (b = en("[data-o]")) {
    const sp = b.closest("[data-sp]"), k = sp.dataset.sp, inp = sp.querySelector("input");
    inp.value = tocarOpcion(inp.value, sugerencias(q, k)[b.dataset.g], b.dataset.o, CAMPO[k].varios).slice(0, 100);
    ponerCampo(q, sp, inp.value); marcarOpciones(sp, inp.value); cotDirty = true;
  } else if (b = en(".sp-mas, .sp-menos")) {
    const d = q.detalle.discos?.length ? q.detalle.discos : [""];
    if (b.classList.contains("sp-mas")) d.push(""); else d.splice(Number(b.closest("[data-sp]").dataset.n), 1);
    q.detalle.discos = d; q.abierto = true; cotDirty = true; pintarEquipo();
  } else if (b = en("[data-c]")) { codigoDano = b.dataset.c; pintarDanos(); }
  else if (b = en("[data-m]")) { q.marcas.splice(Number(b.dataset.m), 1); cotDirty = true; pintarDanos(); }
  else if (en("#danoUndo")) { q.marcas.pop(); cotDirty = true; pintarDanos(); }
  else if (b = en(".dg__b")) {
    const r = b.getBoundingClientRect(), p = (n, t) => Math.min(Math.max(n / t, .02), .98);
    if (q.marcas.length >= 80) return;
    q.marcas.push({ v: b.parentElement.dataset.v, x: p(e.clientX - r.left, r.width), y: p(e.clientY - r.top, r.height), c: codigoDano }); cotDirty = true; pintarDanos();
  } else if (b = en("[data-rapido] button")) {
    const tipo = b.parentElement.dataset.rapido, i = cot.items.findIndex(x => x.tipo === tipo && x.descripcion === b.textContent);
    if (i < 0) agregarItem(tipo, b.textContent); else { cot.items.splice(i, 1); cotDirty = true; pintarItems(); }
  } else if (b = en("[data-mas]")) agregarItem(b.dataset.mas, "");
  else if (b = en("[data-campo] button")) {
    const campo = b.parentElement.dataset.campo, v = partes(q[campo]), t = b.textContent;
    q[campo] = (v.includes(t) ? v.filter(x => x !== t) : [...v, t]).join(", ").slice(0, 300);
    $("cotEquipo").querySelector(`[data-k="${campo}"]`).value = q[campo]; marcarChips(campo, q[campo]); cotDirty = true;
  } else if (b = en(".cit-del")) { cot.items.splice(Number(b.closest("[data-it]").dataset.it), 1); cotDirty = true; pintarItems(); }
});
const cerrarEditor = () => { if (!cotDirty || confirm("Tienes cambios sin guardar. ¿Cerrar de todos modos?")) $("cotModal").close(); };
$("cotModal").addEventListener("cancel", e => { e.preventDefault(); cerrarEditor(); });
$("cotModal").querySelectorAll("[data-cerrar]").forEach(b => b.addEventListener("click", cerrarEditor));
$("cotForm").addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target, ver = e.submitter?.value === "ver";
  const body = Object.fromEntries(["cliente", "carnet", "telefono", "direccion", "estado", "descuento", "entrega", "nota", "nota_interna"].map(k => [k, f[k].value]));
  body.garantia = f.garantia.checked; body.externo = f.externo.checked;
  body.equipos = equipoVacio(cot.equipo) ? [] : [limpiarEquipo(cot.equipo)];
  body.items = cot.items.filter(i => i.descripcion.trim() || !sinPrecio(i)).map(({ tipo, descripcion, cantidad, precio }) => ({ tipo, descripcion, cantidad, precio: sinPrecio({ precio }) ? null : precio }));
  const botones = f.querySelectorAll("[type=submit]"); botones.forEach(b => { b.disabled = true; }); $("cotErr").textContent = "";
  try {
    const c = await api("admin/cotizaciones" + (cot.id ? "/" + cot.id : ""), { method: cot.id ? "PUT" : "POST", body });
    cotDirty = false; $("cotModal").close(); toast(c.codigo + " guardada"); loadCotizaciones(); if (ver) verDocumento(c);
  } catch (err) { $("cotErr").textContent = err.message; }
  botones.forEach(b => { b.disabled = false; });
});
$("cotDelete").addEventListener("click", async () => {
  if (!confirm(`¿Eliminar ${cot.codigo} de ${cot.cliente} de forma permanente?\nSi el cliente no aceptó, puedes marcarla como "Cancelado" y conservar el registro.`)) return;
  try { await api("admin/cotizaciones/" + cot.id, { method: "DELETE" }); cotDirty = false; $("cotModal").close(); toast("Cotización eliminada"); loadCotizaciones(); }
  catch (err) { $("cotErr").textContent = err.message; }
});

// ---------- Documento: cotización y hoja de recepción ----------
function verDocumento(c, tipo) {
  cotVista = c; cotDoc = tipo || (c.equipos.length && (!c.items.length || c.estado === "recibido") ? "recepcion" : "cotizacion");
  $("waNum").value = c.telefono; $("waErr").textContent = ""; $("waInfo").hidden = !enlaceLocal;
  $("hojaDos").hidden = !c.equipos.length;
  $("hojaPrev").innerHTML = hojaHTML(c, cotDoc);
  $("hojaTabs").querySelectorAll("button").forEach(b => { b.classList.toggle("is-on", b.dataset.doc === cotDoc); if (b.dataset.doc === "recepcion") b.hidden = !c.equipos.length; });
  if (!$("hojaModal").open) $("hojaModal").showModal();
}
$("hojaTabs").addEventListener("click", e => { const b = e.target.closest("[data-doc]"); if (b) verDocumento(cotVista, b.dataset.doc); });
$("hojaClose").addEventListener("click", () => $("hojaModal").close());
function imprimir(docs) {
  const titulo = document.title; // el navegador lo usa como nombre del PDF
  $("printArea").innerHTML = docs.map(d => hojaHTML(cotVista, d)).join("");
  document.title = `${docs.length > 1 ? "Ticket" : docs[0] === "recepcion" ? "Recepción" : "Cotización"} ${cotVista.codigo} - Worktech`;
  document.body.classList.add("printing");
  addEventListener("afterprint", () => { document.body.classList.remove("printing"); document.title = titulo; $("printArea").innerHTML = ""; }, { once: true });
  window.print();
}
$("hojaPrint").addEventListener("click", () => imprimir([cotDoc]));
$("hojaDos").addEventListener("click", () => imprimir(["recepcion", "cotizacion"]));
// El cliente solo puede abrir el enlace si el panel está en internet, no en esta computadora
const enlaceLocal = /^(localhost|127\.|\[::1\]|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)|\.local$/.test(location.hostname);
const enlace = (c, tipo) => `${location.origin}/ticket.html#${c.token}${tipo === "recepcion" ? "/recepcion" : ""}`;
function textoWA(c, tipo) {
  const l = [`Hola ${c.cliente}, te saluda Worktech.`, ""], e = c.equipos[0], falta = faltaPrecio(c);
  const grupo = (t, k, f) => { const its = itemsDe(c, k); if (its.length) l.push("", `*${t}*`, ...its.map(f)); };
  if (tipo === "recepcion") {
    l.push(`Recibimos tu equipo con el ticket *${c.codigo}*:`, `*${eqNombre(e)}*${e.serie ? ` (serie ${e.serie})` : ""}`);
    if (caracteristicas(e).length) l.push(caracteristicas(e).map(x => x[1]).join(" · "));
    if (e.falla) l.push(`Falla: ${e.falla}`);
    l.push(`Accesorios: ${e.accesorios || "ninguno"}`);
    const est = [...cuentaDanos(e.marcas).map(([k]) => DANOS[k].toLowerCase()), e.estado_fisico].filter(Boolean).join(", "); if (est) l.push(`Estado: ${est}`);
    grupo("Servicios a realizar", "servicio", i => "• " + nombreItem(i)); grupo("Repuestos", "repuesto", i => "• " + nombreItem(i));
    if (c.nota) l.push("", `Nota: ${c.nota}`);
    l.push("", "No reparamos nada sin tu aprobación.");
  } else {
    const linea = i => `• ${nombreItem(i)}: ${sinPrecio(i) ? "por definir" : bs(i.precio * i.cantidad)}`;
    l.push(`Esta es tu cotización *${c.codigo}*${e ? ` para tu ${eqNombre(e)}` : ""}:`);
    grupo("Servicios", "servicio", linea); grupo("Repuestos", "repuesto", linea);
    if (c.items.length) { l.push(""); if (c.descuento) l.push(`Descuento: − ${bs(c.descuento)}`); l.push(`*${falta ? "Total parcial" : "Total"}: ${bs(c.total)}*`); }
    if (c.nota) l.push("", `Nota: ${c.nota}`);
    l.push("", !c.items.length ? "Está en diagnóstico. Te enviaremos el detalle y el precio antes de reparar." : falta ? "Te confirmamos los precios que faltan después del diagnóstico." : "Válida por 7 días hábiles. ¿Apruebas la cotización para empezar?");
  }
  if (!enlaceLocal) l.push("", c.equipos.length ? "Mira, descarga o imprime tu cotización y tu hoja de recepción aquí:" : "Mira, descarga o imprime tu cotización aquí:", enlace(c, tipo));
  return l.join("\n");
}
$("waNum").addEventListener("input", () => { $("waErr").textContent = ""; });
$("hojaWA").addEventListener("click", async () => {
  const tel = $("waNum").value.trim();
  if (!celOk(tel)) { $("waErr").textContent = tel ? "Revisa el número: un celular de Bolivia tiene 8 dígitos y empieza en 6 o 7." : "Escribe el celular del cliente."; $("waNum").focus(); return; }
  window.open(`https://wa.me/${waNum(tel)}?text=${encodeURIComponent(textoWA(cotVista, cotDoc))}`, "_blank", "noopener");
  if (tel === cotVista.telefono) return;
  try { await api("admin/cotizaciones/" + cotVista.id, { method: "PATCH", body: { telefono: tel } }); cotVista.telefono = tel; loadCotizaciones(); } catch (err) { toast(err.message, true); }
});
