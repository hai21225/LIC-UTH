const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const mime={html:'text/html',css:'text/css',js:'text/javascript',jpg:'image/jpeg',png:'image/png',woff2:'font/woff2'}
http.createServer((req,res)=>{
 const url=req.url.split('?')[0]
 const name=url==='/'?'index.html':url.slice(1)
 if(!/^(index\.html|styles\.css|(?:data|pages|motion|app)\.js|assets\/[\w/-]+\.(?:png|jpg|js|woff2|css))$/.test(name)){
   res.writeHead(404);return res.end()
 }
 fs.readFile(path.join(__dirname,name),(err,file)=>{
  if(err){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type',mime[name.split('.').pop()])
  res.end(file)
 })
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173/'))
