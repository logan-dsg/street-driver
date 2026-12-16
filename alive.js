'use strict';
 
Object.assign(cfg,{...{fov68:2,head68:1,roof68:0,side68:0,rim68:0,track68:0,accent68:0,mirror68:0},...cfg});
const open68=[false,false,false,false],hinges68=[0,0,0,0];
let lastCar68=-1,engineBay68;
function animate68(dt){
 if(state!=='garage'||lastCar68!==cfg.model){open68.fill(false);hinges68.fill(0);lastCar68=cfg.model}
 for(let i=0;i<4;i++)hinges68[i]=clamp(hinges68[i]+(open68[i]?1:-1)*dt*1.5,0,1)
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
 for(let j=0;j<3;j++)k[j]=damp(k[j],(goal[j]||0)*weight,6.8,dt);
 let shift=trans(frameFor(p),k);
 return [add(from,shift),add(target,add(shift,trans(frameFor(p),[k[0]*3,-k[2]*4,0])))]
}
let leaf68,bird68;
function air68(dusk){
 if(inStudio||wx.cover>.95||cfg.particles===0)return;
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
