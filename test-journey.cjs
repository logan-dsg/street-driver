const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
W=1280;H=720;home();skip66();let oldWeather=cfg.highWeather;
for(const page of [1,3]){openPage20(page);assert.deepEqual(filtered20().map(car=>car.id),page===1?[grantaId]:[grantaId,revId]);rendering(1/60)}home();
for(let m of ['home','modes','opacity','options','career']){
 state=m;careerPage=4;rendering(1/60)
}
start(4,null,true);
assert(isJourney());assert.equal(zoneLabel(0),'Душанбе');
for(const [v,f] of [[0,60],[60,63],[120,68],[180,73],[250,78]])assert.equal(speedLens(v),f);
assert.deepEqual(journeyStarts,[0,2400,4800,7200,8400,9600]);
assert.deepEqual(journeyPlaces,['Душанбе','Варзоб','Такоб','Анзоб','Искандаркуль','Худжанд']);
progress.routeCheckpoint=4;assert.equal(checkpoint(),5);
delete progress.routeCheckpoint;
for(let i=0;i<journeyPlaces.length;i++){
 distanceBase=journeyStarts[i];player.s=48;cfg.dial60=i%3;journeyTick();
 assert.equal(zoneLabel(0),journeyPlaces[i]);assert.equal(checkpoint(),i);assert.equal(pavementAt(player),i===2?1:0);
 rendering(1/60);assert(Number.isFinite(lastView.fov));assert(Number.isFinite(wx.wet));
 console.log(i,zoneLabel(0),wx.rain,wx.snow);
 if(i===2||i===4){home();assert.equal(cfg.highWeather,oldWeather);start(4,null,true);assert.equal(distanceBase,journeyStarts[i]);assert.equal(progress.routeCheckpointMetres,journeyStarts[i])}
}
for(let k of [39,40,41,59,60]){
 const mesh=new Mesh();highwayMesh63(mesh,k);
 const v=mesh.data;let n=0;
 for(let j=0;j<v.length;j+=13)if(v[j+12]===5){
  const expected=passWear(k*120+8*v[j+11]);
  assert(Math.abs(1-v[j+6]-expected)<.0001);n++
 }
 assert(n>=160)
}
assert.equal(passWear(4822.5),.5);assert.equal(passWear(7177.5),.5);
for(let m of [2600,5200,7400,9000]){
 const lane=section80(m);assert.equal(lane.left,1);assert.equal(lane.right,1);assert.equal(lane.w,4)
}
assert(section80(100).w>4&&section80(10000).w>4);
for(let m of [3000,4720,8200,8750,9300]){
 const waters=routeWater(m);assert(waters.length===1&&waters[0][0]>0&&waters[0][1]>waters[0][0]);
}
assert(routeWater(8800)[0][1]-routeWater(8800)[0][0]>35);
assert.equal(mountainBridge82(3300),1);assert.equal(mountainBridge82(4740),2);
distanceBase=journeyLength;player.s=1;journeyTick();assert.equal(state,'finish');assert.equal(checkpoint(),0);
restartCareerRace();assert(isJourney());home();start(4);assert(!isJourney());assert.equal(cfg.highWeather,oldWeather);
cfg.day=3;player.v=26;player.slip=.4;player.skid=true;
for(let n=0;n<120;n++)driveEconomy(1/120);
assert(progress.daily.night>0&&progress.daily.slide>24);
player.v=35;for(let n=0;n<7201;n++)driveEconomy(1/120);assert(progress.daily.cruise>=60);
home();start(4,null,true);player.v=25;time=5;player.x=2;driveEconomy(.01);
passes=1;time=5.2;player.x=4;driveEconomy(.01);
time=6;player.x=6;driveEconomy(.01);assert(ride.skill.includes('перестроение'));
time=6.2;passes++;driveEconomy(.01);assert(ride.skill.includes('Двойной'));
time=16;driveEconomy(.01);assert.equal(ride.multi,1);
player.skid=true;player.slip=.3;for(let j=0;j<401;j++){time+=.01;driveEconomy(.01)}
assert(ride.skill.includes('Дрифт'));hits++;driveEconomy(.01);assert.equal(ride.multi,1);
console.log('PASS Journey, weather, checkpoints, HUD, rewards')
`,env)
