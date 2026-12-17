const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
const panels=vm.runInContext(`
Mesh.prototype.bake=function(){return Array.from(this.data)};
const inside=vazInterior();assert(inside.every(Number.isFinite));
const counts=Array(8).fill(0);
for(let i=9;i<inside.length;i+=13)counts[inside[i]]++;
assert(counts.slice(1).every(n=>n>0));inside
`,env);
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(panels))
vm.runInContext(`
const bytes=Uint8Array.from(atob(vazData[0][0]),q=>q.charCodeAt(0));
const coords=new Int16Array(bytes.buffer),parts=Array(8).fill(0);
for(let i=0;i<coords.length;i+=7){
 const tag=coords[i+6]>>5,x=coords[i]/10000,y=coords[i+1]/10000,z=coords[i+2]/10000;
 parts[tag]++;
 if(tag===4)assert(z>=1.066&&z<=1.911&&y>.79);
 if(tag===5)assert(z<=-1.343&&z>=-1.926&&y>.76);
 if([2,3,6,7].includes(tag))assert(y<1.315&&Math.abs(x)>.64&&z<.83&&z>-.90);
}
assert(parts.slice(1).every(n=>n>0));
console.log('PASS shell, doors, lids and interior panels');
`,env)
// Test the entire fixed trim face, including quads that span the centreline.
function checkWheelClearance(mesh){
 for(let i=0;i<mesh.length;i+=52){
  if(mesh[i+9]>1)continue;
  const axis=n=>[0,13,26,39].map(k=>mesh[i+k+n]);
  const gap=(v,t)=>Math.max(0,Math.min(...v)-t,t-Math.max(...v));
  for(const axle of [-.9765,1.4127]){
   if(Math.max(...axis(0).map(Math.abs))<.52)continue;
   const distance=Math.hypot(gap(axis(1),.296),gap(axis(2),axle));
   if(distance<=.322){
    const y=axis(1),z=axis(2);
    // Inclined posts need a separating axis along the wheel radius.
    let clear=false;
    for(let k=0;k<128;k++){
     const a=k*Math.PI/64;
     if(y.every((v,j)=>(v-.296)*Math.cos(a)+(z[j]-axle)*Math.sin(a)>.322)){clear=true;break}
    }
    env.assert(clear,JSON.stringify([i,y,z]));
   }
  }
 }
}
checkWheelClearance(panels);
console.log('PASS wheel clearance');
