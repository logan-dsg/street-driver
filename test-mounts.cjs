const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
Mesh.prototype.bake=function(){return Array.from(this.data)};
for(const c of fleet.filter(c=>c.flushTrim)){
 for(let lod=0;lod<3;lod++){
  const [body]=carModel(c.id,lod);
  assert(body.every(Number.isFinite));
  const base=new Mesh();hull(base,c,lod);
  const seen=new Set(),point=(i)=>body.slice(i,i+3).join(',');
  for(let i=base.used;i<body.length;i+=52){
   for(let j=i;j<i+52;j+=13)if(Math.abs(body[j+2])<2.29*c.size&&Math.abs(body[j])<c.width*.94&&body[j+1]<1)seen.add(point(j))
  }
  let prev;
  do{
   prev=seen.size;
   for(let i=base.used;i<body.length;i+=52){
    const keys=[i,i+13,i+26,i+39].map(point);
    if(keys.some(k=>seen.has(k)))keys.forEach(k=>seen.add(k))
   }
  }while(prev!==seen.size)
  for(let i=base.used;i<body.length;i+=13)if(Math.abs(body[i+2])>2.1*c.size)assert(seen.has(point(i)),c.name+' floating trim '+point(i));
  console.log('PASS',c.name,lod,body.length/52)
 }
}
`,env);
if(process.argv[2])fs.writeFileSync(process.argv[2],vm.runInContext('JSON.stringify([carModel(42)[0],tyreMesh(false,4)])',env))
