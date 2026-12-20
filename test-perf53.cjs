'use strict';
// Deterministic, mocked-WebGL verification. Not an FPS or GPU benchmark.
const fs=require('node:fs');
const source=fs.readFileSync('test-release.cjs','utf8').split('vm.runInContext(`')[0]
 .replace('getError:()=>0','bufferSubData:(target,dst,view,src,count)=>stats.stream=(stats.stream||0)+(count||view.length)*view.BYTES_PER_ELEMENT,getError:()=>0');
const checks=`
{
innerWidth=800;innerHeight=360;devicePixelRatio=3;
Object.assign(cfg,{quality:2,resolution:0,fpsCap:4,eco:false,auto60:true,adaptiveRes53:false});
home();skip66();start(4);count=0;
perfManager.level=8;
rendering(1/60);
assert.equal(view.height,1080);assert.equal(view.width,2400);
assert.equal(hud.height,960);
cfg.resolution=3;cfg.adaptiveRes53=true;rendering(1/60);
assert.equal(view.height,972);assert.equal(view.width,2160);
cfg.resolution=0;rendering(1/60);
assert(view.height<=360&&view.width<=704);
assert.equal(perfManager.tick(50),120);
cfg.eco=true;assert.equal(perfManager.tick(60),30);
Object.assign(cfg,{auto60:false,eco:false,quality:0,resolution:4});
perfManager.tick(70);
assert(perfManager.compact);assert.equal(perfManager.tick(80),120);
rendering(1/60);assert.equal(view.height,1080);assert.equal(view.width,2400);
cfg.quality=2;
perfManager.tick(90);assert.equal(perfManager.level,0);assert.equal(perfManager.scale,1);
rendering(1/60);
assert.equal(view.height,1080);
function syntheticMark(mark,x,z) {
 Object.assign(mark,{a:[x-.2,0,z-.4],b:[x+.2,0,z-.4],c:[x+.2,0,z+.4],d:[x-.2,0,z+.4],life:2,alpha:1,shade:0x654321});
 boundMark53(mark);
}
function packed32(seq){return [...new Float32Array(seq)]}
const probe=new Batch(3),p=[.1,4.2,-3.87],u=[.11,.15,.04],v=[-.03,1.5,.024],tint=0xc3d4e5;
probe.plane(p,u,v,tint,.55);
const cc=color(tint),points=[sub(sub(p,u),v),add(sub(p,v),u),add(add(p,u),v),sub(add(p,v),u)];
const expected=packed32(points.flatMap(([x,y,z],j)=>[x,y,z,0,1,0,...cc.slice(0,3),.55,j===1||j===2?1:0,j>1?1:0,10]));
assert.deepEqual(Array.from(probe.v.subarray(0,52)),expected);
const a=[3,2,1],b=[1,2,3];
let idx=ti%particles.length;particle(a,b,.8,0);
assert.notEqual(particles[idx].pos,a);
assert.deepEqual(particles[idx].pos,a);
particles[idx].pos[0]+=20;assert.equal(a[0],3);
clearFX();
cam=rot(0);eye=[0,0,0];lens=[1,1];
for(let i=0;i<480;i++)syntheticMark(marks[i],i>=60?((i%2===0?1:-1)*90):0,i<60?10+i*.5:48);
syntheticMark(marks[480],0,-50);
syntheticMark(marks[481],17,17);
assert(visibleMark53(marks[481]),'A near-boundary mark must not pop out');
assert(!visibleMark53(marks[480]),'Marks completely behind the camera are excluded');
const moved={};syntheticMark(moved,0,1350);
for(const p of [moved.a,moved.b,moved.c,moved.d])p[2]-=1200;
eye=[0,0,130];assert(visibleMark53(moved));
eye=[0,0,170];assert(!visibleMark53(moved),'The cached bound must follow the world-origin shift');
eye=[0,0,0];
const test=visibleMark53;
stats.stream=0;fxScene([],duskForTest());
const withCull=stats.stream;
visibleMark53=()=>true;
stats.stream=0;fxScene([],duskForTest());
const noCull=stats.stream;
visibleMark53=test;
assert.equal(noCull-withCull,421*52*4);
assert(withCull>0);
function duskForTest(){return .26}
console.log('PASS fixed/manual render sizing and FPS, pooled particles and identical batch geometry');
console.log('Synthetic skid scene: batch uploads '+noCull+' → '+withCull+' bytes; '+(noCull-withCull)+' bytes spared per rendered frame.')
}
`;
new Function('require',source+';vm.runInContext('+JSON.stringify(checks)+',env)')(require);
