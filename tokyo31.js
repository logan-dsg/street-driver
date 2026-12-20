'use strict';
// Share the unused half of the sign atlas with the existing route signs.
function paintTokyo31(g){
 const names=['カラオケ','居酒屋','焼肉','珈琲館','ラーメン','書店','寿司','映画館','ゲーム','薬局','串焼き','音楽室','ホテル','餃子','天ぷら','食堂'];
 const colors=['#ed2635','#fff1cb','#191927','#117bb4','#ffb729','#fffcea','#c31932','#143885'];
 g.save();g.textAlign='center';g.textBaseline='middle';
 for(let i=0;i<16;i++){
  let x=1024+i%8*128,y=(i>>3)*512,bg=colors[i%8],fg=[1,4,5].includes(i%8)?'#a41220':'#fff8df';
  g.fillStyle=bg;g.fillRect(x,y,128,512);g.strokeStyle=fg;g.lineWidth=3;g.strokeRect(x+9,y+9,110,494);
  let word=names[i];g.font='900 88px "Noto Sans CJK JP","Yu Gothic",sans-serif';
  for(let j=0;j<word.length;j++){
   g.save();g.translate(x+64,y+210+(j-(word.length-1)/2)*94);g.fillStyle=fg;
   if(word[j]==='ー')g.rotate(Math.PI/2);g.fillText(word[j],0,3,94);g.restore()
  }
  g.fillStyle=fg;g.fillRect(x+14,y+408,100,90);g.fillStyle=bg;g.font='bold 55px sans-serif';g.fillText((1+i%7)+'F',x+64,y+458);
  x=1024+i%2*512;y=1024+(i>>1)*128;
  g.fillStyle=i>=14?'#134884':bg;g.fillRect(x,y,512,128);
  g.fillStyle=i>=14?'white':fg;g.font='900 76px "Noto Sans CJK JP","Yu Gothic",sans-serif';
  g.fillText(['渋谷センター街','東京酒場','炭火焼肉','喫茶  青空','中華そば','駅前書店','江戸前鮨','シネマ東京','GAME 24','くすり','やきとり','JAZZ CLUB','HOTEL  東','餃子専門店','↑ 渋谷  Shibuya','↑ 新宿  Shinjuku'][i],x+256,y+68,462)
 }
 g.restore()
}
function tokyoSign31(m,x,y,z,w,h,i,side=0){
 const a=side?0:w/2,b=-side*w/2;
 let u=side?1024+i%2*512:1024+i%8*128,v=side?1024+(i>>1)*128:(i>>3)*512;
 m.q([x-a,y,z-b],[x+a,y,z+b],[x+a,y+h,z+b],[x-a,y+h,z-b],0xffffff,9,
 [(u+4)/2048,(v+(side?124:508))/2048,(u+(side?508:124))/2048,(v+4)/2048])
}
function landmark31(m,x,z){
 const tiers=[[0,15],[10,9],[23,5],[36,3.6],[49,2.6],[62,1.6],[72,.85]];
 for(let i=1;i<tiers.length;i++){
  const [a,r]=tiers[i-1],[b,t]=tiers[i],c=i===5?0xfff5d7:0xff631b;
  for(let d of [-1,1])for(let f of [-1,1]){
   let p=[x+d*r,a,z+f*r],q=[x+d*t,b,z+f*t];
   beam(m,p,q,.72,.72,c,6);
   beam(m,p,[x-d*t,b,z+f*t],.27,.27,0xff862d,6);
   beam(m,p,[x+d*t,b,z-f*t],.27,.27,0xff862d,6);
   beam(m,q,[x-f*t,b,z+d*t],.38,.38,c,6)
  }
 }
 for(let [y,w] of [[36,13],[62,6]]){
  m.box(x,y,z,w,3,w,0xffb353,6);m.box(x,y+.3,z,w+.2,1.4,w+.2,0x392b3c);
  m.box(x,y+1.7,z,w+.4,.38,w+.4,0xfff3c3,6)
 }
 for(let i=0;i<7;i++)m.box(x,73.5+3*i,z,1.45-i*.16,3,1.45-i*.16,i%2?0xfffcef:0xff411b,6)
}
// Put low buildings and signs on the outskirts before the dense skyline.
function tokyoOutskirts31(m,k,strength){
 for(const side of [-1,1])for(let j=0;j<3;j++){
  const z=18+j*41,local=visualWeights31(k*120+z)[5];
  if(!visualProp31(k,z,side,local))continue;
  const x=side*(29+5*sin(k+j)),h=4+16*ease(local),width=9+6*strength;
  m.box(x,h*.5,z,width,h,16,0x535767,4);
  m.box(x,h+.26,z,width+.26,.52,16.3,0x424a57);
  tokyoSign31(m,x,max(1.5,h*.35),z-8.04,2.2,min(4,h*.36),wrap(k+j,14))
 }
}
function tokyoTile31(m,k){
 const block=(k%7+7)%7;
 if(block===4)station33(m);
 if(block===5){
  // Two illuminated steel ribs span the shopping promenade.
  for(let z of [45,53])for(let d of [-1,1]){
   const arch=t=>[d*14*sin(t),2+16*cos(t),z];
   for(let i=0;i<12;i++){
    let a=arch(i*PI/24),b=arch((i+1)*PI/24);
    beam(m,a,b,.36,.41,0x62677b);
    beam(m,add(a,[0,0,-.23]),add(b,[0,0,-.23]),.123,.13,0xffdfbf,27);
    if(z===45&&i%2===0)beam(m,a,add(a,[0,0,8]),.12,.12,0x99cfff,27)
   }
   m.box(d*14,1,z,.78,2.5,.78,0x474455)
  }
 }
 if(block===3)landmark31(m,-38,77);
 for(let d of [-1,1]){
  for(let j=0;j<4;j++){
   tower(m,d*(55+rnd()*22),15+j*30,21,23,24+rnd()*57,-5,true);m.at()
  }
  avenue33(m,d,block);
  if(boulevard32(m,d,block))continue;
  let open=block===2||block===3;
  if(open&&d<0)continue;
  let count=open?4:9;
  for(let j=0;j<count;j++){
   const pitch=120/count,z=pitch*(j+.5),w=pitch-(j%4===2?4:.65),x=15+rnd()*2,
    h=(open?27:13)+rnd()*(count===9?19:33),id=floor(rnd()*16);
   let color=[0x71656a,0x4b4851,0x877c76,0x4b5971][id%4];
   m.box(d*(x+7),h/2,z,14,h,w,color);
   m.box(d*(x+6),h+1.2,z,6,2.4,w*.44,0x474958);
   let X=d*(x-.05),a=z-d*(w/2-.42),b=z+d*(w/2-.42);
   m.q([X,4,a],[X,4,b],[X,h-.65,b],[X,h-.65,a],color,4,[0,0,w/46,(h-4)/52]);
   m.q([X,4,z-w/2-.05],[X+d*13,4,z-w/2-.05],[X+d*13,h-.6,z-w/2-.05],[X,h-.6,z-w/2-.05],color,4,[0,0,.29,(h-4)/52]);
   m.box(d*(x-.22),1.7,z,.55,2.85,w-.55,0x302837);
   shop33(m,d*(x-.65),z,d,w-.64,id%4);
   m.box(d*(x-.7),3.03,z,1.55,.23,w,0x252538);
   tokyoSign31(m,d*(x-.58),3.2,z,Math.min(9,w-.5),1.96,open?14+j%2:id%14,d);
   if(open)continue;
   let size=1.6+rnd()*1.12,sz=z-w*.39,sx=d*(x-size*.5+.06),y=4+rnd()*3;
   m.box(sx,y+size*2,sz,size+.15,size*4+.16,.42,0x21202b);
   tokyoSign31(m,sx,y,sz-.23,size,size*4,id);
   if(j%3===0){
    m.box(d*12.1,2.8,z,.14,5.6,.14,0x313545);
    m.box(d*12.1,5.4,z,1.55,.12,.14,0x313545);
    for(let s of [-1,1]){
     m.box(d*12.1+s*.61,5.3,z,.54,.64,.54,0xffe3ba,6);
     m.box(d*12.1+s*.61,5.67,z,.61,.14,.61,0xa32b27)
    }
    tokyoSign31(m,d*12.1,4.05,z-.13,3.1,.77,0,d)
   }
  }
 }
}

// Local axes follow the promenade. Keep the gondolas clear of every lane.
function wheel32(m){
 const at=(u,v,w=0)=>[39+.88*u+.475*w,26+v,94-.475*u+.88*w];
 const rim=(i,r,w=0)=>at(r*cos(i*TAU/48),r*sin(i*TAU/48),w);
 const strut=(a,b,t,c,k=27)=>beam(m,a,b,t,t,c,k);
 for(let w of [-2,2]){
  for(let s of [-1,1])strut(at(0,0,w),at(s*12,-26,w*2),.95,0x55678d,0);
  for(let i=0;i<48;i++){
   strut(rim(i,22,w),rim(i+1,22,w),.24,0xffebff);
   strut(rim(i,22,w),rim(i+1,22,-w),.1,0x93bcff);
   if(i%2===0)strut(at(0,0,w),rim(i,22,w),.14,0xc4dfff)
  }
 }
 for(let i=0;i<48;i++){
  strut(rim(i,19,-2),rim(i+1,19,-2),.16,0xff74c2);
  if(i%2)continue;
  strut(rim(i,22,-2),rim(i,22,2),.21,0xffcf81);
  let [x,y,z]=rim(i,22);
  m.box(x,y-1.16,z,1.7,1.8,1.7,0x242b53);
  m.box(x,y-1,z,1.78,.83,1.78,i%4?0x80eaff:0xff92cc,27);
  m.box(x,y-2,z,1.85,.22,1.85,0xffe0b4,27)
 }
 strut(at(0,0,-3),at(0,0,3),3.3,0xffbe63);
 for(let i=0;i<48;i+=2)strut(rim(i,3.6,-3),rim(i+2,3.6,-3),.55,0xffebaf);
 m.box(39,1,94,34,2,40,0x303453)
}
function glass32(m,x,z,r,h,c){
 const n=16;
 const point=(i,y,scale=1)=>[x+scale*r*cos(i*TAU/n),y,z+scale*r*sin(i*TAU/n)];
 const band=(i,y,t,col,k=27,s=1.015)=>m.q(point(i,y,s),point(i+1,y,s),point(i+1,y+t,s),point(i,y+t,s),col,k);
 for(let i=0;i<n;i++){
  let u=TAU*r/46/n;
  m.q(point(i,0),point(i+1,0),point(i+1,h),point(i,h),0x384b72,4,[i*u,0,(i+1)*u,h/52]);
  band(i,0,3.8,0x18203c,0);band(i,.5,2.85,i%3?0x674254:0x36426a,27,1.018);band(i,3.8,.27,0xffe0bc);
  band(i,5,.38,c);band(i,h-1.2,.47,c);band(i,h-2,.1,0xf0e2ff);
  beam(m,point(i,.3,1.023),point(i,3.8,1.023),.16,.16,0x1e2438);
  band(i,3.17,.08,0xffb97e,27,1.024);
  band(i,h,3,0x202540,0,.76);band(i,h+3,.24,c,27,.77);
  if(h>40)for(let y=15;y<h-4;y+=14)band(i,y,.19,0xa2d8ff);
  if(i%4===0)beam(m,point(i,5,1.012),point(i,h-1,1.012),.24,.24,c,27)
 }
}
function boulevard32(m,d,block){
 for(let j=0;j<10;j++){
  let z=j*12+6;
  m.box(d*10.17,1.05,z,.12,.106,12,d>0?0x4be8ff:0xff4aab,27);
  m.box(d*15,.48,z,.33,.39,12,0x272c45);
  m.box(d*15,.71,z,.26,.07,12,0xffdca3,27)
 }
 if(block===0&&d>0){
  wheel32(m);
  for(let j=0;j<7;j++){
   let z=8+j*16;
   m.box(24,1.7,z,6,3.4,15.8,0x252643);
   m.box(21,3.4,z,.42,.19,16,0xffc896,27);
   shop33(m,20.86,z,d,15.6,j%4);
  }
  return true
 }
 if(block===6&&d>0)return true;
 if((block===0&&d<0)||(block===1&&d>0)||block===5){
  for(let j=0;j<4;j++){
   let z=15+30*j,c=(j+(d>0?1:0))%2?0x57cdff:0xff419f;
   glass32(m,d*28,z,10+j%3,16+((j*13+block*7)%21),c);
   if(j%2===0)glass32(m,d*47,z+9,8,54+12*j,0x86beff);
   tokyoSign31(m,d*16.8,1.05,z,8,2.1,(block+j*3)%14,d);
   m.box(d*17,2,z,.36,2.5,8.3,0x212137)
  }
  return true
 }
 return false
}

// Four lit interiors in the spare bottom strip of the existing sign texture.
function shops33(g){
 g.save();
 for(let i=0;i<4;i++){
  g.save();g.translate(i%2*512,1776+132*(i>>1));
  const color=['#ff934f','#56e5fc','#f05683','#fff69a'][i];
  let bg=g.createLinearGradient(0,0,0,132);
  bg.addColorStop(0,'#181f32');bg.addColorStop(.28,color);bg.addColorStop(.77,'#35273e');bg.addColorStop(1,'#a26953');
  g.fillStyle=bg;g.fillRect(0,0,512,132);
  for(let j=0;j<8;j++){
   let x=j*64;
   g.fillStyle='#2d2435';g.fillRect(x+4,48,54,54);
   for(let l=0;l<3;l++)for(let a=0;a<6;a++){
    g.fillStyle=[color,'#ffe1af','#b16b4b','#688595'][(l+j*a+a+i)%4];
    g.fillRect(x+8+8*a,52+16*l+a%3,6,10-a%4)
   }
   g.fillStyle='#fff7df';g.fillRect(x+8,19,49,4);
   g.fillStyle='#142138';g.fillRect(x,0,4,132);
   g.fillStyle='#ffffff38';g.fillRect(x+4,0,2,132)
  }
  g.fillStyle='#161d31';g.fillRect(0,105,512,5);g.fillRect(0,29,512,3);
  g.fillRect(190,19,132,113);g.fillStyle='#485069';g.fillRect(196,25,57,101);g.fillRect(259,25,57,101);
  g.fillStyle=color;g.fillRect(243,69,3,28);g.fillRect(267,69,3,28);
  g.fillStyle='#bedfff31';
  for(let x=0;x<512;x+=128){g.beginPath();g.moveTo(x,130);g.lineTo(x+60,0);g.lineTo(x+91,0);g.lineTo(x+31,130);g.fill()}
  g.restore()
 }
 g.restore()
}
function shop33(m,x,z,d,w,i){
 const u=i%2*512,v=1776+132*(i>>1),a=z+d*w/2,b=z-d*w/2;
 m.q([x,.32,a],[x,.32,b],[x,2.99,b],[x,2.99,a],0xffffff,9,[(u+3)/2048,(v+129)/2048,(u+509)/2048,(v+3)/2048])
}
function avenue33(m,d,block){
 if(block===0&&d>0)return;
 for(let i=0;i<5;i++){
  const z=11+i*24+3*sin(i+block+d),x=d*12.94,h=5.6+sin(z)*.86;
  if(block===4&&i===2)continue;
  m.box(x,.53,z,1.65,.51,2.54,0x494655);
  m.box(x,.82,z,1.55,.12,2.39,0x344538);
  for(let j=0;j<3;j++){
   let a=j*PI/3,dx=cos(a)*h*.52,dz=sin(a)*h*.52;
   m.q([x-dx,.8,z-dz],[x+dx,.8,z+dz],[x+dx,h+.8,z+dz],[x-dx,h+.8,z-dz],0xffffff,(block+i)%3===0?28:19,[0,1,1,0])
  }
  for(let s of [-1,1])m.box(x+d*.8,.6,z+s*.78,.05,.12,.35,0xffdfa1,6)
 }
}
function station33(m){
 const z=62;
 for(let d of [-1,1]){
  m.box(d*12.8,3.85,z,1.05,7.7,4,0x555a70);
  beam(m,[d*12.8,4,z],[d*9.6,7.4,z],.65,1.4,0x636679);
 }
 m.box(0,7.67,z,31,.74,5,0x30384d);
 m.box(0,9.23,z,31,2.4,4.7,0x22324b);
 for(let j=-10;j<=10;j++){
  let x=j*1.43;
  m.box(x,9.35,z-2.39,1.32,1.71,.12,j%4?0x839fbc:0xffce93,6);
  m.box(x,9.88,z-2.48,1.33,.065,.04,0xffefbb,6);
  m.box(x,8.65,z-2.48,1.33,.38,.04,0x40465a)
 }
 for(let y of [7.64,10.57])m.box(0,y,z-2.54,31,.114,.12,0x67dcff,27);
 for(let x of [-8,-4,0,4,8])m.box(x,7.24,z,2.7,.06,.32,0xffe9b5,6)
}
