// Ember: a small scared rock that falls, burns, cracks open and turns out to be a star.
// uA: heat, eyes, how far it has cracked, fear. uB: where it is, its roll, how high the clouds below have come. uC: tapped
const vec3 V=vec3(.79,.56,-.25);
int cnt=0;
void setup(){fan(0,9);float k=uA.z;if(k>.02&&k<.98)for(int i=0;i<9;i++){if(D[i].z>.2&&length(D[i].xy)<.80)continue;float f=float(i),s=(.40+.10*fract(f*.7))*(1.-k*.92);vec3 c=D[i]*(.80+2.9*k)+V*2.2*k*k,w=c+vec3(uB.xy,0.)-uRo;if(length(cross(w,gR))<s*1.7+.05){M4[cnt]=vec4(c,s);D[20+cnt]=vec3(f);cnt++;}}}
vec3 own(vec3 p){return ry(rz(squash(p-vec3(uB.xy,0.),uC.x),uB.z+uC.z),.25*sin(uT*.7)-.18);}
float ball(vec3 p){float d=length(p)-1.;for(int i=0;i<8;i++){vec3 k=D[i];if(k.z>.45&&abs(k.x)<.65)continue;float r=.14+.14*fract(float(i)*.618);d=smax(d,-(length(p-k*1.05)-r),.09);}return d+.05*nz(p*1.6);}
vec2 map(vec3 w){vec3 p=w-vec3(uB.xy,0.);float far=length(p)-1.75,k=uA.z,m=smoothstep(.12,.55,k);vec2 r=vec2(far,1);
 if(far<.3){vec3 q=own(w);float a=m<1.?ball(q):0.,b=m>0.?smin(star(q,1.62),ell(q,vec3(.74,.70,.46)),.22):0.;r=vec2(mix(a,b,m)*mix(.9,.75,m),1);}
 for(int i=0;i<cnt;i++){float f=D[20+i].x,s=M4[i].w;vec3 q=p-M4[i].xyz;float d=length(q)-s*1.6;if(d>.3){r=U(r,vec2(d,1.5));continue;}r=U(r,vec2(box(rz(ry(q,f+k*7.),f*2.+k*5.),vec3(s,s*.75,s*.55),s*.32),1.5));}
 if(uA.x>.02){p.z+=.25+.55*m;float x=dot(p,V),L=(1.2+3.6*uA.x)*(1.-.25*m)+1.2*uC.y,q=length(p-V*x),bb=max(q-1.8,max(-x-.1,x-L-.1));if(bb>.3)return U(r,vec2(bb,2));
  float u=clamp(x/L,0.,1.),W=mix(1.13,.80,m)*pow(1.-u,.72)*(.70+.30*uA.x),n=nz(p*1.15-V*uT*3.1)*.60*(1.+.5*u)+nz(p*2.1-V*uT*5.)*.14;float d=max(q-W-n*smoothstep(-.3,1.4,x),-x+.22+.25*m);d=smax(d,x-L,.3);r=U(r,vec2(d*.52+(1.-min(1.,uA.x*3.))*.5,2));}
 return r;}
void mood(inout vec3 al,inout vec3 em,vec2 q,float o,float f){vec3 ink=vec3(.06,.02,.06);if(f<.5){face(al,q,o,ink);return;}
 vec2 e=vec2(abs(q.x)-.30,q.y-.09);float l=length(e/vec2(.135,.165*max(o,.08)));al=mix(al,vec3(1.5),smoothstep(1.06,.94,l));al=mix(al,ink,smoothstep(1.1,.9,length((vec2(q.x-(q.x>0.?.30:-.30)+.03,q.y-.07))/vec2(.052,.066)))*step(l,1.));
 al=mix(al,ink,smoothstep(.028,.016,abs(q.y-.345+.38*(abs(q.x)-.30)))*step(abs(abs(q.x)-.30),.12));float m=length((q-vec2(0.,-.23))/vec2(.085,.105+.02*sin(uT*17.)));al=mix(al,ink,smoothstep(1.08,.94,m));al=mix(al,vec3(.8,.2,.2),smoothstep(.75,.55,length((q-vec2(0.,-.27))/vec2(.085,.09))));}
void paint(float id,vec3 p,vec3 n,vec3 rd,inout vec3 al,inout vec3 em,inout float gl){float m=smoothstep(.12,.55,uA.z);
 if(id<1.2){vec3 q=own(p);vec3 rock=mix(vec3(.42,.27,.40),vec3(.60,.40,.50),smoothstep(-.2,.3,fbm(q*2.,3)));float v=abs(fbm(q*1.7+5.,3)),cr=smoothstep(.030+.05*uA.x,.004,v)*smoothstep(.15,.7,uA.x)*(q.z>.55&&length(q.xy)<.62?.15:1.);
  al=mix(rock,vec3(1.,.66,.14),m);em=mix(vec3(2.1,.62,.10)*cr*(.8+.2*sin(uT*9.+q.x*6.)),vec3(0),m);em+=vec3(1.4,.42,.08)*pow(max(dot(n,V),0.),2.)*uA.x*.5*(1.-m);if(q.z>0.)mood(al,em,q.xy*mix(1.1,1.42,m)+vec2(0.,.06*m),uA.y,uA.w);em+=al*(.42+.08*sin(uT*5.))*m;gl=mix(.3,.8,m);}
 else if(id<1.8){al=vec3(.50,.32,.44);em=vec3(1.7,.50,.08)*smoothstep(.35,-.5,dot(n,normalize(p-vec3(uB.xy,0.))))*1.2;}
 else{p-=vec3(uB.xy,0.);p.z+=.25+.55*m;float x=dot(p,V),f=max(dot(n,-rd),0.),k=clamp(.52+f*.42-x*.12+.62*nz(p*1.05-V*uT*3.1),0.,1.);al=vec3(0);gl=0.;em=mix(mix(vec3(1.05,.13,.06),mix(vec3(1.5,.42,.05),vec3(1.95,1.30,.40),smoothstep(.55,.95,k)),smoothstep(.10,.55,k)),mix(vec3(1.2,.30,.62),mix(vec3(1.6,.75,.20),vec3(2.1,1.7,.85),smoothstep(.5,.9,k)),smoothstep(.10,.5,k)),m);}}
// a sea of cloud coming up from below, lit by the fire
vec3 bank(vec3 c,vec2 uv,float base,vec2 lit,float warm){for(int L=0;L<3;L++){float l=float(L),G=.40-.05*l,x=uv.x+uT*.035*(l+1.)+l*3.7,y0=base-l*.085,best=-1.;vec3 col=c;
  if(uv.y<y0){best=0.;col=vec3(.17,.12,.33)*(1.-.18*l);}
  float i0=floor(x/G);for(int i=-1;i<=1;i++){float id=i0+float(i);vec3 h=h33(vec3(id,l,5.));vec2 q=vec2(x,uv.y)-vec2((id+.3+.4*h.x)*G,y0+.05*h.y-.02);float R=G*(.55+.22*h.z),r=length(q);if(r<R){float z=sqrt(R*R-r*r);if(z>best){best=z;vec3 n=vec3(q,z)/R;float d=smoothstep(-.35,1.,dot(n,vec3(.40,.75,.53)));vec2 t=lit-uv;col=mix(vec3(.12,.09,.27),vec3(.52,.36,.62),d)*(1.-.14*l)+vec3(1.3,.50,.18)*warm*max(dot(n,normalize(vec3(t,.35))),0.)*.16/(dot(t,t)+.22);}}}
  c=col;}return c;}
vec2 onScreen(vec3 q){vec3 f=normalize(uTa-uRo),s=normalize(cross(f,vec3(0,1,0))),v=q-uRo;return vec2(dot(v,s),dot(v,cross(s,f)))/dot(v,f)*uZoom;}
vec3 back(vec3 rd,vec2 uv){vec2 E=onScreen(vec3(uB.xy,0.)),g=uv-E;float m=smoothstep(.12,.55,uA.z),r=length(g);vec3 c=night(rd,mix(vec3(.06,.04,.14),vec3(.15,.05,.08),uA.x))+meteors(uv,uT*1.3,7,21.)*1.3;
 c+=mix(vec3(1.2,.40,.10),vec3(1.5,.85,.30),m)*uA.x*.05/(r*r+.20);
 if(m>0.){float a=atan(g.y,g.x);for(float k=0.;k<2.;k++){float w=abs(fract((a+uT*(.12-.2*k))*(7.+k*4.)/6.28318)-.5)*2.;c+=vec3(1.5,.85,.32)*smoothstep(.55,1.,w)*exp(-r*2.6)*.42*m;}}
 return bank(c,uv,uB.w,E,uA.x);}
vec3 over(vec3 ro,vec3 rd,float t,vec2 uv){vec2 A=normalize(vec2(.80,.58)),B=vec2(-A.y,A.x),q=vec2(dot(uv,A),dot(uv,B)),E=onScreen(vec3(uB.xy,0.));vec3 c=vec3(0);float m=smoothstep(.12,.55,uA.z);
 for(int L=0;L<3;L++){float l=float(L),n=9.+l*7.,row=floor(q.y*n);vec3 h=h33(vec3(row,l,8.));float x=q.x*(1.1+.3*l)-uT*(1.5+l*.5+h.y*.8)+h.x*9.,id=floor(x),f=x-id;vec3 k=h33(vec3(id,row,l+20.));if(k.x<.45)continue;float y=fract(q.y*n)-.5,len=.10+.32*k.y;
  float s=smoothstep(len,0.,f)*smoothstep(0.,.02,f)*smoothstep(.16,.02,abs(y));c+=mix(vec3(.45,.60,1.1)*.30,vec3(1.9,.75,.18),step(.62,k.z)*uA.x)*s*uA.x*(1.-.55*m);}
 for(int i=0;i<16;i++){float f=float(i),k=fract(uT*(.55+.25*fract(f*.37))+f*.618);vec2 p=E+A*(.10+1.05*k)+B*(sin(f*2.4+k*5.)*(.06+.17*k));c+=vec3(2.2,.95,.25)*smoothstep(.0085*(1.-k),.0,length(uv-p)-.0035*(1.-k))*uA.x;}
 vec3 v=vec3(uB.xy,0.)-ro;vec3 F=normalize(uTa-ro),S=normalize(cross(F,vec3(0,1,0))),h=rd*(dot(v,F)/dot(rd,F))-v;vec2 z=vec2(dot(h,S),dot(h,cross(S,F)));c+=sparks(z,uC.w,1.25)+sparks(z,uA.z<.99?uA.z:0.,1.7);float R=length(z);c+=vec3(1.5,.9,.4)*smoothstep(.10,.0,abs(R-uA.z*7.))*(1.-uA.z)*step(.01,uA.z)*.7;return c;}
