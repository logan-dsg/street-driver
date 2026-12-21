const vm=require('vm'),fs=require('fs'),{createCanvas,Image}=require('@napi-rs/canvas');
const noop=()=>{},stats={draw:0,bytes:0};
const gl=new Proxy({getShaderParameter:()=>1,getProgramParameter:(p,t)=>t==='LINK_STATUS'?1:0,createBuffer:()=>({}),createTexture:()=>({}),createVertexArray:()=>({}),createProgram:()=>({}),createShader:()=>({}),bufferData:(t,v)=>stats.bytes+=v.byteLength||Number(v),getError:()=>0,NO_ERROR:0,drawElements:()=>stats.draw++,drawElementsInstanced:()=>stats.draw++,drawArrays:()=>stats.draw++},{get:(t,k)=>t[k]??(k.toUpperCase()===k?k:noop)});
const canvas=createCanvas(1280,720),view={getContext:()=>gl,style:{}},document={createElement:()=>createCanvas(8,8),querySelector:k=>k==='#view'?view:canvas,addEventListener:noop,fonts:{ready:Promise.resolve()},getElementById:()=>({style:{},remove:noop})};
const data={},env={document,console,Image,requestAnimationFrame:noop,performance,Event,atob,setTimeout,clearTimeout,clearInterval,crypto:require('crypto').webcrypto,addEventListener:noop,dispatchEvent:noop,navigator:{getGamepads:()=>[]},localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},matchMedia:()=>({addEventListener:noop}),innerWidth:1280,innerHeight:720,devicePixelRatio:1,stats,location:{href:'https://localhost/'},URL,URLSearchParams};
env.assert=require('assert/strict');env.data=data;env.window=env;env.Path2D=require('@napi-rs/canvas').Path2D;vm.createContext(env);
for(let [,f] of fs.readFileSync('index.html','utf8').matchAll(/src="([\w]+\.js)/g))vm.runInContext(fs.readFileSync(f,'utf8'),env,{filename:f});
vm.runInContext(`{
home();skip66();W=1280;H=720;
const events={},attrs={};
const trigger={id:'online-entry58',hidden:true,style:{},getAttribute(k){return attrs[k]},setAttribute(k,v){attrs[k]=v},addEventListener(k,fn){assert(!events[k]);events[k]=fn}};
const baseGet=document.getElementById;
document.getElementById=k=>k===trigger.id?trigger:baseGet(k);
let openings=0;
openNamedLobby58=()=>{openings++;namedDialog58={open:true}};
change('modes');buttons=[];menuUI();
assert(!trigger.hidden);assert(attrs['aria-label']);assert.equal(parseFloat(trigger.style.width),225/1280*100);
assert.equal(events.pointerup,undefined);
const e={stopPropagation(){}};
events.click(e);assert.equal(openings,1);assert(namedDialog58.open);
events.click(e);assert.equal(openings,1);
namedDialog58.open=false;events.click(e);assert.equal(openings,2);
change('home');assert(trigger.hidden);events.click(e);assert.equal(openings,2);
change('modes');portraitQuery.matches=true;menuUI();assert(trigger.hidden);
portraitQuery.matches=false;menuUI();assert(!trigger.hidden);
let stopped=0;events.keydown({key:'Enter',stopPropagation(){stopped++}});assert.equal(stopped,1);
console.log('PASS single native activation, click deduplication, state and portrait guards, keyboard activation isolation');
}`,env)
