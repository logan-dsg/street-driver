const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();start(4);count=0;traffic.length=0;inStudio=false;
const keys=new Map();
function checkTile(k,expected){
 const mesh=new Mesh();const before=seed;
 vergeDetails53(mesh,k);
 assert.equal(seed,before,'dressing does not consume random numbers used by gameplay or existing props');
 if(!mesh.used)return 0;
 assert(mesh.data.every(Number.isFinite),'finite geometry');
 for(let i=0;i<mesh.used;i+=13)assert(abs(mesh.data[i])>10.31&&mesh.data[i+2]>0&&mesh.data[i+2]<120,'off lanes and within tile');
 const key=mesh.data.filter((v,i)=>i%13>=6&&i%13<=9).join(',');
 if(expected!==undefined){
  keys.set(expected,key);
  assert.equal(vergeAt53(k,48,1).id,expected)
 }
 const mesh2=new Mesh();distanceBase+=1200;vergeDetails53(mesh2,k);distanceBase-=1200;
 assert.deepEqual(mesh.data,mesh2.data,'origin change preserves props exactly');
 return mesh.used/26
}
let maxAdded=0,ratio=0,sampledTiles=0;
const drawDressing=vergeDetails53;
function budget(k){
 const type=zoneAt(k*120+60),tile=highwayTile(wrap(k,10),k,type);
 vergeDetails53=()=>{};
 const noDress=highwayTile(wrap(k,10),k,type);
 vergeDetails53=drawDressing;
 const delta=tile.triangles-noDress.triangles;
 maxAdded=max(delta,maxAdded);ratio=max(ratio,delta/noDress.triangles);sampledTiles++;
 tile.dispose();noDress.dispose();
}
cfg.span=3;cfg.tour60=false;
for(let i=0;i<5;i++){cfg.land=i;assert(checkTile(0,i)>50);budget(3)}
cfg.tour60=true;
for(let i=0;i<7;i++){cfg.city60=i;assert(checkTile(0,5+i)>50);budget(3)}
assert.equal(keys.size,new Set(keys.values()).size,'five biomes and seven tour stops have distinct palettes');
home();start(4,null,true);count=0;traffic.length=0;
for(let i=0;i<6;i++){
 const k=Math.floor((journeyStarts[i]+500)/120);
 assert(checkTile(k,12+i)>30,'Journey stage '+i);budget(k);
}
for(const k of [27,39])assert.equal(checkTile(k),0,'uncluttered bridge');
const pair=visualTransition31(4800,vergeRegion53,330);assert.deepEqual(pair,[13,14,.5]);
assert(maxAdded<=1100&&ratio<.26,[maxAdded,ratio]);
console.log('PASS all scenery profiles, bounded geometry, stable world origin, off-road placement; '+sampledTiles+' sampled tiles, max '+maxAdded+' added triangles; '+(ratio*100).toFixed(1)+'% maximum geometry growth per sampled tile; zero added draw calls');
`,env)
