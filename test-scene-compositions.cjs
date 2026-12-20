const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();start(4);count=0;traffic.length=0;inStudio=false;
const exposed=(m,edge)=>{for(let i=0;i<m.data.length;i+=13)if(abs(m.data[i])<edge&&m.data[i+1]<7.1)return true;return false};
cfg.span=1;cfg.tour60=true;cfg.city60=0;distanceBase=0;
const tokyo=new Mesh();tokyoTile31(tokyo,8,.58);
assert(!exposed(tokyo,9.7));
assert(tokyo.data.some((v,i)=>i%13===12&&v===9));
assert(tokyo.data.some((v,i)=>i%13===12&&v===27));
const tokyoFade=new Mesh();tokyoTile31(tokyoFade,8,.52);
assert(tokyoFade.data.some((v,i)=>i%13===12&&v===9));
assert(tokyoFade.data.some((v,i)=>i%13===12&&v===27));
assert(terrainHeight56(68,1,1030,visualWeights31(1030),null)<10);
cfg.city60=4;
const beach=new Mesh();composeScenery56(beach,2);
assert(beach.data.length>25000);assert(!exposed(beach,10.3));
assert(abs(coastLandline56(300)-49)<.001);
assert(terrainHeight56(40,-1,300,visualWeights31(300),null)<2);
for(let i=1;i<7;i++){
 cfg.city60=i;const scene=new Mesh();composeScenery56(scene,1);assert(scene.data.length>500,'empty landmark profile '+i);
}
cfg.tour60=false;
for(let i=0;i<5;i++){
 cfg.land=i;const scene=new Mesh();composeScenery56(scene,1);assert(scene.data.length>500,'empty base profile '+i);
}
home();start(4,null,true);
for(const meters of [0,2400,4800,7200,8400,9600]){
 const scene=new Mesh();composeScenery56(scene,floor(meters/120)+1);
 assert(scene.data.length>500,'empty journey stage '+meters)
}
console.log('PASS Tokyo and transition signage, scenery clearance, flat coastline, all route theme compositions');

`,env)
