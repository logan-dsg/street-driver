const fs=require('fs'),assert=require('assert/strict');
const harness=fs.readFileSync('test-wheel-motion.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',harness+`vm.runInContext(\`
home();skip66();start(4);count=0;inStudio=false;cfg.tour60=true;cfg.span=3;cfg.particles=2;cfg.quality=3;perfManager.level=0;state='play';
const t=envProfile68(150);cfg.city60=0;const tokyo=envProfile68(150);cfg.city60=8;const forestProfile=envProfile68(150);cfg.city60=10;const desert=envProfile68(150);
assert(tokyo[0]>.8&&tokyo[3]>.7);assert(forestProfile[2]>.6&&forestProfile[5]>.7);assert(desert[4]>.8);
cfg.city60=0;cfg.span=2;for(let s=2050;s<2750;s+=5){const a=envProfile68(s),b=envProfile68(s+5);assert(a.every((x,i)=>abs(x-b[i])<.05))}
cfg.span=3;cfg.city60=0;player.s=350;player.x=1.8;player.v=28;player.yaw=0;
eye=road(345,player.x,2.5);cam=rot(angle(350));lens=[1,1];clock=5;wx={wet:1,snow:0,rain:.5,dust:0,gust:.5,cover:0,fog:.25};wet=1;
fx.n=glow.n=0;const initialSeed=seed,oldTime=time,oldV=player.v,oldS=player.s;
environmentFX68([player],.86);const a=fx.n,b=glow.n;
assert(a>0&&b>0);assert(a/52<220&&b/52<150);assert(fx.v.slice(0,a).every(Number.isFinite)&&glow.v.slice(0,b).every(Number.isFinite));
assert.equal(seed,initialSeed);assert.equal(time,oldTime);assert.equal(player.v,oldV);assert.equal(player.s,oldS);
const fxBytes=Array.from(fx.v.slice(0,a)),glowBytes=Array.from(glow.v.slice(0,b));
fx.n=glow.n=0;environmentFX68([player],.86);assert.deepEqual(Array.from(fx.v.slice(0,fx.n)),fxBytes);assert.deepEqual(Array.from(glow.v.slice(0,glow.n)),glowBytes);
fx.n=glow.n=0;cfg.particles=0;environmentFX68([player],.86);assert.equal(fx.n+glow.n,0);
cfg.particles=2;wx.cover=1;environmentFX68([player],.86);assert.equal(fx.n+glow.n,0);
wx.cover=0;perfManager.level=8;environmentFX68([player],.86);assert.equal(fx.n+glow.n,0);
perfManager.level=0;cfg.city60=12;cfg.span=3;cfg.lanes63=3;distanceBase=0;
const sign=new Mesh();guideBoard68(sign,6,58,'AMALFI',4);assert(sign.used>0&&sign.data.every(Number.isFinite));assert(sign.used/26<1800);
for(let i=0;i<sign.used;i+=13){assert(sign.data[i]>11.8,'road clearance');assert(sign.data[i+2]>0&&sign.data[i+2]<120)}
const surf=coastSurface68(350,1.2);assert(surf&&surf.every(Number.isFinite));
const wp=sceneryPoint68(350,surf[0],surf[1]);assert(wp.every(Number.isFinite));
const dup=new Mesh();distanceBase=1200;guideBoard68(dup,6,58,'AMALFI',4);distanceBase=0;assert.deepEqual(dup.data,sign.data,'geometry stable after rebase');
cfg.city60=4;const lh=new Mesh();coastLighthouse68(lh,3);assert(lh.data.every(Number.isFinite));if(lh.used){assert(lh.used/26<2200);for(let i=0;i<lh.used;i+=13)assert(lh.data[i]>25,'lighthouse outside road')}
console.log('PASS regional FX, deterministic batches, high/low/off/covered gates, no RNG/physics state changes, grounded signs and lighthouse');
\`,env)`)(require)
assert(fs.readFileSync('surface.js','utf8').includes('k==43||k==44'));

assert(fs.readFileSync('tokyo31.js','utf8').includes('g.translate(i*256,1920)'));
