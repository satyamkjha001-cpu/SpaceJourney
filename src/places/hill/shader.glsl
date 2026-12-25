uniform vec3 uRo,uTa;uniform float uZoom,uLens,uFar;uniform vec2 uShift;uniform float uAway;uniform vec4 uPose; // the child: angle turned, how far turned, wave, blink
const vec3 AX=vec3(.848,.530,0.),EY=vec3(.245,.985,0.); // the telescope's axis, and where the eye meets it
float cap(vec3 p,vec3 a,vec3 b,float r,float q){vec3 d=b-a;p-=a;float h=clamp(dot(p,d)/dot(d,d),0.,1.);return length(p-d*h)-mix(r,q,h);}
float ell(vec3 p,vec3 r){float k=length(p/r);return k*(k-1.)/length(p/(r*r));}
float tube(vec3 p,float a,float b,float r){p-=EY;float t=dot(p,AX);vec2 w=vec2(length(p-AX*t)-r,abs(t-(a+b)*.5)-(b-a)*.5);return min(max(w.x,w.y),0.)+length(max(w,0.));}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float land(vec2 p){float r=dot(p,p);return -.030*r/(1.+r*.004)+.05*nz(vec3(p*1.7,2.))*smoothstep(.1,2.,r);}
float grass(vec2 p){vec2 q=p+vec2(.03,.01)*sin(uT*1.3+p.x*2.);return .085*pow(.5+.5*nz(vec3(q*vec2(26.,17.),1.)),1.5)+.05*max(0.,nz(vec3(q*vec2(60.,34.),4.)));}
vec3 own(vec3 p){if(uPose.y>0.){p.x+=.085*uPose.y;float c=cos(uPose.x),s=sin(uPose.x);p.xz=vec2(c*p.x+s*p.z,c*p.z-s*p.x);p.z-=.018*uPose.z*sin(uT*7.5)*p.y;}p.x-=sin(uT*1.1)*.006*p.y;return p;} // into the child's own space
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
float simple(vec3 p){float d=9.;if(uAway<=0.){d=cap(p,vec3(-.03,.30,0),vec3(.01,.74,0),.15,.10);d=min(d,length(p-vec3(.05,.97,0))-.16);}d=min(d,cap(p,EY+AX*.08,EY+AX*1.18,.05,.07));vec3 H=EY+AX*.575;for(int i=0;i<3;i++){float w=float(i)*2.0944+.45;d=min(d,cap(p,H,vec3(H.x+.46*cos(w),-.02,.46*sin(w)),.018,.012));}return d;} // enough for shadows
vec2 kid(vec3 p){
 vec3 g=p;vec2 r=vec2(9,0);
 float bc=length(p-vec3(-.07,.60,0))-.76,bt=cap(p,EY,EY+AX*1.2,.13,.13),bl=length(p-vec3(-.46,.13,.30))-.19,bs=length(p-vec3(.73,.55,0))-.88;if(uAway>0.)r=vec2(9,0);else if(bc-.10*uPose.y<.10){p=own(p);vec3 m=vec3(p.xy,abs(p.z));
 r=vec2(smin(ell(m-vec3(.040,.055,.088),vec3(.108,.062,.058)),cap(m,vec3(-.015,.07,.088),vec3(-.015,.19,.084),.052,.058),.04),1);
 r=U(r,vec2(cap(m,vec3(-.015,.19,.080),vec3(-.02,.42,.07),.048,.064),2));
 float c=cap(p,vec3(-.030,.50,0),vec3(.012,.755,0),.172,.098);c=smax(c,.385-p.y+.03*p.x,.03);
 float a=smin(cap(m,vec3(.0,.745,.105),vec3(.105,.665,.190),.054,.050),cap(m,vec3(.105,.665,.190),vec3(.335,.945,.082),.050,.042),.03);
 vec3 h1=vec3(.372,.995,.060),h2=h1*vec3(1,1,-1);if(uPose.y>0.){ // each arm on its own: one waves, the other lets go
  float k=uPose.y,w=uPose.z,sw=sin(uT*7.5)*.085*w;vec3 dn=vec3(.045,.440,.225),e1=mix(vec3(.105,.665,.190),mix(vec3(.0,.590,.205),vec3(.035,.770,.275),w),k),g1=mix(vec3(.335,.945,.082),mix(dn,vec3(.060,1.000,.350+sw),w),k),e2=mix(vec3(.105,.665,-.190),vec3(.0,.590,-.205),k),g2=mix(vec3(.335,.945,-.082),dn*vec3(1,1,-1),k);vec3 out1=vec3(.07,0.,.15)*sin(PI*k);g1+=out1;g2+=out1*vec3(1,1,-1);e1.z+=out1.z*.4;e2.z-=out1.z*.4;
  a=min(smin(cap(p,vec3(.0,.745,.105),e1,.054,.050),cap(p,e1,g1,.050,.042),.03),smin(cap(p,vec3(.0,.745,-.105),e2,.054,.050),cap(p,e2,g2,.050,.042),.03));h1=g1+mix(vec3(.037,.050,-.022),normalize(g1-e1)*.045,k);h2=g2+mix(vec3(.037,.050,.022),normalize(g2-e2)*.045,k);}
 c=smin(c,a,.035);
 c+=.004*sin(p.y*70.+p.x*20.)*smoothstep(.1,.18,m.z);r=U(r,vec2(c,3));
 {float d=min(length((p-h1)*vec3(.9,.85,1.1)),length((p-h2)*vec3(.9,.85,1.1)))-.040;if(uPose.y>0.)d=min(d,length(p-h1-vec3(.020,-.006,-.036))-.019);r=U(r,vec2(d,4));}
 vec3 n=p-vec3(.028,.812,0);n.y+=n.x*.25;float s=length(vec2(length(n.xz)-.078,n.y))-.040;
 vec3 q0=vec3(-.05,.81,.05);for(int i=0;i<4;i++){float f=float(i);vec3 q1=vec3(-.085,-.035+.045*sin(uT*2.6-f*1.1),.022*sin(uT*2.-f));float ca=cos(uPose.x),sa=sin(uPose.x);q1.xz=vec2(ca*q1.x+sa*q1.z,ca*q1.z-sa*q1.x);q1+=q0;s=smin(s,cap(p,q0,q1,.030,.032),.02);q0=q1;}
 r=U(r,vec2(s,5));
 float h=length((p-vec3(.075,.950,0))*vec3(1.,.96,1.04))-.137;h=smin(h,length(p-vec3(.213,.928,0))-.017,.02);h=smin(h,length(m-vec3(.065,.940,.138))-.024,.012);h=smin(h,length(m-vec3(.150,.905,.052))-.050,.03);r=U(r,vec2(h,6));
 float hr=length(p-vec3(.040,.950,0))-.153;hr=smax(hr,dot(p-vec3(.085,.95,0),normalize(vec3(1.,-.25,0))),.03)+.006*sin(atan(p.z,p.x-.04)*26.);hr=smax(hr,.865-p.y,.02);r=U(r,vec2(hr,7));
 vec3 k=p-vec3(.050,.985,0);{float t=mix(.314,-.20,uPose.y),c=cos(t),s=sin(t);k.xy=mat2(c,s,-s,c)*k.xy;}float ht=smax(length(k*vec3(1.,.92,1.))-.160,.045-k.y,.012);ht=min(ht,length(vec2(length(k.xz)-.147,k.y-.050))-.026);
 ht-=.0035*sin(atan(k.z,k.x)*30.);r=U(r,vec2(ht,8));r=U(r,vec2(length(k-vec3(0,.205,0))-.052-.012*nz(k*60.),9));p=g;}else r=vec2(bc-.10*uPose.y,0);
 // the telescope
 if(bt<.10){ float t=min(tube(p,.0,.075,.019),tube(p,.07,.24,.030));t=min(t,tube(p,.22,.96,.053));float sh=max(tube(p,.93,1.19,.074),-tube(p,1.10,1.4,.063));r=U(r,vec2(min(t,sh)-.003,10));
 float bd=min(tube(p,.225,.255,.060),tube(p,.925,.950,.079));bd=min(bd,tube(p,.52,.55,.061));bd=min(bd,tube(p,.60,.63,.061));vec3 fs=p-vec3(-.053,.0848,0)*.95;bd=min(bd,tube(fs,.24,.50,.016));bd=min(bd,tube(p,1.175,1.19,.079)>-.004?max(tube(p,1.172,1.192,.079),-tube(p,1.0,1.4,.064)):1.);r=U(r,vec2(bd-.002,11));
 r=U(r,vec2(tube(p,1.09,1.115,.064),12));}else r=U(r,vec2(bt,0));
 if(bs<.10){ vec3 H=EY+AX*.575-vec3(0,.055,0);float l=length(p-H)-.040;for(int i=0;i<3;i++){float w=float(i)*2.0944+.45;vec3 f=vec3(H.x+.46*cos(w),-.02,.46*sin(w));l=min(l,cap(g,H,f,.017,.011));l=min(l,cap(g,mix(H,f,.55),mix(H,vec3(H.x,-.02,0),.55),.006,.006));}r=U(r,vec2(l,13));}else r=U(r,vec2(bs,0));
 if(bl>.10)return U(r,vec2(bl,0));
 // a lantern on the grass
 vec3 L=g-vec3(-.46,.0,.30);float b=min(box(L-vec3(0,.045,0),vec3(.052,.018,.052)),box(L-vec3(0,.205,0),vec3(.052,.014,.052)));b=min(b,length(vec2(length(L.xy-vec2(0,.235))-.045,L.z))-.006);vec2 e=abs(L.xz)-.045;b=min(b,max(length(e)-.007,abs(L.y-.125)-.08));r=U(r,vec2(b-.004,11));
 r=U(r,vec2(cap(L,vec3(0,.085,0),vec3(0,.145,0),.024,.014),14));return r;}
vec3 kn(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*kid(p+k.xyy*e).x+k.yyx*kid(p+k.yyx*e).x+k.yxy*kid(p+k.yxy*e).x+k.xxx*kid(p+k.xxx*e).x);}
vec3 sky(vec3 d,vec2 uv){
 float y=d.y;vec3 c=mix(vec3(.012,.030,.098),vec3(.0015,.003,.013),smoothstep(-.02,.55,y));c+=vec3(.04,.11,.23)*exp(-max(y,0.)*9.)*.6;
 vec3 bn=normalize(vec3(-.55,.62,.45));float b=dot(d,bn)+.10*fbm(d*2.3+3.,3);float m=exp(-b*b*17.),du=fbm(d*5.+vec3(1.,7.,2.),4),k=fbm(d*11.+20.,3);
 float lane=smoothstep(.02,.30,abs(b+.05*du)+.32*(du+.10));c+=(vec3(.17,.20,.52)*(.35+1.2*max(0.,k+.35))+vec3(.30,.17,.40)*exp(-b*b*60.)*(.6+k))*m*mix(.10,1.,lane)*.52;
 float v=smoothstep(-.02,.16,y);if(uAway>0.){vec2 q=uv-vec2(.10,.12);float r=length(q),a=atan(q.y,q.x);c=c*.55+vec3(.02,.04,.12);float n=30.,i=floor(r*n);for(int j=0;j<2;j++){vec3 h=h33(vec3(i,float(j),70.));float len=.15+uAway*(1.2+h.z),s=mod(a-h.y*6.2832-uT*.05-uAway*1.6,6.2832),e=smoothstep(len,len-.05,s)*smoothstep(0.,.04,s),w=(fract(r*n)-.5)*2.;c+=mix(vec3(.55,.72,1.2),vec3(1.2,.86,.55),step(.6,h.z))*e*smoothstep(.62,.38,abs(w))*(.22+.6*h.x)*v;}}
 else c+=(stars(d,150.,.950)+stars(d.zxy,250.,.955-.07*m)*.8+stars(d.yzx,90.,.985)*1.6)*v*(.7+.9*m);
 c+=meteors(uv,uT,5,3.)*v*1.5;
 // hills in the mist, and a village asleep below
 float a=atan(d.x,-d.z);if(y<.13)for(int i=0;i<3;i++){float f=float(i),r=.050-.034*f+.016*(sin(a*(5.+f*3.)+f*2.)+.55*sin(a*(13.+f*4.)+1.+f)+.22*sin(a*41.+f*3.));float s=smoothstep(.0025,-.0025,y-r);c=mix(c,mix(vec3(.030,.070,.170),vec3(.004,.009,.026),f*.5)*(1.+.6*smoothstep(.06,.0,r-y)),s);
  if(i==2&&y<r-.006){vec2 q=vec2(a*150.,y*300.),id=floor(q);vec3 h=h33(vec3(id,5.));float cl=smoothstep(.05,.42,nz(vec3(a*5.,y*17.,3.)))*smoothstep(-.30,-.05,y);if(h.x>1.-.42*cl){vec2 e=q-id-.3-.4*h.yz;c+=vec3(1.,.60,.24)*exp(-dot(e,e)*22.)*(.25+.9*h.y*h.y)*(.85+.15*sin(uT*2.+h.z*30.));}}}
 return c;}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;vec3 f=normalize(uTa-uRo),s=normalize(cross(f,vec3(0,1,0))),u=cross(s,f);vec2 w=uv+uShift;vec3 rd=normalize(w.x*s+w.y*u+f*uZoom),ro=uRo,c=vec3(0);
 // the hill
 float t=1e9,x=.02;if(rd.y<.12)for(int i=0;i<56;i++){vec3 p=ro+rd*x;float d=p.y-land(p.xz)-.05;if(d<.14&&x<16.)d+=.05-grass(p.xz);if(d<.0012*x){t=x;break;}x+=max(d*.70,.002*x);if(x>46.||p.y>4.)break;}
 // the child, inside a bounding sphere
 vec2 hit=vec2(-1);vec3 o=ro-vec3(.32,.78,0);float b=dot(o,rd),q=b*b-dot(o,o)+1.28*1.28,near=1.;
 if(q>0.){q=sqrt(q);float a=max(-b-q,.004),z=-b+q;for(int i=0;i<64;i++){if(a>z||a>t)break;vec2 d=kid(ro+rd*a);near=min(near,d.x/a);if(d.x<.0006*a+.0002){hit=vec2(a,d.y);break;}a+=d.x*.88;}}
 vec3 lamp=vec3(-.46,.125,.30),key=normalize(vec3(.55,.62,-.55));float fl=(1.+.06*sin(uT*7.)+.04*sin(uT*17.))*(uAway>0.?.12:1.);
 if(hit.x>0.){
  vec3 p=ro+rd*hit.x,n=kn(p,.0009+.0004*hit.x),world=p;float id=hit.y;if(id<9.5&&uPose.y>0.)p=own(p);vec3 al=vec3(.05),em=vec3(0);float gl=.15,sp=18.,spark=0.;
  if(id<1.5)al=vec3(.20,.06,.045);else if(id<2.5)al=vec3(.045,.065,.13);else if(id<3.5){al=vec3(.86,.52,.07);float bt=length(p.xy-vec2(.155,.62));al*=1.-.35*smoothstep(.006,.0,abs(p.z))*step(0.,p.x);gl=.35;}
  else if(id<4.5)al=vec3(.62,.09,.07);else if(id<5.5){al=mix(vec3(.62,.09,.07),vec3(.85,.80,.72),step(.55,fract(p.x*9.+p.y*4.)));}
  else if(id<6.5){al=vec3(.80,.50,.36);al=mix(al,vec3(.85,.30,.24),smoothstep(.05,.0,length(vec3(p.xy,abs(p.z))-vec3(.185,.912,.070)))*.6);
   if(uPose.y<.01){float ey=length(vec3(p.xy,abs(p.z))-vec3(.196,.965,.058));al=mix(al,vec3(.02,.015,.02),smoothstep(.0045,.002,abs(ey-.017))*step(.962,p.y));}
   else if(p.x>.10){ // the face, once there is someone to see it
    vec2 e=vec2(abs(p.z)-.052,p.y-.962);float op=max(.07,1.-uPose.w),l=length(e/vec2(.0165,.0235*op));al=mix(al,vec3(.025,.016,.020),smoothstep(1.10,.92,l));
    vec2 g=vec2(p.z-(p.z>0.?.052:-.052)+.0055,p.y-.971);gl=mix(gl,0.,smoothstep(1.2,.9,l));spark=smoothstep(.0068,.0045,length(g))*step(uPose.w,.4)+.45*smoothstep(.0042,.0025,length(g-vec2(.010,-.017)))*step(uPose.w,.4);
    al=mix(al,vec3(.10,.045,.025),smoothstep(.0042,.0022,abs(p.y-1.002+6.*(abs(p.z)-.052)*(abs(p.z)-.052)))*smoothstep(.024,.020,abs(abs(p.z)-.052)));
    float z=abs(p.z),lo=.876+z*z*24.,up=.8985+z*z*3.;al=mix(al,vec3(.27,.030,.040),smoothstep(-.001,.0015,p.y-lo)*smoothstep(-.001,.0015,up-p.y));al=mix(al,vec3(.80,.24,.22),smoothstep(-.001,.0015,p.y-lo)*smoothstep(.012,.007,length(vec2(p.z*.7,p.y-.878))));}}
  else if(id<7.5)al=vec3(.10,.045,.025);else if(id<8.5)al=vec3(.10,.20,.46)*(.8+.35*step(.5,fract(p.y*17.)));else if(id<9.5)al=vec3(.86,.84,.80);
  else if(id<10.5){al=vec3(.62,.66,.74);gl=.9;sp=70.;}else if(id<11.5){al=vec3(.62,.40,.16);gl=1.3;sp=50.;}else if(id<13.5&&id>12.5)al=vec3(.17,.09,.05);
  p=world;float di=max(dot(n,key),0.),am=.5+.5*n.y,rim=pow(1.-max(dot(n,-rd),0.),3.);float sd=1.;for(float k=.05;k<.5;k*=2.)sd=min(sd,7.*(simple(p+n*.03+key*k)+.02)/k);sd=clamp(sd,.0,1.);
  float ao=clamp(kid(p+n*.05).x/.05,0.,1.)*.65+.35;vec3 l=lamp-p;float ld=dot(l,l);l/=sqrt(ld);
  vec3 L=vec3(.24,.34,.72)*(am*.55+.10)*ao+vec3(.52,.68,1.25)*di*sd*1.25+vec3(1.7,.80,.26)*max(dot(n,l)*.8+.2,0.)*fl*.30/(ld+.05)*ao;
  c=al*L+vec3(.35,.52,1.)*rim*(.16+.5*max(n.y,0.)+.3*max(-n.z,0.))*ao;
  vec3 hv=normalize(key-rd),h2=normalize(l-rd);c+=gl*(vec3(.6,.75,1.2)*pow(max(dot(n,hv),0.),sp)*sd+vec3(1.4,.7,.25)*pow(max(dot(n,h2),0.),sp)*.35/(ld+.12));
  if(id>10.&&id<11.5){vec3 q=reflect(rd,n);c+=(mix(vec3(.020,.05,.10),vec3(.05,.09,.24),smoothstep(-.1,.3,q.y))+vec3(.10,.12,.30)*exp(-pow(q.y-.6,2.)*14.))*.55*gl;}
  c+=vec3(.95,.97,1.)*spark+al*vec3(.62,.50,.42)*uPose.y*max(dot(n,normalize(uRo-p)),0.)*step(id,9.5)*.55; // a little light on the face as it turns
  if(id>13.5)c=vec3(3.6,1.9,.62)*fl;
  if(id>9.5&&id<10.5){vec3 v=p-EY;float x=dot(v,AX);if(x>1.11&&length(v-AX*x)<.0665)c*=.10+.5*smoothstep(1.13,1.19,x);}
  if(id>11.5&&id<12.5){ // the eclipse, tiny, waiting in the glass
   vec3 v=p-EY;v-=AX*dot(v,AX);vec2 g=vec2(-v.z,dot(v,vec3(-.530,.848,0.)))/.063;float r=length(g);vec3 k=vec3(.004,.007,.02)+vec3(.34,.50,1.)*.034/(abs(r-.40)+.03)*step(.40,r)*smoothstep(1.02,.45,r);k+=vec3(1.)*.012/(dot(g-vec2(.29,.29),g-vec2(.29,.29))+.004);k*=smoothstep(.36,.41,r);c=k*uLens+vec3(.10,.16,.40)*pow(max(0.,1.-abs(r-.93)*9.),2.);}
 }else if(t<46.){
  vec3 p=ro+rd*t;vec2 e=vec2(.012+.004*t,0);float h=land(p.xz)+grass(p.xz);vec3 n=normalize(vec3(h-land(p.xz+e.xy)-grass(p.xz+e.xy),e.x,h-land(p.xz+e.yx)-grass(p.xz+e.yx)));
  float bl=grass(p.xz)*9.;vec3 al=mix(vec3(.012,.030,.030),vec3(.060,.115,.075),clamp(bl,0.,1.));vec3 l=lamp-p;float ld=dot(l,l);l/=sqrt(ld);
  float sd=1.;vec3 pp=p+vec3(0,.03,0);if(length(p.xz-vec2(.3,0.))<2.6)for(float k=.06;k<1.9;k*=1.75)sd=min(sd,5.*simple(pp+key*k)/k);sd=clamp(sd,0.,1.);
  float ls=1.;if(ld<5.)for(float k=.08;k<.9;k+=.16){float z=k*sqrt(ld);if(z>sqrt(ld)-.12)break;ls=min(ls,9.*simple(pp+l*z)/z);}ls=clamp(ls,0.,1.);
  c=al*(vec3(.20,.32,.70)*(.35+.5*n.y)+vec3(.50,.68,1.25)*max(dot(n,key),0.)*sd*1.5+vec3(1.9,.85,.25)*(max(dot(n,l),0.)*.7+.3)*fl*.42/(ld+.05)*ls);
  c+=vec3(.10,.18,.42)*pow(1.-max(dot(n,-rd),0.),4.)*.22;c=mix(c,vec3(.022,.050,.125),1.-exp(-t*.030));
 }else c=sky(rd,uv);
 // the lantern's glow in the damp air
 vec3 g=lamp-ro;float z=dot(g,rd),gd=dot(g,g)-z*z;if(z>0.&&(hit.x<0.||hit.x>z-.4))c+=vec3(1.3,.55,.16)*fl*(.0045/(gd+.004)+.035*exp(-gd*3.5));
 O=vec4(finish(c*uFar,.75),1);
}
