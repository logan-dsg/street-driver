const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`
state='play';cfg.auto60=true;cfg.fpsCap=0;cfg.eco=false;
const pm=new PerformanceManager();pm.tick(0);
pm.observe(21);assert.equal(pm.level,4);
pm.observe(22);assert.equal(pm.level,6);assert.equal(pm.tick(40),30);
state='pause';pm.tick(60);state='play';pm.tick(80);assert.equal(pm.level,6);
state='home';pm.tick(90);assert.equal(pm.level,0);
state='play';pm.tick(100);assert.equal(pm.level,6);
for(let i=0;i<12;i++)pm.observe(30);
assert.equal(pm.level,6);
cfg.fpsCap=4;assert.equal(pm.tick(120),120);
cfg.auto60=false;pm.tick(140);for(let i=0;i<12;i++)pm.observe(12);
assert.equal(pm.level,0);
console.log('PASS overload, pause, recovery lock, manual modes')
`,env)
