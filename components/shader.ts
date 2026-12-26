export const vert = `varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`;

export const frag = `
precision highp float;
varying vec2 v;
uniform float t, aspect, burst, charge, tilt, incl, warm, dim, intro, ringR, energy, gap;

float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+1.),f.x), f.y);
}
mat2 rot(float a){ return mat2(cos(a),-sin(a),sin(a),cos(a)); }

// gas pattern orbiting at Kepler speed
float gas(float rad, float ang){
  float om=sqrt(.5/(rad*rad*rad))*7.;
  float sum=0.;
  for(int i=0;i<2;i++){
    float ph=fract(t/14.+float(i)*.5);
    float a=ang-om*ph*14.;
    float n=noise(vec2(rad*4.5,0.)+vec2(cos(a),sin(a))*2.5+float(i)*17.);
    sum+=n*(1.-abs(2.*ph-1.));
  }
  return sum;
}

void main(){
  vec2 n=(v-.5)*2., p=n*vec2(aspect,1.);
  float c=charge;

  // ---- light bending (Schwarzschild radius = 1) ----
  vec3 pos=vec3(rot(tilt)*p*5.05, -20.);
  vec3 vel=vec3(0.,0.,1.);
  pos.yz=rot(incl)*pos.yz;
  vel.yz=rot(incl)*vel.yz;

  vec3 L=cross(pos,vel);
  float h2=dot(L,L);
  vec3 col=vec3(0.);
  float trans=1., minR=100.;
  bool captured=false;
  float outer=9.+c*2.;

  for(int i=0;i<150;i++){
    float r=length(pos);
    minR=min(minR,r);
    if(r<1.){ captured=true; break; }
    if(r>24. && dot(pos,vel)>0.) break;
    float ds=clamp(.11*(r-.8),.04,1.6);
    vec3 prev=pos;
    vel+=-1.5*h2*pos/pow(r,5.)*ds;
    pos+=vel*ds;

    if(prev.y*pos.y<0.){
      vec3 hit=mix(prev,pos,prev.y/(prev.y-pos.y));
      float rad=length(hit.xz);
      if(rad>1.7 && rad<outer){
        float beta=sqrt(.5/(rad-1.));
        vec3 tang=normalize(vec3(-hit.z,0.,hit.x));
        float mu=dot(tang,-normalize(vel));
        float dop=sqrt(1.-beta*beta)/(1.-beta*mu);
        float g=dop*sqrt(1.-1./rad);
        float fall=pow(1.9/rad,2.1)*smoothstep(1.7,2.2,rad)*smoothstep(outer,outer*.6,rad);
        float tex=.35+1.3*gas(rad,atan(hit.z,hit.x));
        vec3 cool=mix(vec3(1.,.74,.52),vec3(.42,.66,1.),smoothstep(2.6,6.5,rad));
        vec3 hot=mix(vec3(1.,.62,.4),vec3(1.,.2,.1),smoothstep(2.6,6.5,rad));
        vec3 tint=mix(cool,hot,warm);
        tint=mix(tint,vec3(.92,.95,1.),clamp((g-1.)*.9+c*.5,0.,1.));
        float I=fall*tex*pow(g,3.)*(3.2+c*9.);
        col+=trans*tint*I;
        trans*=1.-clamp(fall*1.6,0.,.85);
      }
    }
  }

  // stars behind the hole
  if(!captured){
    vec3 d=normalize(vel);
    if(d.z>.2){
      vec2 sky=(pos.xy+d.xy*(20.-pos.z)/d.z)*2.2;
      float s=hash(floor(sky));
      col+=trans*step(.965,s)*smoothstep(.2,0.,length(fract(sky)-.5))*(.35+.25*sin(t*1.5+s*90.));
    }
  }

  // photon ring
  vec3 ringCol=mix(vec3(.85,.9,1.),vec3(1.,.55,.4),warm);
  if(!captured) col+=ringCol*exp(-abs(minR-1.5)*11.)*(.9+c*1.5);

  vec2 q=rot(tilt)*p;

  // opening flash
  float f=burst*burst;
  col+=mix(vec3(1.,.6,.3),vec3(.35,.6,1.),smoothstep(-.6,.6,q.x))*exp(-abs(q.y)*2.)*f*2.5;

  // ---- glass globe: sphere normal, Snell refraction, Fresnel ----
  float R0=.515;
  float k=length(p)/R0;
  float ang=atan(p.y,p.x);
  vec3 glassTint=mix(vec3(.62,.76,1.),vec3(1.,.5,.36),warm);

  if(k<1.){
    vec3 N=vec3(p/R0, sqrt(1.-k*k));
    vec3 I=vec3(0.,0.,-1.);
    float F=.04+.96*pow(1.-N.z,5.);
    vec3 refr=vec3(0.);
    for(int i=0;i<3;i++){
      vec3 T=refract(I,N,1./(1.44+float(i)*.06));
      vec2 uv=q+rot(tilt)*T.xy*.5;
      refr[i]=exp(-abs(uv.y)*24.)*smoothstep(1.7,.25,abs(uv.x))*smoothstep(.1,.45,abs(uv.x));
    }
    vec3 Rf=reflect(I,N);
    vec2 w=Rf.xy-vec2(-.55,.6);
    float window=exp(-dot(w,w)*9.);
    float spec=pow(max(dot(N,normalize(vec3(-.45,.55,.7))),0.),120.);
    col+=refr*glassTint*(1.-F)*.9;
    col+=glassTint*F*(.35+window)+vec3(spec*.55+window*.05);
  }
  vec3 rim=exp(-abs(vec3(k-1.012,k-1.,k-.988))*80.);
  col+=rim*mix(vec3(1.),glassTint,.3)*(.55+.35*smoothstep(.1,-.7,p.y/R0));
  col+=glassTint*exp(-abs(k-1.)*7.)*.09;

  // ---- held: bloom ----
  float hold=smoothstep(0.,1.,c);
  float d0=length(p);
  vec2 bp=(p-vec2(0.,-.3*hold))/vec2(1.28,.98);
  vec2 dir=normalize(bp+1e-4);
  float wob=(noise(dir*3.+t*1.4)-.5)*.22*smoothstep(-.2,.8,dir.x);
  float be=length(bp)+wob;
  float big=smoothstep(.2+.85*hold,.45*hold,be)*hold;
  col+=mix(vec3(.25,.35,.8),vec3(.8,.3,.25),warm)*exp(-max(be-.7,0.)*3.5)*hold*hold*.35;
  col=mix(col,mix(vec3(1.,1.3,2.4),vec3(5.),smoothstep(1.,.65,be)),big);

  // ---- liquid ring: surface-tension modes, w = sqrt(n(n^2-1)) ----
  float a2=.06*energy, a3=.032*energy, a4=.016*energy;
  float shape=a2*cos(2.*ang-3.9*t)+a3*cos(3.*ang+7.8*t)+a4*cos(4.*ang-12.4*t);
  float rr=ringR*(1.+shape)*sqrt(1.-.5*(a2*a2+a3*a3+a4*a4));

  float cr=rr*.63;
  float core=smoothstep(cr+.02,cr-.02,d0)*hold;
  float fan=pow(.5+.5*cos(ang-1.9-t*1.2),8.)*smoothstep(.02,cr,d0);
  col=mix(col,vec3(.05,.045,.06)+vec3(.5,.65,1.1)*fan,core);

  // main ring shaded like a glass tube
  float x=(d0-rr)/.042;
  float tube=smoothstep(1.15,.85,abs(x))*hold;
  float nz=sqrt(max(1.-x*x,0.));
  float edgeF=.04+.96*pow(1.-nz,3.);
  float shine=pow(max(dot(normalize(vec3(p/(d0+1e-4)*x,nz)),normalize(vec3(-.45,.55,.7))),0.),30.);
  col=mix(col,vec3(4.2,1.45,1.35),tube*(.3+.6*edgeF));
  col+=vec3(2.5)*shine*tube;

  // echo rings spaced by the golden ratio
  float outer1=exp(-abs(d0-rr*(1.+gap))*110.);
  float outer2=exp(-abs(d0-rr*(1.+gap*2.618))*90.);
  float inner1=exp(-abs(d0-rr*(1.-gap*.618))*130.);
  col=mix(col,vec3(3.6,1.5,1.4),clamp(outer1*.45+outer2*.2+inner1*.35,0.,1.)*hold);

  col*=1.-dim*.92;
  col=1.-exp(-col*1.25);

  // grainy soft edge
  vec2 b=abs(p)-vec2(2.42,.84)+.34;
  float edge=length(max(b,0.))+min(max(b.x,b.y),0.)-.34;
  float alpha=smoothstep(.17,-.19,edge+(noise(p*4.)-.5)*.025);
  alpha=clamp(alpha+(hash(gl_FragCoord.xy)-.5)*.64*alpha*alpha*(1.-alpha),0.,1.);
  gl_FragColor=vec4(col+(hash(gl_FragCoord.xy+t)-.5)*.012, alpha*intro);
}`;