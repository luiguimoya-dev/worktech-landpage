// Borra la cuenta de administrador para volver a crearla desde admin.html (por ejemplo, si olvidaste la contraseña).
// No toca productos ni pedidos. Uso: npm run reset-admin
"use strict";
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync(path.resolve(__dirname, "..", process.env.DB_FILE || "data/worktech.db"));
db.exec("DELETE FROM sesiones; DELETE FROM usuarios;");
db.close();
console.log("Cuenta de administrador borrada. Abre /admin.html para crear una nueva.");
