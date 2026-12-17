const fs=require('fs'),assert=require('assert/strict');
const source=fs.readFileSync('test-release.cjs','utf8').split('vm.runInContext(`')[0].replace('const data={}', 'const data=store');
function load(store,dir){
 const cwd=process.cwd();process.chdir(dir);
 try{return new Function('require','store',source+';return command=>vm.runInContext(command,env)')(require,store)}finally{process.chdir(cwd)}
}
const store={};
const old=load(store,process.argv[2]||'.');
old('cfg.cash=174801;garage.owned=[0,15];garage.car=cfg.model=0;levels20(1)[3]=4;progress.xp=3000;progress.history.push("old");progress.favs.push(1);cfg.fpsCap=2;save()');
const data=JSON.parse(store.sv1);delete data.schema;const raw=store.sv1=JSON.stringify(data);
const run=load(store,'.');run('save()');
assert.equal(store['sv1.before4'],raw);
const fresh=JSON.parse(store.sv1);
for(const key of ['cash','fpsCap'])assert.deepEqual(fresh[key],data[key]);
assert.deepEqual(fresh.career94.owned,[42]);assert.equal(fresh.model,42);assert.equal(fresh.career94.car,42);assert.ok(fresh.career94.retired.includes(15));assert.deepEqual(fresh.career94.parts,data.career94.parts);for(const k of ['xp','history','favs'])assert.deepEqual(fresh.progress20[k],data.progress20[k]);
assert.equal(fresh.schema,4);
console.log('PASS sv1 backup, credits, ownership, tuning, XP, favorites, settings');
