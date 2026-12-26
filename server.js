// ===== Worktech — servidor web + API + base de datos SQLite =====
// Requisitos: Node.js 22.5 o superior (usa el módulo integrado node:sqlite). Sin dependencias externas.
// Uso: node server.js
// Variables de entorno (todas opcionales, ver .env.example):
//   PORT=5173               Puerto donde escucha el servidor
//   DB_FILE=data/worktech.db Archivo de la base de datos SQLite (ponlo en un disco persistente)
//   UPLOADS_DIR=uploads     Carpeta de fotos subidas desde el panel (también en disco persistente)
//   SITE_URL=https://tudominio.com  Dominio público, para sitemap.xml y robots.txt
//   TRUST_PROXY=1           Actívalo si hay un proxy delante (Nginx, Railway, Render, Fly, Cloudflare)
"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const zlib = require("node:zlib");
const { DatabaseSync } = require("node:sqlite");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 5173;
const DB_FILE = path.resolve(ROOT, process.env.DB_FILE || "data/worktech.db");
const UPLOADS = path.resolve(ROOT, process.env.UPLOADS_DIR || "uploads");
const SITE_URL = (process.env.SITE_URL || "").replace(/\/+$/, "");
const TRUST_PROXY = process.env.TRUST_PROXY === "1";
const SESSION_HOURS = 12;
fs.mkdirSync(UPLOADS, { recursive: true });
fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });

// ---------- Base de datos ----------
const db = new DatabaseSync(DB_FILE);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS ajustes (clave TEXT PRIMARY KEY, valor TEXT);
  CREATE TABLE IF NOT EXISTS categorias (
    id TEXT PRIMARY KEY, nombre TEXT NOT NULL, icono TEXT NOT NULL DEFAULT 'box', orden INTEGER NOT NULL DEFAULT 0);
  CREATE TABLE IF NOT EXISTS productos (
    id TEXT PRIMARY KEY, cat TEXT NOT NULL REFERENCES categorias(id),
    name TEXT NOT NULL, brand TEXT NOT NULL DEFAULT '', descripcion TEXT NOT NULL DEFAULT '',
    price REAL NOT NULL CHECK (price >= 0), old_price REAL, stock INTEGER NOT NULL DEFAULT 0,
    tag TEXT NOT NULL DEFAULT '', img TEXT NOT NULL DEFAULT '',
    digital INTEGER NOT NULL DEFAULT 0, service INTEGER NOT NULL DEFAULT 0, activo INTEGER NOT NULL DEFAULT 1,
    creado TEXT NOT NULL DEFAULT (datetime('now')), actualizado TEXT NOT NULL DEFAULT (datetime('now')));
  CREATE TABLE IF NOT EXISTS pedidos (
    id INTEGER PRIMARY KEY AUTOINCREMENT, cliente TEXT NOT NULL, telefono TEXT NOT NULL DEFAULT '',
    entrega TEXT NOT NULL, direccion TEXT NOT NULL DEFAULT '', total REAL NOT NULL,
    estado TEXT NOT NULL DEFAULT 'nuevo', stock_descontado INTEGER NOT NULL DEFAULT 0, nota TEXT NOT NULL DEFAULT '',
    creado TEXT NOT NULL DEFAULT (datetime('now')), actualizado TEXT NOT NULL DEFAULT (datetime('now')));
  CREATE TABLE IF NOT EXISTS pedido_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT, pedido_id INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
    producto_id TEXT NOT NULL, nombre TEXT NOT NULL, precio REAL NOT NULL, cantidad INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT, usuario TEXT NOT NULL UNIQUE, hash TEXT NOT NULL, salt TEXT NOT NULL,
    creado TEXT NOT NULL DEFAULT (datetime('now')));
  CREATE TABLE IF NOT EXISTS sesiones (token TEXT PRIMARY KEY, usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE, expira INTEGER NOT NULL);
`);

// Carga inicial desde data/productos.json (solo si la base está vacía)
if (db.prepare("SELECT COUNT(*) n FROM categorias").get().n === 0) {
  const seed = JSON.parse(fs.readFileSync(path.join(ROOT, "data/productos.json"), "utf8"));
  const ic = db.prepare("INSERT INTO categorias (id, nombre, icono, orden) VALUES (?, ?, ?, ?)");
  const ip = db.prepare(`INSERT INTO productos (id, cat, name, brand, descripcion, price, old_price, stock, tag, img, digital, service)
                         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  db.exec("BEGIN");
  seed.categorias.forEach((c, i) => ic.run(c.id, c.nombre, c.icono, i));
  seed.productos.forEach(p => ip.run(p.id, p.cat, p.name, p.brand || "", p.desc || "", p.price, p.oldPrice ?? null,
    p.stock ?? 0, p.tag || "", p.img || "", p.digital ? 1 : 0, p.service ? 1 : 0));
  const aj = db.prepare("INSERT OR REPLACE INTO ajustes (clave, valor) VALUES (?, ?)");
  aj.run("moneda", seed.moneda || "Bs"); aj.run("whatsapp", seed.whatsapp || "59163077755");
  db.exec("COMMIT");
  console.log(`Base de datos creada con ${seed.productos.length} productos de ejemplo.`);
}
const ajuste = k => (db.prepare("SELECT valor FROM ajustes WHERE clave = ?").get(k) || {}).valor;

const toProduct = r => r && ({
  id: r.id, cat: r.cat, name: r.name, brand: r.brand, desc: r.descripcion, price: r.price,
  oldPrice: r.old_price ?? undefined, stock: r.stock, tag: r.tag || undefined, img: r.img || undefined,
  digital: !!r.digital, service: !!r.service, activo: !!r.activo, actualizado: r.actualizado,
});

// ---------- Utilidades HTTP ----------
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2" };
const BLOCKED = [/^\/server\.js$/i, /^\/data\/.*\.db/i, /^\/\./, /\/\./, /^\/node_modules\//i, /\.md$/i, /^\/package(-lock)?\.json$/i, /^\/dockerfile$/i, /^\/deploy\//i];
const isHttps = req => req.socket.encrypted || (TRUST_PROXY && (req.headers["x-forwarded-proto"] || "").split(",")[0].trim() === "https");
const SECURITY = { "X-Content-Type-Options": "nosniff", "X-Frame-Options": "SAMEORIGIN", "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()" };
const GZIP = new Set([".html", ".css", ".js", ".json", ".svg"]);
const gzCache = new Map();

function send(res, status, body, headers = {}) {
  const isObj = typeof body === "object" && !Buffer.isBuffer(body);
  res.writeHead(status, { "Content-Type": isObj ? "application/json; charset=utf-8" : "text/plain; charset=utf-8",
    ...SECURITY, "Cache-Control": "no-store", ...headers });
  res.end(isObj ? JSON.stringify(body) : body);
}
const fail = (res, status, error) => send(res, status, { error });

function readBody(req, limit = 100 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on("data", c => { size += c.length; if (size > limit) { reject(Object.assign(new Error("Contenido demasiado grande"), { status: 413 })); req.destroy(); } else chunks.push(c); });
    req.on("end", () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString("utf8")) : {}); } catch (e) { reject(Object.assign(new Error("JSON inválido"), { status: 400 })); } });
    req.on("error", reject);
  });
}

function serveStatic(req, res, pathname) {
  if (pathname === "/") pathname = "/index.html";
  if (BLOCKED.some(rx => rx.test(pathname))) return fail(res, 404, "No encontrado");
  let file, base = ROOT;
  try { file = decodeURIComponent(pathname); } catch (e) { return fail(res, 400, "Ruta no válida"); }
  if (file.startsWith("/uploads/")) { base = UPLOADS; file = file.slice("/uploads".length); }
  file = path.normalize(path.join(base, file));
  if (!file.startsWith(base + path.sep)) return fail(res, 403, "Prohibido");
  const type = MIME[path.extname(file).toLowerCase()];
  if (!type) return fail(res, 404, "No encontrado");
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return fail(res, 404, "No encontrado");
    const ext = path.extname(file).toLowerCase(), etag = `W/"${st.size.toString(16)}-${st.mtimeMs.toString(16)}"`;
    const headers = { ...SECURITY, "Content-Type": type, ETag: etag, Vary: "Accept-Encoding",
      "Cache-Control": base === UPLOADS ? "public, max-age=2592000, immutable" : "no-cache" };
    if (isHttps(req)) headers["Strict-Transport-Security"] = "max-age=31536000";
    if (req.headers["if-none-match"] === etag) { res.writeHead(304, headers); return res.end(); }
    fs.readFile(file, (err2, data) => {
      if (err2) return fail(res, 404, "No encontrado");
      if (GZIP.has(ext) && /\bgzip\b/.test(req.headers["accept-encoding"] || "")) {
        let gz = gzCache.get(file);
        if (!gz || gz.etag !== etag) { gz = { etag, data: zlib.gzipSync(data, { level: 9 }) }; gzCache.set(file, gz); }
        headers["Content-Encoding"] = "gzip"; data = gz.data;
      }
      res.writeHead(200, headers);
      res.end(req.method === "HEAD" ? undefined : data);
    });
  });
}

// ---------- Autenticación ----------
const hashPass = (pass, salt) => crypto.scryptSync(pass, salt, 64).toString("hex");
const cookies = req => Object.fromEntries((req.headers.cookie || "").split(";").map(c => c.trim().split("=").map(decodeURIComponent)).filter(c => c[0]));
function currentUser(req) {
  const token = cookies(req).wt_session; if (!token) return null;
  const row = db.prepare(`SELECT u.id, u.usuario, s.expira FROM sesiones s JOIN usuarios u ON u.id = s.usuario_id WHERE s.token = ?`).get(token);
  if (!row || row.expira < Date.now()) { if (row) db.prepare("DELETE FROM sesiones WHERE token = ?").run(token); return null; }
  return { id: row.id, usuario: row.usuario, token };
}
function startSession(req, res, userId) {
  const token = crypto.randomBytes(32).toString("hex");
  db.prepare("DELETE FROM sesiones WHERE expira < ?").run(Date.now());
  db.prepare("INSERT INTO sesiones (token, usuario_id, expira) VALUES (?, ?, ?)").run(token, userId, Date.now() + SESSION_HOURS * 3600e3);
  res.setHeader("Set-Cookie", `wt_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_HOURS * 3600}${isHttps(req) ? "; Secure" : ""}`);
}
// Bloqueo tras 5 intentos fallidos por 10 minutos (por IP)
const attempts = new Map();
const ipOf = req => (TRUST_PROXY && (req.headers["x-forwarded-for"] || "").split(",")[0].trim()) || req.socket.remoteAddress || "?";
function isLocked(ip) { const a = attempts.get(ip); return a && a.count >= 5 && Date.now() - a.last < 10 * 60e3; }
function noteFail(ip) { const a = attempts.get(ip) || { count: 0, last: 0 }; if (Date.now() - a.last > 10 * 60e3) a.count = 0; a.count++; a.last = Date.now(); attempts.set(ip, a); }

// ---------- Validación ----------
const str = (v, max = 300) => String(v ?? "").trim().slice(0, max);
const slug = v => str(v, 40).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function productInput(b) {
  const p = {
    cat: str(b.cat, 40), name: str(b.name, 140), brand: str(b.brand, 80), desc: str(b.desc, 600),
    price: Number(b.price), old_price: b.oldPrice === "" || b.oldPrice == null ? null : Number(b.oldPrice),
    stock: Math.trunc(Number(b.stock)), tag: str(b.tag, 30), img: str(b.img, 300),
    digital: b.digital ? 1 : 0, service: b.service ? 1 : 0, activo: b.activo === false ? 0 : 1,
  };
  if (!p.name) return { error: "El nombre es obligatorio" };
  if (!db.prepare("SELECT 1 FROM categorias WHERE id = ?").get(p.cat)) return { error: "Categoría no válida" };
  if (!Number.isFinite(p.price) || p.price < 0) return { error: "Precio no válido" };
  if (p.old_price !== null && (!Number.isFinite(p.old_price) || p.old_price < 0)) return { error: "Precio anterior no válido" };
  if (!Number.isFinite(p.stock) || p.stock < 0) return { error: "Stock no válido" };
  if (p.img && !/^(uploads\/[\w.-]+|https:\/\/[^\s"'<>]+)$/.test(p.img)) return { error: "Imagen no válida" };
  return { p };
}
function nextProductId() {
  const last = db.prepare("SELECT id FROM productos WHERE id LIKE 'WT-%' ORDER BY CAST(substr(id, 4) AS INTEGER) DESC LIMIT 1").get();
  return "WT-" + String((last ? parseInt(last.id.slice(3), 10) : 0) + 1).padStart(3, "0");
}
const ESTADOS = ["nuevo", "confirmado", "entregado", "cancelado"];
const pedidoCode = id => "P-" + String(id).padStart(5, "0");

// ---------- Rutas de la API ----------
async function api(req, res, url) {
  const { pathname } = url, m = req.method;
  const seg = pathname.split("/").filter(Boolean); // ["api", ...]

  // --- Público ---
  if (m === "GET" && pathname === "/api/catalogo") {
    return send(res, 200, {
      moneda: ajuste("moneda"), whatsapp: ajuste("whatsapp"),
      categorias: db.prepare("SELECT id, nombre, icono FROM categorias ORDER BY orden, nombre").all(),
      productos: db.prepare("SELECT * FROM productos WHERE activo = 1 ORDER BY creado, id").all().map(toProduct),
    });
  }
  if (m === "POST" && pathname === "/api/pedidos") {
    const b = await readBody(req);
    const cliente = str(b.cliente, 80), telefono = str(b.telefono, 20).replace(/[^\d+ ]/g, "");
    const entrega = b.entrega === "Envío a domicilio" ? "Envío a domicilio" : "Retiro en tienda";
    const direccion = entrega === "Envío a domicilio" ? str(b.direccion, 200) : "";
    if (!cliente) return fail(res, 400, "Indica tu nombre");
    if (!Array.isArray(b.items) || !b.items.length || b.items.length > 50) return fail(res, 400, "El carrito está vacío");
    const items = [];
    for (const it of b.items) {
      const p = db.prepare("SELECT * FROM productos WHERE id = ? AND activo = 1").get(str(it.id, 20));
      const qty = Math.trunc(Number(it.cantidad));
      if (!p || !(qty > 0 && qty <= 99)) return fail(res, 400, "Hay productos no disponibles en tu carrito");
      if (!p.digital && !p.service && qty > p.stock) return fail(res, 409, `Solo quedan ${p.stock} unidades de ${p.name}`);
      items.push({ id: p.id, nombre: p.name, precio: p.price, cantidad: qty }); // el precio lo pone el servidor
    }
    const total = items.reduce((a, i) => a + i.precio * i.cantidad, 0);
    db.exec("BEGIN");
    const r = db.prepare("INSERT INTO pedidos (cliente, telefono, entrega, direccion, total) VALUES (?, ?, ?, ?, ?)").run(cliente, telefono, entrega, direccion, total);
    const ins = db.prepare("INSERT INTO pedido_items (pedido_id, producto_id, nombre, precio, cantidad) VALUES (?, ?, ?, ?, ?)");
    items.forEach(i => ins.run(r.lastInsertRowid, i.id, i.nombre, i.precio, i.cantidad));
    db.exec("COMMIT");
    return send(res, 201, { codigo: pedidoCode(r.lastInsertRowid), total, items });
  }

  // --- Administración: sesión ---
  if (seg[1] !== "admin") return fail(res, 404, "Ruta no encontrada");
  const sub = seg.slice(2);
  const noUsers = db.prepare("SELECT COUNT(*) n FROM usuarios").get().n === 0;

  if (m === "GET" && sub[0] === "estado") {
    const u = currentUser(req);
    return send(res, 200, { necesitaRegistro: noUsers, usuario: u ? u.usuario : null });
  }
  if (m === "POST" && sub[0] === "registro") {
    if (!noUsers) return fail(res, 403, "Ya existe un administrador");
    const b = await readBody(req);
    const usuario = str(b.usuario, 40), clave = String(b.clave || "");
    if (usuario.length < 3) return fail(res, 400, "El usuario debe tener al menos 3 caracteres");
    if (clave.length < 8) return fail(res, 400, "La contraseña debe tener al menos 8 caracteres");
    const salt = crypto.randomBytes(16).toString("hex");
    const r = db.prepare("INSERT INTO usuarios (usuario, hash, salt) VALUES (?, ?, ?)").run(usuario, hashPass(clave, salt), salt);
    startSession(req, res, r.lastInsertRowid);
    return send(res, 201, { usuario });
  }
  if (m === "POST" && sub[0] === "login") {
    const ip = ipOf(req);
    if (isLocked(ip)) return fail(res, 429, "Demasiados intentos. Espera 10 minutos.");
    const b = await readBody(req);
    const u = db.prepare("SELECT * FROM usuarios WHERE usuario = ?").get(str(b.usuario, 40));
    const ok = u && crypto.timingSafeEqual(Buffer.from(hashPass(String(b.clave || ""), u.salt), "hex"), Buffer.from(u.hash, "hex"));
    if (!ok) { noteFail(ip); return fail(res, 401, "Usuario o contraseña incorrectos"); }
    attempts.delete(ip); startSession(req, res, u.id);
    return send(res, 200, { usuario: u.usuario });
  }
  if (m === "POST" && sub[0] === "logout") {
    const u = currentUser(req); if (u) db.prepare("DELETE FROM sesiones WHERE token = ?").run(u.token);
    res.setHeader("Set-Cookie", "wt_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0");
    return send(res, 200, { ok: true });
  }

  // --- Todo lo demás requiere sesión ---
  const user = currentUser(req);
  if (!user) return fail(res, 401, "Inicia sesión");
  if (m !== "GET" && !(req.headers["content-type"] || "").includes("application/json")) return fail(res, 415, "Se espera JSON");

  if (m === "GET" && sub[0] === "resumen") {
    const q = s => db.prepare(s).get();
    return send(res, 200, {
      productos: q("SELECT COUNT(*) n FROM productos WHERE activo = 1").n,
      pedidosNuevos: q("SELECT COUNT(*) n FROM pedidos WHERE estado = 'nuevo'").n,
      ventasMes: q("SELECT COALESCE(SUM(total), 0) n FROM pedidos WHERE estado IN ('confirmado','entregado') AND creado >= date('now','start of month')").n,
      pedidosMes: q("SELECT COUNT(*) n FROM pedidos WHERE creado >= date('now','start of month')").n,
      stockBajo: db.prepare("SELECT * FROM productos WHERE activo = 1 AND digital = 0 AND service = 0 AND stock <= 3 ORDER BY stock").all().map(toProduct),
      ultimos: db.prepare("SELECT * FROM pedidos ORDER BY id DESC LIMIT 5").all().map(p => ({ ...p, codigo: pedidoCode(p.id) })),
    });
  }

  // Productos
  if (sub[0] === "productos") {
    const id = sub[1] && decodeURIComponent(sub[1]);
    if (m === "GET" && !id) return send(res, 200, db.prepare("SELECT * FROM productos ORDER BY cat, name").all().map(toProduct));
    if (m === "POST" && !id) {
      const { p, error } = productInput(await readBody(req)); if (error) return fail(res, 400, error);
      const nid = nextProductId();
      db.prepare(`INSERT INTO productos (id, cat, name, brand, descripcion, price, old_price, stock, tag, img, digital, service, activo)
                  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(nid, p.cat, p.name, p.brand, p.desc, p.price, p.old_price, p.stock, p.tag, p.img, p.digital, p.service, p.activo);
      return send(res, 201, toProduct(db.prepare("SELECT * FROM productos WHERE id = ?").get(nid)));
    }
    if (id && !db.prepare("SELECT 1 FROM productos WHERE id = ?").get(id)) return fail(res, 404, "Producto no encontrado");
    if (m === "PUT" && id) {
      const { p, error } = productInput(await readBody(req)); if (error) return fail(res, 400, error);
      db.prepare(`UPDATE productos SET cat=?, name=?, brand=?, descripcion=?, price=?, old_price=?, stock=?, tag=?, img=?, digital=?, service=?, activo=?, actualizado=datetime('now') WHERE id=?`)
        .run(p.cat, p.name, p.brand, p.desc, p.price, p.old_price, p.stock, p.tag, p.img, p.digital, p.service, p.activo, id);
      return send(res, 200, toProduct(db.prepare("SELECT * FROM productos WHERE id = ?").get(id)));
    }
    if (m === "PATCH" && id) { // ajuste rápido de stock
      const b = await readBody(req); const s = Math.trunc(Number(b.stock));
      if (!Number.isFinite(s) || s < 0) return fail(res, 400, "Stock no válido");
      db.prepare("UPDATE productos SET stock = ?, actualizado = datetime('now') WHERE id = ?").run(s, id);
      return send(res, 200, toProduct(db.prepare("SELECT * FROM productos WHERE id = ?").get(id)));
    }
    if (m === "DELETE" && id) {
      db.prepare("DELETE FROM productos WHERE id = ?").run(id);
      return send(res, 200, { ok: true });
    }
  }

  // Categorías
  if (sub[0] === "categorias") {
    const id = sub[1] && decodeURIComponent(sub[1]);
    if (m === "GET" && !id) return send(res, 200, db.prepare(`SELECT c.*, (SELECT COUNT(*) FROM productos p WHERE p.cat = c.id) productos FROM categorias c ORDER BY orden, nombre`).all());
    if (m === "POST" && !id) {
      const b = await readBody(req); const nombre = str(b.nombre, 60), cid = slug(b.nombre), icono = str(b.icono, 30) || "box";
      if (!nombre || !cid) return fail(res, 400, "Nombre no válido");
      if (db.prepare("SELECT 1 FROM categorias WHERE id = ?").get(cid)) return fail(res, 409, "Esa categoría ya existe");
      const orden = db.prepare("SELECT COALESCE(MAX(orden), 0) + 1 n FROM categorias").get().n;
      db.prepare("INSERT INTO categorias (id, nombre, icono, orden) VALUES (?, ?, ?, ?)").run(cid, nombre, icono, orden);
      return send(res, 201, { id: cid, nombre, icono, orden });
    }
    if (m === "PUT" && id) {
      const b = await readBody(req); const nombre = str(b.nombre, 60), icono = str(b.icono, 30) || "box";
      if (!nombre) return fail(res, 400, "Nombre no válido");
      db.prepare("UPDATE categorias SET nombre = ?, icono = ? WHERE id = ?").run(nombre, icono, id);
      return send(res, 200, { ok: true });
    }
    if (m === "DELETE" && id) {
      if (db.prepare("SELECT 1 FROM productos WHERE cat = ?").get(id)) return fail(res, 409, "La categoría tiene productos. Muévelos o elimínalos primero.");
      db.prepare("DELETE FROM categorias WHERE id = ?").run(id);
      return send(res, 200, { ok: true });
    }
  }

  // Pedidos
  if (sub[0] === "pedidos") {
    const id = Number(sub[1]);
    if (m === "GET" && !sub[1]) {
      const estado = url.searchParams.get("estado");
      const rows = ESTADOS.includes(estado) ? db.prepare("SELECT * FROM pedidos WHERE estado = ? ORDER BY id DESC").all(estado) : db.prepare("SELECT * FROM pedidos ORDER BY id DESC LIMIT 300").all();
      const items = db.prepare("SELECT * FROM pedido_items WHERE pedido_id = ?");
      return send(res, 200, rows.map(p => ({ ...p, codigo: pedidoCode(p.id), items: items.all(p.id) })));
    }
    if (m === "PUT" && id) {
      const b = await readBody(req);
      const ped = db.prepare("SELECT * FROM pedidos WHERE id = ?").get(id);
      if (!ped) return fail(res, 404, "Pedido no encontrado");
      const estado = ESTADOS.includes(b.estado) ? b.estado : ped.estado;
      const nota = b.nota !== undefined ? str(b.nota, 500) : ped.nota;
      const items = db.prepare("SELECT * FROM pedido_items WHERE pedido_id = ?").all(id);
      const physical = db.prepare("SELECT digital, service FROM productos WHERE id = ?");
      const adjust = db.prepare("UPDATE productos SET stock = MAX(stock + ?, 0), actualizado = datetime('now') WHERE id = ?");
      let descontado = ped.stock_descontado;
      db.exec("BEGIN");
      // Descuenta stock al confirmar o entregar; lo devuelve si se cancela
      if (["confirmado", "entregado"].includes(estado) && !descontado) {
        items.forEach(i => { const p = physical.get(i.producto_id); if (p && !p.digital && !p.service) adjust.run(-i.cantidad, i.producto_id); });
        descontado = 1;
      } else if (estado === "cancelado" && descontado) {
        items.forEach(i => { const p = physical.get(i.producto_id); if (p && !p.digital && !p.service) adjust.run(i.cantidad, i.producto_id); });
        descontado = 0;
      }
      db.prepare("UPDATE pedidos SET estado = ?, nota = ?, stock_descontado = ?, actualizado = datetime('now') WHERE id = ?").run(estado, nota, descontado, id);
      db.exec("COMMIT");
      return send(res, 200, { ok: true, estado, stockDescontado: !!descontado });
    }
  }

  // Imágenes de productos
  if (m === "POST" && sub[0] === "imagen") {
    const b = await readBody(req, 4 * 1024 * 1024);
    const mt = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(b.data || ""));
    if (!mt) return fail(res, 400, "Usa una imagen PNG, JPG o WEBP");
    const buf = Buffer.from(mt[2], "base64");
    if (buf.length > 2.5 * 1024 * 1024) return fail(res, 413, "La imagen supera 2.5 MB");
    const name = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${mt[1] === "jpeg" ? "jpg" : mt[1]}`;
    fs.writeFileSync(path.join(UPLOADS, name), buf);
    return send(res, 201, { img: "uploads/" + name });
  }

  // Cambiar contraseña
  if (m === "PUT" && sub[0] === "clave") {
    const b = await readBody(req);
    const u = db.prepare("SELECT * FROM usuarios WHERE id = ?").get(user.id);
    if (hashPass(String(b.actual || ""), u.salt) !== u.hash) return fail(res, 400, "La contraseña actual no es correcta");
    if (String(b.nueva || "").length < 8) return fail(res, 400, "La nueva contraseña debe tener al menos 8 caracteres");
    const salt = crypto.randomBytes(16).toString("hex");
    db.prepare("UPDATE usuarios SET hash = ?, salt = ? WHERE id = ?").run(hashPass(b.nueva, salt), salt, user.id);
    db.prepare("DELETE FROM sesiones WHERE usuario_id = ? AND token <> ?").run(user.id, user.token);
    return send(res, 200, { ok: true });
  }

  return fail(res, 404, "Ruta no encontrada");
}

// ---------- SEO: robots.txt y sitemap.xml con el dominio real ----------
// Se arman con el dominio desde el que llega la visita, así funcionan sin configurar nada al publicar.
function seoFile(req, res, pathname) {
  const host = /^[a-z0-9.-]+(:\d+)?$/i.test(req.headers.host || "") ? req.headers.host : "localhost";
  const proto = isHttps(req) ? "https" : "http";
  const base = SITE_URL || `${proto}://${host}`;
  if (pathname === "/robots.txt") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end(`User-agent: *\nAllow: /\nDisallow: /admin.html\nDisallow: /api/\n\nSitemap: ${base}/sitemap.xml\n`);
  }
  const day = new Date().toISOString().slice(0, 10);
  const pages = [["/", "1.0", "weekly"], ["/tienda.html", "0.9", "daily"], ["/terminos.html", "0.4", "monthly"]];
  res.writeHead(200, { "Content-Type": "application/xml; charset=utf-8" });
  res.end(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    pages.map(([p, pr, f]) => `  <url><loc>${base}${p}</loc><lastmod>${day}</lastmod><changefreq>${f}</changefreq><priority>${pr}</priority></url>`).join("\n") + "\n</urlset>\n");
}

// ---------- Servidor ----------
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (url.pathname.startsWith("/api/")) return await api(req, res, url);
    if (req.method !== "GET" && req.method !== "HEAD") return fail(res, 405, "Método no permitido");
    if (url.pathname === "/healthz") return send(res, 200, { ok: true });
    if (url.pathname === "/robots.txt" || url.pathname === "/sitemap.xml") return seoFile(req, res, url.pathname);
    serveStatic(req, res, url.pathname);
  } catch (e) {
    try { db.exec("ROLLBACK"); } catch (_) {}
    if (!e.status) console.error(e);
    if (!res.headersSent) fail(res, e.status || 500, e.status ? e.message : "Error interno del servidor");
  }
});
server.listen(PORT, () => console.log(`Worktech listo en http://localhost:${PORT}  ·  Panel: http://localhost:${PORT}/admin.html`));
// Cierre ordenado: termina las peticiones en curso y cierra la base de datos (evita perder datos al reiniciar)
for (const sig of ["SIGTERM", "SIGINT"]) process.on(sig, () => {
  console.log(`${sig} recibido, cerrando…`);
  server.close(() => { try { db.close(); } catch (e) {} process.exit(0); });
  setTimeout(() => process.exit(0), 8000).unref();
});
