void main(){vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y,w=uv+uShift;vec3 f=normalize(uTa-uRo),s=normalize(cross(f,vec3(0,1,0))),u=cross(s,f),rd=normalize(w.x*s+w.y*u+f*uZoom),ro=uRo,c;float t=.05;gR=rd;setup();vec2 h=vec2(1,0);bool ok=false;
 for(int i=0;i<STEPS;i++){h=map(ro+rd*t);if(h.x<.0007*t){ok=true;break;}t+=h.x*.88;if(t>FAR.)break;}
 if(ok){vec3 p=ro+rd*t;vec2 e=vec2(1,-1)*(.0012*t+.0006);vec3 n=normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);
  float sh=1.;for(float k=.08;k<2.;k*=1.9)sh=min(sh,6.*map(p+n*.02+KEY*k).x/k);sh=clamp(sh,0.,1.);float ao=.35+.65*clamp(map(p+n*.16).x/.16,0.,1.);
  vec3 al=vec3(.5),em=vec3(0);float gl=.3;paint(h.y,p,n,rd,al,em,gl);c=toy(al,n,rd,gl,sh,ao)+em;}
 else{t=FAR.;c=back(rd,uv);}
 c+=over(ro,rd,t,uv);O=vec4(finish(rich(c),.55),1);}
