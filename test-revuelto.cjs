const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();openPage20(3);startTrial(revId);assert(trial);assert.equal(spec().id,revId);rendering(.016);endTrial();assert.equal(garage.car,42);assert(!garage.owned.includes(revId));
for(const [vertices,faces] of revData){const size=atob(vertices).length/14;assert(Number.isInteger(size));const ids=new Uint16Array(Uint8Array.from(atob(faces),c=>c.charCodeAt(0)).buffer);assert(ids.length%3===0);for(const i of ids)assert(i<size)}
home();cfg.cash=2000000;assert(buy20(revId));assert(!buy20(revId));assert.equal(cfg.cash,200000);assert.equal(spec().id,revId);Object.assign(cfg,factoryPaint,{weather:0,highWeather:1,manual:false,real62:false,cap:0,flow:0,run60:0,bend63:0,hill63:0,span:3});
start(4);traffic.length=0;count=0;input.gas=1;
const bench=spec();assert(bench.revuelto);
for(let i=0;i<9;i++)revMesh(i);
eye=[0,2,6];state="garage";for(let n=0;n<=20;n++){hinges68.fill(n/20);drawCar(player,true)}state="play";hinges68.fill(0);drawCar(player,true);activateGranta();assert.equal(garage.car,revId);assert.equal(garage.owned.length,2);
const waves=[];ac={createPeriodicWave:(r,i)=>({r,i})};bank=[0,1].map(()=>({setPeriodicWave:w=>waves.push(w)}));timbre(bench);ac=null;assert.equal(waves.length,2);const trace=[];
let times=[],gears=new Set();
for(let i=1;i<=120*65;i++){
 drive(1/120);gears.add(player.gear);
 if(i<=1200)trace.push([player.rpm,player.shift]);
 if(player.v*3.6>=100*(times.length+1))times.push(i/120);
 assert(Number.isFinite(player.rpm));
}
assert(Math.abs(times[0]-2.5)<.03);assert(gears.size===8);assert(Math.abs(player.v*3.6-351)<.1);assert(waves.every(w=>Math.hypot(w.i[12],w.r[12])>2));window.sample={waves,trace};
console.log(times,player.v*3.6,gears);
`,env)
const reboot={expectedCash:JSON.parse(data.sv1).cash,...env,hadDriverSave:true};reboot.window=reboot;vm.createContext(reboot);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),reboot,{filename:f});
vm.runInContext('assert.equal(garage.owned.join(),"42,43");assert.equal(garage.car,43);assert.equal(cfg.cash,expectedCash);home();rendering(.016);select20(42);assert.equal(spec().id,42);select20(43);assert.equal(spec().id,43)',reboot);
