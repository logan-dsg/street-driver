const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const rules=fs.readFileSync('drive.js','utf8').split('\n').filter(l=>l.startsWith('let cfg=')||l.startsWith('if(cfg.audioPolicy59')).join('\n')+'\n';
const migrate=fs.readFileSync('drive.js','utf8').match(/if\(cfg\.audioPolicy59!==1\)\{[^}]+\}/)[0];
const defaults=rules.split('\n')[0];
for(const [saved,want] of [[{},[10,10,10,10]],[{volume:8,musicVol54:0},[10,10,10,10]],
 [{audioPolicy59:1,volume:8,musicVol54:0},[8,10,10,0]],[{volume:4,musicVol54:5,engineVol54:6,ambientVol54:7},[4,6,7,5]]]){
 const actual=vm.runInNewContext(defaults+'\nObject.assign(cfg,saved);\n'+migrate+'\n[cfg.volume,cfg.engineVol54,cfg.ambientVol54,cfg.musicVol54]',{saved});
 assert.deepEqual(Array.from(actual),want)
}
assert.match(fs.readFileSync('index.html','utf8'),/<audio id="soundtrack59" preload="none" loop hidden>/);
const f=fs.readFileSync('sd-night-coast58.mp3');assert.ok(f.byteLength>500000);
const events={};let allow=false,starts=0,pauses=0;
const tag={paused:true,error:null,volume:0,src:'',play(){starts++;if(!allow)return Promise.reject(new Error('NotAllowedError'));this.paused=false;return Promise.resolve()},pause(){pauses++;this.paused=true},load(){this.error=null}};
const context={document:{hidden:false,addEventListener:(n,f)=>events[n]=f,getElementById:(id)=>id==='soundtrack59'?tag:null},
 window:{},console,clamp:(n,a,b)=>Math.min(b,Math.max(a,n)),cfg:{sound:true,volume:10,musicVol54:10},state:'home'};
vm.createContext(context);vm.runInContext(fs.readFileSync('audio.js','utf8'),context);
const tick=()=>new Promise(r=>setImmediate(r)), update=(active=false)=>vm.runInContext('updateMusic59('+active+')',context);
(async()=>{
 update();events.pointerup({isTrusted:false});assert.equal(starts,0);
 events.pointerup({isTrusted:true});assert.equal(starts,1);await tick();assert.ok(tag.paused);
 allow=true;events.click({isTrusted:true});assert.equal(starts,2);await tick();
 assert.ok(!tag.paused);assert.equal(tag.src,'sd-night-coast58.mp3?v=1');assert.equal(tag.volume,.92);
 context.state='play';update();assert.equal(tag.volume,.72);
 context.cfg.musicVol54=0;update();assert.ok(tag.paused);
 context.cfg.musicVol54=5;update(true);await tick();assert.ok(!tag.paused);assert.equal(tag.volume,.36);
 context.document.hidden=true;events.visibilitychange();assert.ok(tag.paused);
 context.document.hidden=false;events.visibilitychange();await tick();assert.ok(!tag.paused);
 context.cfg.sound=false;update();assert.ok(tag.paused);assert.ok(pauses>=3);
 for(let i=0;i<20;i++)update();assert.equal(starts,4);
 console.log('PASS 100% defaults and one-time upgrade, saved mute kept, first trusted tap, policy retry, volume/mute, background and resume');
})().catch(e=>{console.error(e);process.exitCode=1});
