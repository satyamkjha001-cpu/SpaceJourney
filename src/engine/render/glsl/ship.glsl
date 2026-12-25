uniform vec4 uP,uR,uF;uniform float uZoom; // place and size; turn; flame, blink, wave, look
float cap(vec3 p,vec3 a,vec3 b,float r,float q){vec3 d=b-a;p-=a;float h=clamp(dot(p,d)/dot(d,d),0.,1.);return length(p-d*h)-mix(r,q,h);}
float ell(vec3 p,vec3 r){float k=length(p/r);return k*(k-1.)/length(p/(r*r));}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
const float K=2.05;
vec3 hd(vec3 p){p=(p-vec3(.02,.72,0))/K;float c=cos(uF.w),s=sin(uF.w);p.xz=vec2(c*p.x+s*p.z,c*p.z-s*p.x);return p+vec3(.075,.950,0);}
vec2 map(vec3 p){
 float b=ell(p,vec3(1.12,.46,.46));b=smin(b,length(p-vec3(-.55,0,0))-.40,.12);b=smax(b,-(length(p-vec3(.02,.55,0))-.34),.04);vec2 r=vec2(b*.9,1);
 vec3 m=vec3(p.xy,abs(p.z));vec3 q=p-vec3(.02,.42,0);r=U(r,vec2(length(vec2(length(q.xz*vec2(1.,1.05))-.315,q.y+.20*q.x*q.x))-.045,2));
 for(int i=0;i<3;i++){float a=float(i)*2.0944+1.5708;float c=cos(a),s=sin(a);vec3 f=vec3(p.x,s*p.y+c*p.z,-c*p.y+s*p.z);f-=vec3(-.92,.42,0);f.xy=mat2(.80,-.60,.60,.80)*f.xy;r=U(r,vec2(ell(f,vec3(.36,.19,.065)),3));}
 r=U(r,vec2(cap(p,vec3(-1.0,0,0),vec3(-1.16,0,0),.20,.25),4));vec3 w=m-vec3(.50,.02,.385);w.xz=mat2(.94,.34,-.34,.94)*w.xz;r=U(r,vec2(length(vec2(length(w.xy)-.115,w.z))-.032,2));r=U(r,vec2(ell(w,vec3(.115,.115,.03)),5));
 // the pilot
 r=U(r,vec2(ell(p-vec3(-.02,.30,0),vec3(.25,.30,.27)),6));
 vec3 h1=vec3(.40,.41,.20),h2=vec3(.40,.41,-.20);float wv=uF.z;h1=mix(h1,vec3(.10,.98,.52+.10*sin(uT*7.5)),wv);r=U(r,vec2(smin(cap(p,vec3(.0,.42,.17),h1,.085,.075),cap(p,vec3(.0,.42,-.17),h2,.085,.075),.02),6));r=U(r,vec2(min(length(p-h1-normalize(h1-vec3(0,.42,.17))*.06),length(p-h2-vec3(.05,.02,0)))-.082,7));
 vec3 n=p-vec3(-.02,.50,0);float s=length(vec2(length(n.xz)-.155,n.y))-.075;vec3 q0=vec3(-.16,.52,.06);for(int i=0;i<5;i++){float f=float(i);vec3 q1=q0+vec3(-.17,.015+.075*sin(uT*7.-f*1.2),.045*sin(uT*5.-f));s=smin(s,cap(p,q0,q1,.058,.062),.03);q0=q1;}r=U(r,vec2(s,8));
 float hb=length(p-vec3(.02,.80,0))-.55;if(hb>.12)r=U(r,vec2(hb,9));else{vec3 k=hd(p),t=vec3(k.xy,abs(k.z));float h=length((k-vec3(.075,.950,0))*vec3(1.,.96,1.04))-.137;h=smin(h,length(k-vec3(.213,.928,0))-.017,.02);h=smin(h,length(t-vec3(.065,.940,.138))-.024,.012);h=smin(h,length(t-vec3(.150,.905,.052))-.050,.03);r=U(r,vec2(h*K,9));
 float hr=length(k-vec3(.040,.950,0))-.153;hr=smax(hr,dot(k-vec3(.085,.95,0),normalize(vec3(1.,-.25,0))),.03)+.006*sin(atan(k.z,k.x-.04)*26.);hr=smax(hr,.865-k.y,.02);r=U(r,vec2(hr*K,10));
 vec3 g=k-vec3(.050,.985,0);g.xy=mat2(.980,-.199,.199,.980)*g.xy;float ht=smax(length(g*vec3(1.,.92,1.))-.160,.045-g.y,.012);ht=min(ht,length(vec2(length(g.xz)-.147,g.y-.050))-.026);ht-=.0035*sin(atan(g.z,g.x)*30.);r=U(r,vec2(ht*K,11));r=U(r,vec2((length(g-vec3(0,.205,0))-.052-.012*nz(g*60.))*K,12));}
 // the flame
 float x=-p.x-1.12,L=.55+1.05*uF.x+.10*sin(uT*31.);float u=clamp(x/L,0.,1.);float d=max(length(p.yz)-.235*pow(1.-u,.8)*(1.+.22*sin(x*9.+uT*24.)*u),-x);d=max(d,x-L);return U(r,vec2(d*.6,13));}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y,q=(uv-uP.xy)/uP.z;if(dot(q,q)>5.3){O=vec4(0);return;}
 float cy=cos(uR.x),sy=sin(uR.x),cp=cos(uR.y),sp=sin(uR.y),cr=cos(uR.z),sr=sin(uR.z);mat3 M=mat3(cy,0,-sy,0,1,0,sy,0,cy)*mat3(1,0,0,0,cp,sp,0,-sp,cp);q=mat2(cr,-sr,sr,cr)*q;
 vec3 ro=M*vec3(0,.25,9.),rd=M*normalize(vec3(q,-9.)),c=vec3(0);float t=6.2;vec2 h;bool ok=false;float near=1.;for(int i=0;i<64;i++){h=map(ro+rd*t);near=min(near,h.x);if(h.x<.0012){ok=true;break;}t+=h.x*.9;if(t>12.)break;}
 float e1=1.5/(uRes.y*uP.z);float a=ok?1.:smoothstep(e1*1.4,0.,near);if(!ok&&a<=0.){vec3 z=ro+rd*(-dot(ro,rd));float g=exp(-pow(length((z-vec3(-1.5,0,0))*vec3(.8,1,1)),2.)*3.2)*uF.x;O=vec4(vec3(1.,.50,.16)*g*.35,g*.0);return;}
 if(!ok){t=min(t,10.);}
 vec3 p=ro+rd*t;vec2 e=vec2(1,-1)*.0016;vec3 n=normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);h=map(p);float id=h.y,gl=.35;vec3 al=vec3(.5),em=vec3(0);
 if(id<1.5){al=mix(vec3(.95,.92,.86),vec3(.90,.16,.15),smoothstep(.60,.615,p.x));al=mix(al,vec3(.16,.36,.78),smoothstep(.055,.045,abs(p.x+.52)));gl=.8;}else if(id<2.5){al=vec3(.98,.66,.20);gl=.8;}else if(id<3.5){al=vec3(.90,.16,.15);gl=.7;}else if(id<4.5)al=vec3(.32,.36,.48);else if(id<5.5){al=vec3(.45,.80,1.);gl=1.;em=vec3(.10,.22,.34);}else if(id<6.5)al=vec3(.98,.62,.06);else if(id<7.5)al=vec3(.86,.11,.10);else if(id<8.5)al=mix(vec3(.86,.11,.10),vec3(.95,.92,.86),step(.5,fract(p.x*5.+p.y*1.5)));
 else if(id<9.5){vec3 k=hd(p);al=vec3(.98,.66,.50);al=mix(al,vec3(.98,.36,.30),smoothstep(.05,.0,length(vec3(k.xy,abs(k.z))-vec3(.185,.912,.070)))*.6);if(k.x>.10){vec2 g=vec2(abs(k.z)-.052,k.y-.962);float o=max(.07,1.-uF.y),l=length(g/vec2(.0175,.0245*o));al=mix(al,vec3(.025,.016,.020),smoothstep(1.10,.92,l));vec2 z=vec2(k.z-(k.z>0.?.052:-.052)+.0055,k.y-.971);em+=vec3(1.)*smoothstep(.0074,.0050,length(z))*step(uF.y,.4);al=mix(al,vec3(.10,.045,.025),smoothstep(.0045,.0022,abs(k.y-1.002+6.*(abs(k.z)-.052)*(abs(k.z)-.052)))*smoothstep(.024,.020,abs(abs(k.z)-.052)));float j=abs(k.z),lo=.876+j*j*24.,up=.8985+j*j*3.;al=mix(al,vec3(.27,.030,.040),smoothstep(-.001,.0015,k.y-lo)*smoothstep(-.001,.0015,up-k.y));}}
 else if(id<10.5)al=vec3(.13,.055,.03);else if(id<11.5)al=vec3(.12,.27,.72);else if(id<12.5)al=vec3(.95);
 vec3 key=M*normalize(vec3(.50,.66,.56)),v=rd;float w=dot(n,key),sh=1.;for(float k=.06;k<.9;k*=2.)sh=min(sh,6.*map(p+n*.02+key*k).x/k);sh=clamp(sh,0.,1.);vec3 up=M*vec3(0,1,0);float ao=.4+.6*clamp(map(p+n*.10).x/.10,0.,1.);
 c=al*(vec3(1.7,1.5,1.25)*smoothstep(-.25,1.,w)*mix(.4,1.,sh)+vec3(.24,.31,.72)*(.6+.4*dot(n,up))*ao)+em+vec3(1.,.95,.9)*pow(max(dot(n,normalize(key-v)),0.),mix(10.,70.,gl))*sh*gl*.7+vec3(.36,.50,1.1)*pow(1.-max(dot(n,-v),0.),3.)*.35*ao;
 if(id>12.5){float f=max(dot(n,-v),0.);c=mix(vec3(1.4,.30,.05),vec3(2.,1.45,.55),smoothstep(.35,.95,f))*1.05;}
 {float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,1.18),0.)*.62;}c=pow(aces(c),vec3(1./2.2));O=vec4(c*a,a);}
