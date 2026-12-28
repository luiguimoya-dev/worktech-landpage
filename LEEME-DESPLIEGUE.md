# Worktech · Cómo publicar la página en internet

El proyecto está listo para subir a un hosting. Es **una sola aplicación** de Node.js: el mismo
servidor (`server.js`) entrega la página, la tienda, el panel de administración y guarda los datos
en la base de datos **SQLite** (`data/worktech.db`).

## 1. Qué necesita el hosting

| Requisito | Por qué |
|---|---|
| **Node.js 22.5 o superior** | El servidor usa la base de datos integrada de Node (`node:sqlite`). No hay que instalar paquetes (`npm install` no hace falta). |
| **Disco persistente** (volumen) | La base de datos y las fotos de productos se guardan en archivos. Sin disco persistente se **borran en cada despliegue**. |
| **HTTPS** | Casi todos los hostings lo dan gratis. El panel lo necesita para que la sesión sea segura. |

> Un hosting "solo HTML" (hosting compartido barato, GitHub Pages, Netlify sin servidor) **no sirve**
> para la tienda ni el panel.

## 2. Variables de entorno

Configúralas en el panel del hosting (ver `.env.example`):

| Variable | Ejemplo | Para qué |
|---|---|---|
| `PORT` | `8080` | Puerto. La mayoría de hostings lo ponen solos. |
| `SITE_URL` | `https://www.tudominio.com` | Dominio público para `sitemap.xml` y `robots.txt`. |
| `TRUST_PROXY` | `1` | Ponlo siempre que haya un proxy delante (Railway, Render, Fly.io, Nginx, Cloudflare). |
| `DB_FILE` | `/datos/worktech.db` | Ubicación de la base de datos, **dentro del disco persistente**. |
| `UPLOADS_DIR` | `/datos/uploads` | Fotos subidas desde el panel, **dentro del disco persistente**. |

## 3. Opción A · Railway o Render (la más fácil)

1. Sube el proyecto a un repositorio **privado** de GitHub. El archivo `.gitignore` ya evita subir la
   base de datos, las fotos y los archivos `.env`.
2. Crea un servicio nuevo desde el repositorio. Detecta el `Dockerfile` automáticamente.
3. Agrega un **volumen** montado en `/datos`.
4. Agrega la variable `SITE_URL` con tu dominio. En **Railway** agrega también `RAILWAY_RUN_UID=0`: sin ella
   el servidor no puede escribir en el volumen y no arranca. Las demás ya vienen en el `Dockerfile`.
5. En *Settings → Domains* conecta tu dominio y copia los registros DNS que te indique en el panel
   de tu registrador de dominio.
6. **Apenas tengas la dirección pública**, abre `/admin.html` y crea la cuenta de administrador. Hasta que
   lo hagas, cualquiera que entre a esa página podría crearla.

Fly.io funciona igual: `fly launch`, `fly volumes create datos`, montar en `/datos`.

## 4. Opción B · VPS propio (más control, precio fijo)

En un servidor Ubuntu (Hetzner, DigitalOcean, Contabo, etc.):

```bash
# 1) Node.js 22 o superior
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt install -y nodejs nginx
# 2) Copia el proyecto a /var/www/worktech (por git o SFTP) y dale permisos
sudo chown -R www-data:www-data /var/www/worktech
# 3) Servicio que arranca solo y se reinicia si falla (edita SITE_URL dentro)
sudo cp deploy/worktech.service /etc/systemd/system/ && sudo systemctl enable --now worktech
# 4) Nginx + certificado HTTPS gratis (edita tudominio.com dentro)
sudo cp deploy/nginx.conf /etc/nginx/sites-available/worktech
sudo ln -s /etc/nginx/sites-available/worktech /etc/nginx/sites-enabled/ && sudo nginx -t && sudo systemctl reload nginx
sudo apt install -y certbot python3-certbot-nginx && sudo certbot --nginx -d tudominio.com -d www.tudominio.com
```

En el DNS del dominio crea un registro **A** para `@` y otro para `www` con la IP del VPS.

## 5. La base de datos

- **Se crea sola** la primera vez que arranca el servidor, con las categorías y productos de
  `data/productos.json` (precios de ejemplo: actualízalos desde el panel).
- **¿Subir la base de datos que tienes en tu PC?** Si ya cargaste productos reales, copia
  `data/worktech.db` al disco persistente (en la ruta de `DB_FILE`) **con el servidor detenido**.
  Si no, deja que se cree sola en el hosting y crea ahí tu cuenta de administrador.
- **Copias de seguridad:** `npm run backup` crea una copia en `data/backups/` (funciona con el
  servidor encendido). Descarga esas copias de vez en cuando a tu PC.
- **Olvidé la contraseña del panel:** `npm run reset-admin` borra la cuenta (no toca productos ni
  pedidos) y el panel pedirá crear una nueva.

## 6. Comprobar que todo funciona

- `https://tudominio.com/healthz` responde `{"ok":true}`.
- `https://tudominio.com/sitemap.xml` muestra tu dominio real.
- La tienda carga productos y el panel permite iniciar sesión.
- Después sigue los pasos de **LEEME-SEO.md** (Google Search Console y Perfil de Empresa de Google).

## 7. Seguridad incluida

- La base de datos, `server.js`, los `.md` y los archivos ocultos **no se pueden descargar** desde
  el navegador.
- Contraseñas guardadas con *scrypt*; bloqueo de 10 minutos tras 5 intentos fallidos.
- Cookie de sesión `HttpOnly`, `SameSite=Strict` y `Secure` cuando hay HTTPS.
- Cabeceras de seguridad (`nosniff`, `X-Frame-Options`, `Referrer-Policy`, HSTS con HTTPS).
- Archivos comprimidos con gzip y caché de navegador para que cargue rápido.
