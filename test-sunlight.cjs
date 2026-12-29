const fs=require('fs');
const harness=fs.readFileSync('test-wheel-motion.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',harness+`env.gpu=gl;vm.runInContext(\`
home();skip66();Object.assign(cfg,{tour60:false,land:0,span:2,day:1,highWeather:2,lanes63:4,beams:true,quality:2});
start(4);count=0;player.s=3220;resetCam();let updates=0;
gpu.clearDepth=value=>{assert.equal(value,1);updates++};
const phases=[];
gpu.uniform2f=(u,x,y)=>{if(x===clock*.004%1&&y===cloudPhase(z70(distanceBase),clock))phases.push([x,y])};
for(const base of [-2400,-1200,0,1200,2400,12000]){
 const point=z70(base+123),shift=z70(base),seconds=123.45;
 const a=point*.00082+cloudPhase(0,seconds);
 const b=(point-shift)*.00082+cloudPhase(shift,seconds);
 assert(abs(a-b-Math.round(a-b))<1e-9);
}
clock=12.3;rendering(.016);clock+=1;rendering(.016);
assert.equal(updates,1);assert.equal(phases.length,4);assert.notEqual(phases[0][0],phases[2][0]);
for(const k of [29,30,31,32,33,34]){
 let m=new Mesh();worldPass67(m,k,0);composeScenery56(m,k);
 assert(m.used>0&&m.data.every(Number.isFinite));
}
console.log('PASS cloud projection across origin shifts, two shaders, depth reuse and valley geometry')
\`,env)`)(require)
