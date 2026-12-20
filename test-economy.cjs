const fs=require('fs'),assert=require('assert/strict');
const init=fs.readFileSync('test-release.cjs','utf8').split('vm.runInContext(`')[0];
new Function('require',init+`;vm.runInContext(\`
const cash0=cfg.cash,first=upgradePrice(0),initXP=progress.xp;
assert.equal(first,1000);
assert.equal(upgrade20(0),false);assert.equal(cfg.cash,cash0);
// Replay 60 representative in-game payout ticks. Historical pacing evidence
// is not in the repository and cannot be reconstructed from a synthetic run.
home();cfg.flow=0;start(4);count=0;traffic.length=0;
player.v=35;player.x=1;player.skid=false;
for(let i=1;i<=60;i++){
 time=i;driveEconomy(1);
 assert.equal(cfg.cash,cash0+i*13);
 assert.equal(progress.xp,initXP+i*2);assert.equal(ride.cr,i*13);
}
assert.equal(ride.metres,2100);assert(cfg.cash>=first);
settle20();
assert.equal(cfg.cash,cash0+930);assert.equal(progress.runs,1);
assert.equal(progress.xp,initXP+150);
assert.equal(JSON.parse(data.sv1).cash,cfg.cash);
settle20();assert.equal(cfg.cash,cash0+930);assert.equal(progress.runs,1);
let total=0;cfg.cash=200000;
const write=localStorage.setItem;
localStorage.setItem=()=>{throw Error('full')};
assert(!upgrade20(2));assert.equal(cfg.cash,200000);assert.equal(levels20()[2],0);
localStorage.setItem=write;window.saveBlocked22=false;
for(let i=0;i<9;i++){
 let last=0;
 for(let j=0;j<5;j++){
  const price=upgradePrice(i),before=cfg.cash;
  assert(price>last&&price<=9000);last=price;total+=price;
  assert(upgrade20(i,j));assert(!upgrade20(i,j));
  assert.equal(cfg.cash,before-price);assert.equal(levels20()[i],j+1);
  const disk=JSON.parse(data.sv1);
  assert.equal(disk.cash,cfg.cash);assert.equal(disk.career94.parts[garage.car][i],j+1)
 }
 assert.equal(upgradePrice(i),0);assert(!upgrade20(i))
}
assert.equal(total,168750);assert.equal(cfg.cash,200000-total);
console.log('PASS all 45 upgrades',total,'CR','including rollback and settlement');
\`,env)`)(require)
