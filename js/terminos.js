// ===== Términos y condiciones: índice, códigos y aceptación por WhatsApp =====
(function () {
  const $ = id => document.getElementById(id);
  // Códigos de observación de la hoja de recepción
  const CODES = [["A", "Aberturas"], ["D", "Desgaste"], ["E", "Etiquetas"], ["F", "Faltante"], ["G", "Golpes"], ["L", "Líquido"], ["M", "Manchas"], ["R", "Rayas"], ["S", "Suciedad"], ["O", "Otras (especificar)"]];
  $("codesLegal").innerHTML = CODES.map(([k, v]) => `<span><b>${k}</b>${v}</span>`).join("");
  // Índice lateral con resaltado de la sección visible
  const heads = [...document.querySelectorAll("#terms h2")];
  $("toc").innerHTML = heads.map(h => `<li><a href="#${h.id}">${h.textContent.replace(/^\d+\.\s*/, "")}</a></li>`).join("");
  const links = [...document.querySelectorAll("#toc a")];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("is-on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-20% 0px -70% 0px" });
  heads.forEach(h => io.observe(h));
  // Solo una tarjeta del resumen abierta a la vez
  document.querySelectorAll(".lq").forEach(d => d.addEventListener("toggle", () => {
    if (d.open) document.querySelectorAll(".lq").forEach(o => { if (o !== d) o.open = false; });
  }));
  // Aceptación por WhatsApp
  const f = $("acceptForm");
  f.addEventListener("submit", e => {
    e.preventDefault();
    const req = ["nombre", "celular", "equipo"].filter(n => !f[n].value.trim());
    f.querySelectorAll("input").forEach(i => i.classList.toggle("is-err", req.includes(i.name)));
    f.querySelector(".legal__chk").classList.toggle("is-err", !f.acepto.checked);
    if (req.length) { f[req[0]].focus(); return; }
    if (!f.acepto.checked) { f.acepto.focus(); return; }
    const v = n => f[n].value.trim();
    const msg = ["Hola Worktech 👋", "Leí y *acepto los términos y condiciones* del servicio técnico.", `*Nombre:* ${v("nombre")}`, `*Celular:* ${v("celular")}`, `*Equipo:* ${v("equipo")}`, v("ticket") ? `*Ticket:* ${v("ticket")}` : null].filter(Boolean).join("\n");
    window.open("https://wa.me/59163077755?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });
  f.addEventListener("input", e => e.target.classList.remove("is-err"));
  $("menuBtn").addEventListener("click", () => $("header").classList.toggle("is-open"));
  $("year").textContent = new Date().getFullYear();
  if (typeof paintIcons === "function") paintIcons();
})();
