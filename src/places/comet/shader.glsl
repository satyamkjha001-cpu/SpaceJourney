// uA.x: 0 a burning rock, 1 a comet of ice. uA.y how hot, uA.z how broken
const vec3 V=vec3(.79,.56,-.25);
void setup(){fan(0,9);}
float ball(vec3 p,float s){float d=length(p)-1.;for(int i=0;i<8;i++){vec3 k=D[i];if(k.z>.45&&abs(k.x)<.65)continue;float r=.14+.14*fract(float(i)*.618+s);d=smax(d,-(length(p-k*1.05)-r),.09);}return d+.05*nz(p*1.6+s);}
vec3 hold(vec3 p){return ry(rz(squash(p,uC.x),.10*sin(uT*1.3)+uC.z),.25*sin(uT*.7)-.18);}
vec2 map(vec3 p){float far=length(p)-1.;vec2 r=vec2(far>.4?far-.18:ball(hold(p),0.)*.9,1);for(int i=0;i<4;i++){float f=float(i);vec3 c=V*(1.2+f*1.05)*uA.z*1.3+(h33(vec3(f,3.,1.))-.5)*vec3(1.6,2.6,1.4)*uA.z;float s=.20+.10*fract(f*.7);if(uA.z>.02)r=U(r,vec2(length(p-c)-s+.04*nz((p-c)*6.),1.5));}
 float x=dot(p,V),L=3.1+1.6*uA.y+1.5*uC.y,q=length(p-V*x);float bb=max(q-1.75,max(-x-.1,x-L-.1));if(uA.y<=.02)return r;if(bb>.3)return U(r,vec2(bb,2));float u=clamp(x/L,0.,1.);float w=1.13*pow(1.-u,.72)*(1.+.0*x);float n=nz(p*1.15-V*uT*2.6)*.55+nz(p*2.-V*uT*4.)*.10;float d=max(q-w-n*smoothstep(-.3,1.4,x),-x+.12);d=smax(d,x-L,.3);if(uA.y>.02)r=U(r,vec2(d*.55+(1.-uA.y)*.8,2));
 return r;}
void paint(float id,vec3 p,vec3 n,vec3 rd,inout vec3 al,inout vec3 em,inout float gl){float ice=uA.x;if(id<1.2){vec3 q=hold(p);al=mix(mix(vec3(.42,.27,.36),vec3(.58,.38,.44),smoothstep(-.2,.3,fbm(q*2.,3))),mix(vec3(.55,.80,1.),vec3(.85,.95,1.),smoothstep(-.2,.3,fbm(q*2.,3))),ice);if(q.z>0.)face(al,q.xy*1.1,uB.x,vec3(.05,.02,.06));em=mix(vec3(1.4,.42,.08),vec3(.2,.6,1.3),ice)*pow(max(-dot(n,V),0.),2.)*uA.y*.55;}
 else if(id<1.8){al=mix(vec3(.55,.34,.40),vec3(.8,.92,1.),ice);em=mix(vec3(1.2,.34,.06),vec3(.1,.3,.6),ice)*.5*uA.y;}
 else{float x=dot(p,V),f=max(dot(n,-rd),0.),k=clamp(.50+f*.42-x*.13+.55*nz(p*1.0-V*uT*2.6),0.,1.);al=vec3(0);gl=0.;em=mix(mix(vec3(1.05,.13,.06),mix(vec3(1.5,.42,.05),vec3(1.9,1.25,.35),smoothstep(.55,.95,k)),smoothstep(.10,.55,k)),mix(vec3(.16,.22,.95),mix(vec3(.18,.62,1.4),vec3(1.1,1.5,1.7),smoothstep(.55,.95,k)),smoothstep(.10,.55,k)),ice)*.95;}}
vec3 back(vec3 rd,vec2 uv){vec3 c=night(rd,mix(vec3(.14,.05,.06),vec3(.02,.08,.17),uA.x))+meteors(uv,uT*1.3,7,21.)*1.3;return c+mix(vec3(1.2,.40,.10),vec3(.15,.45,1.),uA.x)*uA.y*.05/(dot(uv,uv)+.22);}
vec3 over(vec3 ro,vec3 rd,float t,vec2 uv){return sparks((ro+rd*(-ro.z/rd.z)).xy,uC.w,1.1);}
