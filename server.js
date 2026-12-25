const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const pub=path.join(__dirname,'public'),data=path.join(__dirname,'data');
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.png':'image/png'};
http.createServer((req,res)=>{
  const send=(code,body,type='application/json')=>{res.writeHead(code,{'Content-Type':type});res.end(body)};
  if(req.method==='POST'&&req.url==='/api/enquiry'){
    let raw='';req.on('data',c=>{raw+=c;if(raw.length>10000)req.destroy()});
    req.on('end',()=>{try{
      const b=JSON.parse(raw);
      if(!/^\S+@\S+\.\S+$/.test(b.email))return send(400,'{"error":"Valid email required"}');
      const ref='NEON-'+crypto.randomBytes(4).toString('hex').toUpperCase();
      fs.mkdirSync(data,{recursive:true});
      fs.appendFileSync(path.join(data,'enquiries.jsonl'),JSON.stringify({...b,ref,at:new Date().toISOString()})+'\n');
      send(201,JSON.stringify({ref}));
    }catch{send(400,'{"error":"Invalid request"}')}});
    return;
  }
  const url=req.url.split('?')[0];
  const file=path.join(pub,path.normalize(url==='/'?'/index.html':url));
  if(!file.startsWith(pub+path.sep))return send(403,'');
  fs.readFile(file,(err,body)=>err?send(404,'Not found','text/plain'):send(200,body,types[path.extname(file)]||'application/octet-stream'));
}).listen(process.env.PORT||3000,()=>console.log('Neon running on http://localhost:'+(process.env.PORT||3000)));
