const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
const error=[];
function check(label,actual,limit){
 if(!Number.isFinite(actual)||actual>limit)error.push(label+' '+actual+' > '+limit)
}
for(const hz of [8.333333333,30,60,120]){
 for(const sign of [-1,1]){
  for(const kind of ['normal','impact','switch','rear']){
   home();start(4,null,true);count=0;traffic.length=0;
   const p=player,dt=Math.min(.12,1/hz);
   distanceBase=3600;
   p.s=sign*1799.75;p.x=0;p.v=sign*34;
   if(kind==='impact')p.hit=.4;
   if(kind==='rear')backLook=true;
   resetCam();if(kind==='rear'){backLook=true;for(let n=0;n<16;n++)animateRear(1/60)}
   for(let i=0;i<8;i++)rendering(1/60);
   const before=lastView.from,oldBase=distanceBase;
   p.s=sign*1800.25;driveExtra(0);
   assert(distanceBase!==oldBase);
   if(kind==='switch')press('cam');
   rendering(dt);
   let current=lastView.from,shift=landscape()?z70(oldBase)-z70(distanceBase):oldBase-distanceBase;
   check([hz,sign,kind,'one-frame displacement'].join(' '),hypot(current[0]-before[0],current[1]-before[1],current[2]-before[2]-shift),3.4);
   check([hz,sign,kind,'player to eye'].join(' '),hypot(...sub(current,road(p.s,p.x))),13);
  }
 }
}
// Near the guardrail an arbitrarily small crossing must not raise the eye
// or tilt the target by a metre in one frame.
home();start(0);count=0;
 const p=player;p.s=50;p.x=6.4;const pose=road(p.s,p.x),a=angle(p.s),side=[cos(a),0,-sin(a)];
 const edge=half63(p.s)-.54;
 const at=d=>add(add(road(p.s,edge+d),[0,2,0]),[.4*sin(a),0,.4*cos(a)]);
 const target=add(pose,[0,1,3]);
 const [inside,targetIn]=protectView(p,pose,a,at(-.0005),target);
 const [outside,targetOut]=protectView(p,pose,a,at(.0005),target);
 check('side-wall eye discontinuity',hypot(...sub(inside,outside)),.02);
 check('side-wall aim discontinuity',hypot(...sub(targetIn,targetOut)),.02);
console.log(error.length?error.slice(0,12).join('; '):'PASS normal, impact, camera switch, and rear view across both directions and 8.33/30/60/120 Hz floating-origin seams; continuous side-wall eye/aim');
assert.equal(error.length,0,error.length+' camera jumps');
`,env)
