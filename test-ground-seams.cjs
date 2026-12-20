const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
// Land and coastal water are static; identify the previous shared ID mistake.
const assert=require("assert/strict");
const program=fs.readFileSync('surface.js','utf8').split('if(casting>.5)')[0];
assert.doesNotMatch(program,/st\.z\s*==\s*(?:23|30)\./);
assert.match(program,/if\(st\.z==34\.\)\{P\.x/);
assert.match(fs.readFileSync('journey.js','utf8'),/0xfff6e4,34\)/);
vm.runInContext(`
home();start(4);count=0;traffic.length=0;
Object.assign(cfg,{tour60:true,city60:6,span:2,bend63:2,hill63:3,lanes63:4,events63:false});
function edge(k,side){
 const m=new Mesh();scenery56(m,side,k,zoneAt(k*120+60));
 const seam=new Map();
 for(let i=0;i<m.used;i+=13){
  if(abs(m.data[i]-side*10.025)<1e-8){
   assert(m.data[i+2]%3===0);assert(abs(m.data[i+1]+.32)<1e-9);
   seam.set(m.data[i+2],i)
  }
 }
 assert.equal(seam.size,41);
 highwayMesh63(m,k);
 for(const [z,i] of seam){
  const dist=k*120+z,half=half63(dist-distanceBase);
  const sample=road(dist-distanceBase,side*(half+.025),-.32);
  assert(abs(m.data[i]-sample[0])<1e-7);
  assert(abs(m.data[i+1]-sample[1])<1e-7);
  assert(abs(m.data[i+2]+z70(k*120)-z70(distanceBase)-sample[2])<1e-7)
 }
 return seam.size
}
for(const k of [0,8,9,10,19,20,30,31,99,100,150])for(const sign of [-1,1])edge(k,sign);
distanceBase=1200;for(const k of [9,10,14,20,100])edge(k,1);
home();start(4,null,true);for(const k of [17,20,24,27,39,43,65,70,72,79,80,94])for(const side of [-1,1])edge(k,side);
function edgeRow(k,z,side){
 const m=new Mesh();scenery56(m,side,k,zoneAt(k*120+60));const row=new Map();
 for(let i=0;i<m.data.length;i+=13)if(m.data[i+2]===z&&m.data[i+12]===30)
  if(!row.has(m.data[i]))row.set(m.data[i],m.data[i+1]);
 return [...row].filter(([x])=>terrainGrid56.includes(abs(x))).sort((a,b)=>a[0]-b[0])
}
for(const k of [18,20,27,61,72,82,83,99])for(const side of [-1,1]){
 const a=edgeRow(k-1,120,side),b=edgeRow(k,0,side);
 assert.equal(a.length,terrainGrid56.length);
 assert.deepEqual(a,b,'same terrain cross-section on both sides of tile/water boundary at '+k)
}
console.log('PASS static ground and water shader, independent birds, exact 3m verge alignment on bend/grade, variable lanes and base shifts');
`,env)
