import{e as C,f as P}from"./boom-C1h06BI5.js";import{g as T,e as W,n as _,d as M,a as F,m as z,r as $,i as q}from"./layout-iGi5fp5d.js";import{cq as D,an as k,av as E,c$ as B,ak as K,B as G,d4 as N,i as U,H as X,a3 as O,dg as R,ck as H,S as Y,cW as Z,a1 as I}from"./three-core-CcEycMgp.js";import{m as V}from"./craft-DgSD0pe_.js";import{d as J}from"./sunlight-DKlIUG82.js";function Q(o){return o.userData.sea??={level:{value:W},damp:{value:T},rush:{value:0},alarm:{value:0},time:{value:0}}}const v={x:190,z:125};let x;function j(){if(x)return x;const o=v.x*4,a=v.z*4,s=new Uint16Array(o*a*4),r=new Float32Array(o*a),l=R.toHalfFloat,e=_.filter(n=>/^Rock/.test(n.model));for(let n=0;n<a;n++)for(let t=0;t<o;t++){const p=(t+.5)/2-v.x,c=(n+.5)/2-v.z,h=(n*o+t)*4;let i=z(p,c),u=0;const f=c>=M.sea&&c<M.land&&F.some(d=>p>=d.left&&p<d.right);f&&(i=$(c)),c<60&&(u=1-Math.abs(Math.abs(p)-q(c))/8);for(const d of e){const y=Math.hypot(p-d.x,c-d.z)-d.w/2;y<.1&&(i=Math.max(i,i+(2-i)*Math.min(1,1.6*(.1-y))))}r[n*o+t]=f?i:z(p,c),s[h]=l(i),s[h+1]=l(Math.max(0,u)),s[h+3]=l(f?1:0)}const m=(n,t)=>r[Math.min(a-1,Math.max(0,t))*o+Math.min(o-1,Math.max(0,n))];for(let n=0;n<a;n++)for(let t=0;t<o;t++){let p=0;for(const c of[6,12,20])p+=Math.hypot(m(t+c,n)-m(t-c,n),m(t,n+c)-m(t,n-c))/c/3;s[(n*o+t)*4+2]=l(p)}return x=new N(s,o,a,U,X),x.minFilter=x.magFilter=O,x.needsUpdate=!0,x}const ee=`
  float wh(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
  float wn(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
    return mix(mix(wh(i),wh(i+vec2(1.,0.)),f.x),mix(wh(i+vec2(0.,1.)),wh(i+vec2(1.,1.)),f.x),f.y);}
`,L=`
  #define SKY 0
  uniform sampler2D panorama;
  ${P}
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
`;function ce(o){const a=new k(new B(304,48,32),new K({side:G,depthWrite:!1,uniforms:{panorama:{value:C()}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;${L}
      void main(){gl_FragColor=vec4(seaSky(normalize(ray)),1.);
        #include <colorspace_fragment>
      }`}));return a.renderOrder=-11,a.name="Open sky",o.add(a),s=>a.position.copy(s.position)}const ae=`
  uniform sampler2D bedMap;
  vec3 floorAt(vec2 p){return texture2D(bedMap,p/vec2(${v.x*2}.,${v.z*2}.)+.5).rgb;}
  // White threads round clear holes. The holes close as full goes to 1.
  float lace(vec2 p,float full){
    vec2 q=p+1.1*vec2(wn(p*.8),wn(p*.8+7.));
    float a=abs(wn(q*1.25)-.5),b=abs(wn(q*2.6+3.)-.5);
    return max(1.-smoothstep(.02,.05+.42*full,a),(1.-smoothstep(.01,.04+.34*full,b))*.8);
  }
`,pe=`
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
`,te=.022;function fe(o,a){const s=Q(o),r=new D({color:16777215,roughness:1,metalness:0,envMapIntensity:0,transparent:!0,depthWrite:!1});r.customProgramCacheKey=()=>"harbor-sea",r.onBeforeCompile=e=>{Object.assign(e.uniforms,{level:s.level,rush:s.rush,seaTime:s.time,bedMap:{value:j()},panorama:{value:C()},sunward:{value:a.clone().normalize()}}),e.vertexShader=`varying vec3 waterAt;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
waterAt=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 waterAt;uniform float level,rush,seaTime;uniform vec3 sunward;
      ${ee}${L}${ae}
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
      float timber=texture2D(bedMap,p/vec2(${v.x*2}.,${v.z*2}.)+.5).a;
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
    `).replace("#include <fog_fragment>","")};const l=new k(new E(720,660,24,24).rotateX(-Math.PI/2),r);return l.position.z=-40,l.receiveShadow=!0,l.renderOrder=2,l.name="Sea",l.userData.prop=l.userData.groundCover=!0,o.add(l),()=>{l.position.y=s.level.value+te}}function oe(){const o=document.createElement("canvas"),a=512,s=J(707);o.width=o.height=a;const r=o.getContext("2d");r.fillStyle="#808080",r.fillRect(0,0,a,a);for(const[n,t,p,c]of[[640,80,26,.17],[2600,34,10,.19],[4700,19,3,.15]])for(let h=0;h<n;h++){const i=a*s(),u=a*s(),f=t*(.32+s()),d=p*(.26+s()),y=.16*Math.sin(i*.0245)+.2*s()-.23;r.fillStyle=s()<.5?"#fff":"#000",r.globalAlpha=c*(.4+s());for(const A of i+f>a?[0,-a]:[0])for(const S of[0,u<a/2?a:-a]){if(S&&Math.abs(u+S-a/2)>a/2+p+t*.43)continue;const g=i+A,w=u+S,b=y*f;r.beginPath(),r.moveTo(g,w),r.lineTo(g+f*.23,w+b*.23-d*.31),r.lineTo(g+f,w+b),r.lineTo(g+f*.81,w+b*.81+d*.48),r.lineTo(g+f*.36,w+b*.36+d*.6),r.lineTo(g+f*.07,w+d*.44),r.fill()}}const l=document.createElement("canvas");l.width=l.height=a;const e=l.getContext("2d");e.filter="blur(2.2px)";for(const n of[-a,0,a])for(const t of[-a,0,a])e.drawImage(o,n,t);const m=new Z(l);return m.wrapS=m.wrapT=I,m.anisotropy=2,m}function me(o,...a){const s=oe(),r=new Set(a);o.traverse(e=>{e instanceof k&&e.material instanceof D&&!e.material.transparent&&!e.material.emissive.getHex()&&!e.userData.groundCover&&!e.userData.prop&&r.add(e.material)});const l=[...r].find(e=>e.userData.finish==="stone")?.map??new H().load(V);l.colorSpace=Y,l.anisotropy=8;for(const e of r){const m=e.onBeforeCompile,n=e.customProgramCacheKey(),t=e.userData.finish,p=e.map&&t,c=e.map&&!e.vertexColors,h=e.userData.roadGrain??"";c&&(e.bumpMap=e.map,e.bumpScale=.29,e.map.anisotropy=8),e.customProgramCacheKey=()=>n+"-pigment-"+(t??"")+(c?"road":"")+h,e.onBeforeCompile=function(i,u){if(m.call(this,i,u),i.uniforms.pigment={value:s},i.uniforms.workshopAtlas={value:l},p){const f=t==="stone"?"vec2 uv=.51+.48*abs(fract(.5*vMapUv)*2.-1.);diffuseColor.rgb*=.56+.82*texture2D(map,uv).g;":t==="wood"?"vec2 uv=.009+.482*abs(fract(vMapUv*.5)*2.-1.);diffuseColor.rgb*=.35+2.08*texture2D(map,uv).r;":"vec2 uv=vec2(.009,.51)+.48*abs(fract(vMapUv*.5)*2.-1.);diffuseColor.rgb*=.86+1.6*texture2D(map,uv).g;";i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>","{"+f+"}")}i.vertexShader=`varying vec3 localPoint;
`+i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        localPoint=position;
      `),i.fragmentShader=`uniform sampler2D pigment,workshopAtlas; varying vec3 localPoint;
`+i.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 N=abs(cross(dFdx(localPoint),dFdy(localPoint)));
        vec2 plane=N.y>max(N.x,N.z)?localPoint.xz:(N.x>N.z?localPoint.zy:localPoint.xy);
        vec2 coord=plane*.084;
        vec2 folded=.51+.48*abs(fract(plane*.087)*2.-1.);
        float mineral=texture2D(workshopAtlas,folded).g;
        diffuseColor.rgb*=.756+.46*mineral;
        float broad=texture2D(pigment,coord).r-.5;
        float fine=texture2D(pigment,coord*3.14+vec2(.13,.36)).r-.5;
        float stroke=broad*.57+fine*.46;
        diffuseColor.rgb*=1.+vec3(1.05,.89,.70)*stroke;
        diffuseColor.rgb+=vec3(.032,.024,.012)*max(0.,stroke);
        ${h}
        `)}}}export{L as a,j as b,fe as c,ae as f,ee as n,ce as o,me as p,Q as s,pe as t};
