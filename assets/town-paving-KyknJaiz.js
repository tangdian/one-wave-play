import"./i18n-DinzuOwW.js";import{l as V}from"./light-PrLqcpvD.js";import{b as W}from"./three-renderer-DjCNnOUR.js";import{bC as q,dd as N,de as R,cq as T,a as k,C as U,al as Y,cL as H,an as E,ch as K,bE as Q,cV as X,c_ as Z,a1 as J,a3 as $,L as ee}from"./three-core-cwktTCUo.js";const ve=7684912,we=4534066,ye=11627319,Me=2318439,be=16760137,Se=16772031,ze=12138279,Pe=2246244,te=Math.PI*2;function O(n){return()=>(n=n*16807%2147483647)/2147483647}const L=new q().toNonIndexed(),ae=new N(1),oe=new R(1),I=new Map;function _e(n,t=47){const f=O(t),i=new T({vertexColors:!0,flatShading:!0,roughness:.91}),s=[],c=[],o=new k,a=new U,e=new Q,r=new K,d=new k(0,1,0),m=new k;function u(l,p,g,w,h,S,y,M,P,C=0){const _=l.attributes.position;a.setHex(p);for(let D=0;D<_.count;D++){o.fromBufferAttribute(_,D);const F=1+C*o.y;o.set(o.x*S,o.y*y,o.z*M),P&&o.applyQuaternion(P),s.push(o.x+g,o.y+w,o.z+h),c.push(a.r*F,a.g*F,a.b*F)}}function b(l,p,g,w,h,S,y,M=0,P=0,C=0){u(L,l,p,g,w,h,S,y,M||P||C?r.setFromEuler(e.set(P,M,C,"YXZ")):void 0,.17)}function x(l,p,g,w,h,S,y,M,P=M){m.set(h-p,S-g,y-w);const C=m.length();u(L,l,(p+h)/2,(g+S)/2,(w+y)/2,M,C,P,r.setFromUnitVectors(d,m.normalize()))}function v(l,p,g,w,h,S,y=h,M=12,P=0,C=0){const _=Math.max(h,y),D=[M,h/_,y/_].join("/");let F=I.get(D);F||(F=new X(h/_,y/_,1,M).toNonIndexed(),I.set(D,F)),u(F,l,p,g,w,_,S,_,r.setFromEuler(e.set(P,C,0,"YXZ")),.24)}function j(l,p,g,w,h,S=h,y=h,M=!1){u(M?oe:ae,l,p,g,w,h,S,y,r.setFromEuler(e.set(0,f()*te,0)),.36)}function z(l,p,g,w,h=l){s.push(...p,...g,...w),a.setHex(l),c.push(a.r,a.g,a.b,a.r,a.g,a.b),a.setHex(h),c.push(a.r,a.g,a.b)}function A(){const l=new Y;l.setAttribute("position",new H(s,3)),l.setAttribute("color",new H(c,3)),l.computeVertexNormals(),l.computeBoundingBox();const p=new E(l,i);return p.castShadow=p.receiveShadow=!0,n.add(p),s.length=c.length=0,p}return{box:b,beam:x,cyl:v,clump:j,triangle:z,finish:A,rng:f,material:i}}function ne(){const t=O(4177),f=new Float32Array(512*512),i=(e,r,d)=>{f[(r%512+512)%512*512+(e%512+512)%512]+=d};for(const[e,r]of[[16,.34],[38,.26],[86,.2],[190,.14]]){const d=Float32Array.from({length:e*e},t);for(let m=0;m<512;m++)for(let u=0;u<512;u++){const b=u/512*e,x=m/512*e,v=Math.floor(b),j=Math.floor(x);let z=b-v,A=x-j;z*=z*(3-2*z),A*=A*(3-2*A);const l=(p,g)=>d[g%e*e+p%e];f[m*512+u]+=r*((l(v,j)*(1-z)+l(v+1,j)*z)*(1-A)+(l(v,j+1)*(1-z)+l(v+1,j+1)*z)*A-.5)}}for(let e=0;e<420;e++){const r=Math.floor(t()*512),d=Math.floor(t()*512),m=1.5+t()*t()*6,u=.1+t()*.2;for(let b=-Math.ceil(m*1.6);b<=m*1.6;b++)for(let x=-Math.ceil(m*1.6);x<=m*1.6;x++){const v=Math.hypot(x,b*1.25)/m;v<1.6&&i(r+x,d+b,v<1?-u*(1-v*v):u*.3*Math.sin((v-1)/.6*Math.PI))}}for(let e=0;e<90;e++){let r=t()*512,d=t()*512;const m=t()*7,u=14+t()*50,b=.05+t()*.09;for(let x=0;x<u;x++)r+=Math.cos(m),d+=Math.sin(m),i(Math.floor(r),Math.floor(d),-b*Math.sin(x/u*Math.PI))}const s=new Uint8Array(512*512*4),c=(e,r)=>f[(r+512)%512*512+(e+512)%512],o=e=>Math.max(0,Math.min(255,127.5+127.5*e));for(let e=0;e<512;e++)for(let r=0;r<512;r++)s.set([o(c(r,e)*1.5),o((c(r+1,e)-c(r-1,e))*2.2),o((c(r,e+1)-c(r,e-1))*2.2),255],4*(e*512+r));const a=new Z(s,512,512);return a.wrapS=a.wrapT=J,a.magFilter=$,a.minFilter=ee,a.generateMipmaps=a.needsUpdate=!0,a.anisotropy=8,a}let re;function se(n){return(!n.transparent||n.polygonOffset)&&(!!n.map||!!n.userData.grain)&&!n.alphaTest}function ie(n){n.uniforms.grainMap={value:re??=ne()},n.vertexShader=`varying vec3 grainPoint;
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
    }`)}const ce=new k(-.622,.284,-1).normalize();function le(n){if(V)return`
    vec2 spacing=1.1/shadowMapSize;
    vec2 uv=shadowCoord.xy;
    float coverage=0.;
    for(int j=0;j<4;j++){
      vec2 offset=vec2(j%2==0?-.75:.25,j<2?-.25:.75);
      if(j==1||j==2)offset=offset.yx;
      coverage+=.25*texture2DCompare(shadowMap,uv+offset*spacing,shadowCoord.z);
    }
    shadow=mix(1.,coverage,smoothstep(.0,.085,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))));
  `;const t=n.shadow.camera,f=t.far-t.near,i=t.right-t.left;return`
    vec2 spacing=1./shadowMapSize;
    vec2 uv=shadowCoord.xy;
    float z=shadowCoord.z;
    mat2 rotateStep=mat2(-.73737,.67549,-.67549,-.73737);
    vec2 axis=vec2(.87,.49);
    float total=0.,hits=0.;
    for(int j=0;j<10;j++){
      axis=rotateStep*axis;
      vec2 offset=axis*spacing*(.55+float(j)*.91);
      float gap=(z-unpackRGBAToDepth(texture2D(shadowMap,uv+offset)))*${f.toFixed(2)};
      float nearHit=smoothstep(.045,.205,gap);
      total+=min(gap,6.)*nearHit;
      hits+=nearHit;
    }
    float separation=total/max(hits,1.);
    float radius=1.12+min(12.,separation*(.047*shadowMapSize.x/${i.toFixed(2)}));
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
  `}const G=new WeakSet;function fe(n,t){const f=W.shadowmap_pars_fragment.replace(/#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
`+le(t)+`
`);n.traverse(i=>{if(!(i instanceof E)||!i.receiveShadow)return;const s=i.material;if(!(s instanceof T)||G.has(s))return;G.add(s);const c=!V&&se(s),o=s.onBeforeCompile,a=s.customProgramCacheKey();s.customProgramCacheKey=()=>a+"-morning"+(c?"-grain":""),s.onBeforeCompile=(e,r)=>{o.call(s,e,r),e.fragmentShader=e.fragmentShader.replace("#include <shadowmap_pars_fragment>",f),c&&ie(e)}})}function Ce(n,t,f=new k(-83,91,23)){V&&(t.shadow.mapSize.setScalar(1024),t.shadow.normalBias*=3,t.shadow.bias*=3),fe(n,t);const i=f.clone().normalize(),s=new k().crossVectors(t.up,i).normalize(),c=new k().crossVectors(i,s),o=new k,a=t.shadow.camera;return(e,r)=>{const d=r?112:45;a.right!==d&&(Object.assign(a,{left:-d,right:d,top:d,bottom:-d}),a.updateProjectionMatrix());const m=2*d/t.shadow.mapSize.x,u=2*d/t.shadow.mapSize.y;o.set(e.x,e.y+3,e.z-8),t.target.position.copy(o).addScaledVector(s,Math.round(o.dot(s)/m)*m-o.dot(s)).addScaledVector(c,Math.round(o.dot(c)/u)*u-o.dot(c)),t.position.copy(t.target.position).add(f)}}function Fe(n){const t=new Set;n.traverse(f=>{if(!(f instanceof E))return;const i=f.material;if(!(i instanceof T)||t.has(i))return;t.add(i);const s=i.onBeforeCompile,c=i.customProgramCacheKey();i.customProgramCacheKey=()=>c+"-fibre",i.onBeforeCompile=(o,a)=>{s.call(i,o,a),o.uniforms.skyRim={value:ce},o.fragmentShader=`uniform vec3 skyRim;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 rimDir=mat3(viewMatrix)*skyRim;
        float edgeLight=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.35);
        float backlight=smoothstep(-.42,.45,dot(normal,rimDir));
        outgoingLight+=vec3(1.,.673,.32)*edgeLight*backlight*(.096+.314*smoothstep(.08,.69,-rimDir.z));
        #include <opaque_fragment>
      `)}})}const me=[-26,-24,53,48,8],pe=[[-56,-22,24,30],[32,-60,14,32],[36,52,24,6]],de=[[-46,-60,14,32],[-27,32,10,20],[17,32,10,20]];function B(n,t,[f,i,s,c,o=0]){const a=Math.max(0,Math.abs(n-f-s/2)-s/2+o),e=Math.max(0,Math.abs(t-i-c/2)-c/2+o);return a*a+e*e<=o*o}function ke(n,t){for(const f of pe)if(B(n,t,f))return"board";if(B(n,t,me))return"stone";for(const f of de)if(B(n,t,f))return"stone";return"turf"}export{be as a,fe as b,me as c,O as d,pe as e,de as f,ie as g,Me as h,Se as i,ye as j,we as k,Pe as l,ce as m,ke as n,ve as o,Fe as p,ze as r,Ce as s,te as t,_e as w};
