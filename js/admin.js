// ===== Panel de administración Worktech =====
const $ = id => document.getElementById(id);
const money = n => "Bs " + Number(n).toLocaleString("es-BO", { maximumFractionDigits: 2 });
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fecha = s => new Date(s.replace(" ", "T") + "Z").toLocaleString("es-BO", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
const ICON_CHOICES = ["box", "zap", "plug", "monitor", "laptop", "ram", "drive", "printer", "key", "wrench", "cpu", "board", "fan", "smartphone", "camera", "wifi", "network", "tower", "shield", "tag", "settings"];
const ESTADO = { nuevo: "Nuevo", confirmado: "Confirmado", entregado: "Entregado", cancelado: "Cancelado" };

let CATS = [], PRODS = [], editing = null, imgValue = "";

async function api(path, opts = {}) {
  const r = await fetch("/api/" + path, {
    ...opts, credentials: "same-origin",
    headers: opts.method && opts.method !== "GET" ? { "Content-Type": "application/json" } : {},
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = await r.json().catch(() => ({}));
  if (r.status === 401 && !path.startsWith("admin/login")) { showLogin(false); throw new Error(data.error || "Sesión expirada"); }
  if (!r.ok) throw new Error(data.error || "Error " + r.status);
  return data;
}
let toastT;
function toast(msg, bad) {
  const t = $("toast"); t.textContent = msg; t.classList.toggle("bad", !!bad); t.classList.add("is-show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-show"), 2600);
}

// ---------- Acceso ----------
let registering = false;
function showLogin(first) {
  registering = first;
  $("app").hidden = true; $("login").hidden = false;
  $("loginTitle").textContent = first ? "Crea tu cuenta de administrador" : "Panel de administración";
  $("loginHint").textContent = first ? "Es la primera vez: elige un usuario y una contraseña segura (mínimo 8 caracteres). Solo tú podrás entrar al panel." : "Ingresa con tu usuario de administrador.";
  $("pass2Wrap").hidden = !first;
  $("loginBtn").textContent = first ? "Crear cuenta e ingresar" : "Ingresar";
  $("loginForm").clave.autocomplete = first ? "new-password" : "current-password";
}
$("loginForm").addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target; $("loginErr").textContent = "";
  if (registering && f.clave.value !== f.clave2.value) { $("loginErr").textContent = "Las contraseñas no coinciden"; return; }
  try {
    const r = await api(registering ? "admin/registro" : "admin/login", { method: "POST", body: { usuario: f.usuario.value, clave: f.clave.value } });
    f.reset(); enter(r.usuario);
  } catch (err) { $("loginErr").textContent = err.message; }
});
$("logout").addEventListener("click", async () => { await api("admin/logout", { method: "POST", body: {} }).catch(() => {}); showLogin(false); });

function enter(usuario) {
  $("login").hidden = true; $("app").hidden = false;
  $("userName").textContent = usuario; $("avatar").textContent = usuario[0].toUpperCase();
  paintIcons(); go(location.hash.slice(1) || "resumen");
}

// ---------- Navegación ----------
const TITLES = { resumen: "Resumen", cotizaciones: "Cotizaciones", pedidos: "Pedidos", productos: "Productos", categorias: "Categorías", cuenta: "Mi cuenta" };
function go(view) {
  if (!TITLES[view]) view = "resumen";
  document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("is-on", b.dataset.view === view));
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("is-on", v.dataset.v === view));
  $("viewTitle").textContent = TITLES[view];
  history.replaceState(null, "", "#" + view);
  ({ resumen: loadResumen, cotizaciones: () => loadCotizaciones(), pedidos: loadPedidos, productos: loadProductos, categorias: loadCategorias })[view]?.();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-view],[data-go]"); if (b) go(b.dataset.view || b.dataset.go);
});

// ---------- Resumen ----------
const pill = e => `<span class="pill pill--${e}">${ESTADO[e]}</span>`;
async function loadResumen() {
  const r = await api("admin/resumen");
  $("newBadge").textContent = r.pedidosNuevos || "";
  $("kpis").innerHTML = [
    ["receipt", "Pedidos nuevos", r.pedidosNuevos, "por atender"],
    ["chart", "Ventas del mes", money(r.ventasMes), "confirmadas y entregadas"],
    ["calendar", "Pedidos del mes", r.pedidosMes, "recibidos"],
    ["box", "Productos visibles", r.productos, "en la tienda"],
  ].map(([i, t, v, s]) => `<div class="kpi"><span class="kpi__i"><svg class="i" data-i="${i}"></svg></span><p>${t}</p><b>${v}</b><small>${s}</small></div>`).join("");
  $("lastOrders").innerHTML = r.ultimos.length ? r.ultimos.map(o => `
    <div class="row"><div><b>${o.codigo} · ${esc(o.cliente)}</b><small>${fecha(o.creado)} · ${esc(o.entrega)}</small></div><div class="row__end"><b>${money(o.total)}</b>${pill(o.estado)}</div></div>`).join("")
    : `<p class="muted">Aún no hay pedidos. Llegarán aquí cuando los clientes compren en la tienda.</p>`;
  $("lowStock").innerHTML = r.stockBajo.length ? r.stockBajo.map(p => `
    <div class="row"><div><b>${esc(p.name)}</b><small>${p.id}</small></div><div class="row__end"><span class="stock ${p.stock ? "low" : "out"}">${p.stock ? p.stock + " u." : "Agotado"}</span></div></div>`).join("")
    : `<p class="muted">Todo el inventario tiene más de 3 unidades.</p>`;
  paintIcons($("kpis"));
}

// ---------- Pedidos ----------
let orderFilter = "";
$("orderFilter").addEventListener("click", e => {
  const b = e.target.closest("[data-e]"); if (!b) return;
  orderFilter = b.dataset.e; $("orderFilter").querySelectorAll("button").forEach(x => x.classList.toggle("is-on", x === b)); loadPedidos();
});
async function loadPedidos() {
  const list = await api("admin/pedidos" + (orderFilter ? "?estado=" + orderFilter : ""));
  $("newBadge").textContent = orderFilter ? $("newBadge").textContent : list.filter(o => o.estado === "nuevo").length || "";
  $("orders").innerHTML = list.length ? list.map(o => {
    const tel = o.telefono.replace(/\D/g, ""); const wa = tel ? (tel.length === 8 ? "591" + tel : tel) : "";
    return `<article class="order" data-id="${o.id}">
      <div class="order__head">
        <div><b>${o.codigo}</b> ${pill(o.estado)}<small>${fecha(o.creado)}</small></div>
        <b class="order__total">${money(o.total)}</b>
      </div>
      <div class="order__client">
        <span><svg class="i" data-i="users"></svg>${esc(o.cliente)}</span>
        ${o.telefono ? `<a href="https://wa.me/${wa}" target="_blank" rel="noopener"><svg class="i" data-i="phone"></svg>${esc(o.telefono)}</a>` : ""}
        <span><svg class="i" data-i="${o.entrega.startsWith("Envío") ? "pin" : "home"}"></svg>${esc(o.entrega)}${o.direccion ? " — " + esc(o.direccion) : ""}</span>
      </div>
      <ul class="order__items">${o.items.map(i => `<li><span>${i.cantidad} ×</span> ${esc(i.nombre)} <small>${i.producto_id}</small><b>${money(i.precio * i.cantidad)}</b></li>`).join("")}</ul>
      <div class="order__foot">
        <input class="order__note" placeholder="Nota interna (ej: pagó por QR)" value="${esc(o.nota)}" maxlength="500">
        <select class="order__state">${Object.keys(ESTADO).map(k => `<option value="${k}" ${k === o.estado ? "selected" : ""}>${ESTADO[k]}</option>`).join("")}</select>
        <button class="btn btn--dark btn--sm order__save">Guardar</button>
      </div>
      ${o.stock_descontado ? `<p class="order__info">✓ Stock descontado del inventario</p>` : ""}
    </article>`;
  }).join("") : `<p class="muted center">No hay pedidos ${orderFilter ? "con estado “" + ESTADO[orderFilter].toLowerCase() + "”" : "todavía"}.</p>`;
  paintIcons($("orders"));
}
$("orders").addEventListener("click", async e => {
  const b = e.target.closest(".order__save"); if (!b) return;
  const card = b.closest(".order");
  try {
    const r = await api("admin/pedidos/" + card.dataset.id, { method: "PUT", body: { estado: card.querySelector(".order__state").value, nota: card.querySelector(".order__note").value } });
    toast(r.estado === "cancelado" ? "Pedido cancelado · stock devuelto" : r.stockDescontado ? "Pedido actualizado · stock descontado" : "Pedido actualizado");
    loadPedidos();
  } catch (err) { toast(err.message, true); }
});

// ---------- Productos ----------
async function loadCats() { CATS = await api("admin/categorias"); }
const catName = id => (CATS.find(c => c.id === id) || {}).nombre || id;
const catIcon = id => (CATS.find(c => c.id === id) || {}).icono || "box";
async function loadProductos() {
  [PRODS] = await Promise.all([api("admin/productos"), loadCats()]);
  const sel = $("pcat"), cur = sel.value;
  sel.innerHTML = `<option value="">Todas las categorías</option>` + CATS.map(c => `<option value="${c.id}">${esc(c.nombre)} (${c.productos})</option>`).join("");
  sel.value = cur; renderProds();
}
function renderProds() {
  const q = $("pq").value.trim().toLowerCase(), c = $("pcat").value;
  const list = PRODS.filter(p => (!c || p.cat === c) && (!q || (p.name + " " + p.brand + " " + p.id).toLowerCase().includes(q)));
  $("prodRows").innerHTML = list.length ? list.map(p => {
    const unlimited = p.digital || p.service;
    return `<tr data-id="${p.id}" class="${p.activo ? "" : "off"}">
      <td><div class="pcell">${p.img ? `<img src="${esc(p.img)}" alt="">` : `<span><svg class="i" data-i="${catIcon(p.cat)}"></svg></span>`}<div><b>${esc(p.name)}</b><small>${p.id} · ${esc(p.brand)}${p.tag ? ` · <em>${esc(p.tag)}</em>` : ""}</small></div></div></td>
      <td>${esc(catName(p.cat))}</td>
      <td class="r">${p.oldPrice ? `<s>${money(p.oldPrice)}</s> ` : ""}<b>${money(p.price)}</b></td>
      <td class="c">${unlimited ? `<span class="muted">${p.digital ? "Digital" : "Servicio"}</span>` : `<input class="stock-in ${p.stock <= 3 ? (p.stock ? "low" : "out") : ""}" type="number" min="0" value="${p.stock}" aria-label="Stock">`}</td>
      <td class="c"><label class="switch"><input type="checkbox" class="vis" ${p.activo ? "checked" : ""}><span></span></label></td>
      <td class="r"><button class="btn btn--line btn--sm edit">Editar</button></td>
    </tr>`;
  }).join("") : `<tr><td colspan="6" class="muted center">Sin resultados.</td></tr>`;
  paintIcons($("prodRows"));
}
$("pq").addEventListener("input", renderProds);
$("pcat").addEventListener("change", renderProds);
const bodyOf = p => ({ ...p, oldPrice: p.oldPrice ?? "" });
$("prodRows").addEventListener("change", async e => {
  const tr = e.target.closest("tr"); const p = PRODS.find(x => x.id === tr?.dataset.id); if (!p) return;
  try {
    if (e.target.classList.contains("stock-in")) {
      Object.assign(p, await api("admin/productos/" + p.id, { method: "PATCH", body: { stock: e.target.value } }));
      toast(`Stock de ${p.id} actualizado a ${p.stock}`);
    } else if (e.target.classList.contains("vis")) {
      Object.assign(p, await api("admin/productos/" + p.id, { method: "PUT", body: bodyOf({ ...p, activo: e.target.checked }) }));
      toast(p.activo ? "Producto visible en la tienda" : "Producto oculto de la tienda");
    }
    renderProds();
  } catch (err) { toast(err.message, true); renderProds(); }
});
$("prodRows").addEventListener("click", e => {
  if (!e.target.closest(".edit")) return;
  openProd(PRODS.find(p => p.id === e.target.closest("tr").dataset.id));
});
$("newProd").addEventListener("click", () => openProd(null));

function setImg(v) {
  imgValue = v || "";
  $("imgPrev").innerHTML = imgValue ? `<img src="${esc(imgValue)}" alt="">` : `<svg class="i" data-i="${catIcon($("fCat").value)}"></svg>`;
  $("imgClear").hidden = !imgValue; paintIcons($("imgPrev"));
}
function openProd(p) {
  editing = p; const f = $("prodForm");
  f.reset(); $("prodErr").textContent = "";
  $("fCat").innerHTML = CATS.map(c => `<option value="${c.id}">${esc(c.nombre)}</option>`).join("");
  $("prodModalTitle").textContent = p ? "Editar " + p.id : "Nuevo producto";
  $("prodDelete").hidden = !p;
  const d = p || { cat: $("pcat").value || CATS[0]?.id, activo: true, stock: 0 };
  ["name", "brand", "desc", "price", "oldPrice", "stock", "tag", "cat"].forEach(k => { if (d[k] !== undefined) f[k].value = d[k]; });
  f.digital.checked = !!d.digital; f.service.checked = !!d.service; f.activo.checked = d.activo !== false;
  setImg(d.img); $("prodModal").showModal();
}
$("fCat").addEventListener("change", () => { if (!imgValue) setImg(""); });
$("imgClear").addEventListener("click", () => setImg(""));
$("imgFile").addEventListener("change", async e => {
  const file = e.target.files[0]; e.target.value = ""; if (!file) return;
  if (file.size > 2.5 * 1024 * 1024) return toast("La imagen supera 2.5 MB", true);
  const data = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(file); });
  try { setImg((await api("admin/imagen", { method: "POST", body: { data } })).img); toast("Foto subida"); }
  catch (err) { toast(err.message, true); }
});
$("prodForm").addEventListener("submit", async e => {
  if (e.submitter?.value !== "save") return;
  e.preventDefault(); const f = e.target;
  const body = { cat: f.cat.value, name: f.name.value, brand: f.brand.value, desc: f.desc.value, price: f.price.value, oldPrice: f.oldPrice.value,
    stock: f.stock.value, tag: f.tag.value, img: imgValue, digital: f.digital.checked, service: f.service.checked, activo: f.activo.checked };
  try {
    await api("admin/productos" + (editing ? "/" + editing.id : ""), { method: editing ? "PUT" : "POST", body });
    $("prodModal").close(); toast(editing ? "Producto actualizado" : "Producto creado"); loadProductos();
  } catch (err) { $("prodErr").textContent = err.message; }
});
$("prodDelete").addEventListener("click", async () => {
  if (!editing || !confirm(`¿Eliminar "${editing.name}" de forma permanente?\nSi solo quieres dejar de mostrarlo, desmarca "Visible en la tienda".`)) return;
  try { await api("admin/productos/" + editing.id, { method: "DELETE" }); $("prodModal").close(); toast("Producto eliminado"); loadProductos(); }
  catch (err) { toast(err.message, true); }
});

// ---------- Categorías ----------
$("catIcon").innerHTML = ICON_CHOICES.map(i => `<option value="${i}">Ícono: ${i}</option>`).join("");
async function loadCategorias() {
  await loadCats();
  $("catList").innerHTML = CATS.map(c => `
    <div class="catrow" data-id="${c.id}">
      <span class="catrow__i"><svg class="i" data-i="${c.icono}"></svg></span>
      <input class="catrow__name" value="${esc(c.nombre)}" maxlength="60" aria-label="Nombre">
      <select class="catrow__icon">${ICON_CHOICES.map(i => `<option ${i === c.icono ? "selected" : ""}>${i}</option>`).join("")}</select>
      <small>${c.productos} producto${c.productos === 1 ? "" : "s"}</small>
      <button class="btn btn--line btn--sm cat-save">Guardar</button>
      <button class="link danger cat-del" ${c.productos ? "disabled title='Tiene productos'" : ""}>Eliminar</button>
    </div>`).join("");
  paintIcons($("catList"));
}
$("catForm").addEventListener("submit", async e => {
  e.preventDefault();
  try { await api("admin/categorias", { method: "POST", body: { nombre: e.target.nombre.value, icono: e.target.icono.value } }); e.target.reset(); toast("Categoría creada"); loadCategorias(); }
  catch (err) { toast(err.message, true); }
});
$("catList").addEventListener("change", e => {
  if (!e.target.classList.contains("catrow__icon")) return;
  const s = e.target.closest(".catrow").querySelector(".catrow__i"); s.innerHTML = `<svg class="i" data-i="${e.target.value}"></svg>`; paintIcons(s);
});
$("catList").addEventListener("click", async e => {
  const row = e.target.closest(".catrow"); if (!row) return;
  try {
    if (e.target.closest(".cat-save")) {
      await api("admin/categorias/" + row.dataset.id, { method: "PUT", body: { nombre: row.querySelector(".catrow__name").value, icono: row.querySelector(".catrow__icon").value } });
      toast("Categoría guardada");
    } else if (e.target.closest(".cat-del")) {
      if (!confirm("¿Eliminar esta categoría?")) return;
      await api("admin/categorias/" + row.dataset.id, { method: "DELETE" }); toast("Categoría eliminada"); loadCategorias();
    }
  } catch (err) { toast(err.message, true); }
});

// ---------- Cuenta ----------
$("passForm").addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target;
  if (f.nueva.value !== f.nueva2.value) return toast("Las contraseñas nuevas no coinciden", true);
  try { await api("admin/clave", { method: "PUT", body: { actual: f.actual.value, nueva: f.nueva.value } }); f.reset(); toast("Contraseña actualizada"); }
  catch (err) { toast(err.message, true); }
});

// ---------- Inicio ----------
// Espera a que carguen todos los scripts del panel (cotizaciones.js va después de este)
addEventListener("DOMContentLoaded", async () => {
  try {
    const s = await fetch("/api/admin/estado", { credentials: "same-origin" }).then(r => r.json());
    if (s.usuario) enter(s.usuario); else showLogin(s.necesitaRegistro);
  } catch (e) {
    document.body.innerHTML = `<p style="padding:40px;font-family:sans-serif">El panel necesita el servidor de Worktech. Ejecútalo con <code>node server.js</code> y abre <code>http://localhost:5173/admin.html</code>.</p>`;
  }
  paintIcons();
});
