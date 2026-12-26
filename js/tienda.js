// ===== Tienda Worktech: catálogo (data/productos.json) + carrito (localStorage) + pedido por WhatsApp =====
const $ = id => document.getElementById(id);
const CART_KEY = "wt-cart";
const money = n => "Bs " + n.toLocaleString("es-BO", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

let DB = { categorias: [], productos: [] };
let ONLINE = false; // true cuando la tienda está conectada al servidor (base de datos)
const URLP = new URLSearchParams(location.search);
let cat = URLP.get("cat") || "all";
let cart = load();

function load() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch (e) { return {}; } }
function save() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
const byId = id => DB.productos.find(p => p.id === id);
const catOf = p => DB.categorias.find(c => c.id === p.cat) || {};

// ---------- Catálogo ----------
async function init() {
  try {
    const r = await fetch("/api/catalogo", { cache: "no-store" });
    if (!r.ok) throw 0;
    DB = await r.json(); ONLINE = true;
  } catch (e) {
    try { DB = await (await fetch("data/productos.json", { cache: "no-store" })).json(); } catch (e2) { DB = null; }
  }
  if (!DB) {
    $("grid").innerHTML = `<p class="empty">No se pudo cargar el catálogo. Abre la tienda desde el servidor web (no como archivo local).</p>`;
    return;
  }
  // limpia del carrito productos que ya no existen
  Object.keys(cart).forEach(id => { if (!byId(id)) delete cart[id]; });
  if (URLP.get("q")) { $("q").value = URLP.get("q"); cat = "all"; }
  renderCats(); render(); renderCart();
  if (URLP.get("p")) openDetail(URLP.get("p"), false);
  else if (URLP.get("q")) $("results").scrollIntoView({ block: "center" });
}

function renderCats() {
  const counts = DB.productos.reduce((a, p) => (a[p.cat] = (a[p.cat] || 0) + 1, a), {});
  $("cats").innerHTML = [{ id: "all", nombre: "Todo", icono: "layers" }, ...DB.categorias].map(c => `
    <button class="cat${c.id === cat ? " is-on" : ""}" data-c="${c.id}">
      <svg class="i" data-i="${c.icono}"></svg><span>${c.nombre}</span><small>${c.id === "all" ? DB.productos.length : counts[c.id] || 0}</small>
    </button>`).join("");
  paintIcons($("cats"));
}

function render() {
  const q = $("q").value.trim().toLowerCase();
  const nz = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const toks = nz(q).split(/\s+/).filter(w => w.length > 1 && !["de", "la", "el", "para", "mi", "un", "una"].includes(w));
  let list = DB.productos.filter(p => (cat === "all" || p.cat === cat) &&
    (!toks.length || toks.every(w => { const h = nz(p.name + " " + p.brand + " " + p.desc + " " + (catOf(p).nombre || "")); return h.includes(w) || (w.length >= 6 && h.includes(w.slice(0, 5))); })));
  const s = $("sort").value;
  if (s === "asc") list.sort((a, b) => a.price - b.price);
  if (s === "desc") list.sort((a, b) => b.price - a.price);
  if (s === "az") list.sort((a, b) => a.name.localeCompare(b.name));
  if (s === "rel") list.sort((a, b) => (b.tag ? 1 : 0) - (a.tag ? 1 : 0));
  const cname = cat === "all" ? "todas las categorías" : (DB.categorias.find(c => c.id === cat) || {}).nombre;
  $("results").innerHTML = `<b>${list.length}</b> producto${list.length === 1 ? "" : "s"} en ${cname}${q ? ` para “${q.replace(/</g, "&lt;")}”` : ""}`;
  $("grid").innerHTML = list.length ? list.map(card).join("") :
    `<div class="empty"><b>No lo tenemos en stock, pero lo pedimos por ti.</b><p>Repuestos de laptops e impresoras a pedido: llegan en un <b>máximo de 30 días</b>.</p><a class="btn btn--accent" target="_blank" rel="noopener" href="https://wa.me/${DB.whatsapp}?text=${encodeURIComponent("Hola Worktech 👋, quiero pedir un repuesto que no está en la tienda: *" + q + "*.\nMi equipo (marca y modelo) es: ")}">Pedir por WhatsApp</a> <a class="btn btn--line" href="index.html#apedido">Ver cómo funciona</a></div>`;
  paintIcons($("grid"));
}

function card(p, i) {
  const c = catOf(p), inCart = cart[p.id] || 0;
  const stock = p.service ? "Servicio" : p.digital ? "Entrega digital" : p.stock > 5 ? "En stock" : p.stock > 0 ? `Últimas ${p.stock} unidades` : "Agotado";
  const stockCls = p.stock > 5 || p.service || p.digital ? "ok" : p.stock > 0 ? "low" : "out";
  return `
  <article class="pcard" style="animation-delay:${Math.min(i, 10) * 35}ms">
    <div class="pcard__media" data-detail="${p.id}" role="button" tabindex="0" aria-label="Ver detalle de ${p.name}">
      ${p.tag ? `<span class="pcard__tag">${p.tag}</span>` : ""}
      ${p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : `<span class="pcard__icon"><svg class="i" data-i="${c.icono || "box"}"></svg></span><span class="pcard__ring"></span>`}
    </div>
    <div class="pcard__body">
      <p class="pcard__cat">${c.nombre || ""} · ${p.brand}</p>
      <h3><a href="?p=${encodeURIComponent(p.id)}" data-detail="${p.id}">${p.name}</a></h3>
      <p class="pcard__desc">${p.desc}</p>
      <p class="pcard__stock ${stockCls}">● ${stock} <a class="pcard__more" href="?p=${encodeURIComponent(p.id)}" data-detail="${p.id}">Ver detalle →</a></p>
      <a class="pcard__wa" target="_blank" rel="noopener" href="https://wa.me/${DB.whatsapp}?text=${encodeURIComponent(`Hola Worktech 👋, me interesa: *${p.name}* (código ${p.id}, ${money(p.price)}).\n${p.stock > 0 || p.service || p.digital ? "¿Está disponible?" : "¿Cuándo lo tendrán disponible?"}`)}"><svg class="i" data-i="message"></svg> ${p.stock > 0 || p.service || p.digital ? "Consultar por WhatsApp" : "Avisarme cuando llegue"}</a>
      <div class="pcard__buy">
        <div class="pcard__price">${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}<b>${money(p.price)}</b></div>
        ${inCart
          ? `<div class="qty" data-id="${p.id}"><button data-act="dec" aria-label="Quitar uno">−</button><span>${inCart}</span><button data-act="inc" aria-label="Agregar uno">+</button></div>`
          : `<button class="add" data-add="${p.id}" ${p.stock <= 0 ? "disabled" : ""}><svg class="i" data-i="cart"></svg> Agregar</button>`}
      </div>
    </div>
  </article>`;
}

// ---------- Carrito ----------
function setQty(id, n) {
  const p = byId(id); if (!p) return;
  const max = p.service || p.digital ? 99 : p.stock;
  const capped = n > max;
  if (capped) { toast(`Solo hay ${max} unidades disponibles`); n = max; }
  if (n <= 0) delete cart[id]; else cart[id] = n;
  save(); render(); renderCart();
  return !capped;
}
function renderCart() {
  const ids = Object.keys(cart);
  const count = ids.reduce((a, id) => a + cart[id], 0);
  const total = ids.reduce((a, id) => a + cart[id] * byId(id).price, 0);
  $("cartCount").textContent = count;
  $("cartCount").classList.toggle("is-on", count > 0);
  $("cartTotal").textContent = money(total);
  $("checkout").classList.toggle("is-empty", !ids.length);
  $("cartBody").innerHTML = ids.length ? ids.map(id => {
    const p = byId(id), c = catOf(p);
    return `<div class="line">
      <span class="line__i"><svg class="i" data-i="${c.icono || "box"}"></svg></span>
      <div class="line__info"><b>${p.name}</b><small>${money(p.price)} c/u</small>
        <div class="qty qty--sm" data-id="${id}"><button data-act="dec" aria-label="Quitar uno">−</button><span>${cart[id]}</span><button data-act="inc" aria-label="Agregar uno">+</button></div>
      </div>
      <div class="line__end"><b>${money(p.price * cart[id])}</b><button class="line__del" data-del="${id}">Quitar</button></div>
    </div>`;
  }).join("") : `<div class="cart__empty"><span><svg class="i" data-i="cart"></svg></span><b>Tu carrito está vacío</b><p>Agrega baterías, repuestos, licencias o servicios.</p></div>`;
  paintIcons($("cartBody"));
}
const openCart = o => {
  $("cart").classList.toggle("is-open", o); $("scrim").classList.toggle("is-open", o);
  $("cart").setAttribute("aria-hidden", !o); document.body.style.overflow = o ? "hidden" : "";
};

let toastT;
function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("is-show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-show"), 2200);
}

// ---------- Eventos ----------
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) { if (setQty(add.dataset.add, (cart[add.dataset.add] || 0) + 1)) { toast("✓ Agregado al carrito"); bump(); } return; }
  const q = e.target.closest(".qty button");
  if (q) { const id = q.parentElement.dataset.id; setQty(id, (cart[id] || 0) + (q.dataset.act === "inc" ? 1 : -1)); return; }
  const del = e.target.closest("[data-del]");
  if (del) { setQty(del.dataset.del, 0); return; }
  const c = e.target.closest(".cat");
  if (c) { cat = c.dataset.c; renderCats(); render(); history.replaceState(null, "", cat === "all" ? "tienda.html" : `?cat=${cat}`); return; }
  const fl = e.target.closest("[data-cat-link]");
  if (fl) { e.preventDefault(); cat = fl.dataset.catLink; renderCats(); render(); scrollTo({ top: 0, behavior: "smooth" }); }
});
function bump() { const b = $("cartBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
$("q").addEventListener("input", () => {
  if ($("q").value.trim() && cat !== "all") { cat = "all"; renderCats(); history.replaceState(null, "", "tienda.html"); }
  render();
});
$("sort").addEventListener("change", render);
$("cartBtn").addEventListener("click", () => openCart(true));
$("cartClose").addEventListener("click", () => openCart(false));
$("scrim").addEventListener("click", () => openCart(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") openCart(false); });
$("checkout").addEventListener("change", () => { $("addrWrap").classList.toggle("is-on", $("checkout").entrega.value.startsWith("Envío")); });

$("checkout").addEventListener("submit", async e => {
  e.preventDefault();
  const ids = Object.keys(cart); if (!ids.length) return toast("Tu carrito está vacío");
  const f = new FormData(e.target);
  let total = ids.reduce((a, id) => a + cart[id] * byId(id).price, 0);
  let lines = ids.map(id => { const p = byId(id); return `• ${cart[id]} × ${p.name} (${p.id}) — ${money(p.price * cart[id])}`; });
  // Abre la pestaña ya (evita el bloqueo de ventanas emergentes) y luego registra el pedido
  const win = window.open("", "_blank");
  let code = "";
  if (ONLINE) {
    const btn = e.submitter; if (btn) btn.disabled = true;
    try {
      const r = await fetch("/api/pedidos", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cliente: f.get("nombre"), telefono: f.get("telefono"), entrega: f.get("entrega"), direccion: f.get("direccion"),
          items: ids.map(id => ({ id, cantidad: cart[id] })) }) });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "No se pudo registrar el pedido");
      code = data.codigo; total = data.total; // precios confirmados por el servidor
      lines = data.items.map(i => `• ${i.cantidad} × ${i.nombre} (${i.id}) — ${money(i.precio * i.cantidad)}`);
    } catch (err) {
      if (win) win.close(); if (btn) btn.disabled = false;
      toast(err.message); refresh(); return;
    }
    if (btn) btn.disabled = false;
  }
  const msg = [code ? `Hola Worktech, hice el pedido *${code}* en la tienda:` : `Hola Worktech, quiero hacer este pedido:`, "", ...lines, "", `*Total: ${money(total)}*`,
    `Nombre: ${f.get("nombre")}`, f.get("telefono") ? `Celular: ${f.get("telefono")}` : null, `Entrega: ${f.get("entrega")}${f.get("entrega").startsWith("Envío") ? " — " + (f.get("direccion") || "-") : ""}`].filter(l => l !== null).join("\n");
  const wa = `https://wa.me/${DB.whatsapp}?text=${encodeURIComponent(msg)}`;
  if (win) { win.opener = null; win.location.href = wa; } else location.href = wa;
  if (code) {
    cart = {}; save(); render(); renderCart(); e.target.reset(); $("addrWrap").classList.remove("is-on");
    $("cartBody").innerHTML = `<div class="cart__empty cart__done"><span><svg class="i" data-i="check"></svg></span><b>¡Pedido ${code} recibido!</b><p>Te escribimos por WhatsApp para confirmar stock, pago y entrega.</p></div>`;
    paintIcons($("cartBody"));
  } else toast("Abriendo WhatsApp con tu pedido…");
});

async function refresh() {
  if (!ONLINE) return;
  try { const r = await fetch("/api/catalogo", { cache: "no-store" }); if (r.ok) { DB = await r.json(); Object.keys(cart).forEach(id => { if (!byId(id)) delete cart[id]; }); save(); render(); renderCart(); } } catch (e) {}
}

// Cabecera / menú
$("menuBtn").addEventListener("click", () => $("header").classList.toggle("is-open"));
$("year").textContent = new Date().getFullYear();

// Cubos de fondo (mismo estilo que la página principal)
(function cubes(svg, cols, rows, size) {
  const w = size * .866, out = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = c * w * 2 + (r % 2 ? w : 0), y = r * size * 1.5;
    out.push(`<g opacity="${(.25 + Math.random() * .75).toFixed(2)}">${cubeFaces(x, y, size, "cf-")}</g>`);
  }
  svg.setAttribute("viewBox", `0 ${-size} ${cols * w * 2} ${rows * size * 1.5 + size}`);
  svg.setAttribute("preserveAspectRatio", "xMaxYMid slice");
  svg.innerHTML = out.join("");
})($("shopCubes"), 10, 5, 40);


// ---------- Ficha de detalle del producto ----------
const esc3 = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pdEl = document.createElement("div");
pdEl.className = "pd"; pdEl.id = "pd"; pdEl.setAttribute("aria-hidden", "true");
pdEl.innerHTML = `<div class="pd__scrim" data-pd-close></div><div class="pd__box" role="dialog" aria-modal="true" aria-labelledby="pdTitle"><button class="pd__close" data-pd-close aria-label="Cerrar">✕</button><div class="pd__body" id="pdBody"></div></div>`;
document.body.appendChild(pdEl);
let pdId = null, pdQty = 1;
function stockInfo(p) {
  if (p.service) return ["ok", "Servicio", "Lo realizamos en nuestro local o a domicilio."];
  if (p.digital) return ["ok", "Entrega digital", "Te enviamos la licencia y te ayudamos a activarla."];
  if (p.stock > 5) return ["ok", "En stock", `${p.stock} unidades disponibles.`];
  if (p.stock > 0) return ["low", `Últimas ${p.stock} unidades`, "Pide pronto, quedan pocas."];
  return ["out", "Agotado", "Escríbenos y te avisamos cuando llegue."];
}
function openDetail(id, push = true) {
  const p = byId(id); if (!p) return;
  pdId = id; pdQty = 1;
  const c = catOf(p), [cls, st, stTxt] = stockInfo(p), max = p.service || p.digital ? 99 : p.stock;
  const related = DB.productos.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 3);
  const wa = `https://wa.me/${DB.whatsapp}?text=${encodeURIComponent(`Hola Worktech 👋, me interesa: *${p.name}* (código ${p.id}, ${money(p.price)}).\n${max > 0 ? "¿Está disponible?" : "¿Cuándo lo tendrán disponible?"}`)}`;
  $("pdBody").innerHTML = `
    <div class="pd__media">${p.tag ? `<span class="pcard__tag">${esc3(p.tag)}</span>` : ""}
      ${p.img ? `<img src="${esc3(p.img)}" alt="${esc3(p.name)}">` : `<span class="pd__icon"><svg class="i" data-i="${c.icono || "box"}"></svg></span><span class="pcard__ring"></span>`}</div>
    <div class="pd__info">
      <p class="pcard__cat">${esc3(c.nombre || "")} · ${esc3(p.brand)}</p>
      <h2 id="pdTitle">${esc3(p.name)}</h2>
      <div class="pd__price">${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}<b>${money(p.price)}</b>${p.oldPrice ? `<em>Ahorras ${money(p.oldPrice - p.price)}</em>` : ""}</div>
      <p class="pd__stock ${cls}">● <b>${st}</b> · ${stTxt}</p>
      <h3>Detalle</h3>
      <p class="pd__desc">${esc3(p.desc)}</p>
      <dl class="pd__specs">
        <div><dt>Código</dt><dd>${esc3(p.id)}</dd></div>
        <div><dt>Marca</dt><dd>${esc3(p.brand)}</dd></div>
        <div><dt>Categoría</dt><dd>${esc3(c.nombre || "-")}</dd></div>
        <div><dt>Entrega</dt><dd>${p.digital ? "Digital por WhatsApp" : "En tienda o envío en La Paz - El Alto"}</dd></div>
      </dl>
      <div class="pd__buy">
        ${max > 0 ? `<div class="qty" id="pdQty"><button data-pd-q="-1" aria-label="Quitar uno">−</button><span>1</span><button data-pd-q="1" aria-label="Agregar uno">+</button></div>
        <button class="btn btn--accent" data-pd-add><svg class="i" data-i="cart"></svg> Agregar al carrito</button>` : ""}
        <a class="btn btn--wa" href="${wa}" target="_blank" rel="noopener"><svg class="i" data-i="message"></svg> ${max > 0 ? "Consultar por WhatsApp" : "Avisarme cuando llegue"}</a>
      </div>
      <p class="pd__note"><svg class="i" data-i="shield"></svg> Te confirmamos compatibilidad con tu equipo antes de la entrega. Pago al recibir.</p>
      ${related.length ? `<h3>También en ${esc3(c.nombre || "esta categoría")}</h3><div class="pd__rel">${related.map(r => `
        <button data-detail="${esc3(r.id)}"><span><svg class="i" data-i="${c.icono || "box"}"></svg></span><b>${esc3(r.name)}</b><small>${money(r.price)}</small></button>`).join("")}</div>` : ""}
    </div>`;
  paintIcons($("pdBody"));
  pdEl.classList.add("is-open"); pdEl.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
  $("pdBody").scrollTop = 0; pdEl.querySelector(".pd__close").focus();
  if (push) history.replaceState(null, "", `?p=${encodeURIComponent(id)}`);
}
function closeDetail() {
  if (!pdEl.classList.contains("is-open")) return;
  pdEl.classList.remove("is-open"); pdEl.setAttribute("aria-hidden", "true"); document.body.style.overflow = "";
  const q = $("q").value.trim();
  history.replaceState(null, "", q ? `?q=${encodeURIComponent(q)}` : cat === "all" ? "tienda.html" : `?cat=${cat}`);
}
pdEl.addEventListener("click", e => {
  if (e.target.closest("[data-pd-close]")) return closeDetail();
  const qb = e.target.closest("[data-pd-q]");
  if (qb) { const p = byId(pdId), max = p.service || p.digital ? 99 : p.stock; pdQty = Math.min(max, Math.max(1, pdQty + +qb.dataset.pdQ)); $("pdQty").querySelector("span").textContent = pdQty; return; }
  if (e.target.closest("[data-pd-add]")) { if (setQty(pdId, (cart[pdId] || 0) + pdQty)) { toast(`✓ ${pdQty} agregado${pdQty > 1 ? "s" : ""} al carrito`); bump(); } closeDetail(); }
});
document.addEventListener("click", e => {
  const d = e.target.closest("[data-detail]");
  if (d) { e.preventDefault(); openDetail(d.dataset.detail); }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeDetail();
  const d = e.target.closest && e.target.closest("[data-detail][role=button]");
  if (d && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openDetail(d.dataset.detail); }
});

paintIcons();
init();
