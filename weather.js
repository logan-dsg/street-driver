'use strict';
// Weather samples use the absolute route distance and race time, including replays.
const skyTypes=['По региону','Сухо','После дождя','Дождь','Туман','Снег','Пыль','Ливень'];
const forecasts=['Дождь','Снег','Пыль','Ливень','Морось'];
let wx={rain:0,snow:0,dust:0,fog:0,wet:0,gust:0,cover:0};
function atmosphere(p,t){
 let rain=0,snow=0,dust=0,fog=0,water=0,cover=0;
 let metres=p.s+distanceBase;
 let gust=.53+.28*sin(.47*t+.8)+.15*sin(t*.82)+.04*sin(1.7*t);
 let level=landscape()?cfg.highWeather:cfg.weather+1;
 if(isJourney()){
  const front=ease((metres-1450)/1650),cold=ease((metres-4510)/1700),clear=ease((metres-8870)/1300);
  rain=.85*front*(1-cold);snow=.87*cold*(1-clear);water=rain+.13*snow;
  fog=.07+.31*front*(1-clear)+.19*snow
 }else{
 if(!level&&landscape()&&extraTour58()){
  [rain,snow,dust,fog,water]=tourWeather58(metres,t,gust);
 }else if(!level){
  let [city,alps,sand,forest,sea]=zoneMix(metres);
  rain=city*(.34+.29*gust)+forest*(.8+.2*gust)+sea*(.115+.2*gust);
  let valley=weight82(metres);
  snow=alps*(1-valley)*(.66+.34*gust);
  rain+=valley*.24*gust;
  dust=sand*(.47+.53*gust);
  fog=.22*city+.29*alps+.12*sand+.45*forest+.51*sea;
  water=valley*.24+city*.89+alps*.075+forest+sea*.67
 }else{
  if(level===2)water=.83;
  if(level===3){water=1;rain=.68;fog=.29}
  if(level===4)fog=1;
  if(level===5){snow=.9;fog=.31;water=.075}
  if(level===6){dust=.59+.41*gust;fog=.11}
  if(level===7){water=1;rain=1;fog=.5}
 }
 if(landscape()&&cfg.front63&&!level){
 let wave=.5+.5*sin(metres*.0023+t*.033),band=ease((wave-.63)/.37);
 rain*=.73+.27*wave;snow*=.85+.15*wave;dust*=.83+.17*wave;fog=min(1,fog+.27*band);water*=.84+.16*wave
 }
 if(!level&&landscape()&&cfg.front63&&!extraTour58()){
  const storm=ease((sin(.026*t+.00072*metres)-.24)/.7);
  rain=max(rain*.76,storm*(1-snow)*(1-dust)*.82);
  water=max(rain,water*(.3+.58*storm));fog=min(1,fog+storm*.18)
 }
 }
 cover=shelter67(p.s);
 let outside=1-cover;
 rain*=outside;snow*=outside;dust*=outside;fog*=1-.76*cover;water*=1-.64*cover
 return {rain,snow,dust,fog,wet:water,gust,cover}
}
function sampleWeather(p,dt=0){
 wx=atmosphere(p,duo?.live?duo.clock:time);if(landscape()&&!duo&&cfg.highWeather===0){
  const target=wx.wet,prev=p.waterFilm??target;
  wx.wet=p.waterFilm=damp(prev,target,wx.cover>.2?2.6:target>prev?.27:.065,dt)
 }
 wet=wx.wet
}
// Each layer is a periodic volume in world space. Width is clamped in pixels.
// Recentring the road by 1200 m leaves every layer in phase.
const precipitation=program(cameraGL+`
uniform float phase,span,grade,kind,baseY,wind;
uniform vec3 velocity;
uniform vec2 resolution;
out vec2 coords;out vec4 rgba;
float hash(float n){
 uint h=uint(n)*1664525u+1013904223u;
 h^=h>>16;h*=2246822519u;h^=h>>13;
 return float(h&16777215u)/16777216.;
}
void main(){
 float id=float(gl_VertexID/6)+span*133.+kind*417.;
 int v=gl_VertexID%6;
 vec2 offset=vec2(v==0||v==3||v==5?-1.:1.,v==0||v==1||v==3?-1.:1.);
 coords=offset;
 vec3 rnd=vec3(hash(id),hash(id+11711.),hash(id+22721.));
 bool flake=kind>.5;
 float fall=flake?1.55+1.66*rnd.z:12.+8.*rnd.z;
 float height=span*.42;
 vec3 speed=vec3((flake?2.1:3.5)+.8*rnd.x,-fall,1.3);
 vec3 at=rnd*vec3(span,height,span)+phase*speed;
 at.x+=wind*(flake?1.15:.62);
 if(flake)at.xz+=vec2(sin(phase*1.55+id),cos(phase*.9+id))*.37;
 vec2 r=mod(at.xz-eye.xz+span*.5,span)-span*.5;
 float h=mod(at.y,height);
 vec3 pos=vec3(r.x,h+baseY-eye.y,r.y);
 vec3 q=pos*cam;
 gl_Position=vec4(2.,2.,2.,1.);
 rgba=vec4(0.);
 if(q.z<.65||length(r)>span*.5)return;
 vec3 vel=(speed-velocity)*cam;
 vec2 flow=(vel.xy-vel.z*q.xy/q.z)*lens*resolution*.5/q.z;
 float blur=length(flow);
 vec2 along=blur>.01?flow/blur:vec2(0.,-1.);
 float rad=clamp((flake?.023:.006)*resolution.y/q.z,flake?1.37:.91,flake?4.6:1.55);
 float len=flake?rad+min(3.,blur*.00059):clamp(blur*(.003+.004*rnd.y),1.55,resolution.y*.049);
 vec2 shift=(along*offset.y*len+vec2(-along.y,along.x)*offset.x*rad)*2./resolution;
 gl_Position=vec4(q.xy*lens+shift*q.z,1.0002*q.z-.24002,q.z);
 float fade=smoothstep(.7,2.9,q.z)*(1.-smoothstep(.35,.50,length(r)/span))*smoothstep(0.,.25,h)*(1.-smoothstep(.78,1.,h/height));
 float lamp=pow(.5+.5*cos((eye.z+r.y)*.261799),4.)*smoothstep(2.,6.,abs(eye.x+r.x));
 float alpha=fade*(flake?.97:.61)*(.58+.42*rnd.x)*min(1.,grade*2.);
 float beam=1.-smoothstep(1.5,5.,abs(q.x)-q.z*.18);alpha*=1.+.33*lamp+.27*beam;
 rgba=vec4(mix(vec3(.72,.835,1.),vec3(1.,.85,.62),lamp*.73)*(1.-.16*dusk),alpha);
}`,`
in vec4 rgba;in vec2 coords;uniform float kind;out vec4 frag;
void main(){
 float a=kind>.5?1.-smoothstep(.19,1.,length(coords)):(1.-smoothstep(.05,1.,abs(coords.x)))*(.36+.64*smoothstep(-1.,.7,coords.y));
 frag=vec4(rgba.rgb,a*rgba.a);
}`);
function weatherVolume(dusk){
 if(inStudio||wx.rain+wx.snow<.01)return;
 const u=precipitation.u;
 setup(precipitation,dusk);
 gl.bindVertexArray(null);gl.enable(gl.DEPTH_TEST);gl.depthMask(false);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl.uniform1f(u.phase,clock);gl.uniform1f(u.wind,sin(clock*.95)+.56*sin(clock*1.9));
 gl.uniform1f(u.baseY,driverPos[1]);gl.uniform2f(u.resolution,view.width,view.height);
 let v=state==='play'||state==='replay'?player.v:0,a=angle(player.s)+player.yaw;
 gl.uniform3f(u.velocity,v*sin(a),0,v*cos(a));
 for(let k=0;k<2;k++){
  let f=k?wx.snow:wx.rain;if(f<.01)continue;
  gl.uniform1f(u.kind,k);gl.uniform1f(u.grade,f);
  for(let i=0;i<((perfManager.level>=3)?2:cfg.quality?3:2);i++){
   gl.uniform1f(u.span,[20,48,100][i]);
   let amount=(perfManager.compact?160:perfManager.level>=6?520:perfManager.level>=3?940:[1250,2130,3110,3990][cfg.quality])*(k?.62:1)*[.84,1,.82][i]*f;
   gl.drawArrays(gl.TRIANGLES,0,6*Math.ceil(amount))
  }
 }
 gl.disable(gl.BLEND);gl.depthMask(true);gl.useProgram(main.p)
}
function lowWeather(){
 if(inStudio||!landscape())return;
 let a=wx.dust,b=wx.snow,sea=climateMix()[3]*wx.fog*(1-wx.cover);
 if(max(a,b,sea)<.03)return;
 let surface=a>.04?0xe6a969:b>.03?0xd9eafa:0xc7e6f3;
 let power=a*.32+b*.115+sea*.16;
 for(let i=0;i<10+cfg.quality*5;i++){
  let z=wrap(i*21.397-player.s-distanceBase,165)-30;
  if(abs(z)<6)continue;
  let x=wrap(clock*(4.2+wx.gust*2.7)+i*13.72,52)-26;
  let p=road(z+player.s,x,.52+.66*sin(i*7.86+clock*.58));
  fx.sprite(p,9+5*sin(i*18),1.2+a*3.8,surface,power*(1-abs(x)/26)*min(1,abs(z)/22),17)
 }
}
