const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
env.snap=()=>process.env.CONTROL_SNAP&&fs.writeFileSync(process.env.CONTROL_SNAP,canvas.toBuffer('image/png'));
vm.runInContext(`
initAudio=()=>{};W=1280;H=720;home();start(4);skip66();count=0;hud.setPointerCapture=()=>{};
const sendControl=(type,id,x,y)=>hud[type==='lostpointercapture'?'onlostpointercapture':'onpointer'+type]({clientX:x/ W*width22(),clientY:y/H*height22(),pointerId:id,preventDefault(){}});
function tapAt(id,x,y){sendControl('down',id,x,y);sendControl('up',id,x,y)}
function useLabel(tx){
 let c=buttons.find(b=>b.y===648&&b.x>=tx-2&&b.x<=tx+2);
 assert(c);tapAt(61,c.x+c.w/2,c.y+c.h/2)
}
open64('options');const row=rows64()[0].find(r=>r?.s==='Расстановка управления');
assert(row?.fn);row.fn();
assert.equal(state,'edit');
const redraw=()=>drawUI(false,false);
redraw();assert.equal(touches.size,0);assert(!holds.length);
assert(layoutControls58.some(g=>g.id==='shiftUp'));
const editorCoords=(g)=>{const a=editorArea58();return [a.left+g.cx*a.zoom,a.top+g.cy*a.zoom]};
const gas=layoutControls58.find(t=>t.id==='gas'),coords=editorCoords(gas);
sendControl('down',1,...coords);
sendControl('move',1,coords[0]-129,coords[1]-116);
sendControl('up',1,coords[0]-129,coords[1]-116);
redraw();assert.equal(currentControl58,'gas');assert.equal(moving,null);
const moved=layoutControls58.find(t=>t.id==='gas');assert(moved.cx<gas.cx-100&&moved.cy<gas.cy-100);
assert.equal(touches.size,0);assert(!holds.length);
const bottom=buttons.filter(b=>b.y===648).sort((a,b)=>a.x-b.x);
assert.equal(bottom.length,5);
tapAt(61,bottom[1].x+20,bottom[1].y+20);redraw();
const large=layoutControls58.find(g=>g.id==='gas');
assert(large.w>moved.w);assert.equal(JSON.parse(data.sv1).controlLayout58.gas.s,1.1);
tapAt(61,bottom[2].x+20,bottom[2].y+20);redraw();
assert(layoutControls58.find(t=>t.id==='gas').hidden);
snap();
assert.equal(JSON.parse(data.sv1).controlLayout58.gas.hidden,true);
change('play');redraw();assert(!holds.some(g=>g.id==='gas'));
sendControl('down',9,large.cx,large.cy);readInput();assert(!input.gas);sendControl('cancel',9,0,0);
open64('options');row.fn();redraw();
tapAt(61,bottom[2].x+20,bottom[2].y+20);
change('play');redraw();
assert(holds.some(t=>t.id==='gas'));
const g=holds.find(t=>t.id==='gas');
sendControl('down',20,g.x+g.w/2,g.y+g.h/2);readInput();assert(input.gas);
sendControl('lostpointercapture',20,0,0);readInput();assert(!input.gas);
open64('options');row.fn();redraw();
const prior=data.sv1,moved2=layoutControls58.find(t=>t.id==='gas'),c2=editorCoords(moved2);
sendControl('down',30,...c2);sendControl('move',30,c2[0]-48,c2[1]-30);
sendControl('cancel',30,0,0);assert.equal(moving,null);assert.equal(data.sv1,prior);
redraw();
const centers=layoutControls58.find(t=>t.id==='gas');assert.equal(centers.cx,moved2.cx);
tapAt(62,bottom[3].x+20,bottom[3].y+20);assert(!JSON.parse(data.sv1).controlLayout58.gas);
for(const modeId of [1,2]){
 cfg.touchMode=modeId;
 const id=modeId===1?'wheel':'slider';
 updateControl58(id,{x:.99,y:.99,s:1.55});
 redraw();const t=layoutControls58.find(t=>t.id===id);assert(t&&t.x+t.w<=W&&t.y+t.h<=H);
 assert(!layoutControls58.some(t=>t.id==='left'));
}
cfg.touchMode=1;redraw();currentControl58='wheel';updateControl58('wheel',{hidden:true});
change('play');redraw();assert(!holds.some(t=>t.id==='steerTouch'));
open64('options');row.fn();redraw();tapAt(62,bottom[4].x+20,bottom[4].y+20);
assert.deepEqual(Object.keys(JSON.parse(data.sv1).controlLayout58),[]);
console.log('PASS touch layout settings entry, drag/resize/hide/reset, real hit geometry, three modes, persisted save and pointer cancellation');
`,env)
