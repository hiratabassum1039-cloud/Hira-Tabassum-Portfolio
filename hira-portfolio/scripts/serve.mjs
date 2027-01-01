// Small local server, no packages needed
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {join,normalize,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('..',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2'};
createServer(async(req,res)=>{
  try{
    let p=decodeURIComponent(req.url.split('?')[0]); if(p.endsWith('/')) p+='index.html'; else if(!extname(p)) p+='/index.html';
    const body=await readFile(join(root,normalize(p)));
    res.writeHead(200,{'Content-Type':types[extname(p)]||'application/octet-stream'}); res.end(body);
  }catch{ res.writeHead(404); res.end('Not found'); }
}).listen(3000,'127.0.0.1',()=>console.log('http://localhost:3000'));
