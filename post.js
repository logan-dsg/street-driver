'use strict';
// The high preset resolves the MSAA colour buffer for a small radial blur and highlight pass.
const grade=program(`
out vec2 uv;
void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`,`
in vec2 uv;uniform sampler2D scene,halos;uniform vec2 tone62;uniform float shimmer60;uniform vec2 rainLens;uniform float intensity;uniform float velocity;uniform float flare;uniform vec3 sceneGrade67,colourBalance;out vec4 frag;
void main(){
 vec2 delta=uv-.5;vec2 d=delta*vec2(1.45,.89);
 float weight=smoothstep(.32,.79,length(d));
 vec2 streak=delta*(max(0.,velocity)*.022+flare*.012)*weight;
 vec2 stepUV=3.8/vec2(textureSize(scene,0));
 // Subtle distant heat shimmer; avoid the distracting wavy-road look.
 vec2 warp=shimmer60>0.?vec2(.00058*sin(118.*uv.y+rainLens.y*3.2)*shimmer60*exp(-abs(uv.y-.56)*34.),0.):vec2(0.);
 vec3 a=texture(scene,uv+warp).rgb;
 if(velocity<-.5){
 vec3 b=texture(scene,uv-streak*.31-stepUV).rgb;
 vec3 c=texture(scene,uv-streak*.65+stepUV).rgb;
 vec3 e=texture(scene,uv-stepUV*vec2(1.,-1.)).rgb;
 vec3 f=texture(scene,uv+stepUV*vec2(1.,-1.)).rgb;
 if(velocity<-.5)a=mix(a,(b+c+e+f)*.25,smoothstep(.18,.64,length(d))*.88);

 }
 if(velocity+flare>0.&&weight>0.){
 vec3 smear=texture(scene,uv-streak*.33).rgb+texture(scene,uv-streak*.66).rgb+texture(scene,uv-streak).rgb;
 a=mix(a,smear/3.,weight*min(1.,velocity+flare)*.71);
 }
 if(intensity>0.){
 vec3 bloom=textureLod(halos,uv,1.1).rgb*.39+textureLod(halos,uv,2.3).rgb*.38+textureLod(halos,uv,3.65).rgb*.39;
 vec2 offset=vec2(2.5/float(textureSize(halos,0).x),0.);
 vec3 streakGlow=textureLod(halos,uv+offset,1.).rgb+textureLod(halos,uv-offset,1.).rgb;
 vec3 glow=intensity*(bloom+streakGlow*.105);
 a+=max(vec3(0.),1.-a)*glow/(1.+glow);
 }
 if(rainLens.x>.02&&weight>.09){
  vec2 grid=uv*vec2(39.,18.);
  float lane=fract(sin(floor(grid.x)*72.13)*431.7);
  grid.y+=rainLens.y*(.26+lane*.52);
  float n=fract(sin(dot(floor(grid),vec2(74.14,32.8)))*527.18);
  vec2 z=(fract(grid)-vec2(.29+.44*n,.55))*(4.9+3.*lane);
  z.y*=.8;
  float radius=length(z);
  if(radius<1.&&n>1.-.36*rainLens.x){
   vec3 bead=texture(scene,uv-z*vec2(.007,.016)).rgb;
   float glint=1.-smoothstep(.05,.42,length(z-vec2(.26,.47)));
   bead+=vec3(.73,.85,.94)*glint-.22*radius;
   a=mix(a,bead,weight*rainLens.x*.67*(1.-smoothstep(.77,1.,radius)));
  }
 }
 // Scene-linear channel balance interpolated across route transitions.
 a*=colourBalance;
 float luma30=dot(a,vec3(.2126,.7152,.0722));
 a=mix(vec3(luma30),a,sceneGrade67.z);
 // Split-tone colour grading: warm lit surfaces, cool shadow separation,
 // soft highlight roll-off rather than a flat orange/blue overlay.
 float shadow67=1.-smoothstep(.04,.48,luma30),high67=smoothstep(.34,.91,luma30);
 a+=vec3(.8,.17,-.65)*sceneGrade67.x*high67;
 a+=vec3(-.16,.08,.27)*sceneGrade67.y*shadow67;
 a=mix(a,smoothstep(vec3(0.),vec3(1.),a),sceneGrade67.y*.38);
 a+=vec3(.001,.009,.021)*(1.-smoothstep(.04,.39,luma30));
 a+=vec3(.019,.007,-.008)*smoothstep(.54,.94,luma30);
 a=(a-.39)*(1.046+sceneGrade67.y*.30)+.395;
 // Soft shoulder with a common RGB scale to preserve saturated signs.
 float peak=max(a.r,max(a.g,a.b));
 float hot=max(0.,peak-.79);
 a*=1.-hot*hot/((hot+.32)*max(peak,.001));
 a*=1.-.078*weight;
 a+=vec3(.0,.088,.15)*flare*weight;
 if(tone62.x==1.)a=mix(a,a*vec3(1.17,1.015,.915)+vec3(.022,.003,.0),.85);
 if(tone62.x==2.)a=a*vec3(.85,1.04,1.16)+vec3(.002,.004,.027);
 if(tone62.x==3.)a=vec3(dot(a,vec3(.28,.61,.11)));
 if(tone62.x==4.)a=mix(vec3(.15,.06,.16),a*vec3(1.25,1.05,1.28),smoothstep(.0,.9,length(a)));
 if(tone62.x>=5.){
  float y=clamp(dot(a,vec3(.2126,.7152,.0722)),0.,1.);
  float toe=1.-smoothstep(.0,.53,y),shoulder=smoothstep(.35,1.,y);
  if(tone62.x==5.)a=mix(vec3(y),a,.91)+vec3(-.014,.026,.045)*toe+vec3(.068,.022,-.043)*shoulder;
  else a=mix(vec3(y),a,.84)+vec3(.018,.023,.056)*toe+vec3(-.035,.026,.04)*shoulder;
  a+=.16*(smoothstep(vec3(0.),vec3(1.),a)-a);
 }
 frag=vec4(a*tone62.y,1.);
}`);
let sceneCopy=gl.createTexture(),sw=0,sh=0,disablePost=false;
gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,sceneCopy);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
for(let key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
// Same order as the 19 biome / city profiles in scenery.js.
const locationLight=[
 [1,1,1],[.96,1,1.048],[1.07,.99,.91],[.952,1.034,.986],[1.03,1.018,.992],
 [.936,.994,1.061],[.945,1,1.052],[1.048,1.006,.947],[1.037,1.008,.956],
 [1.045,1.012,.986],[1.01,1.008,.993],[.957,1.01,1.052],[1.036,.972,1.048],
 [.961,1.027,.991],[.957,1.012,1.045],[1.077,.978,.913],[.946,1.014,1.045],
 [1.052,1.026,.971],[.974,1.005,1.022]
];
function setLocationLight(u){
 if(inStudio||!landscape()){gl.uniform3f(u,1,1,1);return}
 const [a,b,t]=visualTransition31(player.s+distanceBase);
 const x=locationLight[a]||locationLight[0],y=locationLight[b]||x;
 gl.uniform3f(u,mix(x[0],y[0],t),mix(x[1],y[1],t),mix(x[2],y[2],t))
}
function finishFrame(v,boost){
 const photo=state==='photo',filter=photo?(photo65.grade??cfg.grade62):cfg.grade62;
 const exposure=(.7+cfg.exp62*.15)*(photo?Math.pow(2,photo65.ev*.25):1);
 const limited=perfManager.compact||cfg.quality<1;
 const photoCorrection=photo&&(photo65.ev!==0||photo65.grade!==null);
 if(disablePost||(limited&&!photoCorrection)||(!cfg.halo&&cfg.quality===1&&!filter&&exposure===1&&!photoCorrection))return;
 const first=sw!==view.width||sh!==view.height;
 gl.activeTexture(gl.TEXTURE5);
 if(sw!==view.width||sh!==view.height){
 sw=view.width;sh=view.height;
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,sw,sh,0,gl.RGB,gl.UNSIGNED_BYTE,null)
 }
 gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,0,0,sw,sh);
 if(first&&gl.getError()!==gl.NO_ERROR){disablePost=true;return}
 gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);if(cfg.halo&&!limited)bloomPass();
 gl.useProgram(grade.p);setLocationLight(grade.u.colourBalance);gl.uniform1i(grade.u.halos,cfg.halo&&!limited?9:5);gl.uniform1f(grade.u.intensity,(limited?0:cfg.halo)*(inStudio?.17:.39+.24*visualFrameAt31()[5]));
 gl.uniform3f(grade.u.sceneGrade67,sceneAmbience67[1],sceneAmbience67[2],inStudio?1.055:sceneAmbience67[3]);gl.uniform2f(grade.u.tone62,filter,exposure);gl.uniform1f(grade.u.shimmer60,wx.dust);gl.uniform2f(grade.u.rainLens,cfg.cam!==3&&cfg.quality>1&&!inStudio?wx.rain:0,clock);
 gl.uniform1i(grade.u.scene,5);gl.uniform1f(grade.u.velocity,state==='photo'&&focus80?-1:cfg.speed63&&v>0?clamp((v-29)/45+.21*(player.flow90||0),.18*(player.flow90||0),1):0);gl.uniform1f(grade.u.flare,boost&&cfg.speed63?1:0);
 gl.drawArrays(gl.TRIANGLES,0,3)
}
