const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const events={},sources=[],levels=[],mp3=fs.readFileSync('sd-night-coast58.mp3');
const makeSource=()=>{const s={loop:false,connected:false,started:0,stopped:0,
 connect(g){this.connected=!!g},disconnect(){this.connected=false},start(){this.started++},stop(){this.stopped++}};sources.push(s);return s};
const context={document:{hidden:false,addEventListener:(n,f)=>events[n]=f},window:{},console,
 clamp:(n,a,b)=>Math.min(b,Math.max(a,n)),cfg:{sound:true},state:'home',cine66:{active:false},requests:0,makeSource,assert,levels};
context.fetch=async url=>{assert.equal(url,'sd-night-coast58.mp3?v=1');context.requests++;
 return {ok:true,arrayBuffer:async()=>mp3.buffer.slice(mp3.byteOffset,mp3.byteOffset+mp3.byteLength)}};
vm.createContext(context);
const run=s=>vm.runInContext(s,context);
run(fs.readFileSync('audio.js','utf8'));
run(`musicBus54={gain:{setTargetAtTime:(n,t,decay)=>levels.push([n,t,decay])}};
ac={state:'suspended',currentTime:0,createBufferSource:makeSource,decodeAudioData:async bytes=>{
 assert.ok(bytes.byteLength>500000);return {duration:67}
},resume:async()=>{ac.state='running'}};
stepMusic54(0);assert.equal(requests,0)`);
(async()=>{
 events.pointerup({isTrusted:false});run(`assert.equal(ac.state,'suspended')`);
 events.pointerup({isTrusted:true});run(`assert.equal(ac.state,'running');stepMusic54(0);stepMusic54(0);assert.equal(requests,1)`);
 await new Promise(setImmediate);
 run(`stepMusic54(0);assert.equal(musicSource58.started,1);assert.ok(musicSource58.loop&&musicSource58.connected);
 assert.equal(musicLevel58,.294);
 state='play';stepMusic54(.1);assert.ok(Math.abs(musicLevel58-.228)<1e-8);
 cfg.musicVol54=0;stepMusic54(.2);assert.equal(musicLevel58,0);assert.ok(musicSource58);
 stepMusic54(1.2);assert.equal(musicSource58,null);
 cfg.musicVol54=5;stepMusic54(1.3);assert.ok(musicSource58);
 cfg.sound=false;stepMusic54(1.4);assert.equal(musicLevel58,0);
 cfg.sound=true;document.hidden=true;stepMusic54(1.5);assert.equal(musicLevel58,0);
 document.hidden=false;cine66.active=true;stepMusic54(1.6);assert.equal(musicLevel58,0);
 cine66.active=false;stepMusic54(1.7);assert.equal(musicLevel58,.38);assert.equal(requests,1)`);
 assert.equal(sources.length,2);assert.equal(sources[0].stopped,1);assert.ok(!sources[0].connected);
 console.log('PASS trusted audio unlock, existing zero respected, menu and race mix, seamless looping source, fade, global mute and no duplicate download');
})().catch(e=>{console.error(e);process.exitCode=1});
