const fs=require('fs'),assert=require('assert/strict');
const init=fs.readFileSync('test-release.cjs','utf8').split('vm.runInContext(`')[0];
const sample=fs.readFileSync('evidence/endurance.txt','utf8').split('\n').filter(s=>s.startsWith('minute ')).map(s=>+s.split(' ').at(-1));
new Function('require','sample',init+`;env.sample=sample;vm.runInContext(\`
const cash0=cfg.cash,first=upgradePrice(0);
const perMinute=sample.at(-1)/sample.length;
const goals=[first,...[1,2,3,4].map(g=>stock20.find(c=>c.grade===g).cost)];
const bounds=[[.5,1.5],[15,25],[45,90],[120,240],[300,480]];
goals.forEach((cr,i)=>{
 const minutes=(cr-cash0)/perMinute;
 assert(minutes>=bounds[i][0]&&minutes<=bounds[i][1]);
});
assert.equal(sample.findIndex(v=>v+cash0>=first)+1,1);
assert.equal(upgrade20(0),false);assert.equal(cfg.cash,cash0);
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
console.log('PASS all 45 upgrades',total,'CR',Math.round((total-cash0)/perMinute),'min');
\`,env)`)(require,sample)
