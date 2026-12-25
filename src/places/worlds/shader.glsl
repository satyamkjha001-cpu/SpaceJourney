// three small worlds in a row, each with a face and one line to act out. uA: where the voice is across, then how each is tipped. uB: how each is turned, who was tapped
// uC: how hard the ice world shivers, the storm world roars, the fire world whispers; how high the voice is
const vec3 C1=vec3(5.4,.15,-.5),C2=vec3(10.8,-.05,0.);
vec3 c2;vec3 joy;float ja;
void setup(){fan(0,9);fan(9,5);c2=C2+vec3(-.10,-.02,.45)*uC.z;float i=floor(uB.w/10.);ja=uB.w-i*10.;float j=i<.5?0.:smoothstep(0.,.15,ja)*(1.-smoothstep(1.9,2.4,ja));joy=j*vec3(abs(i-1.)<.5,abs(i-2.)<.5,abs(i-3.)<.5);}
vec3 sp(vec3 p,float a,float b){return ry(rx(p,b),a);}
float hop(float j){return j*.10*abs(sin(ja*7.));}
vec3 ice(vec3 p){p.y-=hop(joy.x);p.x+=.016*sin(uT*39.)*uC.x*(1.-joy.x);return sp(rz(p,.08+.05*sin(uT*1.1)),uB.x,uA.y);}
vec3 storm(vec3 p){p-=C1;p.y-=hop(joy.y);return sp(rz(squash(p,.05*sin(uT*13.)*uC.y),-.06+.04*sin(uT*.9)),uB.y,uA.z)/(1.+.07*uC.y);}
vec3 fire(vec3 p){p-=c2;p.y-=hop(joy.z);return sp(rz(p,.10*sin(uT*1.2)*(1.-uC.z)+.14*uC.z),uB.z,uA.w);}
float still(vec3 q){return q.z<0.?0.:smoothstep(1.12,.82,length((q.xy/length(q)-vec2(0.,-.03))/vec2(.66,.56)));}
vec2 map(vec3 p){vec2 r=vec2(30,0);
 vec3 q=p;float b=length(q)-1.8;if(b>.3)r=U(r,vec2(b,1));else{q=ice(p);float l=length(q),s=smoothstep(.02,.16,fbm(q*1.1+4.,3))*(1.-still(q));s=max(s,smoothstep(.62,.80,q.y/l+.06*sin(atan(q.z,q.x)*5.)));r=U(r,vec2(l-1.22-.07*s,1.));for(int i=0;i<9;i++){vec3 k=D[i];if(dot(q,k)<l*.6||(k.z>.4&&length(k.xy)<.80)||dot(k,normalize(vec3(.42,.86,.28)))>.8)continue;float z=.26+.12*fract(float(i)*.618);r=U(r,vec2(cap(q,k*1.24,k*(1.30+z),.115,.012),2));r=U(r,vec2(cap(q,k*(1.28+z*.5),k*(1.34+z),.085,.006),2.5));}
  vec3 g=normalize(vec3(.42,.86,.28));r=U(r,vec2(max(length(q-g*1.27)-.24,-(length(q-g*1.24-vec3(.10,.02,.22))-.11)),3));}
 q=p-C1;b=length(q)-2.45;if(b>.3)r=U(r,vec2(b,4));else{vec3 f=storm(p);r=U(r,vec2((length(f)-1.12)*.95,4));q=rx(rz(q,-.20),-.40);float R=length(q.xz),wv=.07*uC.y*sin(atan(q.z,q.x)*3.+uT*9.);float g=length(vec2(max(abs(R-1.86)-.30,0.),q.y-wv))-.045;g=max(g,-(length(vec2(abs(R-1.78),q.y-wv))-.055));r=U(r,vec2(g*.9,5));vec3 m=vec3(cos(uT*.5)*2.1,.35,sin(uT*.5)*2.1);r=U(r,vec2(length(q-m)-.15,6));
  if(f.y>.35){float c=9.;for(int i=0;i<7;i++){float a=float(i)*.898+uT*.35,h=.17+.07*fract(float(i)*.618);c=smin(c,length(f-vec3(cos(a)*.52,1.05+.05*sin(uT*2.+float(i)),sin(a)*.52))-h-.05*uC.y,.10);}c=smin(c,length(f-vec3(0,1.18,0))-.32,.12);r=U(r,vec2(c,6.6));}}
 q=p-c2;b=length(q)-1.95;if(b>.3)r=U(r,vec2(b,7));else{q=fire(p);float v=abs(fbm(q*1.5+2.,3));float d=length(q)-1.24+.055*smoothstep(.075,.02,v)*(1.-still(q));r=U(r,vec2(d*.9,7));for(int i=0;i<5;i++){vec3 k=D[9+i];if(k.z>.4&&length(k.xy)<.80)k=normalize(vec3(k.x,k.y,-k.z));float s=.8+.35*fract(float(i)*.618);float c=cap(q,k*1.12,k*(1.12+.46*s),.34*s,.13*s);c=smax(c,-(length(q-k*(1.17+.50*s))-.115*s),.03);r=U(r,vec2(c,8));r=U(r,vec2(length(q-k*(1.10+.43*s))-.11*s,9));}}
 return r;}
// the drawn part of a face. o: how open the eyes are, g: where they look, bw: brows (up cross, down worried), m: half the mouth's width and height, sm: smile, th: teeth
void look(inout vec3 al,vec2 q,float o,vec2 g,float bw,vec2 m,float sm,float th,float ck,vec3 ink,vec3 brow){vec2 e=vec2(abs(q.x)-.30,q.y-.09);float a=.02;
 if(o>.08){vec2 z=vec2(.135,.165*min(o,1.1));float cut=max(bw,0.)*.9,lid=smoothstep(-.012,.012,.13-.05*cut*2.-e.y+e.x*cut);float l=max(length(e/z),1.2*(1.-lid));al=mix(al,vec3(1.5),smoothstep(1.06,.95,l));vec2 c=q-vec2(q.x>0.?.30:-.30,.085)-g*vec2(.058,.062);al=mix(al,ink,smoothstep(1.1,.92,length(c/vec2(.062,.078)))*step(l,1.));al=mix(al,vec3(1.6),smoothstep(.026,.018,length(c-vec2(-.020,.030)))*step(l,1.));}
 else al=mix(al,ink,smoothstep(.026,.014,abs(length(e+vec2(0.,(o<0.?.08:-.06)))-.105))*step((o<0.?-1.:1.)*e.y,(o<0.?.02:.03)));
 vec2 p=vec2(abs(q.x)-.30,q.y-.335-.03*o);p.y-=bw*.34*p.x;p.x-=clamp(p.x,-.13,.13);if(abs(bw)>.03)al=mix(al,brow,smoothstep(.040,.026,length(p)));
 vec2 k=q-vec2(0.,-.29);if(m.y>.018){float w=mix(length(k/m),length(max(abs(k)-m*.55,0.)/(m*.45)),.55*step(.2,m.x));float in_=smoothstep(1.06,.94,w);vec3 c=mix(ink,vec3(.95,.26,.32),smoothstep(-.25,-.55,k.y/m.y)*(1.-th));if(th>0.){float zz=.020*abs(fract(k.x*9.)*2.-1.)-.010;c=mix(c,vec3(1.35,1.4,1.5),th*step(.010,abs(k.y-zz+.012*sin(uT*47.))));}al=mix(al,c,in_);al=mix(al,ink,smoothstep(.13,.03,abs(w-1.))*th);}
 else al=mix(al,ink,smoothstep(.026,.014,abs(k.y+.03-sm*(k.x*k.x*3.2)))*step(abs(k.x),m.x));
 al=mix(al,vec3(1.,.36,.42),ck*smoothstep(.13,.03,length(vec2(abs(q.x)-.54,(q.y+.10)*1.15))));}
vec2 gaze(vec3 c,vec2 other){vec2 d=vec2(uA.x,uC.w)-c.xy;float l=length(d);return mix(other,d/max(l,.6),smoothstep(4.6,3.8,l));}
float blink(float i){return step(.045,fract(uT*.27+i*.37));}
void paint(float id,vec3 p,vec3 n,vec3 rd,inout vec3 al,inout vec3 em,inout float gl){
 if(id<1.5){vec3 q=ice(p);float l=length(q),s=smoothstep(.02,.10,fbm(q*1.1+4.,3))*(1.-still(q));s=max(s,smoothstep(.64,.74,q.y/l+.06*sin(atan(q.z,q.x)*5.)));al=mix(vec3(.28,.62,.95),vec3(.90,.95,1.),s);gl=mix(.9,.2,s);if(q.z>0.){float J=joy.x,c=uC.x*(1.-J);look(al,q.xy/l,J>.5?-1.:blink(0.)*mix(.75,1.05,c),gaze(vec3(0),vec2(.7,.3)),-.75*c,J>.5?vec2(.17,.10):mix(vec2(.06,.05+.015*sin(uT*2.)),vec2(.19,.075),c),0.,c,.35+.5*J,vec3(.03,.08,.22),vec3(.86,.94,1.));}}
 else if(id<2.7)al=id<2.2?vec3(.10,.42,.44):vec3(.80,.94,1.);else if(id<3.5){al=vec3(.86,.93,1.);al*=1.-.16*step(.86,fract(p.y*11.));}
 else if(id<4.5){vec3 q=storm(p),t=ry(q,uT*(.25+uC.y*.6));float y=q.y+.05*sin(atan(t.z,t.x)*3.+q.y*5.)+.10*nz(t*2.);float k=fract(y*2.3+.2);al=mix(vec3(.96,.56,.62),vec3(1.,.80,.62),smoothstep(.10,.16,k)*smoothstep(.62,.56,k));al=mix(al,vec3(.62,.42,.82),smoothstep(.74,.80,k)*smoothstep(1.,.94,k));gl=.45;
  if(q.z>0.){float J=joy.y,a=uC.y*(1.-J),mut=abs(sin(uT*5.))*abs(sin(uT*1.7));look(al,q.xy/length(q)-vec2(0.,.10),J>.5?-1.:blink(1.)*mix(.9,.72,a),mix(vec2(-.4,.5),vec2(.6,.4),a),mix(.35,1.,a)*(1.-J),J>.5?vec2(.19,.11):mix(vec2(.10,.02+.045*mut),vec2(.30,.22+.03*sin(uT*23.)),a),0.,0.,.25+.6*J,vec3(.16,.04,.16),vec3(.42,.14,.44));}}
 else if(id<5.5){float R=length((rx(rz(p-C1,-.20),-.40)).xz);al=mix(vec3(1.,.82,.55),vec3(.78,.50,.86),smoothstep(1.72,1.84,R));gl=.5;}else if(id<6.5)al=vec3(.62,.80,.92);
 else if(id<6.8){al=mix(vec3(.74,.70,.90),vec3(.52,.46,.72),uC.y*.6);gl=.1;float f=fract(uT*.8);em=vec3(1.3,1.15,.75)*uC.y*smoothstep(.16,.0,abs(f-.2))*.55*(.5+.5*nz(p*3.));}
 else if(id<7.5){vec3 q=fire(p);float v=abs(fbm(q*1.5+2.,3)),st=still(q);al=mix(vec3(.30,.13,.20),vec3(.50,.20,.24),smoothstep(-.2,.3,nz(q*2.)));al=mix(al,vec3(.60,.26,.28),st);float k=smoothstep(.055,.025,v)*(1.-st);al=mix(al,vec3(0),k);em=vec3(1.9,.50,.07)*k*(.9+.15*sin(uT*2.+q.x*4.));
  if(q.z>0.){float J=joy.z,a=uC.z*(1.-J),w=abs(sin(uT*4.3))*step(.25,fract(uT*.42));look(al,q.xy/length(q),J>.5?-1.:blink(2.)*mix(.95,.9,a),gaze(c2,mix(vec2(.6,.3),vec2(sign(sin(uT*1.1))*.95,.1),a)),-.8*max(a,.35),J>.5?vec2(.17,.10):mix(vec2(.09,.015),vec2(.055+.015*w,.024+.045*w),a),-.6,0.,.55+.4*J,vec3(.10,.02,.05),vec3(.22,.06,.10));}}
 else if(id<8.5)al=vec3(.44,.17,.22);else{al=vec3(0);em=vec3(2.,.75,.12)*(.95+.12*sin(uT*3.+p.x*7.))*(1.-.35*uC.z);}}
vec3 back(vec3 rd,vec2 uv){return night(rd,mix(vec3(.02,.09,.17),vec3(.15,.04,.08),smoothstep(0.,10.,uRo.x)))+meteors(uv,uT,4,71.)*1.2;}
vec2 flat2(vec3 q){vec3 f=normalize(uTa-uRo),s=normalize(cross(f,vec3(0,1,0))),v=q-uRo;return vec2(dot(v,s),dot(v,cross(s,f)))/dot(v,f)*uZoom;}
vec3 over(vec3 ro,vec3 rd,float t,vec2 uv){vec3 o=ro-C2;float b=dot(o,rd),d=sqrt(max(0.,dot(o,o)-b*b));vec3 c=-b>0.?vec3(1.2,.30,.05)*exp(-max(d-1.2,0.)*3.)*.16:vec3(0);vec2 w=uv+uShift;
 if(uC.w>-20.){vec2 dir=uA.x>8.5?normalize(vec2(-.45,.75)):vec2(-1.,.12);float z=flat2(vec3(uA.x+1.,uC.w,1.6)).x-flat2(vec3(uA.x,uC.w,1.6)).x;vec2 g=(w-flat2(vec3(uA.x,uC.w,1.6)))/z;float r=length(g);c+=vec3(2.4,1.7,.6)*(smoothstep(.12,.07,r)+.030/(r*r+.05));for(float i=1.;i<8.;i++){vec2 h=g-dir*i*.20-vec2(-dir.y,dir.x)*.05*sin(i*1.7+uT*5.);c+=vec3(1.9,1.1,.35)*smoothstep(.075*(1.-i/9.),.0,length(h))*(1.-i/8.);}
  for(float i=0.;i<2.;i++){float k=fract(uT*.7+i*.5);c+=vec3(1.4,.95,.40)*smoothstep(.030,.0,abs(r-.12-k*.75))*(1.-k)*(1.-k)*.7;}}
 if(uC.y>.01){vec2 g=w-flat2(C1+vec3(0.,-.15,1.1));float z=flat2(C1+vec3(1,0,1)).x-flat2(C1+vec3(0,0,1)).x;g/=z;float r=length(g),a=atan(g.y,g.x);for(float i=0.;i<3.;i++){float k=fract(uT*1.1+i/3.),R=.5+k*3.6;c+=vec3(1.5,1.2,1.5)*smoothstep(.11,.02,abs(r-R-.04*sin(a*9.+i*2.)))*(1.-k)*smoothstep(.1,.35,k)*smoothstep(-.35,.25,cos(a-.45))*uC.y*.50;}}
 if(uB.w>9.&&ja<1.2){vec3 C=uB.w<20.?vec3(0):uB.w<30.?C1:c2;vec3 f=normalize(uTa-ro),s=normalize(cross(f,vec3(0,1,0))),h=rd*(dot(C-ro,f)/dot(rd,f))-(C-ro);c+=sparks(vec2(dot(h,s),dot(h,cross(s,f))),.02+ja/1.2*.98,1.3);}
 return c;}
