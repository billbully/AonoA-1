// Serveur optionnel AonoA-02
// Ce serveur ne contient AUCUNE clé secrète en dur.
// Pour une vraie IA distante, implémentez /api/chat avec votre fournisseur d'IA
// et placez les secrets dans des variables d'environnement côté serveur.
//
// Contrat attendu par l'interface:
// POST /api/chat
// JSON: { "message": "...", "avatar_id": "AONOA-001", "language": "fr" }
// Réponse: { "reply": "..." }
//
// Exemple minimal sans fournisseur:
// Node.js + Express peut renvoyer un message de test.
// Ne mettez jamais une clé API dans index.html.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 8080);
const mime = {".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json",".webmanifest":"application/manifest+json",".jpg":"image/jpeg",".svg":"image/svg+xml",".css":"text/css"};

const server = http.createServer((req,res)=>{
  if(req.method==="POST" && req.url==="/api/chat"){
    let body=""; req.on("data",c=>body+=c); req.on("end",()=>{
      let data={}; try{data=JSON.parse(body)}catch{}
      const reply = data.language==="en"
        ? "I received your message. AonoA-01 is connected to the local prototype."
        : "J'ai reçu ton message. AonoA-01 est connectée au prototype local.";
      res.writeHead(200,{"Content-Type":"application/json; charset=utf-8"});
      res.end(JSON.stringify({reply}));
    }); return;
  }
  const requested = req.url==="/" ? "/index.html" : req.url;
  const file = path.normalize(path.join(root, requested));
  if(!file.startsWith(root)) {res.writeHead(403);return res.end("Forbidden")}
  fs.readFile(file,(err,data)=>{
    if(err){res.writeHead(404);return res.end("Not found")}
    res.writeHead(200,{"Content-Type":mime[path.extname(file)]||"application/octet-stream"});
    res.end(data);
  });
});
server.listen(port,()=>console.log(`AonoA-02: http://localhost:${port}`));
