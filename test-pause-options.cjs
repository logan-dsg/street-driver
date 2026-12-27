const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
 initAudio=()=>{};home();skip66();start(4);count=0;
 const routeBefore=player.s=186.5, laneBefore=player.x=1.25, cashBefore=cfg.cash;
 const t0=time=33,run=ride;
 pause();assert.equal(state,'pause');assert(pauseRaceView54());
 for(const width of [1200,1440,1720]){
  W=width;H=720;drawUI(false,false);
  assert(buttons.length>=8);
  for(const b of buttons)assert(b.x>=0&&b.x+b.w<=W&&b.y>=0&&b.y+b.h<=H);
 }
 openPause54();assert(canSwapPause54());drawUI(false,false);
 if(!garage.owned.includes(revId))garage.owned.push(revId);
 assert(save());swapPause54(revId);
 assert.equal(state,'pause');assert.equal(cfg.model,revId);assert.equal(garage.car,revId);
 assert.equal(player.s,routeBefore);assert.equal(player.x,laneBefore);assert.equal(time,t0);assert.equal(ride,run);assert.equal(cfg.cash,cashBefore);
 change('map');drawUI(false,false);backGame();assert.equal(state,'pause');
 open64('options');assert(pauseRaceView54());
 const rows=rows64();
 assert.deepEqual(rows.map(x=>x[0]),['Управление','Вождение','Камера','Графика','Интерфейс','Звук','Эффекты','Система']);
 for(const width of [1200,1488,1720])for(let i=0;i<rows.length;i++){
  W=width;H=720;desk64.options=i;drawUI(true,false);
  for(const b of buttons)assert(b.x>=0&&b.x+b.w<=W&&b.y>=0&&b.y+b.h<=H);
 }
 assert.equal(cfg.adaptiveRes53,undefined);rows[3].find(o=>o.s==='Адаптивное разрешение').fn();assert.equal(cfg.adaptiveRes53,true);rows[3].find(o=>o.s==='Адаптивное разрешение').fn();assert.equal(cfg.adaptiveRes53,false);
 assert.equal(rows[4].find(o=>o.s==='Мини-карта').v,0);
 rows[4].find(o=>o.s==='Мини-карта').set(2);assert.equal(cfg.minimap54,2);
 assert.equal(rows[5].find(o=>o.s==='Музыка').v,10);
 change('opacity');assert(pauseRaceView54());backGame();backGame();assert.equal(state,'pause');
 recoverPause54();assert.equal(state,'pause');assert.equal(player.x,0);assert.equal(player.s,routeBefore);
 player.v=12;assert(!canSwapPause54());
 player.v=0;mode=10;assert(!canSwapPause54());mode=4;
 duo={live:true};assert(!canSwapPause54());duo=null;
 resume();change('map');backGame();assert.equal(state,'play');
 home();start(4,null,true);count=0;pause();change('map');drawUI(false,false);backGame();assert.equal(state,'pause');
 home();start(9);count=0;pause();change('map');drawUI(false,false);backGame();assert.equal(state,'pause');
 console.log('PASS pause layout, race continuity, owned free-roam swap, online lock, maps, nested settings, rendering in 3 sizes');
`,env)
