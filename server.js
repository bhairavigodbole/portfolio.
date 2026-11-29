const http=require('http'),fs=require('fs'),path=require('path');const PORT=process.env.PORT||3000;
const T={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'};
module.exports=()=>http.createServer((q,s)=>{let f=path.join(__dirname,q.url.split('?')[0]==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));
 if(!f.startsWith(__dirname))return s.end();fs.readFile(f,(e,d)=>{if(e){s.statusCode=404;return s.end('404')}s.setHeader('Cache-Control','no-store');s.setHeader('Content-Type',T[path.extname(f)]||'application/octet-stream');s.end(d)})}).listen(PORT,()=>console.log('Local: http://localhost:'+PORT));
