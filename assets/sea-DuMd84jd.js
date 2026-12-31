import{aJ as b,aK as k}from"./scene-yUiojIxf.js";import{u as z,v as L,e as A,i as y,h as W,b as g,g as q,r as D}from"./layout-BLePgZiG.js";import{cq as F,an as S,av as $,cS as _,ak as P,B as E,c_ as C,i as K,H as T,a3 as O,dg as X}from"./three-core-cwktTCUo.js";function j(e){return e.userData.sea??={level:{value:L},damp:{value:z},rush:{value:0},alarm:{value:0},time:{value:0}}}const i={x:190,z:125};let m;function B(){if(m)return m;const e=i.x*4,r=i.z*4,l=new Uint16Array(e*r*4),h=new Float32Array(e*r),s=X.toHalfFloat,c=A.filter(a=>/^Rock/.test(a.model));for(let a=0;a<r;a++)for(let t=0;t<e;t++){const n=(t+.5)/2-i.x,o=(a+.5)/2-i.z,v=(a*e+t)*4;let p=g(n,o),x=0;const u=o>=y.sea&&o<y.land&&W.some(f=>n>=f.left&&n<f.right);u&&(p=q(o)),o<60&&(x=1-Math.abs(Math.abs(n)-D(o))/8);for(const f of c){const w=Math.hypot(n-f.x,o-f.z)-f.w/2;w<.1&&(p=Math.max(p,p+(2-p)*Math.min(1,1.6*(.1-w))))}h[a*e+t]=u?p:g(n,o),l[v]=s(p),l[v+1]=s(Math.max(0,x)),l[v+3]=s(u?1:0)}const d=(a,t)=>h[Math.min(r-1,Math.max(0,t))*e+Math.min(e-1,Math.max(0,a))];for(let a=0;a<r;a++)for(let t=0;t<e;t++){let n=0;for(const o of[6,12,20])n+=Math.hypot(d(t+o,a)-d(t-o,a),d(t,a+o)-d(t,a-o))/o/3;l[(a*e+t)*4+2]=s(n)}return m=new C(l,e,r,K,T),m.minFilter=m.magFilter=O,m.needsUpdate=!0,m}const Z=`
  float wh(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
  float wn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
    return mix(mix(wh(i),wh(i+vec2(1.,0.)),f.x),mix(wh(i+vec2(0.,1.)),wh(i+vec2(1.,1.)),f.x),f.y);}
`,M=`
  #define SKY 0
  uniform sampler2D panorama;
  ${k}
  vec3 farSea(float h){return mix(vec3(.30,.62,.78),vec3(.035,.30,.44),smoothstep(0.,-.075,h));}
  vec3 seaSky(vec3 d){
    float h=asin(clamp(d.y,-1.,1.));
    float up=smoothstep(.17,.29,h);
    vec3 high=skyAt(d);
    if(up>=1.)return high;
    float e=.25+max(0.,h)*.75;
    vec3 low=skyAt(vec3(normalize(d.xz+1e-5)*cos(e),sin(e)).xzy);
    low=mix(low,vec3(.66,.86,.97),smoothstep(.2,0.,h)*.72);
    vec3 c=mix(low,high,up);
    return mix(c,farSea(h),smoothstep(.0015,-.0015,h));
  }
`;function R(e){const r=new S(new _(304,48,32),new P({side:E,depthWrite:!1,uniforms:{panorama:{value:b()}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;${M}
      void main(){gl_FragColor=vec4(seaSky(normalize(ray)),1.);
        #include <colorspace_fragment>
      }`}));return r.renderOrder=-11,r.name="Open sky",e.add(r),l=>r.position.copy(l.position)}const G=`
  uniform sampler2D bedMap;
  vec3 floorAt(vec2 p){return texture2D(bedMap,p/vec2(${i.x*2}.,${i.z*2}.)+.5).rgb;}
  // White threads round clear holes. The holes close as full goes to 1.
  float lace(vec2 p,float full){
    vec2 q=p+1.1*vec2(wn(p*.8),wn(p*.8+7.));
    float a=abs(wn(q*1.25)-.5),b=abs(wn(q*2.6+3.)-.5);
    return max(1.-smoothstep(.02,.05+.42*full,a),(1.-smoothstep(.01,.04+.34*full,b))*.8);
  }
`,J=`
  float net(vec2 p,float t){
    vec2 q=mod(p*6.2831853,6.2831853)-250.,i=q;
    float c=1.;
    for(int n=1;n<5;n++){
      float s=t*(1.-3.5/float(n));
      i=q+vec2(cos(s-i.x)+sin(s+i.y),sin(s-i.y)+cos(s+i.x));
      c+=1./length(vec2(q.x/(sin(i.x+s)/.005),q.y/(cos(i.y+s)/.005)));
    }
    return pow(abs(1.17-pow(c/4.,1.4)),8.);
  }
`,H=.022;function V(e,r){const l=j(e),h=new F({color:16777215,roughness:1,metalness:0,envMapIntensity:0,transparent:!0,depthWrite:!1});h.customProgramCacheKey=()=>"harbor-sea",h.onBeforeCompile=c=>{Object.assign(c.uniforms,{level:l.level,rush:l.rush,seaTime:l.time,bedMap:{value:B()},panorama:{value:b()},sunward:{value:r.clone().normalize()}}),c.vertexShader=`varying vec3 waterAt;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
waterAt=(modelMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=`varying vec3 waterAt;uniform float level,rush,seaTime;uniform vec3 sunward;
      ${Z}${M}${G}
    `+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=waterAt.xz;
      float t=seaTime,far=length(cameraPosition-waterAt),wide=max(length(dFdx(p)),length(dFdy(p)));
      vec3 ground=floorAt(p);
      float slant=max(.009,ground.z);
      float lull=wn(p*.045+3.);
      float wash=.018*sin(t*.85+lull*9.+p.x*.05)*(1.-.6*rush);
      float d=level+wash-ground.x;
      if(d<0.)discard;
      // Yards of water between here and dry sand.
      float run=d/slant;
      vec2 bend=vec2(wn(p*.13+t*.05),wn(p*.11-t*.04+9.))*5.,slope=vec2(0.);
      #define SWELL(X,Z,K,W,A) slope+=vec2(X,Z)*(A)*cos(dot(p,vec2(X,Z))*(K)+t*(W)+bend.x*(X)*1.7+bend.y*(Z)*1.9)*(1.-smoothstep(.5,2.2,wide*(K)))
      SWELL(.25,.97,.42,.8,.050);SWELL(-.45,.89,.9,1.15,.045);SWELL(.88,.47,1.7,1.5,.034);
      SWELL(-.7,.71,3.1,2.1,.034);SWELL(.3,-.95,5.7,2.9,.030);SWELL(.62,.78,9.3,3.8,.026);
      float deep=smoothstep(0.,1.6,d);
      slope*=mix(.55,1.35,deep);
      vec3 view=normalize(cameraPosition-waterAt),n=normalize(vec3(-slope.x,1.,-slope.y));
      float lit=clamp(dot(reflectedLight.directDiffuse,vec3(.333))*1.9,0.,1.);
      vec3 body=mix(vec3(.30,.80,.72),vec3(.03,.50,.58),smoothstep(.1,1.5,d));
      body=mix(body,vec3(.006,.25,.42),smoothstep(1.2,6.5,d));
      body*=mix(.62,1.08,lit)*(1.+.10*(wn(p*.031+t*.02)-.5));
      // Light shines through the backs of the waves.
      body+=vec3(.05,.24,.20)*max(0.,slope.y+.4*slope.x)*2.4*deep;
      vec3 r=reflect(-view,n);
      r=normalize(vec3(r.x,max(.02,r.y),r.z));
      float facing=max(0.,dot(n,view)),sheen=.035+.62*pow(1.-facing,3.4);
      sheen*=1.-.35*smoothstep(60.,220.,far);
      vec3 col=mix(body,seaSky(r)*mix(.74,1.,lit),sheen);
      vec3 fine=normalize(vec3(r.x+(wn(p*4.+t*1.1)-.5)*.42,r.y,r.z+(wn(p*4.-t*.9+4.)-.5)*.42));
      col+=vec3(1.,.93,.76)*min(1.5,pow(max(0.,dot(fine,sunward)),150.)*2.2)*lit*smoothstep(230.,40.,far);
      float clear=1.-exp(-d*mix(2.3,1.1,deep));
      float alpha=clamp(max(clear*.97,sheen*1.15)+.06,0.,1.);
      // Lace along the edge, then ranks of breakers that roll in over the shallows.
      float curl=wn(p*.9+vec2(t*.22,-t*.16)),reach=.55+2.6*rush+.8*lull;
      float edge=1.-smoothstep(.1,reach,run+(curl-.5)*.9*reach);
      float brim=max(1.-smoothstep(.05,.24+.3*rush,run+(curl-.5)*.2),edge*lace(p*1.3+vec2(t*.10,-t*.22),edge*edge));
      float rank=run/(5.+3.*lull)+t*(.17+.25*rush)+2.*wn(p*.05+20.),crest=fract(rank);
      float shoal=smoothstep(26.,5.,run)*smoothstep(.02,.10,d)*smoothstep(2.2,.9,d);
      float roll=smoothstep(.62,.97,crest)*smoothstep(1.,.985,crest)*shoal*smoothstep(.22,.62,wn(vec2(p.x*.16,floor(rank)*7.3))+.2*rush);
      float comb=smoothstep(.0,.62,crest)*shoal,trail=comb*.42*lace(p*.9+vec2(0.,-t*.2),comb*.35)*(1.-smoothstep(.12,.5,wide));
      float caps=smoothstep(.80,.93,wn(p*vec2(.23,.62)+vec2(0.,t*.35)))*smoothstep(.45,.7,wn(p*1.7+t*.2))*smoothstep(2.,5.,d)*.6;
      float foam=clamp(brim*.94+roll*(.45+.6*lace(p*1.6-t*.2,.75))+trail+caps*(1.-smoothstep(.6,2.5,wide)),0.,1.);
      // Cross-currents churn white over the sunken boards, even at slack water.
      float timber=texture2D(bedMap,p/vec2(${i.x*2}.,${i.z*2}.)+.5).a;
      float current=timber*smoothstep(.025,.16,d);
      col=mix(col,vec3(.015,.45,.53)*(.76+.3*lit),current*.68);
      alpha=max(alpha,current*.93);
      foam=max(foam,current*lace(p*vec2(.76,1.8)+vec2(.3*t,-t*.74),.45+.3*curl)*.82);
      col=mix(col,vec3(.90,.98,.98)*(.62+.42*lit),foam);
      alpha=max(alpha,foam*.96);
      float away=smoothstep(120.,285.,far);
      col=mix(col,farSea(-asin(clamp(view.y,0.,1.))),away*.8);
      alpha=max(alpha,away);
      outgoingLight=col;
      diffuseColor.a=alpha;
      #include <opaque_fragment>
    `).replace("#include <fog_fragment>","")};const s=new S(new $(720,660,24,24).rotateX(-Math.PI/2),h);return s.position.z=-40,s.receiveShadow=!0,s.renderOrder=2,s.name="Sea",s.userData.prop=s.userData.groundCover=!0,e.add(s),()=>{s.position.y=l.level.value+H}}export{M as a,B as b,V as c,G as f,Z as n,R as o,j as s,J as t};
