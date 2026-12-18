'use strict';
let inStudio=false,zoomLevel=1,garageLift=0;
const showroom=program(`
out vec2 st;
void main(){st=vec2(gl_VertexID<<1&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(st,0.,1.);}`,cameraGL+`
in vec2 st;out vec4 frag;
uniform vec3 base;uniform sampler2D floorImage;uniform float gloss;
void main(){
 vec3 v=normalize(cam*vec3(st/lens,1.)),e=eye-base;
 float t=-e.y/min(-.0001,v.y);
 vec3 f=e+v*t;
 float rad=length(f.xz),phi=atan(v.x,v.z);
 float y=v.y+e.y/21.;
 vec3 col=mix(vec3(.063,.084,.142),vec3(.338,.423,.57),exp(-abs(y)*4.8));
 col+=.045*sin(phi*3.6+1.);
 float panel=fract(phi*12.);
 float seam=abs(fract(phi*8.)-.5);
 col*=vec3(.58,.6,.65);
 float strip=abs(fract(phi*6.+.25)-.5);
 float card=smoothstep(.08,.11,y)*(1.-smoothstep(.28,.31,y));
 col+=vec3(.72,.82,.98)*card*(1.-smoothstep(.036,.039,strip));
 col+=vec3(.29,.35,.51)*card*exp(-strip*12.);
 col+=vec3(.9,.93,1.)*(1.-smoothstep(.005,.012,abs(y-.19)))*smoothstep(.05,.1,seam);
 col+=vec3(.8,.21,.05)*exp(-seam*82.)*smoothstep(.01,.06,y);
 col+=vec3(.24,.32,.41)*exp(-abs(y-.19)*20.);
 col*=.87+.13*smoothstep(.0,.035,panel);
 col+=vec3(.2,.32,.46)*exp(-abs(y-.018)*50.);
 col+=vec3(.36,.58,.78)*(1.-smoothstep(.001,.005,abs(y-.015)));
 col+=vec3(.97,.65,.44)*exp(-abs(y-.035)*90.)*smoothstep(.8,.996,cos(phi*7.));
 col+=vec3(.11,.13,.17)*smoothstep(.985,.998,cos(phi*15.))*exp(-abs(y-.09)*10.);
 vec3 ground=vec3(.098,.127,.181)+vec3(.115,.149,.195)*smoothstep(3.,18.,rad);
 ground+=vec3(.077,.091,.108)*exp(-rad*.4);
 ground+=vec3(.16,.18,.24)*exp(-abs(rad-3.08)*7.);
 ground+=vec3(.33,.56,.72)*(1.-smoothstep(.005,.01+fwidth(rad),abs(rad-3.08)));
 ground+=.13*(1.-smoothstep(.0,.015+fwidth(rad),abs(rad-3.22)));
 float arc=abs(rad-3.21);
 float bands=smoothstep(.46,.49,abs(fract(atan(f.z,f.x)*9.5493)-.5));
 ground+=vec3(.98,.34,.12)*exp(-arc*18.)*(.32+bands);
 ground+=vec3(.84,.32,.09)*exp(-abs(f.x-3.9)*7.)*exp(-abs(f.z)*.15);
 col+=vec3(.09,.22,.22)*exp(-abs(y-.055)*15.)*smoothstep(.84,.94,cos(6.*phi));
 ground+=.005*(fract(sin(dot(f.xz,vec2(97.3,45.7)))*424.73)-.5);
 if(gloss>.5&&rad<4.){
 vec2 u=st*.5+.5;
 vec3 refl=texture(floorImage,u).rgb*.50;
 refl+=.25*texture(floorImage,u+vec2(.0015,.003)).rgb+.25*texture(floorImage,u-vec2(.0015,.003)).rgb;
 ground=mix(ground,refl,.46*(1.-smoothstep(2.2,3.9,rad)));
 }
 col=mix(col,ground,1.-smoothstep(15.,22.,rad));frag=vec4(col,1.);
}`);
function studioScene(dusk,base){
 gl.disable(gl.DEPTH_TEST);setup(showroom,dusk);
 gl.uniform1i(showroom.u.floorImage,6);gl.uniform3fv(showroom.u.base,base);gl.uniform1f(showroom.u.gloss,cfg.quality&&!perfManager.compact?1:0);
 gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.DEPTH_TEST);setup(main,dusk)
}
