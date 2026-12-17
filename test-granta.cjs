const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();cfg.cash=10000000;
openPage20(3);rendering(.03);
assert.equal(filtered20().map(c=>c.name).join(), 'Lada Granta');
for(let i=0;i<42;i++)assert(!buy20(i));
const prior=garage.owned.slice();
startTrial(42);assert.equal(spec().id,42);rendering(.02);
`,env);
vm.runInContext(`
endTrial();assert.equal(garage.owned.join(),prior.join());
assert(buy20(42));assert(!buy20(42));assert.equal(cfg.cash,9990500);
assert.equal(garage.owned.join(),prior.concat(42).join());
openPage20(1);rendering(.03);assert.equal(spec().id,42);
const granta=fleet[42];
assert(Math.abs((granta.axles[1]-granta.axles[0])*granta.size-2.476)<1e-6);
Mesh.prototype.bake=function(){assert(this.data.every(Number.isFinite));return Array.from(this.data)};
for(let i=0;i<3;i++)carModel(42,i);
console.log("PASS dealer, trial, purchase, garage, wheelbase, 3 LOD");
`,env);
if(process.argv[2])fs.writeFileSync(process.argv[2],vm.runInContext('JSON.stringify([carModel(42)[0],tyreMesh(false,4)])',env));
