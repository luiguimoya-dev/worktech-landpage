// ===== Worktech · Cotización y hoja de recepción =====
// Lo usan el panel (admin.html) y la página que abre el cliente desde WhatsApp (ticket.html).
// Ficha de cada tipo de equipo, según las hojas de recepción de Worktech.
// sug: grupos de opciones de un toque; dentro de un grupo se elige una (o varias si el campo es "varios").
const CPU = [["Intel Core i3", "Intel Core i5", "Intel Core i7", "Intel Core i9", "AMD Ryzen 3", "AMD Ryzen 5", "AMD Ryzen 7", "Celeron", "Pentium"]];
const RAM = [["4 GB", "8 GB", "12 GB", "16 GB", "32 GB"], ["DDR3", "DDR4", "DDR5"]];
const SO = [["Windows 10", "Windows 11", "macOS", "Linux", "Sin sistema"]];
const DISCO = [["SSD", "NVMe", "HDD"], ["120 GB", "240 GB", "256 GB", "480 GB", "512 GB", "1 TB", "2 TB"]];
const CAMPO = {
  procesador: { t: "Procesador", ph: "Ej: Intel Core i5-1135G7", sug: CPU },
  placa: { t: "Tarjeta madre", ph: "Ej: ASUS H510M-K" },
  ram: { t: "Memoria RAM", ph: "Ej: 8 GB DDR4", sug: RAM },
  discos: { t: "Almacenamiento", ph: "Ej: SSD 480 GB", sug: DISCO },
  video: { t: "Tarjeta de video", ph: "Ej: GTX 1650 4 GB", sug: [["Integrada", "NVIDIA", "AMD Radeon"]] },
  pantalla: { t: "Pantalla", ph: "Ej: 15.6 pulgadas", sug: [['14"', '15.6"', '17.3"'], ["Táctil"]] },
  fuente: { t: "Fuente de poder", ph: "Ej: 600 W 80 Plus" },
  refrigeracion: { t: "Refrigeración", ph: "Ej: 240 mm", sug: [["Aire", "Líquida"]] },
  sistema: { t: "Sistema operativo", ph: "Ej: Windows 11", sug: SO },
  impresion: { t: "Tipo de impresión", ph: "Ej: Tinta continua", sug: [["Tinta continua", "Cartuchos", "Láser", "Matricial", "Térmica"]] },
  funciones: { t: "Funciones", ph: "Ej: Multifuncional", sug: [["Multifuncional", "Solo imprime"]] },
  conexion: { t: "Conexión", ph: "Ej: USB, WiFi", varios: true, sug: [["USB", "WiFi", "Red", "Bluetooth"]] },
  tintas: { t: "Nivel de tintas o tóner", ph: "Ej: negro a la mitad", sug: [["Lleno", "Medio", "Bajo", "Vacío"]] },
  contador: { t: "Contador de hojas", ph: "Ej: 12500" },
  capacidad: { t: "Tipo y capacidad", ph: "Ej: SSD 480 GB", sug: DISCO },
};
const SERV_PC = ["Diagnóstico de fallas", "Mantenimiento preventivo y correctivo", "Limpieza de componentes electrónicos", "Cambio de pasta térmica", "Instalación de sistema operativo", "Optimización de sistema operativo",
  "Eliminación de virus, malware y spyware", "Activación de licencia de Windows", "Activación de licencia de Office", "Instalación de software adicional", "Actualización de software", "Actualización de hardware",
  "Configuración de dispositivos", "Copias de seguridad y recuperación de datos", "Eliminación de contraseñas"];
const FICHA = {
  Laptop: { icono: "laptop", serie: true, marca: "Ej: HP", modelo: "Ej: Pavilion 15", campos: ["procesador", "ram", "discos", "video", "pantalla", "sistema"], serv: [...SERV_PC, "Cambio de pantalla", "Cambio de teclado", "Reparación de bisagras", "Reparación de puerto de carga"],
    rep: ["Batería", "Cargador", "Pantalla", "Teclado", "Disco SSD", "Memoria RAM", "Ventilador", "Bisagras"],
    acc: ["Batería", "Adaptador de energía", "Cable de alimentación", "Caja original", "Maletín o estuche", "Unidad de almacenamiento externo", "Receptor inalámbrico"] },
  "PC de escritorio": { icono: "cpu", marcaT: "Marca o gabinete", marca: "Ej: Delux, HP, armada", modelo: "Opcional", campos: ["procesador", "placa", "ram", "discos", "video", "fuente", "refrigeracion", "sistema"], serv: SERV_PC,
    rep: ["Disco SSD", "Memoria RAM", "Fuente de poder", "Tarjeta de video", "Tarjeta madre", "Procesador", "Ventilador", "Pila CMOS"],
    acc: ["Cable de alimentación", "Sello de garantía", "Caja original", "Cable HDMI o VGA", "Unidad de almacenamiento externo", "Receptor inalámbrico"] },
  "All in One": { icono: "monitor", serie: true, marca: "Ej: Lenovo", modelo: "Ej: IdeaCentre 3", campos: ["procesador", "ram", "discos", "video", "pantalla", "sistema"], serv: SERV_PC,
    rep: ["Disco SSD", "Memoria RAM", "Pantalla", "Adaptador de energía", "Ventilador", "Teclado", "Mouse"],
    sug: { pantalla: [['21.5"', '23.8"', '27"'], ["Táctil"]] },
    acc: ["Adaptador de energía", "Cable de alimentación", "Teclado", "Mouse", "Receptor inalámbrico", "Caja original", "Unidad de almacenamiento externo"] },
  Impresora: { icono: "printer", serie: true, marca: "Ej: Epson", modelo: "Ej: L3250", campos: ["impresion", "funciones", "conexion", "tintas", "contador"],
    serv: ["Diagnóstico", "Mantenimiento preventivo y correctivo", "Limpieza de cabezales", "Mantenimiento correctivo de cabezales", "Cambio de cabezales", "Recarga de tintas", "Reparación de atasco de hoja", "Reseteo de contador de hojas", "Cambio de flex sensorial", "Cambio de fuente de energía", "Cambio de tarjeta lógica"],
    rep: ["Tintas", "Cabezal", "Rodillos", "Almohadillas", "Flex sensorial", "Fuente de energía", "Tarjeta lógica"],
    acc: ["Cable de alimentación", "Cable USB", "Caja original", "Disco de instalación", "Tintas cargadas"] },
  Otros: { icono: "box", serie: true, marcaT: "¿Qué equipo es?", marca: "Ej: Monitor, disco externo", modelo: "Ej: Samsung 24 pulgadas", modeloT: "Marca y modelo", campos: ["capacidad"], serv: ["Diagnóstico de fallas", "Visita a domicilio", "Soporte técnico para empresa", "Desarrollo de software a medida"], rep: [], acc: ["Cable de alimentación", "Caja original"] },
};
const ficha = t => FICHA[t] || FICHA.Otros;

const bs = n => "Bs\u00a0" + Number(n).toLocaleString("es-BO", { minimumFractionDigits: Number.isInteger(Number(n)) ? 0 : 2, maximumFractionDigits: 2 });
const cotSub = c => c.items.reduce((a, i) => a + (Number(i.cantidad) || 0) * (Number(i.precio) || 0), 0);
// En "Otros" manda lo que se escribió: "Monitor Samsung 24"
const eqNombre = e => (e.tipo === "Otros" && (e.marca || e.modelo) ? [e.marca, e.modelo] : [e.tipo, e.marca, e.modelo]).filter(Boolean).join(" ");
const diaLargo = d => d.toLocaleDateString("es-BO", { day: "numeric", month: "long", year: "numeric" });
const sinPrecio = i => i.precio === null || i.precio === "";
const caracteristicas = e => ficha(e.tipo).campos.filter(k => e.detalle[k]?.length).map(k => [CAMPO[k].t, k === "discos" ? e.detalle.discos.filter(Boolean).join(" + ") : e.detalle[k]]).filter(x => x[1]);
const faltaPrecio = c => c.items.some(sinPrecio);
const itemsDe = (c, tipo) => c.items.filter(i => i.tipo === tipo);
const nombreItem = i => (i.cantidad > 1 ? i.cantidad + " × " : "") + i.descripcion;
function hojaHTML(c, tipo) {
  const rec = tipo === "recepcion", e = c.equipos[0], sub = cotSub(c), falta = faltaPrecio(c);
  const dato = (t, v) => v ? `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>` : "";
  const lista = (t, k) => itemsDe(c, k).length ? `<p><i>${t}:</i> ${esc(itemsDe(c, k).map(nombreItem).join(" · "))}</p>` : "";
  const filas = (t, k) => itemsDe(c, k).length ? `<tr class="g"><td colspan="4">${t}</td></tr>` + itemsDe(c, k).map(i => `<tr><td>${esc(i.descripcion)}</td><td>${i.cantidad}</td>${sinPrecio(i) ? '<td colspan="2">Por definir</td>' : `<td>${bs(i.precio)}</td><td>${bs(i.precio * i.cantidad)}</td>`}</tr>`).join("") : "";
  const danos = e ? cuentaDanos(e.marcas) : [];
  return `<div class="hoja">
    <header><div class="hoja__logo">${markSVG()}<b>worktech</b></div><div class="hoja__id"><h1>${rec ? "Hoja de recepción" : "Cotización"}</h1><b>${c.codigo}</b><small>${diaLargo(new Date())}</small></div></header>
    <p class="hoja__dir">Villa Dolores, Calle 4 Nro. 38, “Nuevo Megacentro” Local 16, El Alto · WhatsApp 63077755 · 73030057</p>
    <dl class="hoja__cli">${dato("Cliente", c.cliente)}${dato("Carnet", c.carnet)}${dato("Celular", c.telefono)}${dato("Dirección", c.direccion)}${dato("Recibido", diaLargo(new Date(c.creado.replace(" ", "T") + "Z")))}${dato("Entrega estimada", c.entrega ? diaLargo(new Date(c.entrega + "T12:00")) : "")}${dato("Tipo de atención", [c.garantia && "Garantía", c.externo && "Servicio externo"].filter(Boolean).join(" y "))}</dl>
    ${e ? `<h2>Equipo</h2><div class="hoja__eq"><b>${esc(eqNombre(e))}</b>${e.serie ? `<span>Serie: ${esc(e.serie)}</span>` : ""}
      ${caracteristicas(e).length ? `<p class="hoja__spec">${caracteristicas(e).map(([t, v]) => `<span><i>${t}:</i> ${esc(v)}</span>`).join("")}</p>` : ""}
      ${e.falla ? `<p><i>Falla:</i> ${esc(e.falla)}</p>` : ""}${rec ? `<p><i>Accesorios que deja:</i> ${esc(e.accesorios || "Ninguno")}</p>` : ""}</div>` : ""}
    ${rec && c.items.length ? `<h2>Trabajo a realizar</h2><div class="hoja__eq">${lista("Servicios", "servicio")}${lista("Repuestos", "repuesto")}</div>` : ""}
    ${rec && e ? `<h2>Estado al recibir</h2><div class="hoja__dano">${diagramaHTML(e.tipo, e.marcas, false)}<p class="hoja__ley">${danos.map(([k, n]) => `<span><b>${k}</b> ${DANOS[k]}${n > 1 ? ` (${n})` : ""}</span>`).join("") || "Sin daños marcados."}</p>${e.estado_fisico ? `<p><i>Otras observaciones:</i> ${esc(e.estado_fisico)}</p>` : ""}</div>` : ""}
    ${rec ? "" : `<h2>Servicios y repuestos</h2>${c.items.length ? `<table><thead><tr><th>Detalle</th><th>Cant.</th><th>P. unitario</th><th>Total</th></tr></thead><tbody>${filas("Servicios", "servicio")}${filas("Repuestos", "repuesto")}</tbody></table>
      <div class="hoja__tot">${c.descuento ? `<span>Subtotal <b>${bs(sub)}</b></span><span>Descuento <b>− ${bs(c.descuento)}</b></span>` : ""}<strong>${falta ? "Total parcial" : "Total"} <b>${bs(c.total)}</b></strong></div>` : `<p>Pendiente de diagnóstico. Te enviaremos el detalle y el precio antes de reparar.</p>`}`}
    ${c.nota ? `<h2>Observaciones</h2><p class="hoja__nota">${esc(c.nota)}</p>` : ""}
    <ul class="hoja__cond">${(rec ? ["Revisión general al recibir: puede haber una revisión adicional de las partes cosméticas antes de procesar el equipo.", "Solo respondemos por los accesorios que figuran en esta hoja.", "Haz una copia de seguridad: no respondemos por pérdida de información.", "No reparamos nada sin tu aprobación."]
      : [...(falta ? ["Los precios por definir se confirman después del diagnóstico."] : []), "Cotización válida por 7 días hábiles.", "No reparamos ni cambiamos piezas sin tu aprobación.", "Pago completo al finalizar el servicio."]).concat(e ? ["Tienes 30 días calendario para retirar tu equipo desde que te avisamos que está listo. Pasado ese plazo no respondemos por el equipo ni sus accesorios."] : []).map(t => `<li>${t}</li>`).join("")}<li>Condiciones completas: ${esc(location.host)}/terminos.html</li></ul>
    ${rec ? `<div class="hoja__re">${["Recepción", "Entrega"].map(t => `<div><b>${t}</b><span>Firma del cliente</span><span>Técnico</span><span>Fecha y hora</span></div>`).join("")}</div>` : `<div class="hoja__firmas"><span>Aprobación del cliente</span><span>Worktech</span></div>`}
  </div>`;
}
