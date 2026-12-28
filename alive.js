'use strict';
 
Object.assign(cfg,{...{fov68:2,head68:1,roof68:0,side68:0,rim68:0,track68:0,accent68:0,mirror68:0},...cfg});
const open68=[false,false,false,false],hinges68=[0,0,0,0];
let lastCar68=-1,engineBay68;
function animate68(dt){
 if(state!=='garage'||lastCar68!==cfg.model){open68.fill(false);hinges68.fill(0);lastCar68=cfg.model}
 for(let i=0;i<4;i++){
  const prev=hinges68[i];
  hinges68[i]=clamp(prev+(open68[i]?1:-1)*dt*1.5,0,1);
  if(ac&&cfg.sound&&prev!==hinges68[i]){
   if(!prev)burst(2300,.075,.06,550);
   if(!hinges68[i]){burst(640,.14,.095,98);tone(i<2?133:95,.15,.19,'triangle',52)}
  }
 }
}
function tag68(m,c){
 let d=m.data;
 for(let j=0;j<d.length;j+=52){
 let x=0,y=0,z=0;
 for(let a=j;a<j+52;a+=13){x+=d[a]/4;y+=d[a+1]/4;z+=d[a+2]/4}
 let k=0;
 if(abs(x)>c.width*.59&&z>(c.doors===4?-.12:-.64)&&z<.87&&y>.218&&y<c.height-.038)k=x<0?2:3;
 else if(abs(x)<c.width*.68&&y>.44){
 if(z>c.screen&&z<2.23)k=4;
 if(z<min(-.78,c.roof)&&z> -2.22&&y>c.back-.08)k=5
 }
 if(k)for(let a=j;a<j+52;a+=13)d[a+9]=k
 }
}
function bay68(c,pos,r){
 if(!engineBay68){
 let m=new Mesh();
 m.box(0,0,0,1.39,.12,1.41,0x10131b);
 m.box(0,.086,0,.55,.09,.94,0x303a43);
 for(let s of [-1,1]){
 m.box(s*.29,.133,0,.083,.046,.93,0xd33d22);
 for(let j=0;j<5;j++)m.box(s*.431,.089,j*.158-.31,.22,.045,.082,0x898e94,3)
 }
 engineBay68=m.bake()
 }
 engineBay68(add(pos,trans(r,[0,c.nose-.226,c.size*1.55])),r)
}
function head68(p,dt,from,target){
 let weight=[0,1,1.7][cfg.head68];
 let k=p.view68??=[0,0,0];
 let goal=[clamp(-p.roll*1.4,-.105,.105),clamp(-p.tilt*.68,-.05,.05),clamp(-p.transfer*.39,-.116,.116)];
 for(let j=0;j<3;j++)k[j]=damp(k[j],(goal[j]||0)*weight,j===2?5.4:7.3,dt);
 let shift=trans(frameFor(p),k);
 return [add(from,shift),add(target,add(shift,trans(frameFor(p),[k[0]*3,-k[2]*4,0])))]
}
let leaf68,bird68;
function air68(dusk){
 if(inStudio||landscape()||wx.cover>.95||cfg.particles===0)return; // landscape uses the shared batched region FX
 if(!leaf68){
 let m=new Mesh();m.q([-.12,0,0],[0,.033,-.062],[.13,0,0],[0,.024,.061],0xb78235);leaf68=m.bake();
 m=new Mesh();m.q([0,0,0],[.53,.08,-.12],[.31,.05,.064],[0,0,.115],0x192030);bird68=m.bake()
 }
 let p=player,base=distanceBase+p.s;
 if(dusk<.8)for(let i=0;i<7;i++){
 let x=wrap(clock*6,120)-60-abs(i-3)*2,z=p.s+86+i*2;
 let pos=road(z,x,14+sin(i+clock)*.6);
 for(let s of [-1,1])bird68(pos,rot(s<0?PI:0,0,sin(clock*6+i)*.51))
 }
 let plants=landscape()?zoneMix(base):[1,0,0,0,0];
 if(plants[0]+plants[3]<.3||wx.snow>.1)return;
 for(let i=0;i<cfg.particles*11;i++){
 let z=wrap(i*11.61+clock*2-base,58)-5;
 let x=sin(i*8.31+clock*.54)*8;
 leaf68(road(p.s+z,x,.23+.19*sin(clock*3.2+i)+.53*(1+cos(clock+i))),rot(i+clock*3,clock*4+i,sin(i+clock)))
 }
}
let cabin68=null;
function inset68(c,pos,r){
 if(cabin68?.id!==c.id){
 cabin68?.draw.dispose();
 let m=new Mesh(),w=c.width,h=c.height;
 m.box(0,.205,0,w*1.68,.085,1.96,0x15191e);
 m.box(0,.55,-.86,w*1.58,.12,.97,0x18191f);
 m.box(0,.6,.84,w*1.61,.24,.34,0x232530);
 m.box(0,.367,0,.27,.28,1.52,0x15171c);
 for(let d of [-1,1]){
 let x=d*w*.44;
 m.box(x,.325,-.018,.518,.142,.634,0x292936);
 m.box(x,h*.46,-.329,.48,h*.43,.146,0x242631);
 m.box(x,h*.723,-.347,.25,.165,.152,0x181b24);
 for(let s of [-1,1])m.box(x+s*.192,h*.456,-.25,.049,h*.351,.044,0x9e482e);
 m.box(d*w*.69,c.nose*.61,1.52*c.size,.12,c.nose*.5,1.23*c.size,0x14161b)
 }
 m.box(0,c.back*.62,-1.57*c.size,w*1.36,.106,1.41*c.size,0x171921);
 m.box(0,c.nose*.52,1.57*c.size,w*1.40,.15,1.35*c.size,0x161820);
 cabin68={id:c.id,draw:m.bake()}
 }
 cabin68.draw(pos,r)
}

// Inspection-only geometry. Alpha contains the same hinge index as the outer skin.
let vazInside;
function vazInterior(){
 if(vazInside)return vazInside;
 const m=new Mesh(),rubber=0x13151a,cloth=0x30343a,edge=0x484d53,steel=0x999fa4;
 const box=(...args)=>m.box(...args);
 function panel(id,build){
  const first=m.used;build();
  for(let i=first+9;i<m.used;i+=13)m.vertices[i]=id
 }
 function slab(x,w,outline,col){
  const inset=y=>abs(w)<.1?Math.sign(x)*.08*clamp((y-.76)/.144,0,1):0;
  const a=outline.map(([y,z])=>[x-inset(y),y,z]),b=a.map(([u,y,z])=>[u+w,y,z]);
  for(let j=0;j<a.length;j++){
   const n=(j+1)%a.length;m.q(a[j],b[j],b[n],a[n],col);
   if(j>0&&n){m.q(a[0],a[j],a[n],a[0],col);m.q(b[0],b[n],b[j],b[0],col)}
  }
 }
 const rail=(x,y,z,X,Y,Z,w,col)=>beam(m,[x,y,z],[X,Y,Z],w,w,col);
 box(0,.322,.19,1.49,.054,1.6,rubber);
 box(0,.63,.92,1.42,.58,.09,rubber);
 box(0,.815,.802,1.4,.16,.24,cloth);
 box(0,.53,.21,.18,.25,1.28,rubber);
 box(0,.49,-.637,1.02,.18,.48,cloth);
 box(0,.704,-.873,1.02,.465,.127,cloth);
 box(0,.894,-1.11,1.31,.045,.416,rubber);
 for(let s of [-1,1]){
  const x=s*.734;
  box(x,.317,.174,.104,.091,1.566,rubber);
  box(x,.366,.108,.077,.012,1.461,edge);
  rail(x,.333,-.033,x,.917,-.033,.069,rubber);
  rail(x,.917,-.033,s*.632,1.316,-.033,.062,rubber);
  rail(s*.635,1.309,-.905,s*.635,1.309,.611,.045,rubber);
  rail(s*.635,1.307,.611,x,.917,.827,.048,rubber);
  rail(x,.925,-.875,x,.34,-.536,.056,rubber);
  box(x,.625,.857,.078,.593,.075,rubber);
  box(s*.509,.567,-.916,.018,.511,.49,rubber);
  // Keep the outer liner above the tyre throughout suspension travel.
  for(let j=0;j<16;j++){
   const z=-1.2965+(j+.5)*.04;
   const d=Math.max(0,abs(z+.9765)-.02);
   const bottom=.296+Math.sqrt(.353**2-d*d);
   box(s*.623,(.82+bottom)*.5,z,.214,.82-bottom,.04,rubber);
  }
  for(let rear of [false,true]){
   const id=(s<0?2:3)+(rear?4:0),z=rear?-.348:.39;
   panel(id,()=>{
    const shape=rear?[[.354,-.058],[.354,-.54],[.907,-.846],[.907,-.058]]:[[.354,.806],[.354,-.013],[.907,-.013],[.907,.806]];
    slab(s*.721,s*.064,shape,rubber);
    slab(s*.710,s*.012,shape.map(([y,t])=>[.62+(y-.62)*.91,z+(t-z)*.91]),cloth);
    box(s*.694,.641,z,.049,.043,.284,edge);
    box(s*.677,.794,z+.12,.026,.026,.122,steel,3);
    box(s*.708,.506,z,.022,.067,.351,rubber);
    for(let t of [-.095,.095])box(s*.713,.616,z+t,.034,.052,.027,edge)
   })
  }
  const a=s*.358;
  box(a,.465,.19,.503,.164,.45,cloth);
  box(a,.718,-.052,.483,.503,.112,cloth);
  box(a,.996,-.069,.248,.135,.103,cloth);
  for(let d of [-1,1]){
   box(a+d*.216,.725,-.011,.075,.455,.103,edge);
   box(a+d*.212,.533,.197,.082,.097,.425,edge)
  }
  for(let j=0;j<6;j++)box(a,.567+j*.056,.006,.341,.008,.011,edge);
  box(s*.615,.621,-1.638,.075,.402,.638,rubber);
  box(s*.464,.607,1.473,.04,.433,.924,rubber);
  box(s*.41,.635,1.497,.11,.19,.45,cloth)
 }
 // Luggage well, rear bulkhead and lid stiffeners.
 box(0,.458,-1.629,1.24,.061,.624,rubber);
 box(0,.633,-1.91,1.21,.331,.044,cloth);
 box(0,.65,-1.344,1.22,.458,.054,cloth);
 for(let j=-4;j<=4;j++)box(j*.12,.492,-1.628,.014,.009,.526,cloth);
 panel(5,()=>{
  slab(-.603,1.206,[[.866,-1.345],[.778,-1.916],[.761,-1.916],[.846,-1.345]],rubber);
  for(let s of [-1,1])rail(s*.48,.832,-1.37,s*.21,.757,-1.88,.031,edge);
  box(0,.771,-1.807,1.13,.036,.039,edge)
 });
 panel(4,()=>{
  slab(-.602,1.204,[[.918,1.073],[.805,1.906],[.787,1.906],[.892,1.073]],rubber);
  for(let s of [-1,1]){
   rail(s*.55,.878,1.103,s*.55,.778,1.883,.032,edge);
   rail(s*.505,.872,1.112,0,.796,1.827,.027,edge)
  }
  box(0,.806,1.782,1.16,.028,.035,edge)
 });
 // Longitudinal inline-four, radiator, battery and intake.
 box(0,.42,1.482,.91,.092,.886,rubber);
 box(0,.644,1.052,1.23,.489,.071,rubber);
 box(0,.619,1.877,1.232,.335,.069,rubber);
 box(0,.584,1.449,.389,.31,.582,cloth);
 box(0,.738,1.446,.248,.083,.516,steel,3);
 box(.337,.69,1.221,.235,.198,.229,rubber);
 for(let j=-2;j<=2;j++)box(j*.035,.783,1.446,.008,.009,.435,edge);
 for(let i=0;i<4;i++)rail(-.087,.762,1.255+.108*i,-.261,.614,1.444,.027,rubber);
 for(let j=0;j<24;j++){
  const t=TAU*j/24,u=TAU*(j+1)/24;
  const at=(a,h)=>[-.219+.158*cos(a),h,1.354+.158*sin(a)];
  m.q(at(t,.701),at(t,.793),at(u,.793),at(u,.701),rubber);
  m.q(at(t,.793),[-.219,.793,1.354],at(u,.793),at(u,.793),cloth)
 }
 vazInside=m.bake();return vazInside
}
