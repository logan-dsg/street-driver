const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();start(4);count=0;traffic.length=0;W=1280;H=720;
for(const fps of [30,60,120])for(const yaw of [0,-.9,.9]){
 resetCam();lookYaw=yaw;lookLift=.3;
 for(const held of [true,false,true,false]){
  backLook=held;
  for(let i=0;i<fps*.4;i++){
   const old=rearPhase?rearYaw:lookYaw;
   animateRear(1/fps);assert(abs(rearYaw-old)<1.5*PI/(.235*fps)+1e-6);
   if(held&&i===3&&rearPhase<1){backLook=false;animateRear(1/fps);backLook=true}
  }
  if(held){while(rearPhase<1)animateRear(1/fps);assert(abs(abs(rearYaw)-PI)<.0001)}
  else assert(abs(rearYaw-yaw)<.0001&&abs(rearLift-.3)<.0001)
 }
}
for(let i=0;i<5;i++){
 cfg.cam=i;resetCam();rendering(1/60);
 const startDir=lastView.dir;
 for(const held of [true,false]){
  backLook=held;
  for(let f=0;f<26;f++){
   const before=lastView.dir;rendering(1/60);
   assert(dot(before,lastView.dir)>.88)
  }
  assert(dot(startDir,lastView.dir)*(held?-1:1)>.85)
 }
}
console.log('PASS rear view: both directions, 5 cameras, 30/60/120 Hz, interrupted transitions')
`,env)
