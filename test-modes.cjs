const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,clearInterval,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
home();skip66();H=720;
function menuTest(){
 change('modes');buttons=[];menuUI();
 assert.equal(buttons.length,14);
 for(const b of buttons){
  assert(b.x>=0&&b.y>=0&&b.x+b.w<=W+1&&b.y+b.h<=H);
  assert.equal(hitTest(buttons,b.x+b.w/2,b.y+b.h/2),b)
 }
}
for(const [width,height] of [[1280,720],[1920,1080],[2400,1080],[2560,1080],[1024,768],[800,360]]){
 W=max(1200,720*width/height);
 for(cfg.lang of [0,1,2])menuTest()
}
cfg.lang=0;W=1280;progress.routeCheckpoint=2;
for(let n=0;n<14;n++){
 menuTest();buttons[n].fn();
 if(n===0)assert.equal(state,'home');
 else if(n===1)assert.equal(state,'route');
 else if(n===12)assert(state==='career'&&careerPage===0);
 else if(n===13)assert.equal(state,'lan');
 else{
  assert.equal(state,'play');assert.equal(mode,[9,4,0,1,2,3,5,6,7,8][n-2]);
  if(n===3)assert(isJourney()&&distanceBase===4800)
 }
 home()
}
menuTest();pad.screen=null;assert.equal(padFocus(),buttons[1]);moveFocus(1,0);assert.equal(padFocus(),buttons[2]);
assert.equal(modeArt.length,3);
console.log('PASS 13 entries, back, Journey resume, 6 viewports, 3 languages, focus')
`,env)
