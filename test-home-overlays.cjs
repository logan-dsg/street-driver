const {readFileSync}=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const race=readFileSync('race.js','utf8');
const source=race.slice(race.indexOf('let htmlHome63=null;'),race.indexOf('function rendering(dt)'));
let install=[],fullscreen=[];
const c=vm.createContext({state:'home',window:{streetInstall:{showOnHome:x=>install.push(x)},streetFullscreen:{showOnHome:x=>fullscreen.push(x)}}});
vm.runInContext(source,c);
for(let s of ['home','home','modes','play','pause','garage','home','home','play']){
 c.state=s;vm.runInContext('syncHomeControls63()',c);
}
assert.deepEqual(install,[true,false,true,false]);assert.deepEqual(fullscreen,install);
assert(race.includes('syncHomeControls63();normalizeCamera()'));
console.log('PASS install and fullscreen overlays follow home/direct race state transitions');
