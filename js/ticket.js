// ===== Worktech · Ticket que abre el cliente desde WhatsApp =====
// La clave va después de "#": así no queda en los registros del servidor al abrir la página.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const $t = id => document.getElementById(id);
let ticket = null;
function ver(tipo) {
  const doc = ticket.equipos.length ? tipo : "cotizacion";
  $t("tkDoc").innerHTML = hojaHTML(ticket, doc);
  $t("tkTabs").hidden = !ticket.equipos.length;
  $t("tkTabs").querySelectorAll("button").forEach(b => { const on = b.dataset.doc === doc; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
  document.title = `${doc === "recepcion" ? "Recepción" : "Cotización"} ${ticket.codigo} - Worktech`;
}
async function abrir() {
  const [clave, tipo] = location.hash.slice(1).split("/");
  try {
    const r = await fetch("api/ticket/" + encodeURIComponent(clave || "x"));
    if (r.status === 404) throw new Error("Este enlace no es válido o el ticket ya no existe.");
    if (!r.ok) throw new Error("No pudimos abrir tu ticket. Inténtalo de nuevo en un momento.");
    ticket = await r.json(); $t("tk").hidden = false; ver(tipo === "recepcion" ? tipo : "cotizacion");
  } catch (err) {
    $t("tk").hidden = true;
    $t("tkDoc").innerHTML = `<div class="tk__msg"><h1>${esc(err instanceof TypeError ? "Sin conexión. Revisa tu internet." : err.message)}</h1><p>Escríbenos por WhatsApp y te enviamos tus documentos.</p><a class="btn btn--dark" href="https://wa.me/59163077755">Escribir a Worktech</a></div>`;
  }
}
$t("tkTabs").addEventListener("click", e => { const b = e.target.closest("[data-doc]"); if (b) ver(b.dataset.doc); });
$t("tkPrint").addEventListener("click", () => window.print());
addEventListener("hashchange", abrir);
abrir();
