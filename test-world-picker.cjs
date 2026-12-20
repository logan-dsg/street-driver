const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const width=Number(process.argv[2]||1280),canvas=createCanvas(width,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
env.width=width;env.shot=(tag)=>{if(process.env.WORLD_SNAP)fs.writeFileSync(require('path').join(process.env.WORLD_SNAP,tag+'-'+width+'.png'),canvas.toBuffer('image/png'))};
vm.runInContext(`
W=width;H=720;home();skip66();
assert.equal(places60.length,14,'Full world must define all fourteen locations');
const priorSpan=cfg.span, priorCheckpoint=progress.routeCheckpoint;
change('modes');open64('route');cfg.tour60=false;cfg.city60=3;
function draw(){
 buttons=[];if(desk64.modal)cine66.dialog=-1000;menuUI();
 for(const b of buttons){
  assert(b.x>=0&&b.y>=0&&b.x+b.w<=W+.01&&b.y+b.h<=H+.01,'Off-screen hit target');
  assert.equal(hitTest(buttons,b.x+b.w/2,b.y+b.h/2),b,'Overlapping hit target')
 }
}
const at=(y)=>buttons.filter(b=>b.y===y).sort((a,b)=>a.x-b.x);
draw();const side=at(553);assert.equal(side.length,1);
side[0].fn();draw();assert.equal(desk64.modal.selected,7);assert.equal(cfg.city60,3);
assert.equal(at(140).length,5);assert.equal(at(288).length,5);assert.equal(at(436).length,4);
assert.equal(at(126).length,0);assert.equal(worldArtCache58.size,14);
const select=(id)=>{
 const displayed=[7,8,9,10,11,12,13,0,1,2,3,4,5,6].indexOf(id);
 at(140+148*floor(displayed/5))[displayed%5].fn();draw();
 assert.equal(desk64.modal.selected,id);
};
for(let id=0;id<14;id++){
 select(id);
 assert.equal(cfg.city60,3,'Preview cannot replace saved route')
}
shot('all');
select(1);at(608)[0].fn();
assert.equal(desk64.modal,null);assert.equal(state,'route');assert.equal(cfg.city60,1);assert.equal(cfg.tour60,true);
assert.equal(cfg.span,priorSpan);assert.equal(progress.routeCheckpoint,priorCheckpoint);
assert.equal(JSON.parse(data.sv1).city60,1);
assert.equal(JSON.parse(data.sv1).tour60,true);
assert.equal(rows64()[0][3].fn,openWorldPicker58,'World Tour start row opens unified picker');
openWorldPicker58();draw();assert.equal(desk64.modal.selected,1);
select(11);backGame();assert.equal(cfg.city60,1);assert.equal(desk64.modal,null);
openWorldPicker58();draw();select(12);at(608)[1].fn();
assert.equal(state,'play');assert.equal(mode,4);assert.equal(cfg.city60,12);assert.equal(cfg.tour60,true);
assert.equal(progress.routeCheckpoint,priorCheckpoint);
assert.equal(JSON.parse(data.sv1).city60,12);
console.log('PASS World Tour menu',width,'fourteen previews in one grid, navigation, cancel, persistence, direct live highway start');
`,env);
