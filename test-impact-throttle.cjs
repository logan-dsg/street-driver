const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
initAudio=()=>{};
function run59(){
 home();start(4);count=0;traffic.length=0;layout=0;player.s=80;
 player.yaw=player.sway=player.slip=player.spinRate=0;
 player.x=0;player.v=12;return player
}
let p=run59();
p.nos=.08;p.boost=true;p.jet=.8;p.load=.7;input.gas=input.nitro=true;
const wall=solidHit71(p,0,1);
assert(wall>2.5&&p.lastImpact&&p.v<0&&!p.tumbling,'real front hit against wall, with rebound');
assert.equal(delay,0);assert.equal(p.jet,.8);assert.equal(p.boost,true);
const back=p.v;drive(1/120);
assert(p.boost&&p.nos<.08&&p.load>.7&&p.v>back,'held gas and partly depleted nitro respond on the first frame of wall rebound');
p=run59();p.nos=.89;input.gas=input.nitro=true;
const bot=entity(p.s+3.8,0,0);bot.v=0;bot.model=0;collide58(p,bot);
assert(p.lastImpact?.dv>2.5&&!p.tumbling,'real collision with a car');assert.equal(delay,0);
drive(1/120);assert(p.boost&&p.load>0&&p.nos<.89,'newly pressed nitro and gas work immediately after car impact');
p=run59();p.v=0;input.gas=true;hit(p,9,1,0,2);drive(1/120);
assert(p.load>0,'gas responds during the first step');for(let i=0;i<12;i++)drive(1/120);assert(p.v>0,'gas alone moves the car after an impact');
p=run59();input.gas=input.nitro=true;hit(p,35,1,.9,1);
assert(p.tumbling&&delay===0);const fuel=p.nos;drive(1/120);assert(!p.boost&&p.nos===fuel,'fuel not wasted upside down');
finishRoll(p);p.v=0;drive(1/120);assert(p.boost&&p.load>0,'held inputs resume after standing up');
p=run59();p.nos=0;input.nitro=true;drive(1/120);assert(!p.boost,'no unlimited nitro');
p.nos=1;input.brake=true;drive(1/120);assert(!p.boost&&p.brake,'brakes override nitro');
console.log('PASS actual wall and car impacts, boost continuity with low NOS, gas alone, recovery, and brake/empty behavior');
`,env);
