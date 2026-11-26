// Royal Motors — servidor estático local con módulos nativos de Node.js.
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const MIME = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".avif":"image/avif",".svg":"image/svg+xml",".ico":"image/x-icon",".mp4":"video/mp4",".webm":"video/webm",".woff2":"font/woff2"};
const server = http.createServer((req,res)=>{
  if(!["GET","HEAD"].includes(req.method)){res.writeHead(405,{"Allow":"GET, HEAD"});return res.end("Method Not Allowed");}
  let pathname;
  try{pathname=decodeURIComponent(new URL(req.url,`http://${req.headers.host||"localhost"}`).pathname);}catch{res.writeHead(400);return res.end("Bad Request");}
  if(pathname==="/")pathname="/index.html";
  const filePath=path.resolve(ROOT,"."+pathname);
  if(!filePath.startsWith(ROOT+path.sep)){res.writeHead(403);return res.end("Forbidden");}
  fs.stat(filePath,(err,stat)=>{
    if(err||!stat.isFile()){const p=path.join(ROOT,"404.html");return fs.readFile(p,(e,data)=>{res.writeHead(404,{"Content-Type":"text/html; charset=utf-8","X-Content-Type-Options":"nosniff"});res.end(e?"404 — No encontrado":data);});}
    const type=MIME[path.extname(filePath).toLowerCase()]||"application/octet-stream";
    res.writeHead(200,{"Content-Type":type,"X-Content-Type-Options":"nosniff","Cache-Control":"no-cache"});
    if(req.method==="HEAD")return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
});
server.listen(PORT,HOST,()=>console.log(`\nROYAL MOTORS — BLACK LABEL 5.6\nServidor activo: http://localhost:${PORT}\nPresiona Ctrl + C para detenerlo.\n`));
