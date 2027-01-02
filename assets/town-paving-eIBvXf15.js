import"./i18n-CZw-8AD5.js";import{l as V}from"./light-PrLqcpvD.js";import{b as K}from"./three-renderer-CyiPFgX2.js";import{bC as Q,de as X,df as Z,cq as T,a as k,C as J,al as $,cL as H,an as E,ch as ee,bE as te,cW as oe,c$ as q,a1 as G,a3 as N,L as O,g as ae,cy as B,aE as ne}from"./three-core-rP5VFwKs.js";const Fe=7684912,_e=4534066,Ce=11627319,ke=2318439,De=16760137,Ae=16772031,je=12138279,Be=2246244,re=Math.PI*2;function R(n){return()=>(n=n*16807%2147483647)/2147483647}const W=new Q().toNonIndexed(),se=new X(1),ie=new Z(1),I=new Map;function Ve(n,t=47){const c=R(t),l=new T({vertexColors:!0,flatShading:!0,roughness:.91}),r=[],a=[],i=new k,s=new J,e=new te,o=new ee,d=new k(0,1,0),f=new k;function h(m,v,w,y,x,P,M,S,_,D=0){const C=m.attributes.position;s.setHex(v);for(let j=0;j<C.count;j++){i.fromBufferAttribute(C,j);const A=1+D*i.y;i.set(i.x*P,i.y*M,i.z*S),_&&i.applyQuaternion(_),r.push(i.x+w,i.y+y,i.z+x),a.push(s.r*A,s.g*A,s.b*A)}}function u(m,v,w,y,x,P,M,S=0,_=0,D=0){h(W,m,v,w,y,x,P,M,S||_||D?o.setFromEuler(e.set(_,S,D,"YXZ")):void 0,.17)}function g(m,v,w,y,x,P,M,S,_=S){f.set(x-v,P-w,M-y);const D=f.length();h(W,m,(v+x)/2,(w+P)/2,(y+M)/2,S,D,_,o.setFromUnitVectors(d,f.normalize()))}function p(m,v,w,y,x,P,M=x,S=12,_=0,D=0){const C=Math.max(x,M),j=[S,x/C,M/C].join("/");let A=I.get(j);A||(A=new oe(x/C,M/C,1,S).toNonIndexed(),I.set(j,A)),h(A,m,v,w,y,C,P,C,o.setFromEuler(e.set(_,D,0,"YXZ")),.24)}function z(m,v,w,y,x,P=x,M=x,S=!1){h(S?ie:se,m,v,w,y,x,P,M,o.setFromEuler(e.set(0,c()*re,0)),.36)}function b(m,v,w,y,x=m){r.push(...v,...w,...y),s.setHex(m),a.push(s.r,s.g,s.b,s.r,s.g,s.b),s.setHex(x),a.push(s.r,s.g,s.b)}function F(){const m=new $;m.setAttribute("position",new H(r,3)),m.setAttribute("color",new H(a,3)),m.computeVertexNormals(),m.computeBoundingBox();const v=new E(m,l);return v.castShadow=v.receiveShadow=!0,n.add(v),r.length=a.length=0,v}return{box:u,beam:g,cyl:p,clump:z,triangle:b,finish:F,rng:c,material:l}}function ce(){const t=R(4177),c=new Float32Array(512*512),l=(e,o,d)=>{c[(o%512+512)%512*512+(e%512+512)%512]+=d};for(const[e,o]of[[16,.34],[38,.26],[86,.2],[190,.14]]){const d=Float32Array.from({length:e*e},t);for(let f=0;f<512;f++)for(let h=0;h<512;h++){const u=h/512*e,g=f/512*e,p=Math.floor(u),z=Math.floor(g);let b=u-p,F=g-z;b*=b*(3-2*b),F*=F*(3-2*F);const m=(v,w)=>d[w%e*e+v%e];c[f*512+h]+=o*((m(p,z)*(1-b)+m(p+1,z)*b)*(1-F)+(m(p,z+1)*(1-b)+m(p+1,z+1)*b)*F-.5)}}for(let e=0;e<420;e++){const o=Math.floor(t()*512),d=Math.floor(t()*512),f=1.5+t()*t()*6,h=.1+t()*.2;for(let u=-Math.ceil(f*1.6);u<=f*1.6;u++)for(let g=-Math.ceil(f*1.6);g<=f*1.6;g++){const p=Math.hypot(g,u*1.25)/f;p<1.6&&l(o+g,d+u,p<1?-h*(1-p*p):h*.3*Math.sin((p-1)/.6*Math.PI))}}for(let e=0;e<90;e++){let o=t()*512,d=t()*512;const f=t()*7,h=14+t()*50,u=.05+t()*.09;for(let g=0;g<h;g++)o+=Math.cos(f),d+=Math.sin(f),l(Math.floor(o),Math.floor(d),-u*Math.sin(g/h*Math.PI))}const r=new Uint8Array(512*512*4),a=(e,o)=>c[(o+512)%512*512+(e+512)%512],i=e=>Math.max(0,Math.min(255,127.5+127.5*e));for(let e=0;e<512;e++)for(let o=0;o<512;o++)r.set([i(a(o,e)*1.5),i((a(o+1,e)-a(o-1,e))*2.2),i((a(o,e+1)-a(o,e-1))*2.2),255],4*(e*512+o));const s=new q(r,512,512);return s.wrapS=s.wrapT=G,s.magFilter=N,s.minFilter=O,s.generateMipmaps=s.needsUpdate=!0,s.anisotropy=8,s}let le;function fe(n){return(!n.transparent||n.polygonOffset)&&(!!n.map||!!n.userData.grain)&&!n.alphaTest}function ue(n){n.uniforms.grainMap={value:le??=ce()},n.vertexShader=`varying vec3 grainPoint;
`+n.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    vec4 grainAt=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      grainAt=instanceMatrix*grainAt;
    #endif
    grainPoint=(modelMatrix*grainAt).xyz;`),n.fragmentShader=`varying vec3 grainPoint;
uniform sampler2D grainMap;
`+n.fragmentShader.replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    {
      float close=1.-smoothstep(7.,24.,length(vViewPosition));
      if(close>0.){
        vec3 side=abs(cross(dFdx(grainPoint),dFdy(grainPoint)));
        bool flat_=side.y>max(side.x,side.z),east=side.x>side.z;
        vec2 at=flat_?grainPoint.xz:east?grainPoint.zy:grainPoint.xy;
        vec3 a=texture2D(grainMap,at*.52).rgb-.5;
        vec3 b=texture2D(grainMap,vec2(at.y,-at.x)*1.37+.31).rgb-.5;
        float tone=a.r*.62+b.r*.5;
        diffuseColor.rgb*=1.+close*tone*.62;
        vec2 slope=(a.gb+vec2(-b.b,b.g)*.8)*close*.62;
        vec3 tilt=flat_?vec3(slope.x,0.,slope.y):east?vec3(0.,slope.y,slope.x):vec3(slope,0.);
        normal=normalize(normal-mat3(viewMatrix)*tilt);
        roughnessFactor=clamp(roughnessFactor-close*tone*.35,.12,1.);
      }
    }`)}function me(){const t=new Float32Array(65536);let c=19271;for(const[a,i]of[[5,.54],[10,.28],[20,.13],[40,.06],[80,.025]]){const s=Float32Array.from({length:a*a},()=>(c=c*16807%2147483647)/2147483647-.5),e=(o,d)=>s[d%a*a+o%a];for(let o=0;o<256;o++){const d=o*a/256,f=Math.floor(d),h=B.smoothstep(d-f,0,1);for(let u=0;u<256;u++){const g=u*a/256,p=Math.floor(g),z=B.smoothstep(g-p,0,1),b=B.lerp(e(p,f),e(p+1,f),z),F=B.lerp(e(p,f+1),e(p+1,f+1),z);t[o*256+u]+=i*B.lerp(b,F,h)}}}const l=Uint8Array.from(t,a=>B.clamp(128+a*300,0,255)),r=new q(l,256,256,ne);return r.wrapS=r.wrapT=G,r.magFilter=N,r.minFilter=O,r.generateMipmaps=r.needsUpdate=!0,r}let pe;function de(){return pe??=me()}function he(n,t){const c=new ae(n.x,n.z).divideScalar(n.y),l=new k(0,0,t);return{update(r){l.x=.39-r*.0024,l.y=.72+r*82e-5},apply(r){r.uniforms.cloudSheet={value:de()},r.uniforms.cloudSlope={value:c},r.uniforms.cloudDrift={value:l},r.fragmentShader=`
        uniform sampler2D cloudSheet;
        uniform vec2 cloudSlope;
        uniform vec3 cloudDrift;
      `+r.fragmentShader.replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        {
          vec3 world=cameraPosition-vViewPosition*mat3(viewMatrix);
          vec2 at=world.xz-cloudSlope*world.y;
          vec2 uv=mat2(.0061,.0031,-.0023,.0084)*at+cloudDrift.xy;
          float bank=texture2D(cloudSheet,uv).r;
          float shade=smoothstep(.44,.72,bank)*cloudDrift.z;
          vec3 sunlit=vec3(1.035,1.025,1.)-shade*vec3(.63,.52,.31);
          reflectedLight.directDiffuse*=sunlit;
          reflectedLight.directSpecular*=sunlit;
        }
      `)}}}const ge=new k(-.622,.284,-1).normalize();function ve(n){if(V)return`
    vec2 spacing=1.1/shadowMapSize;
    vec2 uv=shadowCoord.xy;
    float coverage=0.;
    for(int j=0;j<4;j++){
      vec2 offset=vec2(j%2==0?-.75:.25,j<2?-.25:.75);
      if(j==1||j==2)offset=offset.yx;
      coverage+=.25*texture2DCompare(shadowMap,uv+offset*spacing,shadowCoord.z);
    }
    shadow=mix(1.,coverage,smoothstep(.0,.085,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))));
  `;const t=n.shadow.camera,c=t.far-t.near,l=t.right-t.left;return`
    vec2 spacing=1./shadowMapSize;
    vec2 uv=shadowCoord.xy;
    float z=shadowCoord.z;
    mat2 rotateStep=mat2(-.73737,.67549,-.67549,-.73737);
    vec2 axis=vec2(.87,.49);
    float total=0.,hits=0.;
    for(int j=0;j<10;j++){
      axis=rotateStep*axis;
      vec2 offset=axis*spacing*(.55+float(j)*.91);
      float gap=(z-unpackRGBAToDepth(texture2D(shadowMap,uv+offset)))*${c.toFixed(2)};
      float nearHit=smoothstep(.045,.205,gap);
      total+=min(gap,6.)*nearHit;
      hits+=nearHit;
    }
    float separation=total/max(hits,1.);
    float radius=1.12+min(12.,separation*(.047*shadowMapSize.x/${l.toFixed(2)}));
    // With no blocker the radius is only 1.12 texels. Use a small disk
    // here and preserve the full filter wherever a penumbra can form.
    int taps=hits==0.?8:32;
    // Rotate the sampling spiral slightly per pixel to avoid
    // quantized steps on the much wider shadows beneath the trees.
    float angle=.38*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    axis=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*axis;
    float coverage=0.;
    for(int j=0;j<taps;j++){
      axis=rotateStep*axis;
      float size=sqrt((float(j)+.45)/float(taps))*radius;
      float bias=min(.00023,size*.000039);
      coverage+=texture2DCompare(shadowMap,uv+axis*spacing*size,z-bias);
    }
    float fade=smoothstep(.0,.085,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
    shadow=mix(1.,coverage/float(taps),fade);
  `}const U=new WeakSet,Y=new WeakMap;function xe(n,t){const c=Y.get(t),l=K.shadowmap_pars_fragment.replace(/#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
`+ve(t)+`
`);n.traverse(r=>{if(!(r instanceof E)||!r.receiveShadow)return;const a=r.material;if(!(a instanceof T)||U.has(a))return;U.add(a);const i=!V&&fe(a),s=a.onBeforeCompile,e=a.customProgramCacheKey();a.customProgramCacheKey=()=>e+"-morning"+(i?"-grain":"")+(c?"-clouds":""),a.onBeforeCompile=(o,d)=>{s.call(a,o,d),o.fragmentShader=o.fragmentShader.replace("#include <shadowmap_pars_fragment>",l),i&&ue(o),c?.apply(o)}})}function Le(n,t,c=new k(-83,91,23),l=.88){V&&(t.shadow.mapSize.setScalar(1024),t.shadow.normalBias*=3,t.shadow.bias*=3);const r=V||n.userData.noSun||!l?void 0:he(c,l);r&&Y.set(t,r),xe(n,t);const a=c.clone().normalize(),i=new k().crossVectors(t.up,a).normalize(),s=new k().crossVectors(a,i),e=new k,o=t.shadow.camera;return(d,f,h=0)=>{r?.update(h);const u=f?112:45;o.right!==u&&(Object.assign(o,{left:-u,right:u,top:u,bottom:-u}),o.updateProjectionMatrix());const g=2*u/t.shadow.mapSize.x,p=2*u/t.shadow.mapSize.y;e.set(d.x,d.y+3,d.z-8),t.target.position.copy(e).addScaledVector(i,Math.round(e.dot(i)/g)*g-e.dot(i)).addScaledVector(s,Math.round(e.dot(s)/p)*p-e.dot(s)),t.position.copy(t.target.position).add(c)}}function Te(n){const t=new Set;n.traverse(c=>{if(!(c instanceof E))return;const l=c.material;if(!(l instanceof T)||t.has(l))return;t.add(l);const r=l.onBeforeCompile,a=l.customProgramCacheKey();l.customProgramCacheKey=()=>a+"-fibre",l.onBeforeCompile=(i,s)=>{r.call(l,i,s),i.uniforms.skyRim={value:ge},i.fragmentShader=`uniform vec3 skyRim;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 rimDir=mat3(viewMatrix)*skyRim;
        float edgeLight=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.35);
        float backlight=smoothstep(-.42,.45,dot(normal,rimDir));
        outgoingLight+=vec3(1.,.673,.32)*edgeLight*backlight*(.096+.314*smoothstep(.08,.69,-rimDir.z));
        #include <opaque_fragment>
      `)}})}const we=[-26,-24,53,48,8],ye=[[-56,-22,24,30],[32,-60,14,32],[36,52,24,6]],Me=[[-46,-60,14,32],[-27,32,10,20],[17,32,10,20]];function L(n,t,[c,l,r,a,i=0]){const s=Math.max(0,Math.abs(n-c-r/2)-r/2+i),e=Math.max(0,Math.abs(t-l-a/2)-a/2+i);return s*s+e*e<=i*i}function Ee(n,t){for(const c of ye)if(L(n,t,c))return"board";if(L(n,t,we))return"stone";for(const c of Me)if(L(n,t,c))return"stone";return"turf"}export{De as a,de as b,xe as c,R as d,we as e,ye as f,ue as g,Me as h,ke as i,Ae as j,Ce as k,_e as l,ge as m,Be as n,Fe as o,Ee as p,Te as q,je as r,Le as s,re as t,Ve as w};
