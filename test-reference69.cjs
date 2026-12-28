const fs=require('fs'),assert=require('assert/strict');
const harness=fs.readFileSync('test-wheel-motion.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',harness+`vm.runInContext(\`
home();skip66();start(4);count=0;inStudio=false;
Object.assign(cfg,{tour60:true,city60:3,span:3,quality:3,lanes63:3});
function finite69(mesh){assert(mesh.used>0);assert(mesh.data.every(Number.isFinite));assert(mesh.used/26<18000)}
const oldSeed=seed;
for(let city of [0,1,3,4,5,6,8,10]){
 cfg.city60=city;
 let m=new Mesh();if(city===0)tokyoViaduct69(m,1);else if(city===3)dushanbeReference69(m,0);
 else if(city===4)coastReference69(m,3);else if(city===5)ruralAutobahn69(m,0);
 else if(city===1)mountainWalls69(m,0);else if(city===8||city===6)forestReference69(m,0,city===6,false);
 else canyonWall58(m,0,1,1,0);
 finite69(m);
 for(let i=0;i<m.used;i+=13){
  const x=m.data[i],y=m.data[i+1];
  assert(abs(x)>10||y>6.5,'scenery clears road');
  const mat=m.data[i+12];assert(mat>=0&&mat<=58);
 }
}
cfg.tour60=false;cfg.land=3;const jungle=new Mesh();forestReference69(jungle,0,false,true);finite69(jungle);
for(let i=0;i<jungle.used;i+=13)assert(abs(jungle.data[i])>10||jungle.data[i+1]>6.5,'safe canopy height');
assert.equal(seed,oldSeed,'decorative geometry does not consume RNG');
console.log('PASS real textured architecture, elevated expressway, retaining walls, vegetation and coastline with road clearance');
\`,env)`)(require)
assert(fs.statSync('world-materials69.webp').size<550000);assert(fs.statSync('plants69.webp').size<120000)
const s=fs.readFileSync('surface.js','utf8');
assert(s.includes('worldMaterial69')&&s.includes('worldTexturesReady69'));
assert(s.includes('mod(tile,4.)')&&s.includes('8.+fract(coords)*240.'))
console.log('PASS padded texture atlas under 550 KB, no extra texture slot')
