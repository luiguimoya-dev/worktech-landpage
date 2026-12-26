// Copia de seguridad de la base de datos (segura aunque el servidor esté funcionando).
// Uso: npm run backup   → crea data/backups/worktech-AAAA-MM-DD-HHMM.db
"use strict";
const path = require("node:path"), fs = require("node:fs");
const { DatabaseSync } = require("node:sqlite");
const DB_FILE = path.resolve(__dirname, "..", process.env.DB_FILE || "data/worktech.db");
const dir = path.join(path.dirname(DB_FILE), "backups");
fs.mkdirSync(dir, { recursive: true });
const stamp = new Date().toISOString().slice(0, 16).replace("T", "-").replace(":", "");
const out = path.join(dir, `worktech-${stamp}.db`);
const db = new DatabaseSync(DB_FILE);
db.exec(`VACUUM INTO '${out.replace(/'/g, "''")}'`);
db.close();
console.log("Copia creada:", out);
