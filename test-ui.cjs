// Isolated multi-car fixture for legacy purchases and filters. Live VAZ inventory is covered by test-journey.
const {createCanvas,Image,GlobalFonts,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
for(const [f,n] of [['BarlowCondensed_700Bold_Italic','Race'],['Inter_700Bold','Inter']])GlobalFonts.registerFromPath('fonts/'+f+'.ttf',n);
const get=n=>fs.readFileSync(n+'.js','utf8'),u=get('ui');
(async()=>{
const canvas=createCanvas(1200,720),ui=canvas.getContext('2d');
const env={Path2D:require("@napi-rs/canvas").Path2D,TAU:Math.PI*2,assert,ui,Image,performance,console,window:{},crypto:require('crypto').webcrypto,atlas65:await loadImage('fleet65.webp'),snap:n=>fs.writeFileSync(require('os').tmpdir()+'/'+n+'.png',canvas.toBuffer('image/png'))};
vm.runInNewContext(`
const {min,max,abs,floor,sqrt}=Math,H=720,wrap=(x,n)=>(x+n)%n,clamp=(x,a,b)=>min(b,max(a,x)),cfg={model:7,rgb:[0,0,0]},noop=()=>{},save=()=>true,home=noop,open64=noop,change=noop,garagePreset=noop,section66=noop,tone=noop,press66=()=>ui.save(),height22=()=>360;
let W=1200,state='career',zoomLevel=1;
`+u.slice(0,u.indexOf('const keyMap'))+u.slice(u.indexOf('const fmt='),u.indexOf('function icon('))+u.slice(u.indexOf('function tap('),u.indexOf('function btn('))+get('fleet').replace('const onSale=id=>id===grantaId','const onSale=id=>true')+get('career')+get('progress')+get('home2')+get('lounge')+`
const draw=(fn,n)=>{buttons=[];box(0,0,W,H,'#364359');fn(62);if(n)snap(n);for(const b of buttons)assert(b.x>=0&&b.y>=0&&b.x+b.w<=W+1&&b.y+b.h<=H+1)};
draw(streetHome,'home25');openPage20(1);draw(showroom20,'owned25');assert.equal(buttons.filter(b=>b.y===579&&b.h===111&&b.w!==251).length,1);
openPage20(3);cfg.cash=500000;const car=stock20[2];browser20.id=car.id;
draw(showroom20,'dealer25');
const at=(x,y)=>buttons.find(b=>b.x<=x&&b.x+b.w>x&&b.y<=y&&b.y+b.h>y).fn;
at(990,372)();draw(showroom20,'compare25');at(970,140)();
draw(showroom20);at(1020,620)();draw(showroom20,'buy25');at(360,550)();assert.equal(cfg.cash,500000);
draw(showroom20);at(1020,620)();draw(showroom20);const buy=at(750,550);buy();buy();assert.equal(cfg.cash,500000-car.cost);assert.equal(garage.car,car.id);
openPage20(3);draw(showroom20);browser20.sheet={key:'make',values:makes20,page:0};draw(showroom20,'filter25');at(540,225)();assert(filtered20().every(c=>c.make===makes20[1]));
reset25();for(const v of fleet){browser20.id=v.id;draw(showroom20)}
let winner=true,newBest=false,passes=0,time=30.7;
ride={metres:1590,top:374,level:1,initialXP:0,bonus:75,cr:858};
progress.xp=84;garage.owned=[7];garage.car=7;garage.target=3;cfg.cash=32000;
progress.daily={km:15,passes:39};progress.week={};
for(const width of [1200,1488,1720]){
 W=width;
 for(const big of [false,true]){
  if(big){ride.record=true;ride.cr=97654321;ride.top=1190;ride.metres=999999999;passes=123456;progress.xp=12345678;time=777777;garage.target=null}
  buttons=[];box(0,0,W,H,'#344357');results20();
  assert.equal(buttons.length,4);
  if(W===1200)snap(big?'large30':'results30');
 }
}
console.log('PASS',fleet.length);
`,env);
})()
