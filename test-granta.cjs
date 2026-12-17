const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
assert.equal(spec().id,42);
home();cfg.cash=57594;progress.xp=1200;
garage.owned=[0,15];garage.car=cfg.model=0;cfg.collection80=[0,15];garage.parts[0]=[3];cfg.paint=4;
activateGranta();activateGranta();
assert.equal(garage.retired.includes(15),true);assert.equal(garage.parts[0][0],3);
assert.equal(garage.owned.join(), '42');assert.equal(cfg.collection80.length,0);
for(let page of [1,3]){
 openPage20(page);rendering(.03);
 assert.equal(filtered20().map(c=>c.name).join(), 'Lada Granta');
 assert.equal(browser20.id,42)
}
for(let i=0;i<42;i++){select20(i);assert(!buy20(i));startTrial(i);assert(!trial)}
assert.equal(spec().id,42);assert.equal(cfg.cash,57594);assert.equal(progress.xp,1200);
start(4);rendering(.03);assert.equal(spec().id,42);
console.log("PASS new and existing players, showroom, garage, race, credits and XP");
`,env)
