const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();start(4);count=0;traffic.length=0;
const p=player;
for(let id=0;id<cams.length;id++){
 finishRoll(p);
 cfg.cam=id;resetCam();for(let i=0;i<90;i++)rendering(1/60);
 if(id>=2&&id<5){
  drag={x:400,y:300,id:9};
  hud.onpointermove({pointerId:9,clientX:500*width22()/W,clientY:250*height22()/H});
  assert(abs(lookYaw-.45)<.001&&abs(lookLift-.5)<.001)
 }
 rendering(1/60);const yaw=lookYaw,oldFov=lastView.fov;
 launchImpact(p,28,.85,1);
 let peak=0,deadline=null;
 for(let n=0;n<400;n++){
  const previous=lastView;
  for(let j=0;j<2;j++){
   rollClock73=70+(2*n+j)/120;stepImpact(p,spec(),1/120);
   if(deadline===null&&p.rightAt73!=null)deadline=p.rightAt73;
   if(deadline!==null&&rollClock73<deadline-1e-8)assert(p.tumbling);
  }
  rendering(1/60);
  assert.equal(cfg.cam,id);assert.equal(lookYaw,yaw);
  peak=max(peak,hypot(...sub(previous.from,lastView.from)));
  assert(abs(oldFov-lastView.fov)<1)
 }
 console.log('camera',id,peak);assert(peak<.18);assert(deadline!==null&&!p.tumbling)
}
for(let n=0;n<6;n++){
 const a=entity(-120,0,0);a.serial62=n;a.model=2;a.v=24;
 let peak=0,jerk=0,brake=0;
 for(let i=0;i<2400;i++){
  const v=a.v;a.v=followPlayer(a,min(24,a.v+3.8/120),0,-a.s,0,1/120);
  a.s+=a.v/120;
  peak=max(peak,(v-a.v)*120);jerk=max(jerk,(a.followBrake-brake)*120);brake=a.followBrake
 }
 console.log(n,a.s,peak,jerk);assert(a.s< -5&&a.v===0&&peak<4.3&&jerk<7)
}
`,env);
