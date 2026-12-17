const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
const measured=[];
for(const v of fleet){
 home();garage.car=cfg.model=v.id;if(!garage.owned.includes(v.id))garage.owned.push(v.id);
 Object.assign(cfg,factoryPaint,{weather:0,highWeather:1,manual:false,real62:false,cap:0,flow:0,run60:0,bend63:0,hill63:0,span:3});
 start(4);traffic.length=0;count=0;input.gas=1;
 assert.equal(spec().id,v.id);
 let ticks=0;
 while(player.v<100/3.6&&ticks<3600){drive(1/120);ticks++}
 assert(ticks<3600);let s0=player.s;
 input.gas=0;input.brake=true;
 for(let i=0;player.v>.01&&i<1200;i++)drive(1/120);
 assert(player.v<.02&&player.s>s0);
 measured[v.id]=[+(ticks/120).toFixed(2),+(player.s-s0).toFixed(1)];
}
console.log(JSON.stringify(measured));
if(typeof factoryRuns!=='undefined')assert.equal(JSON.stringify(measured),JSON.stringify(factoryRuns));
`,env)
