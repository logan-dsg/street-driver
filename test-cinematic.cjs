const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={sv1:JSON.stringify({cam:5,cash:300})},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
assert.equal(cfg.cam,0,'migrate a saved cinematic mode at boot');
home();start(4);count=0;traffic.length=0;
const p=player;
assert.deepEqual(Array.from(cams),['Погоня','Дальняя','Капот','Салон','Бампер']);
cfg.cam=4;resetCam();press('cam');assert.equal(cfg.cam,0);
 for(let i=1;i<5;i++){press('cam');assert.equal(cfg.cam,i)}
 press('cam');assert.equal(cfg.cam,0);
 cfg.cam=5;rendering(1/60);assert.equal(cfg.cam,0,'migrate when a synced setting arrives');
 const cameraSettings=rows64().find(row=>row[0]==='Камера');
 assert(cameraSettings.some(row=>row?.s==='Ракурс'||row?.s==='Вид'||row?.s==='Камера'));
 
cfg.distance90=cfg.height90=1;p.x=0;p.s=30;p.yaw=0;p.slip=p.twist=0;p.load=p.jet=p.pedal=p.v=0;p.tumbling=false;
resetCam();for(let i=0;i<90;i++)rendering(1/60);
const rest=lastView.from, pose=road(p.s,p.x), dist=hypot(rest[0]-pose[0],rest[2]-pose[2]);
assert(dist>=6.28*.85&&dist<=6.28*.90,'Static third-person distance '+dist);
assert(rest[1]-pose[1]<2.43,'Lower default camera');
for(const rate of [30,60,120]){
 resetCam();p.x=0;p.load=p.jet=p.pedal=0;p.v=24;chaseFeel(p,24,1/rate);
 p.load=1;p.x=.75;
 for(let i=0;i<rate;i++)chaseFeel(p,24,1/rate);
 const accelerating=cameraFeel.distance;
 assert(accelerating>.4&&cameraFeel.x>.73);
 p.load=0;p.pedal=1;
 for(let i=0;i<rate;i++)chaseFeel(p,24,1/rate);
 assert(cameraFeel.distance<accelerating-.65);
}
cfg.cam=0;resetCam();p.pedal=0;p.x=0;p.v=0;
 drag={x:100,y:100,id:3};orbitBy(.95,.18);
 assert(Math.abs(lookYaw-.95)<1e-6);
 drag=null;backLook=true;
 for(let i=0;i<20;i++){animateRear(1/60);chaseFeel(p,0,1/60)}
 assert(rearPhase===1&&Math.abs(Math.abs(rearYaw)-PI)<1e-6);
 backLook=false;
 for(let i=0;i<20;i++)animateRear(1/60);
 assert.equal(rearPhase,0);assert(Math.abs(rearYaw-.95)<1e-6);
 for(let i=0;i<80;i++)updateLook(1/60);
 assert.equal(lookYaw,0);
 for(let id=0;id<cams.length;id++){
  cfg.cam=id;resetCam();rendering(1/60);
  assert(lastView.from.every(Number.isFinite));assert(lastView.dir.every(Number.isFinite));
 }
 console.log('PASS stable camera IDs, close chase + lower angle, 30/60/120 Hz throttle/brake, removed camera migration and manual/rear priority',dist);
`,env)
