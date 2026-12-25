uniform sampler2D uS0,uS1;uniform float uMix,uKind;uniform vec2 uDir;uniform vec3 uLens,uHue;
vec3 px(sampler2D s,vec2 q){float a=uRes.x/uRes.y;vec2 x=q/vec2(a,1.)+.5,e=1./vec2(textureSize(s,0));vec3 m=texture(s,x).rgb,A=texture(s,x+e*vec2(-.5,-.5)).rgb,B=texture(s,x+e*vec2(.5,-.5)).rgb,C=texture(s,x+e*vec2(-.5,.5)).rgb,D=texture(s,x+e*.5).rgb;const vec3 L=vec3(.3,.59,.11);float a1=dot(A,L),b=dot(B,L),c=dot(C,L),d=dot(D,L);vec2 g=vec2(-(a1+b)+(c+d),(a1+c)-(b+d));float r=max(max(a1,b),max(c,d))-min(min(a1,b),min(c,d));if(r<.05)return m;g=normalize(g+1e-5)*e;return .5*(texture(s,x+g*.55).rgb+texture(s,x-g*.55).rgb);}
void main(){float a=uRes.x/uRes.y;vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;float m=uMix;vec3 c;
 if(m<=0.){c=px(uS0,uv);}
 else if(uKind<.5){vec2 q=uv-uLens.xy;float r=uLens.z,z=min(1.,2.1*r),k=smoothstep(.35,1.,z);c=r>.8*length(vec2(a,1.))?vec3(0):px(uS0,uv);float w=smoothstep(r,r*.985,length(q))*smoothstep(0.,.14,m);if(w>0.)c=mix(c,px(uS1,(uv-uLens.xy*(1.-k))/z)*(1.-.75*smoothstep(.72,1.,length(q)/r)*(1.-smoothstep(.7,1.,m))),w);}
 else if(uKind<1.5){ // through a bank of clouds
  vec2 D=uDir;float s=dot(uv,D),H=.5*(abs(D.x)*a+abs(D.y))+.62,seam=mix(H,-H,m),e=m*m*(3.-2.*m);c=s<seam?px(uS0,uv+D*e*.45):px(uS1,uv-D*(1.-e)*.45);
  const float G=.17;vec2 o=uv+D*(m*1.6);float best=0.;vec3 col=c;vec2 id=floor(o/G);
  for(int L=0;L<2;L++)for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=id+vec2(x,y);vec3 h=h33(vec3(g,float(L)+4.));vec2 C=(g+.2+.6*h.xy)*G;float S=dot(C-D*(m*1.6),D)-seam;float R=G*(1.15+.85*h.z)*smoothstep(.56,.16,abs(S)+.10*h.x);vec2 q=o-C;float l=length(q);if(l<R){float z=sqrt(R*R-l*l)/G+h.z*.9+float(L)*.5;if(z>best){best=z;vec3 n=normalize(vec3(q,sqrt(R*R-l*l)));float d=smoothstep(-.35,1.,dot(n,vec3(.45,.72,.53)));vec3 k=mix(uHue*.30+vec3(.02,.03,.10),mix(uHue,vec3(1.,.97,.95),.55),d);col=mix(k,uHue*.55,.35*smoothstep(.35,.0,h.y));}}}
  c=col;}
 else if(uKind<2.5){float r=length(uv),t=atan(uv.y,uv.x),k=m*m*7.*exp(-r*1.6),z=1.+m*m*3.;vec2 q=r/z*vec2(cos(t+k),sin(t+k));vec3 A=px(uS0,q)*(1.-smoothstep(.45,.75,m));float g=max(0.,m-.42)/.58;float R=g*g*1.25;vec3 B=px(uS1,uv*mix(1.7,1.,smoothstep(0.,1.,g)));c=mix(A,B,smoothstep(R,R*.90-.004,r)*step(.0001,R));c+=vec3(1.,.55,.65)*exp(-abs(r-R)*36.)*step(.0001,R)*(1.-g)*.8;}
 else{float e=smoothstep(.22,.78,m);vec2 F=uDir;vec3 A=px(uS0,(uv-F)/(1.+m*m*2.2)+F),B=px(uS1,uv/(.62+.38*smoothstep(.1,1.,m)));c=mix(A,B,e);}
 O=vec4(c,1);}
