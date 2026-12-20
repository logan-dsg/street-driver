const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`{
home();start(4);count=0;traffic.length=0;inStudio=false;
Object.assign(cfg,{tour60:true,city60:4,span:3,bend63:2,hill63:3,lanes63:4});
const deck=new Mesh(),train=new Mesh();makeRailDeck60(deck);makeTrain60(train);
assert(deck.data.every(Number.isFinite)&&train.data.every(Number.isFinite));
const verts=(m,check)=>{let samples=[];for(let i=0;i<m.used;i+=13){const p=[m.data[i],m.data[i+1],m.data[i+2]];if(check(p))samples.push(p)}return samples};
const posts=verts(deck,p=>p[1]<-15);
assert(posts.length>=32&&posts.every(p=>abs(p[2])>=23.6),'supports on both sides, beyond widest road');
assert(posts.some(p=>p[2]<-100)&&posts.some(p=>p[2]>100));
const rails=verts(deck,p=>abs(p[1]-railTop60)<1e-9&&abs(abs(p[0])-railGauge60)<.071);
assert(rails.length>=8&&rails.every(p=>abs(p[2])===railHalf60),'both rails span the entire bridge');
const wheels=verts(train,p=>abs(p[1])<1e-9&&abs(abs(p[0])-railGauge60)<.16);
assert(wheels.length>=32,'running gear sits at rail top');
const hull=max(...verts(train,()=>true).map(p=>abs(p[2])));
const landscapeCrossing=new Mesh();composeScenery56(landscapeCrossing,32);
assert(!verts(landscapeCrossing,p=>abs(p[2]-60)<4&&p[1]>8.8&&abs(p[0])<railHalf60).length,'open corridor for train deck and rolling stock');
for(let t=0;t<90;t+=.017){
 const s=railTravel60(t,32);assert(abs(s)+hull<railHalf60);
 assert(abs(railTravel60(t+.017,32)-s)<.31,'no teleport at the terminal')
}
// Exercise the production drawing entry point at the roughly 3.87 km report.
player.s=3870;distanceBase=0;time=83.46;visible=()=>true;transport60();
assert(railDeck60&&rail60&&railSite60(32));
function capture(){
 const calls=[];const a=railDeck60,b=rail60;
 railDeck60=(p,r)=>calls.push({kind:'deck',p,r});rail60=(p,r)=>calls.push({kind:'train',p,r});transport60();
 railDeck60=a;rail60=b;
 assert.equal(calls.length,2);assert.deepEqual(calls.map(x=>x.kind),['deck','train']);
 assert.deepEqual(calls[0].r,calls[1].r);
 const expected=trans(calls[0].r,[0,railTop60,railTravel60(time,32)]);
 assert(calls[1].p.every((v,i)=>abs(v-calls[0].p[i]-expected[i])<1e-7));
 return calls
}
const initial=capture();const before=z70(distanceBase);
distanceBase=3600;player.s=270;const after=capture();
for(let j=0;j<2;j++)assert(after[j].p.every((v,i)=>abs(v-initial[j].p[i]+(i===2?z70(distanceBase)-before:0))<1e-7));
cfg.city60=6;assert(!railSite60(32),'no track across mountain scenery');
cfg.tour60=false;assert(!railSite60(32));
console.log('PASS Miami viaduct, rail height/gauge, lane clearance, smooth limits and rebase alignment of live train and deck');
}`,env)
