import{aN as X,aO as Z}from"./scene-BHLEI96a.js";import{l as V}from"./light-PrLqcpvD.js";import{q as W,p as U,d as P,v as j,u as N,f as g,e as J,i as E,h as Q,b as G,g as ee,r as te}from"./layout-B--3UyTf.js";import{b as ae,cM as oe,ak as O,D as re,an as $,C as K,a as B,cg as se,cW as ne,M as le,bC as ie,al as ce,cL as H,cq as pe,av as he,cT as fe,B as me,c$ as ue,i as de,H as ve,a3 as we,di as xe}from"./three-core-rP5VFwKs.js";function ge(a){const n=[],l=[],c=new B,i=new B,p=new B,s=new B,e=new B,o=new K,m=new B(-74,82,-40).normalize(),t=new Set;for(const r of a.children)r instanceof se&&r.material.userData.finish==="light"&&t.add(r.geometry);function d(r,v,y,w,z=0){const{position:x,color:b}=r.attributes,k=r.index,Y=k?k.count:x.count,T=t.has(r);function R(f,C){f.fromBufferAttribute(x,C).applyMatrix4(v),z&&f.divideScalar(z).round().multiplyScalar(z)}function F(f,C,D){n.push(f.x,f.y,f.z),b?o.setRGB(b.getX(C),b.getY(C),b.getZ(C)):o.setHex(w),T?o.setRGB(1,.54,.115):o.multiplyScalar(D),l.push(o.r,o.g,o.b)}for(let f=0;f<Y;f+=3){const C=k?k.getX(f):f,D=k?k.getX(f+1):f+1,_=k?k.getX(f+2):f+2;if(R(c,C),R(i,D),R(p,_),Math.max(c.y,i.y,p.y)<j||(s.subVectors(i,c).cross(e.subVectors(p,c)),s.lengthSq()<(T?.044:y*y)))continue;const q=.47+.82*Math.max(0,s.normalize().dot(m));F(c,C,q),F(i,D,q),F(p,_,q)}}const h=new ne(.27,.32,3.2,4,1,!0).translate(-1.4,-2,-.32),S=h.clone().translate(2.8,0,0);for(const{name:r,matrices:v,geometries:y}of a.userData.solids){if(!r||!/^Harbor(Ship|Rail|Crane|LampPost|House|Tavern|Warehouse|Lighthouse|Fort|Hut|Shed|Island|Arch|Cape|Stack|Rock)/.test(r))continue;const w=/Island|Cape/.test(r)?9:/Arch|Stack/.test(r)?4:0,z=/Ship/.test(r)?.47:/House|Warehouse|Tavern|Fort|Rock/.test(r)?2.9:1.1;for(const x of v)if(!(x.elements[14]>W[3]))if(r.startsWith("HarborRail"))d(h,x,0,5322030),d(S,x,0,5322030);else for(const b of y)d(b,x,z,8673339,w)}h.dispose(),S.dispose();const M=new le;for(const[r,v,y]of[["Sails",11742770,.36],["Fortress",8807769,4],["Bell and broken trestle",8673339,1]]){const w=a.getObjectByName(r);w instanceof $&&d(w.geometry,w.matrix,y,v)}for(const r of[...U,W]){const[v,y,w,z]=r,x=r===W?P:.48,b=new ie(w-v,x,z-y).translate((w+v)/2,P-x/2,(z+y)/2);d(b,M,0,r===W?13016438:5322030),b.dispose()}const u=new ce;return u.setAttribute("position",new H(n,3)),u.setAttribute("color",new H(l,3)),u}function ye(a,n,l){const c=new ae(1,1),i=new oe,p=new O({side:re,vertexColors:!0,uniforms:{level:l},vertexShader:`
      uniform float level;
      varying vec3 dye;
      varying float above;
      void main(){
        vec3 p=position;
        above=p.y-level;
        p.y=level-above;
        vec4 eye=viewMatrix*vec4(p,1.);
        dye=mix(color,vec3(.22,.4,.51),smoothstep(40.,220.,-eye.z)*.74);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec3 dye;
      varying float above;
      void main(){
        if(above<0.)discard;
        gl_FragColor=vec4(dye,1.);
      }`}),s=new $(ge(a),p);s.frustumCulled=!1,s.name="Reflected waterfront",i.add(s);const e=new K,o=a.onBeforeRender;return a.onBeforeRender=function(...m){o.apply(this,m);const[t,,d]=m,h=t.getRenderTarget(),S=h?.width??t.domElement.width,M=h?.height??t.domElement.height,u=Math.min(1/3,640/Math.max(S,M));c.setSize(Math.max(1,Math.round(S*u)),Math.max(1,Math.round(M*u)));const r=t.getClearAlpha(),v=t.autoClear;t.getClearColor(e);try{t.setRenderTarget(c),t.setClearColor(0,0),t.autoClear=!0,t.render(i,d)}finally{t.setRenderTarget(h),t.setClearColor(e,r),t.autoClear=v}},n.addEventListener("dispose",()=>{a.onBeforeRender=o,s.geometry.dispose(),p.dispose(),c.dispose()}),c.texture}const be=`
  // Keep the water attached to each pile, stretching the light on the
  // horizontal wave fronts. The colour between silhouettes is premultiplied.
  vec2 uv=mirrorClip.xy/mirrorClip.w*.5+.5;
  vec2 ripple=vec2(dot(slope,vec2(view.z,-view.x)),dot(slope,view.xz));
  float corrugation=wn(p*vec2(1.7,4.2)+t*.59)-.5;
  vec2 shear=(ripple+vec2(.036,.087)*corrugation)*vec2(.102,.34);
  float reflectance=(.22+.87*sheen)*smoothstep(.003,.3,d)*(1.-smoothstep(100.,221.,far));
  vec4 coast=texture2D(waterfront,uv+shear)*.71+texture2D(waterfront,uv+shear*.53)*.29;
  vec3 washed=coast.rgb*vec3(1.04,.94,.87)+coast.a*vec3(.018,.057,.099);
  col+=reflectance*(washed-col*coast.a);
`;function Se(a){return a.userData.sea??={level:{value:j},damp:{value:N},rush:{value:0},alarm:{value:0},time:{value:0}}}const L={x:190,z:125};let A;function Me(){if(A)return A;const a=L.x*4,n=L.z*4,l=new Uint16Array(a*n*4),c=new Float32Array(a*n),i=xe.toHalfFloat,p=J.filter(e=>/^Rock/.test(e.model));for(let e=0;e<n;e++)for(let o=0;o<a;o++){const m=(o+.5)/2-L.x,t=(e+.5)/2-L.z,d=(e*a+o)*4;let h=G(m,t),S=0;const M=t>=E.sea&&t<E.land&&Q.some(u=>m>=u.left&&m<u.right);M&&(h=ee(t)),t<60&&(S=1-Math.abs(Math.abs(m)-te(t))/8);for(const u of p){const r=Math.hypot(m-u.x,t-u.z)-u.w/2;r<.1&&(h=Math.max(h,h+(2-h)*Math.min(1,1.6*(.1-r))))}c[e*a+o]=M?h:G(m,t),l[d]=i(h),l[d+1]=i(Math.max(0,S)),l[d+3]=i(M?1:0)}const s=(e,o)=>c[Math.min(n-1,Math.max(0,o))*a+Math.min(a-1,Math.max(0,e))];for(let e=0;e<n;e++)for(let o=0;o<a;o++){let m=0;for(const t of[6,12,20])m+=Math.hypot(s(o+t,e)-s(o-t,e),s(o,e+t)-s(o,e-t))/t/3;l[(e*a+o)*4+2]=i(m)}return A=new ue(l,a,n,de,ve),A.minFilter=A.magFilter=we,A.needsUpdate=!0,A}const ze=`
  float wh(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
  float wn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
    return mix(mix(wh(i),wh(i+vec2(1.,0.)),f.x),mix(wh(i+vec2(0.,1.)),wh(i+vec2(1.,1.)),f.x),f.y);}
`,I=`
  #define SKY 0
  uniform sampler2D panorama;
  ${Z}
  vec3 farSea(float h){return mix(vec3(.30,.62,.78),vec3(.035,.30,.44),1.-smoothstep(-.075,0.,h));}
  vec3 seaSky(vec3 d){
    float h=asin(clamp(d.y,-1.,1.));
    float up=smoothstep(.17,.29,h);
    vec3 high=skyAt(d);
    if(up>=1.)return high;
    float e=.25+max(0.,h)*.75;
    vec3 low=skyAt(vec3(normalize(d.xz+1e-5)*cos(e),sin(e)).xzy);
    low=mix(low,vec3(.66,.86,.97),(1.-smoothstep(0.,.2,h))*.72);
    vec3 c=mix(low,high,up);
    return mix(c,farSea(h),1.-smoothstep(-.0015,.0015,h));
  }
`;function We(a){const n=new $(new fe(304,48,32),new O({side:me,depthWrite:!1,uniforms:{panorama:{value:X()}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;${I}
      void main(){gl_FragColor=vec4(seaSky(normalize(ray)),1.);
        #include <colorspace_fragment>
      }`}));return n.renderOrder=-11,n.name="Open sky",a.add(n),l=>n.position.copy(l.position)}const ke=`
  uniform sampler2D bedMap;
  vec3 floorAt(vec2 p){return texture2D(bedMap,p/vec2(${L.x*2}.,${L.z*2}.)+.5).rgb;}
  // White threads round clear holes. The holes close as full goes to 1.
  float lace(vec2 p,float full){
    vec2 q=p+1.1*vec2(wn(p*.8),wn(p*.8+7.));
    float a=abs(wn(q*1.25)-.5),b=abs(wn(q*2.6+3.)-.5);
    return max(1.-smoothstep(.02,.05+.42*full,a),(1.-smoothstep(.01,.04+.34*full,b))*.8);
  }
`,$e=`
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
`,Ce=.022;function Re(a,n){const l=Se(a),c=new B,i=new pe({color:16777215,roughness:1,metalness:0,envMapIntensity:0,transparent:!0,depthWrite:!1}),p=V?null:ye(a,i,l.level);i.customProgramCacheKey=()=>p?"harbor-sea-mirror":"harbor-sea",i.onBeforeCompile=e=>{Object.assign(e.uniforms,{level:l.level,rush:l.rush,seaTime:l.time,hull:{value:c},bedMap:{value:Me()},panorama:{value:X()},sunward:{value:n.clone().normalize()}}),e.vertexShader=`varying vec3 waterAt;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
waterAt=(modelMatrix*vec4(position,1.)).xyz;`),p&&(e.uniforms.waterfront={value:p},e.vertexShader=`varying vec4 mirrorClip;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
mirrorClip=gl_Position;`)),e.fragmentShader=`varying vec3 waterAt;uniform float level,rush,seaTime;uniform vec3 sunward,hull;
      ${p?"uniform sampler2D waterfront; varying vec4 mirrorClip;":""}
      ${ze}${I}${ke}
    `+e.fragmentShader.replace("#include <opaque_fragment>",`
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
      float facing=clamp(dot(n,view),0.,1.),sheen=.035+.62*pow(1.-facing,3.4);
      sheen*=1.-.35*smoothstep(60.,220.,far);
      vec3 col=mix(body,seaSky(r)*mix(.74,1.,lit),sheen);
      ${p?be:""}
      vec3 fine=normalize(vec3(r.x+(wn(p*4.+t*1.1)-.5)*.42,r.y,r.z+(wn(p*4.-t*.9+4.)-.5)*.42));
      col+=vec3(1.,.93,.76)*min(1.5,pow(max(0.,dot(fine,sunward)),150.)*2.2)*lit*(1.-smoothstep(40.,230.,far));
      float clear=1.-exp(-d*mix(2.3,1.1,deep));
      float alpha=clamp(max(clear*.97,sheen*1.15)+.06,0.,1.);
      // Lace along the edge, then ranks of breakers that roll in over the shallows.
      float curl=wn(p*.9+vec2(t*.22,-t*.16)),reach=.55+2.6*rush+.8*lull;
      float edge=1.-smoothstep(.1,reach,run+(curl-.5)*.9*reach);
      float brim=max(1.-smoothstep(.05,.24+.3*rush,run+(curl-.5)*.2),edge*lace(p*1.3+vec2(t*.10,-t*.22),edge*edge));
      float rank=run/(5.+3.*lull)+t*(.17+.25*rush)+2.*wn(p*.05+20.),crest=fract(rank);
      float shoal=(1.-smoothstep(5.,26.,run))*smoothstep(.02,.10,d)*(1.-smoothstep(.9,2.2,d));
      float roll=smoothstep(.62,.97,crest)*(1.-smoothstep(.985,1.,crest))*shoal*smoothstep(.22,.62,wn(vec2(p.x*.16,floor(rank)*7.3))+.2*rush);
      float comb=smoothstep(.0,.62,crest)*shoal,trail=comb*.42*lace(p*.9+vec2(0.,-t*.2),comb*.35)*(1.-smoothstep(.12,.5,wide));
      float caps=smoothstep(.80,.93,wn(p*vec2(.23,.62)+vec2(0.,t*.35)))*smoothstep(.45,.7,wn(p*1.7+t*.2))*smoothstep(2.,5.,d)*.6;
      float foam=clamp(brim*.94+roll*(.45+.6*lace(p*1.6-t*.2,.75))+trail+caps*(1.-smoothstep(.6,2.5,wide)),0.,1.);
      // Curl round the waterline, which draws in below the bulwarks at ebb.
      float beam=abs(p.x-${g.x}.);
      if(beam<hull.z+3. && p.y>hull.x-3. && p.y<hull.y+3.){
        float u=(p.y-hull.x)/(hull.y-hull.x)*${g.stern-g.bow}.;
        float bow=max(0.,1.-u/${g.shoulder-g.bow}.);
        float stern=clamp((u-${g.stern-g.bow-15}.)/15.,0.,1.);
        float side=(length(vec2(beam/(hull.z*(1.-.1273*stern*stern)),bow))-1.)*hull.z;
        float gap=max(side,p.y-hull.y),pulse=.5+.5*sin(t*1.8+p.y*.61+curl*4.);
        float washBack=1.-smoothstep(.02,.47+.6*pulse+.36*rush,gap+.2*(curl-.63));
        col*=1.-.28*(1.-smoothstep(0.,1.45,gap));
        foam=max(foam,washBack*(.3+.62*lace(p*1.4+vec2(-t*.12,t*.32),.52*washBack)));
      }
      // Cross-currents churn white over the sunken boards, even at slack water.
      float timber=texture2D(bedMap,p/vec2(${L.x*2}.,${L.z*2}.)+.5).a;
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
    `).replace("#include <fog_fragment>","")};const s=new $(new he(720,660,24,24).rotateX(-Math.PI/2),i);return s.position.z=-40,s.receiveShadow=!0,s.renderOrder=2,s.name="Sea",s.userData.prop=s.userData.groundCover=!0,a.add(s),()=>{s.position.y=l.level.value+Ce;const e=(4.6-s.position.y)/7.4;c.set(g.bow+6.2*e**1.4,g.stern-1.2*e,g.half*(1-.34*e**1.7))}}export{I as a,Me as b,Re as c,ke as f,ze as n,We as o,Se as s,$e as t};
