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
 console.log('PASS rendering',width,'circuit/highway/city with all three dials');
 `,env);
