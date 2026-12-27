const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
const check=assert.ok;
for(const hz of [30,60,90,120]){
 const m=new PerformanceManager();state='play';cfg.fpsCap=0;
 for(let i=0;i<22*hz;i++){m.tick(i*1000/hz);if(i%hz===0)m.observe(hz)}
 assert.equal(m.target,hz);
}
state='home';console.log('PASS refresh');
let carTest=price20(grantaId);assert.equal(carTest.cost,0);check(!buy20(grantaId));
// Synthetic paid offer exercises rollback while retail inventory is free.
garage.owned=[7];carTest.cost=9500;
cfg.cash=0;check(!buy20(carTest.id));
cfg.cash=2000000;save();
let rawBefore=data.sv1,write=localStorage.setItem;
localStorage.setItem=()=>{throw Error()};
check(!buy20(carTest.id));assert.equal(cfg.cash,2000000);check(!garage.owned.includes(carTest.id));assert.equal(data.sv1,rawBefore);
window.saveBlocked22=false;localStorage.setItem=write;
check(buy20(carTest.id));check(!buy20(carTest.id));assert.equal(cfg.cash,2000000-carTest.cost);
console.log('PASS purchase, rollback');
openPage20(3);
let demo=grantaId;save();rawBefore=data.sv1;
for(const early of [true,false]){
 startTrial(demo);assert.equal(cfg.model,demo);input.gas=1;
 if(early){drive(1/120);endTrial()}else for(let i=0;i<7200;i++)drive(1/120);
 check(!trial);assert.equal(state,'career');assert.equal(careerPage,3);
 assert.equal(data.sv1,rawBefore);assert.equal(JSON.stringify(cfg),rawBefore);
}
console.log('PASS trial');
function sprintTest(hz){
 home();start(0);count=0;input.gas=1;
 let debt=0;
 for(let i=0;i<3*hz;i++){debt+=1/hz;while(debt>=1/120){drive(1/120);debt-=1/120}}
 return player.v
}
const speeds=[30,60,120].map(sprintTest);console.log('speeds',speeds);check(Math.max(...speeds)-Math.min(...speeds)<.2);
check(upgrade20(2));check(sprintTest(60)>speeds[1]);
console.log('PASS physics + engine');
for(const [w,h] of [[1280,720],[1920,1080],[2400,1080],[2560,1080],[2100,900],[1024,768]]){
 innerWidth=w;innerHeight=h;home();rendering(.033);
 for(const page of [1,3,2]){openPage20(page);rendering(.033);for(const b of buttons)check(b.x>=0&&b.x+b.w<=W+1)}
 start(4);rendering(.033);
}
console.log('PASS viewports');
`,env);
vm.runInContext(`
state='play';cfg.auto60=true;cfg.fpsCap=0;
const monitor=new PerformanceManager();monitor.tick(1);
for(let i=1;i<=8;i++){
 monitor.observe(40);monitor.observe(40);assert.equal(monitor.level,i);
 if(i<=5)assert.equal(monitor.scale,1);
}
assert.equal(monitor.scale,1);assert.equal(monitor.pixelHeightLimit(2),1080);cfg.adaptiveRes53=true;
assert.equal(monitor.scale,.75);
delete cfg.adaptiveRes53;
for(let i=0;i<64;i++)monitor.observe(60);
assert.equal(monitor.level,0);
cfg.eco=true;assert.equal(monitor.tick(20),30);cfg.eco=false;
for(let i=1;i<=4;i++){cfg.fpsCap=i;assert.equal(monitor.tick(20+i*17),i*30)}
for(const hz of [30,60,90,120]){
 rate93=-1;let actual=0;
 for(let i=0;i<240;i++)if(dueFrame93(i*1000/120,hz))actual++;
 assert.equal(actual,2*hz);
}
home();start(4);count=0;input.gas=1;
for(let i=0;i<1200;i++)drive(1/120);
assert(ride.metres>100);settle20();
const paid=cfg.cash,runs=progress.runs;settle20();assert.equal(cfg.cash,paid);assert.equal(progress.runs,runs);
console.log('PASS staged adaptation, recovery, manual, eco, frame pacing, single settlement');
`,env);
