# Tienda y panel de administración — Worktech

## Cómo iniciarla

Necesitas **Node.js 22.5 o superior** (no requiere instalar paquetes). En la carpeta del proyecto ejecuta:

```
node server.js
```

| Página | Dirección |
|---|---|
| Sitio web | http://localhost:5173 |
| Tienda | http://localhost:5173/tienda.html |
| Panel de administración | http://localhost:5173/admin.html |

## Primer ingreso al panel

La primera vez que abras `admin.html`, el panel te pedirá **crear la cuenta de administrador**: un usuario y una contraseña de al menos 8 caracteres. Solo se puede crear una cuenta; después, el panel pide usuario y contraseña. Puedes cambiar la contraseña en *Mi cuenta*.

## Qué puedes hacer en el panel

- **Resumen:** pedidos nuevos, ventas del mes y productos con stock bajo (3 o menos).
- **Pedidos:** cada compra de la tienda llega aquí con su código (P-00001…), el cliente, su celular y los productos.
  - **Confirmado** o **Entregado** descuenta el stock automáticamente.
  - **Cancelado** devuelve el stock al inventario.
  - Puedes agregar una nota interna, por ejemplo "pagó por QR".
- **Productos:** crear, editar, eliminar, subir foto, poner precio de oferta y etiqueta.
  - El stock se cambia directamente en la tabla.
  - El interruptor *Visible* oculta un producto de la tienda sin borrarlo.
- **Categorías:** crear, renombrar, cambiar el ícono o eliminar (solo si no tiene productos).

## Archivos

| Archivo | Qué es |
|---|---|
| `server.js` | Servidor web y API |
| `data/worktech.db` | **Base de datos** (SQLite): productos, pedidos y usuarios. Haz copias de respaldo de este archivo. |
| `data/productos.json` | Catálogo inicial. Solo se usa para llenar la base de datos la primera vez que esta se crea. |
| `uploads/` | Fotos de productos subidas desde el panel |
| `admin.html`, `js/admin.js`, `css/admin.css` | Panel de administración |

Para volver a empezar desde cero, detén el servidor y borra `data/worktech.db` (y los archivos `worktech.db-wal` y `worktech.db-shm` si existen). **Esto borra todos los pedidos, productos y la cuenta de administrador.** Si solo olvidaste la contraseña, usa `npm run reset-admin`.

## Publicar en internet

Sigue la guía **LEEME-DESPLIEGUE.md**: requisitos del hosting, variables de entorno, disco persistente para la base de datos y copias de seguridad.

Los precios cargados son **de ejemplo**: actualízalos desde el panel.
