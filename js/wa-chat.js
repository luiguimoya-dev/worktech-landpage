// ===== Botón flotante de WhatsApp: el cliente escribe su consulta y se envía armada al servicio técnico =====
(function () {
  const btn = document.querySelector("a.wa"); if (!btn) return;
  const NUM = "59163077755";
  const TOPICS = [
    ["wrench", "Reparación de equipo"], ["box", "Repuesto o producto"], ["clock", "Repuesto a pedido"],
    ["printer", "Impresora"], ["code", "Software o página web"], ["message", "Otra consulta"],
  ];
  const ico = n => `<svg class="i" data-i="${n}"></svg>`;
  const panel = document.createElement("div");
  panel.className = "wac"; panel.id = "wac"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Enviar consulta por WhatsApp"); panel.hidden = true;
  panel.innerHTML = `
    <div class="wac__head">
      <span class="wac__av">${btn.innerHTML}</span>
      <div><b>Servicio técnico Worktech</b><small><i></i>Respondemos por WhatsApp · 63077755</small></div>
      <button type="button" class="wac__x" aria-label="Cerrar">✕</button>
    </div>
    <form class="wac__body" novalidate>
      <p class="wac__bubble">¡Hola! 👋 Cuéntanos qué necesitas y te respondemos lo antes posible.</p>
      <p class="wac__lbl">¿Sobre qué es tu consulta?</p>
      <div class="wac__topics">${TOPICS.map(([i, t], k) => `<label><input type="radio" name="tema" value="${t}"${k === 0 ? " checked" : ""}><span>${ico(i)}${t}</span></label>`).join("")}</div>
      <label class="wac__f"><span>Equipo (marca y modelo) <em>opcional</em></span><input name="equipo" placeholder="Ej: Laptop HP 15, impresora Epson L3150" autocomplete="off"></label>
      <label class="wac__f"><span>Tu consulta</span><textarea name="detalle" rows="3" placeholder="Ej: mi laptop no enciende / busco una batería / ¿cuánto cuesta formatear?" required></textarea></label>
      <label class="wac__f"><span>Tu nombre <em>opcional</em></span><input name="nombre" placeholder="Tu nombre" autocomplete="given-name"></label>
      <button class="wac__send" type="submit">${btn.innerHTML}<span>Enviar por WhatsApp</span></button>
    </form>`;
  document.body.appendChild(panel);
  if (typeof paintIcons === "function") paintIcons(panel);
  const form = panel.querySelector("form"), ta = form.detalle;
  const open = o => {
    panel.hidden = !o; btn.classList.toggle("is-open", o); btn.setAttribute("aria-expanded", o);
    if (o) setTimeout(() => ta.focus(), 50);
  };
  btn.setAttribute("aria-haspopup", "dialog"); btn.setAttribute("aria-expanded", "false");
  btn.addEventListener("click", e => { e.preventDefault(); open(panel.hidden); });
  panel.querySelector(".wac__x").addEventListener("click", () => open(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) { open(false); btn.focus(); } });
  document.addEventListener("click", e => { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) open(false); });
  // Permite abrir el panel con un tema elegido desde otros botones: data-wac="Repuesto a pedido"
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-wac]"); if (!t) return;
    e.preventDefault(); const r = form.querySelector(`input[value="${t.dataset.wac}"]`); if (r) r.checked = true; open(true);
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = ta.value.trim();
    if (!d) { ta.classList.add("is-err"); ta.focus(); return; }
    const f = new FormData(form);
    const msg = ["Hola Worktech 👋", `*Consulta:* ${f.get("tema")}`, f.get("equipo").trim() ? `*Equipo:* ${f.get("equipo").trim()}` : null,
      `*Detalle:* ${d}`, f.get("nombre").trim() ? `*Nombre:* ${f.get("nombre").trim()}` : null].filter(Boolean).join("\n");
    window.open(`https://wa.me/${NUM}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    form.reset(); open(false);
  });
  ta.addEventListener("input", () => ta.classList.remove("is-err"));
})();
