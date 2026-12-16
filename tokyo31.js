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
 const a=side?0:w/2,b=side*w/2;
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
function tokyoTile31(m,k){
 const block=(k%7+7)%7;
 if(block===3)landmark31(m,-38,77);
 for(let d of [-1,1]){
  for(let j=0;j<4;j++){
   tower(m,d*(55+rnd()*22),15+j*30,21,23,24+rnd()*57,-5,true);m.at()
  }
  let open=block===2||block===3;
  if(open&&d<0)continue;
  let count=open?4:block===5?6:9;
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
   for(let l=-1;l<=1;l++)m.box(d*(x-.54),1.7,z+l*w*.29,.08,2.15,w*.26,l===0?0x593737:id%2?0xffbb70:0xa2d7ef,6);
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
