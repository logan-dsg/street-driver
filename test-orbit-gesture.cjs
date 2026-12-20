const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
{
home();skip66();start(4);count=0;traffic.length=0;
const p=player;
const logical=(id,x,y)=>({pointerId:id,clientX:x*width22()/W,clientY:y*height22()/H,preventDefault(){}});
hud.setPointerCapture=()=>{};initAudio=()=>{};
 // A release of an unrelated finger must not terminate the orbit or release gas.
cfg.touchMode=0;rendering(1/60);const anchor=lastView.from;
const pedal=holds.find(h=>h.id==='gas');
hud.onpointerdown(logical(1,pedal.x+pedal.w/2,pedal.y+pedal.h/2));
hud.onpointerdown(logical(2,W/2,348));
assert.equal(drag.id,2);assert.equal(touches.get(1),'gas');
hud.onpointermove(logical(2,W/2+215,389));
assert(abs(lookYaw)>1.2);
rendering(1/120);
const oneFrame=hypot(...sub(lastView.from,anchor));
assert(oneFrame<.55,'camera jumped '+oneFrame+' m after one swipe event');
const oldYaw=lookYaw,oldLift=lookLift;
W+=25;hud.onpointermove(logical(2,W/2+215,389));
assert.equal(lookYaw,oldYaw);assert.equal(lookLift,oldLift);
readInput(1/60);assert.equal(input.gas,true);assert(!input.left&&!input.right);
hud.onlostpointercapture(logical(2,W/2+215,389));
assert.equal(drag,null);assert.equal(touches.get(1),'gas');
hud.onpointerup(logical(1,pedal.x+15,pedal.y+15));readInput(1/60);assert.equal(input.gas,false);
for(let i=0;i<150;i++){updateLook(1/120);orbitSpring(roadOrbitView,p,cfg.cam,lookYaw,lookLift,1/120)}
assert.equal(lookYaw,0);assert.equal(lookLift,0);assert(abs(roadOrbitView.yaw)<.025);
 // Exact same sampled transition at matching wall time even at different FPS.
let base;
for(const fps of [30,60,90,120]){
 const rig={};orbitSpring(rig,p,'test',3.03,.15,0);
 for(let i=0;i<fps/5;i++)orbitSpring(rig,p,'test',-3.05,1.35,1/fps);
 assert(abs(delta(rig.yaw-3.03))<.205);assert(rig.lift>1.28&&rig.lift<1.35);
 if(!base)base=[rig.yaw,rig.lift];
 assert(abs(delta(rig.yaw-base[0]))<1e-9&&abs(rig.lift-base[1])<1e-9);
}
 // A sparse event at very low FPS continues moving in the original swipe direction.
const sparse={};orbitSpring(sparse,p,'test',0,0,0);sparse.pending=3.8;
orbitSpring(sparse,p,'test',delta(3.8),0,1/120);assert(sparse.yaw>0);
 // Both real render paths use the smoother, not merely the standalone helper.
home();open64('garage');rendering(1/60);const studioAnchor=eye.slice();
drag={id:9};orbitBy(1.1,.5);rendering(1/120);
const studioFirst=hypot(...sub(eye,studioAnchor));assert(studioFirst<.55,'studio camera jumped '+studioFirst+' m');
for(let i=0;i<22;i++)rendering(1/60);
assert(hypot(...sub(eye,studioAnchor))>3.7);
drag=null;for(let i=0;i<180;i++){updateLook(1/60);orbitSpring(studioOrbitView,player,'garage',orbit,garageLift,1/60)}
assert(abs(delta(orbit-garageHome))<.001&&abs(garageLift)<.001);
 // Crossing the angle wrap and arming the rear view may not reverse its sweep.
resetDriveLook();backLook=true;
let prev=.035;for(let i=0;i<15;i++){
 animateRear(1/60,i<2?.035:-.035,0);
 assert(abs(delta(rearYaw-prev))<.48);prev=rearYaw
}
backLook=false;for(let i=0;i<20;i++)animateRear(1/60,-.035,0);
assert.equal(rearPhase,0);assert(abs(delta(rearYaw+.035))<1e-8);
console.log('PASS first-frame eye motion:',oneFrame.toFixed(3),'m road,',studioFirst.toFixed(3),'m garage; frame-rate independence, angle wrap, multitouch, resize, cancellation, recenter and rear view');
}
`,env)
