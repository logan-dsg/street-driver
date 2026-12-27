// Reference-style UI smoke: direct menu entries, real stats tabs, optional
// concept artwork loads, all location cards stay available with a detail pane.
const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),getError:()=>0,NO_ERROR:0},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1800,720),view={getContext:()=>gl,style:{}},data={};
const document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,clearInterval,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,location:{href:'https://localhost/'},URL,URLSearchParams};
env.window=env;env.assert=require('assert/strict');env.Path2D=require('@napi-rs/canvas').Path2D;
env.snap=()=>{if(!process.env.UI_SNAP)return;const out=createCanvas(1280,720);out.getContext('2d').drawImage(canvas,0,0,1280,720,0,0,1280,720);fs.writeFileSync(process.env.UI_SNAP+'/reference-gallery.png',out.toBuffer('image/png'))};
vm.createContext(env);
for(const [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
const run=s=>vm.runInContext(s,env);
(async()=>{
 // All artwork is lazy-loaded on first selector use, never blocks startup.
 run("requestRouteArt63(routeConcept63,'route-concept-atlas63.webp');requestRouteArt63(varzobConcept63,'varzob-concept63.webp');requestRouteArt63(routeGamePreview64,'route-game-preview64.webp')");
 for(const name of ['routeConcept63','varzobConcept63','routeGamePreview64']){
  const im=run(name);if(!im.naturalWidth)await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error("Concept image not decoded")),4000);
   im.onload=()=>{clearTimeout(timer);resolve()};im.onerror=e=>{clearTimeout(timer);reject(e)}
  });
 }
 run(`
 home();skip66();H=720;
 function safeTargets(){
  for(const b of buttons){
   assert(b.x>=0&&b.y>=0&&b.x+b.w<=W+.01&&b.y+b.h<=H+.01);
   assert.equal(hitTest(buttons,b.x+b.w*.5,b.y+b.h*.5),b,'Center of UI target must remain reachable')
  }
 }
 function paintHome(width){
  home();W=width;buttons=[];const x=max(51,W*.052);streetHome(x);safeTargets();return x
 }
 for(const width of [1200,1280,1560,1800]){
  paintHome(width);
  assert(buttons.some(b=>b.fn===openCheatDialog));
  assert.equal(buttons.length,12,'Every original home entry plus Online');
 }
 const x=paintHome(1280);
 const cash=cfg.cash,owned=garage.owned.slice();
 const at=(left,top)=>buttons.find(b=>b.x===left&&b.y===top);
 at(x,170).fn();assert.equal(state,'modes');
 paintHome(1280);at(x,294).fn();assert(state==='career'&&careerPage===1);
 buttons=[];showroom20(x);safeTargets();
 const statsTab=buttons.find(b=>b.y>=275&&b.y<=286&&b.x>x+115);
 assert(statsTab);statsTab.fn();assert.equal(browser20.info63,1);buttons=[];showroom20(x);safeTargets();
 assert.equal(cfg.cash,cash);assert.deepEqual(garage.owned,owned);
 home();open64('route');cfg.tour60=true;
 // A new World Tour has no selected city yet. Summary must show Tokyo
 // instead of literal undefined; the preview does not mutate saved data.
 const originalText=text;let undefinedText=false;let defaultCity=false;
 text=(s,...args)=>{if(s===undefined||s==='undefined')undefinedText=true;if(s===places60[0])defaultCity=true;originalText(s,...args)};
 for(const invalid of [undefined,999,-1]){
  cfg.city60=invalid;buttons=[];menuUI();safeTargets()
 }
 assert(!undefinedText&&defaultCity);
 text=originalText;cfg.city60=0;
 openWorldPicker58();buttons=[];menuUI();safeTargets();
 assert.equal(worldArtCache58.size,14);
 assert.equal(photoRouteCard63(0,20,20,160,90),true);
 assert.equal(photoRouteCard63(9,20,20,160,90),false);assert.equal(gameRouteCard64(9,20,20,160,90),true);assert.equal(gameRouteCard64(0,20,20,160,90),false);assert.equal(drawRouteCard63(9,20,20,160,90),'game');
 assert.equal(photoRouteCard63(3,20,20,160,90,true),true);
 buttons=[];cine66.dialog=-1000;ui.clearRect(0,0,1800,720);box(0,0,1800,720,'#0b0c0f');menuUI();snap();
 home();W=1280;buttons=[];streetHome(x);
 let directOnline=0;openNamedLobby58=()=>{directOnline++};
 at(x,232).fn();assert(state==='modes');
 `);
 await new Promise(resolve=>setTimeout(resolve,130));
 run("assert.equal(directOnline,1,'Deferred direct online opens exactly once')");
 console.log('PASS UI reference: 4 landscape widths, home + direct online, genuine vehicle stats, 14 selectable locations, decoded art and fallback');
})().catch(e=>{console.error(e);process.exitCode=1});
