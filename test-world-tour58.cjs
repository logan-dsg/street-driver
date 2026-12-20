const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`{
const fakeDraw=()=>{};home();skip66();start(4);count=0;inStudio=false;traffic.length=0;
const prefs={tour60:true,span:3,lanes63:4,day:0,highWeather:0,bend63:1,hill63:1};
assert.equal(places60.length,14);assert.equal(types60.length,14);
const coverage=[];let maxTriangles=0;
for(let id=7;id<=13;id++){
 Object.assign(cfg,prefs,{city60:id});
 assert.equal(city60(0),id);assert(!varzob82(8700));assert.equal(city60(10400),id);
 let climate=[];let last=0,maxTile=0;
 for(const k of [0,2,4,6,8,11,13,17,19]){
  const m=new Mesh(),center=k*120+60,s=player.s;composeTour58(m,k,id);
  if(m.used>150)last++;
  assert(m.data.every(Number.isFinite));
  const built=scenicPiece(k);assert(built.triangles>1500);
  maxTile=max(maxTile,built.triangles);maxTriangles=max(maxTriangles,built.triangles);
  player.s=center;visualDistance31=NaN;
  assert.equal(visualFrameAt31().length,7);
  assert(Number.isFinite(sun63(0)));
  assert(Object.values(atmosphere(player,20)).every(Number.isFinite));player.s=s;
  for(const x of [-10.5,10.5])for(let n=0;n<m.used;n+=13)
    if(m.data[n+1]>1.1&&m.data[n+1]<6.9&&abs(m.data[n])<abs(x)-.5)
     assert(m.data[n+12]===0&&m.data[n+1]>=6.4,'low geometry in lane '+id+' at tile '+k);
 }
 assert(last>=5,"not enough authored sections for "+id);
 coverage.push([id,maxTile]);
}
for(const [id,should] of [[7,false],[8,false],[9,true],[10,false],[11,true],[12,true],[13,true]]){
 Object.assign(cfg,prefs,{city60:id});
 // Keep fixed mode, then drive through two render-origin rebases.
 assert.equal(!!routeWater(98).length,should);
 distanceBase=0;let b=road(2500,2.7);
 distanceBase=2400;let a=road(100,2.7);
 assert.deepEqual(a.slice(0,2),b.slice(0,2));assert(abs(b[2]-a[2]-2400)<1e-7);
}
distanceBase=0;
for(let id=7;id<=13;id++){
 Object.assign(cfg,prefs,{city60:id,quality:0,auto60:false});
 player.s=id===13?330:id===12?540:270;time=24+id;
 const calls=stats.draw;rendering(1/60);
 assert(stats.draw>calls,'scene did not reach the draw pipeline for '+id);
}
Object.assign(cfg,prefs,{city60:13});distanceBase=0;
assert(covered58(300));assert(covered58(445));assert(!covered58(510));assert(shelter67(360)>.95);
Object.assign(cfg,prefs,{city60:12});
assert(covered58(540));assert(!covered58(490));assert(!covered58(593));
for(const span of [0,1,2,4]){
 cfg.span=span;cfg.city60=7;
 const step=spans[span],end=step?step*7:4000;
 for(let s=0;s<end;s+=3){
  assert(city60(s)>=7&&city60(s)<=13);
  const X=xyz(s),Y=xyz(s+3);
  assert(Number.isFinite(X[0])&&Number.isFinite(X[1]));
  assert(abs(X[0]-Y[0])<5.8&&abs(X[1]-Y[1])<2.4,'route discontinuity '+span+' '+s);
 }
 if(step)for(let i=0;i<7;i++)assert.equal(city60(i*step),i+7);
}
cfg.city60=3;cfg.span=1;
assert.equal(city60(0),3);assert(varzob82(1200));assert.equal(city60(2400),4);
home();start(4,null,true);assert(isJourney());assert(!extraTour58());assert.equal(zoneLabel(0),'Душанбе');
console.log('PASS seven world environments, route and cover continuity, unchanged legacy and Journey; tile triangles '+JSON.stringify(coverage));
}`,env)
