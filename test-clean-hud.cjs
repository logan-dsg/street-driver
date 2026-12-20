const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const width=Number(process.argv[2]||1280),canvas=createCanvas(width,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
env.width=width;env.snap=name=>process.env.HUD_SNAP&&fs.writeFileSync(require('path').join(process.env.HUD_SNAP,name+'-'+width+'.png'),canvas.toBuffer('image/png'));
vm.runInContext(`
 W=width;H=720;home();skip66();
 const states=[];
 for(const [name,modeId] of [['circuit',0],['highway',4],['city',9]]){
  home();start(modeId);count=0;W=width;H=720;
  for(const dial of [0,1,2]){
   cfg.dial60=dial;cfg.cam=0;player.v=46.1;player.rpm=spec().redline*.92;player.gear=5;player.nos=.68;
   ui.clearRect(0,0,W,H);box(0,0,W,H,gradient(0,0,0,H,'#436779','#58635a','#403e3e'));
   drawUI(false,false);
   assert(holds.some(b=>b.id==='gas')&&holds.some(b=>b.id==='hand'));
   assert(buttons.length>=5);
   if(dial===0){snap(name);const dig=ui.getImageData(W-max(35,W*.035)-87,192,1,1).data;assert(dig[3]===255)}
  }
 }
 // Angle wraps over a normal-sized delta rather than swinging around.
 const fakeCar={};
 clock=1;
 const frame=hudMapFrame54(fakeCar,0,PI-.02,.8);
 clock+=.05;
 const eased=hudMapFrame54(fakeCar,0,-PI+.03,.4);
 assert.strictEqual(eased,frame);
 assert(eased.heading>PI-.02&&eased.heading<PI+.03);
 assert(eased.scale>.4&&eased.scale<.8);
 clock+=.35;
 assert.equal(hudMapFrame54({},0,1,.65).heading,1);

 // Neither the RPM needle interpolation nor transitions write car telemetry.
 home();start(4);count=0;cfg.dial60=0;
 const v=player.v,pedal=player.pedal;
 player.rpm=spec().redline*.22;clock+=.4;gauge(850,184);
 player.rpm=spec().redline*.93;clock+=1/60;gauge(850,184);
 assert(rpmNeedle54.rpm>.22&&rpmNeedle54.rpm<.93);
 assert.equal(player.rpm,spec().redline*.93);
 assert.equal(player.v,v);assert.equal(player.pedal,pedal);
 assert.equal(controlPress54(player,'test-hud',false),0);
 clock+=1/60;const pressed=controlPress54(player,'test-hud',true);
 assert(pressed>0&&pressed<1);
 clock+=1/60;const released=controlPress54(player,'test-hud',false);
 assert(released>0&&released<pressed);
 
 // The coastal biome's water occupies the rendered right shore.
 cfg.land=4;cfg.tour60=false;cfg.span=3;player.s=370;player.x=0;player.yaw=0;player.v=20;
 cfg.minimap54=0;hudMapMotion54=null;
 ui.clearRect(0,0,W,H);drivingMap(35);
 const px=ui.getImageData(63,35,173,170).data;
 let blue=0;
 for(let i=0;i<px.length;i+=4)if(px[i]===38&&px[i+1]===114&&px[i+2]===138&&px[i+3]===255)blue++;
 assert(blue>50,'coastal water band absent from minimap');
 snap('coast');

 // The map option hides art; it does not remove driving/input controls.
 let before=0;
 hudMapMotion54=null;cfg.minimap54=2;drawUI(false,false);
 assert.equal(hudMapMotion54,null);before=holds.length;
 cfg.minimap54=1;drawUI(false,false);
 assert.equal(hudMapMotion54.heading,0);assert.equal(holds.length,before);
  console.log('PASS rendering',width,'circuit/highway/city with all three dials');
 `,env);
