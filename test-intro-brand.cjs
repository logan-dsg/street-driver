'use strict';
const assert=require('node:assert/strict');
const {readFileSync,readdirSync}=require('node:fs');
const vm=require('node:vm');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
(async()=>{
 const html=readFileSync('index.html','utf8');
 const manifest=JSON.parse(readFileSync('game.webmanifest','utf8'));
 const oldMarks=['M12 34H28L42 57L34 69Z','M36 34H51L57 47L72 34H94L52 76Z','M64 74L88 50H98Z'];
 for(const f of readdirSync('.').filter(n=>/\.(?:html|js)$/.test(n))){
  const src=readFileSync(f,'utf8');assert(!oldMarks.some(mark=>src.includes(mark)),f+' renders a legacy brand path')
 }
 const canonical=html.match(/class="load-logo" src="([^"]+)"/)[1];
 assert(manifest.icons.some(icon=>icon.src===canonical));
  assert.match(html,/src="motion\.js\?v=(?!40")[^"]+"/);
 const actual=await loadImage(canonical.split('?')[0]),canvas=createCanvas(1200,720),ui=canvas.getContext('2d');
 let seen=0,loaded=true,skipText='';
 class MockImage{
  get complete(){return loaded}
  get naturalWidth(){return loaded?actual.width:0}
 }
 const draw=ui.drawImage.bind(ui);
 ui.drawImage=(img,...args)=>{assert.equal(img.src,canonical);seen++;return draw(actual,...args)};
 const env={Image:MockImage,ui,W:1200,H:720,clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),min:Math.min,
  box(){},text:s=>skipText=s,chevron(){},white:'#fff',player:{s:575},state:'home',buttons:[],buttonDown:{},
  menuUI(){},matchMedia:()=>({matches:false}),cfg:{},transition:0,ready:true};
 vm.createContext(env);vm.runInContext(readFileSync('motion.js','utf8'),env);
 vm.runInContext("start66();cine66.t=.9;introUI66()",env);
 assert.equal(seen,1);assert.equal(skipText,'ПРОПУСТИТЬ');
 const data=ui.getImageData(51,27,92,92).data;
 let red=0,white=0;
 for(let i=0;i<data.length;i+=4){
  if(data[i]>170&&data[i+1]<80&&data[i+2]<80&&data[i+3]>220)red++;
  if(data[i]>215&&data[i+1]>215&&data[i+2]>215&&data[i+3]>220)white++
 }
 assert(red>400&&white>400,'red/white SD glyph was not rendered');
 loaded=false;vm.runInContext("introUI66(); skip66()",env);
 assert.equal(seen,1);assert(!vm.runInContext('cine66.active',env));
 console.log('PASS: canonical SD asset draws in the post-loading animation; intro remains skippable; no legacy logo paths')
})().catch(e=>{console.error(e);process.exitCode=1})
