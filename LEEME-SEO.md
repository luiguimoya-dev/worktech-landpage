# Worktech · Cómo aparecer en Google

La página ya está preparada para buscadores. Para que aparezca cuando alguien busque
"servicio técnico de laptops El Alto", "repuestos para laptop La Paz", "reparación de
computadoras cerca de mí", etc., faltan pasos que solo puede hacer el dueño del negocio.

## Lo que ya está hecho en la página

- **Título y descripción** con las búsquedas principales: servicio técnico de laptops y
  computadoras, repuestos, El Alto, La Paz.
- **Encabezado principal (H1):** "Servicio técnico de laptops, computadoras e
  impresoras en El Alto y La Paz".
- **Datos estructurados (schema.org):** Google lee la dirección, los teléfonos, el
  horario y los servicios del negocio (LocalBusiness / ElectronicsStore) y los de la
  tienda (Store).
- **Preguntas frecuentes** visibles en la página y marcadas como FAQPage. Responden lo
  que la gente busca: dónde hay servicio técnico, qué fallas reparan, si venden
  repuestos, tiempos y precios.
- **Texto local en el pie de página** con los servicios y las ciudades.
- **`/robots.txt` y `/sitemap.xml`:** los genera el servidor con el dominio de la
  variable `SITE_URL` (o el dominio de la visita si no está configurada).
- **Panel de administración** marcado como `noindex`, para que no salga en Google.

## Pasos pendientes (en orden de importancia)

1. **Perfil de Empresa de Google (Google Maps).** Es lo que más ayuda en búsquedas
   como "servicio técnico cerca de mí".
   - Créalo en <https://business.google.com>.
   - Categoría principal: *Servicio de reparación de computadoras*. Categorías
     secundarias: *Tienda de informática*, *Servicio de reparación de impresoras* y
     *Desarrollador de software*.
   - Copia exactamente la misma dirección, teléfono y horario que tiene la página.
   - Sube fotos reales del local, del mostrador, del taller y de equipos reparados.
   - Agrega el enlace de la página web.
2. **Publicar la página con un dominio propio**, por ejemplo `worktech.com.bo` o
   `worktechbo.com`, con HTTPS.
3. **Google Search Console** (<https://search.google.com/search-console>).
   - Agrega el dominio y verifícalo.
   - Envía el sitemap: `https://TU-DOMINIO/sitemap.xml`.
4. **Reseñas.** Pide a cada cliente satisfecho una reseña en Google; un enlace
   directo por WhatsApp funciona muy bien. Responde todas las reseñas.
5. **Mismos datos en todas partes.** Facebook, TikTok, Instagram y directorios
   (Páginas Amarillas Bolivia, etc.) deben tener el mismo nombre, dirección y teléfono,
   con enlace a la página.
6. **Fotos reales en la web.** Si nos pasas fotos del local y del equipo de trabajo, se
   pueden poner en la portada. Generan más confianza y se posicionan en Google
   Imágenes.

## Cuando tengas el dominio

Avísanos para agregar a `index.html` y `tienda.html`:

- `<link rel="canonical">`
- `og:url`
- una imagen para compartir en redes (`og:image`)

Estos tres datos necesitan la dirección completa del sitio.
