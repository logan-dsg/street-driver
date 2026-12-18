const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();skip66();cfg.cash=2000000;assert(buy20(revId));home();rendering(.016);
assert.equal(spec().cluster,1);assert(fleet.filter(c=>onSale(c.id)).every(c=>Number.isInteger(trimColors[c.cluster])));
for(let cam of [3,4,2,0,1])for(let m=0;m<=10;m++){cfg.cam=cam;cfg.quality=3;cfg.beams=true;cfg.weather=1;cfg.rearMirror=true;
 if(m===10){start(4,null,true);assert(isJourney())}else start(m);assert(spec().revuelto);rendering(.016);drive(1/120);rendering(.016);count=0;input.gas=1;for(let j=0;j<60;j++)drive(1/120);rendering(.016);assert.equal(state,"play");assert(eye.every(Number.isFinite));assert(player.v>0);home()
}
cfg.cam=3;for(const id of [42,43]){select20(id);start(4);rendering(.016);assert.equal(interiorCache.id,id);home()}
const missing={...spec(),cluster:undefined};makeInterior(missing);lastDisplay="";refreshDials(player,missing);console.log("PASS 55 starts, cockpit switch and fallback");
`,env)
