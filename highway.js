'use strict';
// A signed slot counts outward from the median. Extra lanes taper at the shoulders.
let routeSeed80=0;
const variable80=()=>landscape()&&cfg.lanes63===4;
function lanes80(j){
 if(j<=0)return 8;
 let h=Math.imul(j^routeSeed80,0x45d9f3b);h=Math.imul(h^(h>>>16),0x45d9f3b);
 return (j%2?3:6)+((h^(h>>>16))>>>0)%3
}
function boundary80(j){
 if(j<=0)return 0;
 let h=Math.imul(routeSeed80^(j*149),0x27d4eb2d);
 return j*1080+(((h^(h>>>13))>>>0)%361-180)
}
function baseSection80(s){
 let j=max(0,floor(s/1080));
 if(j&&s<boundary80(j))j--;else if(s>=boundary80(j+1))j++;
 let r=s-boundary80(j+1)+1080,a=lanes80(j),b=lanes80(j+1);
 let t=ease((r-720)/360);
 let left=mix(floor(a/2),floor(b/2),t),right=mix(Math.ceil(a/2),Math.ceil(b/2),t);
 return {a,b,left,right,r,t,w:2*(left+right),mid:2*(left-right)}
}
// Blend existing shoulders into a mountain carriageway; the same width is
// consumed by the mesh, traffic merging, minimap and roadside collisions.
function section80(s){
 const base=baseSection80(s);
 if(typeof isJourney!=='function'||!isJourney()||s<=2130||s>=9550)return base;
 const pinch=ease((s-2130)/360)*ease((9550-s)/360);
 const left=mix(base.left,1,pinch),right=mix(base.right,1,pinch);
 if(pinch===1)return {a:2,b:2,left,right,r:0,t:0,w:4,mid:0};
 const entering=s<2490;
 return {a:entering?base.a:2,b:entering?2:base.b,left,right,
   r:entering?720+(s-2130):720+(s-9190),t:entering?pinch:1-pinch,w:2*(left+right),mid:2*(left-right)}
}
const laneCount63=(s=player?.s||0)=>variable80()?(()=>{let g=section80(s+distanceBase);return g.t<.5?g.a:g.b})():landscape()?[4,6,8,2,8,3][cfg.lanes63]:4;
const pitch63=()=>variable80()||laneCount63()>4?4:5;
const half63=(s=player?.s||0)=>variable80()?section80(s+distanceBase).w:laneCount63()*pitch63()/2;
const laneX63=i=>(i+.5-laneCount63()/2)*pitch63();
function strips80(m,k){
 for(let z=0;z<120;z+=3){
  let a=section80(k*120+z),b=section80(k*120+z+3);
  function strip(l,r,x,y,h,col,kind=13){
   m.q([l,h,z],[r,h,z],[y,h,z+3],[x,h,z+3],col,kind,[l/4,z/8,r/4,(z+3)/8])
  }
  strip(-a.w,a.w,-b.w,b.w,0,0xffffff,5);
  for(let d of [-1,1]){
   let x=d*(a.w-.36),y=d*(b.w-.36);
   strip(x-.1,x+.1,y-.1,y+.1,.03,0xffc567)
  }
  if(z%12<6)for(let j=-3;j<=3;j++){
   let x=a.mid+4*j,y=b.mid+4*j;
   if(abs(x)>a.w-.68||abs(y)>b.w-.68)continue;
   strip(x-.078,x+.078,y-.078,y+.078,.027,!j&&cfg.flow?0xffc35f:0xf4f3e8)
  }
 }
}
function merge80(a,dt,spawn=false){
 let s=a.s+distanceBase,g=section80(s),side=a.slot80<0?-1:1;
 let ahead=section80(s+a.sign*max(24,abs(a.v)*2.4));
 let capacity=side<0?ahead.left:ahead.right;
 let j=abs(a.slot80),limit=max(1,floor(capacity+.04));
 if(spawn){
  let count=floor(g.left)+floor(g.right);
  let i=wrap(a.serial62,count);
  if(cfg.flow)i=a.sign<0?wrap(a.serial62,floor(g.left)):floor(g.left)+wrap(a.serial62-4,floor(g.right));
  a.slot80=i<floor(g.left)?i-floor(g.left):i-floor(g.left)+1;
  side=Math.sign(a.slot80);j=abs(a.slot80);a.yieldUntil=a.request=a.until80=0
 }
 if(a.request&&(time>a.request||a.s-player.s<3||abs(a.x-player.x)>2.6||a.recover58>0))a.request=0;
 if(a.request&&time>=a.check&&!spawn&&time>=(a.until80||0)){
  a.check=time+.18;
  for(let d of [1,-1]){
   const slot=a.slot80+d||d;
   if(cfg.flow&&slot<0)continue;
   if(abs(slot)>min(slot<0?g.left:g.right,slot<0?ahead.left:ahead.right)+.001)continue;
   const x=g.mid+4*(slot-.5*Math.sign(slot));
   function conflict(b){
    const gap=b.s-a.s,end=gap+2.6*(b.v-a.v);
    return min(gap,end)<12&&max(gap,end)>-11
   }
   if(abs(player.x-x)<2.8&&conflict(player))continue;
   if(traffic.some(b=>b!==a&&(b.slot80===slot||abs(b.x-x)<2.9)&&conflict(b)))continue;
   a.yieldOffset=x-a.x;a.slot80=slot;a.yieldUntil=a.until80=time+2.55;a.blink=d;
   a.moveAt=time+8;a.request=0;break
  }
 }
 side=Math.sign(a.slot80);j=abs(a.slot80);
 let available=side<0?g.left:g.right;
 if(!spawn&&!a.request&&j<=limit&&capacity>available&&available>j+.87&&time>a.until80&&a.serial62%3!==0&&abs(a.s-player.s)>20&&cfg.smartCars&&!duo){
   let out=g.mid+side*(j+.5)*4;
   if(!traffic.some(b=>b!==a&&abs(b.s-a.s)<21&&abs(b.x-out)<3.2)){
    a.slot80+=side;a.until80=time+1.65;a.blink=side*a.sign
   }
 }
 if(j>limit&&capacity<available){
  a.blink=-side*a.sign;a.until80=time+.8;
  if(available<j+.15)a.slot80=side*max(1,j-1)
 }else if(time>a.until80)a.blink=0;
 let goal=g.mid+side*(min(abs(a.slot80),available)-.5)*4;
 // On long wide straights distribute recycled cars across newly opened lanes.
 if(!spawn&&!duo&&!a.request&&g.t===0&&time>a.moveAt&&abs(a.s-player.s)>32&&cfg.smartCars){
   a.moveAt=time+7+wrap(a.serial62,5);
   let out=goal+side*4;
   let left=a.slot80===1?-1:a.slot80-1;
   let passX=g.mid+4*(left-.5*Math.sign(left));
   if(a.slowdown>0&&a.sign===1&&(!cfg.flow||left>0)&&abs(passX)<g.w-1.65&&abs(a.x-goal)<.45&&!traffic.some(b=>b!==a&&abs(b.s-a.s)<25&&abs(b.x-passX)<3.25)){
    a.slot80=left;a.until80=time+1.7;a.blink=-1
   }else if(j<available&&j<limit&&a.serial62%4!==0&&!traffic.some(b=>b!==a&&abs(b.s-a.s)<24&&abs(b.x-out)<3.1)){
    a.slot80+=side;a.until80=time+1.9;a.blink=side*a.sign
   }
 }
 if(a.yieldUntil>time){
  const phase=clamp((time-a.yieldUntil+2.16)/2.16,0,1);
  goal-=a.yieldOffset*(1-phase*phase*(3-2*phase))
 }
 let dx=goal-a.x;
 if(spawn)a.x=goal;
 else if(!a.recover58){
  let vx=clamp(dx*2.35,-3.9,3.9);
  a.x+=vx*dt;a.yaw=(a.sign<0?PI:0)+Math.atan(vx/(a.sign*max(6,abs(a.v))));
  if(!duo&&time>=(a.mergeCheck80||0)){
   a.mergeCheck80=time+.12;a.slow80=0;
   for(let b of traffic){
    let gap=(b.s-a.s)*a.sign;
    if(a===b||a.sign!==b.sign||gap<=0||gap>55)continue;
    if(min(abs(b.x-goal),abs(b.x-a.x))>2.9)continue;
    if(gap<7+.55*abs(a.v)+max(0,(a.v-b.v)*a.sign)*1.6)a.slow80=clamp((a.v-b.v)*a.sign+11-gap*.28,0,13)
   }
  }
  if(a.slow80){a.brake=true;a.v=a.sign*max(0,abs(a.v)-a.slow80*dt)}
 }
 a.x=clamp(a.x,1.38-g.w,g.w-1.38)
}
function lanesHud80(mid){
 if(!variable80()||isJourney())return;
 let g=section80(player.s+distanceBase);
 if(g.r<460)return;
 let col=g.a>g.b?'#ffb446':'#83f3da';
 box(mid-150,duo?.live?172:119,300,37,gradient(mid-150,0,mid+150,0,'#08152400','#081524cb','#081524cb','#08152400'));
 text(g.a+' → '+g.b+'   /   '+(g.r<720?'через '+Math.ceil(720-g.r)+' м':g.a>g.b?'СУЖЕНИЕ':'РАСШИРЕНИЕ'),mid,duo?.live?190:138,18,col,'center')
}
// One finite pass inserted into each region cycle. Integrated tangent is
// antisymmetric around the summit. The exit returns to the original centreline.
let profile82=null;
function pass82(){
 const journey=typeof isJourney==='function'&&isJourney();
 if(!journey&&extraTour58())return null;
 const span=journey?5760:spans[cfg.span],tour=!!cfg.tour60,start=tour?cityStart58():cfg.land;
 if(!span)return null;
 let h=profile82;
 if(h&&h.span===span&&h.tour===tour&&h.start===start&&h.journey===journey)return h;
 const first=journey?2400:span*((tour?3:0)-start+(start>(tour?3:0)?(tour?7:5):0)+1);
 const period=journey?36000:span*(tour?8:6),fade=min(300,span*.32),len=span+2*fade;
 let dx=new Float64Array(len+1),loss=new Float64Array(len+1),height=new Float64Array(len+1);
 for(let j=0;j<len;j++){
  let u=j+.5-len*.5,w=ease(min(j+.5,len-j-.5)/(fade*2));
  let a=w*(.82*sin(u*PI/212)+.25*sin(u*PI/119)+.095*sin(u*PI/530));
  dx[j+1]=dx[j]+sin(a);
  loss[j+1]=loss[j]+1-cos(a);
  height[j+1]=ease(min(j+1,len-j-1)/(fade*2))*(14+5*cos(u*.012)+2.2*sin(u*.022))
 }
 return profile82={span,tour,start,first,period,fade,len,dx,loss,height,journey}
}
function phase82(s,h){return s<h.first-h.fade?-1:wrap(s-h.first+h.fade,h.period)}
function weight82(s){
 let h=pass82();if(!h)return 0;
 let t=phase82(s,h);return t<0||t>=h.len?0:ease(min(t,h.len-t)/(2*h.fade))
}
function varzob82(s){
 let h=pass82();return !!h&&s>=h.first&&wrap(s-h.first,h.period)<h.span
}
function sample82(s,key){
 let h=pass82();if(!h)return 0;
 let t=phase82(s,h);if(t<0)return 0;
 let v=h[key],j=floor(t),b=t>=h.len?v[h.len]:mix(v[j],v[j+1],t-j);
 return key==='loss'?b+floor((s-h.first+h.fade)/h.period)*v[h.len]:b
}
const z70=s=>s-sample82(s,'loss');
const bend63=s=>extraTour58()?tourShape58(s,false):sample82(s,'dx')+min(2,cfg.bend63)*(1-weight82(s))*(16*sin(s*.0091)+5*sin(.017*s+.9));
const rise63=s=>extraTour58()?tourShape58(s,true):sample82(s,'height')*(1+.12*cfg.hill63)+cfg.hill63*(4.2*sin(s*.0121+.7)+1.32*sin(s*.0203));
const yaw63=s=>atan2(bend63(s+.5)-bend63(s-.5),z70(s+.5)-z70(s-.5));
function path63(s){return [bend63(s+distanceBase),rise63(s+distanceBase),z70(s+distanceBase)-z70(distanceBase)]}
// Tile-local geometry and driving coordinates share an absolute longitudinal parameter.
function highwayMesh63(m,k){
 const widths=new Map(),vertices=m.data;
 let end=vertices.length,w=half63(k*120+60-distanceBase),n=laneCount63(k*120+60-distanceBase),deltaW=w-10;
 for(let i=0;i<end;i+=13){
  let x=vertices[i],r=abs(x),s=k*120+vertices[i+2],w=widths.get(s);
  if(w===undefined){w=half63(s-distanceBase);widths.set(s,w)}
  let deltaW=w-10;
  if(r>9.66)vertices[i]+=Math.sign(x)*deltaW;
  else if(r>0)vertices[i]*=w/10
 }
 if(variable80())strips80(m,k);else for(let z=0;z<120;z+=3){
  stretch(m,-w,w,z,z+3,0,0xffffff,5);
  for(let d of [-1,1])stretch(m,d*(w-.77),d*(w-.58),z,z+3,.025,0xffcc75);
  if(z%12<6)for(let i=1;i<n;i++){
   let x=i*pitch63()-w;
   stretch(m,x-.078,x+.078,z,z+3,.026,i===floor(n/2)&&cfg.flow?0xffc35f:0xf4f3e8)
  }
 }
 if(weight82(k*120+60)>0)for(let z=6;z<120;z+=12){
   let s=k*120+z,turn=yaw63(s+12)-yaw63(s-12);
   if(abs(turn)<.25)continue;
   let d=Math.sign(turn),x=-d*(half63(s-distanceBase)+.2);
   m.box(x,1.53,z,.075,1.2,.09,0x3a4246);
   m.box(x,2.12,z,1.32,1.02,.086,0x151924);
   for(let b of [-1,1])for(let j of [-1,1]){
     let u=x+j*.31;
     m.q([u-.27*d,2.12+b*.4,z-.05],[u+.04*d,2.12+b*.4,z-.05],[u+.30*d,2.12,z-.05],[u,2.12,z-.05],0xffb526,6)
   }
 }
 if(cfg.events63&&(n>2||!isJourney()))events63(m,k,w);
 const d=m.data,base=k*120;
 if(!cfg.bend63&&!cfg.hill63&&!spans[cfg.span]&&!extraTour58())return;
 // Exact longitudinal stations are shared by facades, railings and road strips.
 const stations=new Map(),origin=z70(base),tourPass=typeof isJourney==="function"&&isJourney()&&k>=40&&k<60;
 for(let i=0;i<d.length;i+=13){
  let s=base+d[i+2],x=d[i],u=d[i+3],v=d[i+5],row=stations.get(s);
  // Asphalt uses the red vertex channel for wear, interpolated across the strip.
  if(tourPass&&d[i+12]===5)d[i+6]=1-passWear(s);
  if(!row){
   let a=yaw63(s);
   row={c:cos(a),b:sin(a),edge:(widths.get(s)??half63(s-distanceBase))+11,x:bend63(s),y:rise63(s),z:z70(s)-origin};
   stations.set(s,row)
  }
  let {c,b,edge}=row,span=clamp(x,-edge,edge);
  d[i]=x+span*(c-1)+row.x;d[i+1]+=row.y;d[i+2]=row.z-span*b;
  d[i+3]=c*u+b*v;d[i+5]=c*v-b*u
 }
}
function events63(m,k,w){
 if(wrap(k,11)===4){
 let x=w-.98;
 for(let j=0;j<13;j++){
 let z=9+j*8;
 frustum56(m,x,0,z,.22,.052,.65,0xff5f16,8);
 frustum56(m,x,.28,z,.16,.119,.12,0xffffff,8,6);
 m.box(x,.037,z,.52,.074,.52,0x32303a)
 }
 for(let j=0;j<8;j++){
 let z=29+8*j;m.box(w-.42,.46,z,.74,.87,7.9,0xeeeeee);
 for(let h=0;h<4;h++)m.box(w-.8,.54,z+h*2-3,.02,.43,.9,0xff6527,6)
 }
 }
 if(wrap(k,9)===2)for(let i=0;i<4;i++){
 let x=-w-3.2,z=16+i*25;
 m.box(x,2.45,z,.19,4.9,.19,0x494959);m.box(x,4,z,4,1.46,.18,0x223045);
 for(let j=0;j<3;j++)for(let b of [-1,1])beam(m,[x+j*1.1-1.44,4+b*.48,z-.11],[x+j*1.1-.8,4,z-.11],.15,.09,0xffc134,6)
 }
}
function hour63(t){return wrap(cfg.mins63/60+t*[0,1,5,10,30][cfg.rate63]/3600,24)}
function sun63(t){if(isJourney())return .04+.91*ease(clamp(duo?.live?duo.clock/440:(player.s+distanceBase)/journeyLength,0,1));if(cfg.day===0&&landscape()&&extraTour58())return tourDusk58(player.s+distanceBase,t);return cfg.day===4?.02+.96*ease((cos(hour63(t)*TAU/24)+.22)/1.04):[.52-.46*cos((t+17)/36),.02,.42,.98][cfg.day]}
function count63(task=task60,lanes=laneCount63()){
 let n=[1,7].includes(task)?max(28,cfg.density):cfg.density;
 let h=hour63(0);
 if(cfg.rush63&&cfg.day===4)n=Math.round(n*(h>=7&&h<10||h>=17&&h<20?1.55:h<6?.4:1));
 return min(cfg.day===3?Math.round(n*.68):n,10*lanes,40)
}
const options63=['lanes63','bend63','hill63','pave63','events63','mix63','rush63','mins63','rate63','front63'],radix63=[6,3,3,3,2,3,2,1440,5,2];
function encode63(){return options63.reduce((v,k,i)=>v*radix63[i]+(i===1&&cfg.bend63===3?0:Number(cfg[k])),cfg.bend63===3?1:0)}
function decode63(v){
 let out={};if(v<0)return null;
 for(let i=9;i>=0;i--){let d=v%radix63[i];out[options63[i]]=[4,6,9].includes(i)?!!d:d;v=floor(v/radix63[i])}
 if(v===1&&out.bend63===0){out.bend63=3;return out}return v?null:out
}
function grid63(host){if(laneCount63()===3)return host?0:cfg.flow?5:-5;return pitch63()*(host?.5:cfg.flow?(laneCount63()>2?1.5:.5):-.5)}
function draft63(p,u,dt){
 let bonus=0,wake=0;
 if(landscape()&&u>19)for(let a of traffic){
 let g=a.s-p.s;
 if(a.utility63&&abs(g)<13&&abs(p.x-a.x)<6)wake+=sin(g*.24)*Math.sign(p.x-a.x)*ease((u-16)/26);
 if(a.sign===1&&a.v>12&&g>5&&g<36&&abs(p.x-a.x)<1.6)bonus=max(bonus,(1-g/36)*(1-abs(p.x-a.x)/1.6))
 }
 p.wake80=damp(p.wake80||0,wake,7,dt);p.draft63=damp(p.draft63||0,bonus,4,dt);return p.draft63
}
// The same scaled dimensions drive the wheel anchors, contact boxes and lights.
const utility63=[],body63=[];
function van63(id){
 if(id===3||id===4)return utility63[id]??={...fleet[2],width:1.18,height:id===3?3.03:3.32,mass:id===3?7900:11900,size:id===3?1.81:2.22,radius:.424,axles:id===3?[-1.42,1.46]:[-1.8,-1.28,.98,1.89]};
 const bus=id===1;
 return utility63[id]??=( {...fleet[2],width:bus?1.03:1.13,height:bus?2.53:2.96,mass:bus?2600:4300,size:bus?1.16:1.27,axles:[-1.44,1.47],radius:bus?.366:.416,head:.93,tail:.94} )
}
function commercial63(id){
 if(body63[id])return body63[id];
 let m=new Mesh(),c=van63(id),w=c.width,L=2.39*c.size,h=c.height,van=id===1,dark=0x20232e;
 let box=(...v)=>m.box(...v);
 if(id===3||id===4){
  box(0,.61,0,w*1.83,.32,2*L-.16,dark);
  if(id===3){
   box(0,1.75,0,w*2,2.12,2*L,0xffffff,1);
   box(0,h-.18,0,w*1.99,.33,2*L,0xdce9ed);
   box(0,h+.05,-.71,1.52,.24,2.7,0x7a8c98);
   for(let d of [-1,1]){
    for(let i=0;i<7;i++)box(d*w,2.04,-L+.69+i*1.21,.035,1.12,1.13,0x0c2137,2);
    box(d*w,1.29,0,.04,.126,L*2,0xffa119,6);
    box(0,2.08,d*L,2.1,1.15,.05,0x142033,2);
    box(0,2.73,d*(L+.02),1.33,.14,.045,0xffac34,6)
   }
  }else{
   box(0,1.81,L-1.03,2.22,2.28,2.04,0xffffff,1);
   box(0,2.31,L,2.04,.78,.05,0x142033,2);
   box(0,1.39,L,1.42,.72,.06,dark);
   box(0,2.13,-1.24,2*w,2.44,2*L-2.48,0xc4d0dc);
   for(let d of [-1,1]){
    box(d*1.113,2.24,L-.81,.04,.69,1.28,0x142033,2);
    for(let i=0;i<15;i++)box(d*w,2.13,-L+.19+i*.55,.045,2.38,.051,0x8595aa);
    box(.62*d,2.15,-L,1.12,2.23,.053,0xa6b5c2);
    box(.49*d,2.15,-L-.04,.058,2.12,.064,dark);
    box(d*w,1.14,-1.24,.052,.094,2*L-2.5,0xff942a,6)
   }
  }
  for(let d of [-1,1]){
   box(d*.89,.91,-L,.39,.22,.102,0xe31b21,6);
   box(d*.89,.96,L,.38,.19,.09,0xffffff,6)
  }
  box(0,.9,-L-.036,.55,.14,.04,0xffffff,12);
  return body63[id]=m.bake()
 }
 box(0,.54,0,w*1.66,.35,L*1.98,dark);
 box(0,1.01,0,w*1.97,.67,L*2,0xffffff,1);
 box(0,1.79,L-.98,1.91,.96,1.88,0xffffff,1);
 box(0,1.831,L-.18,1.87,.75,.29,0x222233,2);
 box(0,2.302,L-1,1.97,.104,1.89,0xcacfe2);
 box(0,.965,L+.008,1.15,.45,.05,dark);
 for(let r=0;r<4;r++)box(0,.813+r*.1,L+.04,1.06,.026,.045,0x96949f,3);
 box(0,1.61,-.99,2*w,h-1.26,2*L-2.01,0xe3e6ed,van?1:0);
 box(0,h-.17,-.97,2*w,.32,2*L-2.04,0xe3e6ed);
 box(0,.585,-L,1.99,.19,.13,dark);
 box(0,.886,-L-.01,.53,.128,.043,0xffffff,12);
 for(let side of [-1,1]){
 box(side*.975,1.8,L-.98,.027,.74,1.35,dark,2);
 box(side*1.09,1.68,L-.43,.19,.3,.145,dark);
 box(side*.771,.94,L,.368,.208,.061,0xf4ffff,6);
 box(side*.875,.986,-L,.154,.385,.04,0xe4191e,6);
 box(side*.12,1.65,-L,.035,h-1.53,.052,0x656771,3);
 box(side*w,1.14,-1,.027,.17,2*L-2.08,van?0xffc535:0x3066bc);
 if(van){
 for(let i=0;i<3;i++)box(w*side,1.822,-2.09+i*1.12,.045,.77,1.03,dark,2);
 box(.479*side,1.81,-L,.84,.73,.03,dark,2)
 }else{
 for(let i=0;i<12;i++)box(side*w,1.99,-2.87+i*.328,.027,1.36,.041,0xbec5ce);
 box(side*.948,2.82,-L,.127,.055,.025,0xff8427,6)
 }
 for(let z of c.axles)box(side*(w-.141),.793,z*c.size,.316,.098,1.02,dark)
 }
 return body63[id]=m.bake()
}

// Absolute route indices keep each charge stable through origin shifts and online catch-up.
const taken81=new Set(),caps81=[];
function cell81(i){
 const hash=(Math.imul(i+1,1597334677)^Math.imul(routeSeed80,3812015801))>>>0;
 let m=115+225*i+(i?hash%61-30:0),s=m-distanceBase;
 let x;
 if(variable80()){
  const g=section80(m),l=floor(g.left),r=floor(g.right);
  let slots=[];
  for(let j=cfg.flow?0:-l;j<r;j++)slots.push(g.mid+(j+.5)*4);
  x=slots[i?(hash>>>9)%slots.length:l*(cfg.flow?0:1)]
 }else{
  let n=laneCount63(),first=cfg.flow?floor(n/2):0;
  x=laneX63(i?first+(hash>>>9)%(n-first):floor(n/2))
 }
 if(cfg.events63&&wrap(floor(m/120),11)===4&&x>half63(s)-3.6)x=max(cfg.flow?0:-half63(s)+2,x-(cfg.flow&&half63(s)<6?.8:pitch63()));
 return {i,m,s,x,gold:i%5===4}
}
function near81(pos){
 let i=max(0,floor((pos-115+30)/225));
 let b=cell81(i);
 if(b.m<pos-4||taken81.has(i))b=cell81(i+1);
 return taken81.has(b.i)?null:b
}
function collect81(p,s0,x0){
 const s1=distanceBase+p.s;
 if(!landscape()||state!=='play'||s1<=s0||s1-s0>30)return;
 let b=near81(s0);
 if(!b||s1<b.m-1.8||s0>b.m+1.8)return;
 let x=mix(x0,p.x,clamp((b.m-s0)/(s1-s0),0,1));
 if(abs(x-b.x)>1.42)return;
 taken81.add(b.i);
 const prev=p.nos;
 p.nos=b.gold?1:min(1,p.nos+.35);delay=0;
 p.charge81=time+1.1;p.gold81=b.gold;
 const amount=Math.round((p.nos-prev)*100);
 say(amount===0?'N₂O   /   100%':b.gold?'N₂O   /   ПОЛНЫЙ БАК':'N₂O   +'+amount+'%',1.08);
 tone(b.gold?690:530,.24,.14,'sine',b.gold?1550:1130);rumble(25)
}
function capsule81(gold){
 const m=new Mesh(),col=gold?0xffae14:0x00daff,dark=0x092031;
 let at=i=>[.9*cos(TAU*i/32),.9*sin(TAU*i/32),0];
 for(let i=0;i<32;i++)if(i%8!==0)beam(m,at(i),at(i+1),.058,.06,col,6);
 frustum56(m,0,-.48,0,.31,.31,.85,dark,16);
 frustum56(m,0,.37,0,.31,.14,.15,col,16,6);
 for(let y of [-.49,-.39,.32])frustum56(m,0,y,0,.32,.32,.065,col,16,6);
 m.box(0,.57,0,.18,.13,.16,0xc8dcea);
 m.box(0,.65,0,.42,.075,.14,col,6);
 m.box(0,-.52,0,.46,.06,.41,dark);
 for(let d of [-1,1]){
  m.box(d*.253,-.02,-.19,.05,.61,.04,col,6);
  m.box(d*.253,-.02,.19,.05,.61,.04,col,6);
  for(let j=0;j<2;j++)beam(m,[d*.12,.235*d,.33*(j*2-1)],[-d*.11,0,.33*(j*2-1)],.074,.086,0xffffff,6);
  m.box(0,0,d*.33,.25,.062,.05,0xffffff,6)
 }
 return m.bake()
}
function render81(){
 if(!landscape()||inStudio)return;
 const pos=distanceBase+player.s;
 for(let i=max(0,floor((pos-145)/225));i<=(pos+310)/225;i++){
  if(taken81.has(i))continue;
  const b=cell81(i),d=b.m-pos;
  if(d< -40||d>280)continue;
  const n=+b.gold,col=n?0xffa516:0x13dbff;
  let here=road(b.s,b.x,1.38+.105*sin(clock*3.7+i));
  let r=rot(angle(b.s)+.42*sin(clock*2),slope(b.s));
  (caps81[n]??=capsule81(n))(here,r);
  glow.sprite(here,1.75,1.75,col,.39);
  glow.plane(road(b.s,b.x,.065),mul(r.slice(0,3),1.38),mul(r.slice(6),2.14),col,.74);
  for(let j=0;j<7;j++){
   let t=wrap(clock*.75+j*.143,1),a=j*2.4+clock;
   glow.sprite(add(here,[.82*sin(a),t*2-1,.65*cos(a)]),.071,.096,col,sin(t*PI))
  }
 }
}
