const {readFileSync}=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=readFileSync('index.html','utf8');
const source=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(([,s])=>s.includes('window.streetFullscreen')).at(1);
function init({portrait=false,installed=false,allowed=true}={}){
 const window={},document=new EventTarget();
 const elements=Object.fromEntries(['fullscreen-game','rotate-fullscreen','fullscreen-status'].map(id=>[id,Object.assign(new EventTarget(),{hidden:true,disabled:false})]));
 const media={'(any-pointer: coarse)':true,'(orientation: portrait) and (any-pointer: coarse)':portrait,'(display-mode: fullscreen)':installed};
 let fs=0,locked=0,fail=false;
 document.querySelector=q=>elements[q.slice(1)];
 document.fullscreenEnabled=allowed;
 document.documentElement={requestFullscreen:async options=>{
  assert.equal(options.navigationUI,'hide');fs++;
  if(fail)throw Error('denied');
  document.fullscreenElement=document.documentElement;
  document.dispatchEvent(new Event('fullscreenchange'))
 }};
 vm.runInNewContext(source,{document,window,navigator:{userActivation:{isActive:true}},screen:{orientation:{lock:async x=>{assert.equal(x,'landscape');locked++}}},matchMedia:q=>Object.assign(new EventTarget(),{matches:!!media[q]})});
 document.dispatchEvent(new Event('DOMContentLoaded'));
 return {document,window,els:elements,fs:()=>fs,locked:()=>locked,fail:()=>fail=true};
}
const tick=()=>new Promise(setImmediate);
const click=el=>el.dispatchEvent(new Event('click'));
(async()=>{
 assert(html.includes('viewport-fit=cover'));
 assert(html.includes('ПОДГОТАВЛИВАЕМ ГАРАЖ'));
 const p=init({portrait:true});
 assert(p.els['fullscreen-game'].hidden&&!p.els['rotate-fullscreen'].hidden);
 p.document.dispatchEvent(new Event('click'));assert.equal(p.fs(),0);
 click(p.els['rotate-fullscreen']);await tick();
 assert.equal(p.fs(),1);assert.equal(p.locked(),1);assert(p.els['rotate-fullscreen'].hidden);
 const l=init();assert(!l.els['fullscreen-game'].hidden);l.window.streetFullscreen.showOnHome(false);assert(l.els['fullscreen-game'].hidden);
 l.window.streetFullscreen.showOnHome(true);l.fail();click(l.els['fullscreen-game']);await tick();
 assert(!l.els['fullscreen-status'].hidden);
 const off=init({allowed:false});click(off.els['fullscreen-game']);assert.match(off.els['fullscreen-status'].textContent,/Chrome/);
 const a=init({installed:true});assert(a.els['fullscreen-game'].hidden);assert.equal(a.locked(),1);assert.equal(a.fs(),0);
 console.log('PASS Android portrait gate, direct native fullscreen request, landscape lock, installed mode and embedded-window fallback')
})().catch(e=>{console.error(e);process.exitCode=1});
