const fs=require('fs'),assert=require('assert/strict'),{createCanvas,loadImage}=require('@napi-rs/canvas');
const read=n=>fs.readFileSync(n+'.js','utf8'),u=read('ui'),section=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
(async()=>{
let bg=process.env.PREVIEW?await loadImage(process.env.PREVIEW):null;
for(const width of [1200,1280,1560,1800]){
 const canvas=createCanvas(width,720),ui=canvas.getContext('2d');
 if(bg)ui.drawImage(bg,0,0,width,720);
 const hud={setPointerCapture:()=>{}};eval(section(u,'const orange','let backGame')+section(u,'function hitTest','function btn(')+section(u,'function controlAlpha','function playing')+section(read('six'),'function beamUI60','function check60')+section(read('profile'),'function dashboard62','function photoSlide62')+`
 const W=width,H=720,x=W*.035,r=W-x,state='play',cfg={buttonSize:1,analog:2,tiltControl:true,positions:{left:[.85,580]}},player={rpm:4500,gear:4,v:43,nos:.7},spec=()=>({redline:8100,motor:'V8'}),ice25='#74eeff',dim25=white;
 const {max,min,abs,sin,PI}=Math,TAU=2*PI,clamp=(v,a,b)=>max(a,min(v,b)),clock=.12,time=3;
 let moving=null,stick=null,backLook=false,open62=false;
 const input={},keyState={},touches=new Map(),noop=()=>{},cine66={},pad={},skip66=()=>false,initAudio=noop,xy=e=>[e.x,e.y],readPad=noop,updateLook=noop,tone=noop,save=noop,high60=()=>false,signal60=noop,bar20=noop;
 gauge(r-135,206);quick34(x,player);dashboard62(x,player);pedals34(x);
 const zones=[...holds,...buttons];
 for(let [i,a] of zones.entries()){
 assert(a.x>=0&&a.x+a.w<=W&&a.y>=0&&a.y+a.h<=720);
 for(let b of zones.slice(i+1))assert(a.x>=b.x+b.w||b.x>=a.x+a.w||a.y>=b.y+b.h||b.y>=a.y+a.h,JSON.stringify([a,b]))
 }
 function send(type,id,x,y){hud[type==='lostpointercapture'?'onlostpointercapture':'onpointer'+type]({pointerId:id,x,y,preventDefault:noop});readInput()}
 send('down',1,r-87,612);assert.equal(input.gas,.52);
 send('down',2,x+82,580);assert(input.left&&input.gas===.52);
 send('move',1,r-87,465);assert.equal(+input.gas,1);
 send('move',2,x+260,580);assert(input.right&&!input.left);
 send('down',4,r-396,464);assert(input.nitro&&input.gas&&input.right);send('up',4,r-396,464);
 for(let [d,v] of [[-1,-1],[0,2],[1,1],[1,0]]){
 for(let t of ['down','up'])send(t,3,x+135+90*d,372);
 assert.equal(player.signal62,v);assert(input.right&&input.gas)
 }
 send('move',1,r-258,464);assert(input.gas&&!input.hand);
 send('move',1,r-258,611);assert(input.brake&&!input.gas);
 send('cancel',1,0,0);send('lostpointercapture',2,0,0);assert(!input.brake&&!input.right);
 `);
 if(bg&&width===1560)fs.writeFileSync('/tmp/preview34.png',canvas.toBuffer('image/png'))
}
console.log('Touch controls passed on 4 viewport widths')
})()
