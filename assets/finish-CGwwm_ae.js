import{d as _}from"./sunlight-DKlIUG82.js";import{an as T,c$ as R,ak as P,B as U,d4 as q,a1 as A,a3 as j,cg as F,cq as p}from"./three-core-CcEycMgp.js";const I={value:0};let l;function L(){if(l)return l;const e=256,t=new Uint8Array(e*e*4),c=_(904),r=a=>a*a*(3-2*a);function o(a,v=a){const n=Float32Array.from({length:a*v},c);return(s,d)=>{const k=s*a,W=d*v,h=Math.floor(k),m=Math.floor(W),f=r(k-h),S=r(W-m),u=(B,E)=>n[E%v*a+B%a];return(u(h,m)*(1-f)+u(h+1,m)*f)*(1-S)+(u(h,m+1)*(1-f)+u(h+1,m+1)*f)*S}}const i=[o(6),o(13),o(29)],x=[o(17),o(41),o(89)],w=[o(37,3),o(83,5)],b=[o(11,71),o(23,128)];for(let a=0;a<e;a++)for(let v=0;v<e;v++){const n=v/e,s=a/e,d=4*(a*e+v);t[d]=255*(i[0](n,s)*.58+i[1](n,s)*.28+i[2](n,s)*.14),t[d+1]=255*(x[0](n,s)*.5+x[1](n,s)*.3+x[2](n,s)*.2),t[d+2]=255*(w[0](n,s)*.6+w[1](n,s)*.4),t[d+3]=255*(b[0](n,s)*.55+b[1](n,s)*.45)}return l=new q(t,e,e),l.wrapS=l.wrapT=A,l.magFilter=l.minFilter=j,l.needsUpdate=!0,l}const C=()=>({noiseSheet:{value:L()},auroraTime:I}),J=[.052,.062,.205],D=`
  uniform sampler2D noiseSheet;
  uniform float auroraTime;
  // One hanging curtain: a sharp lower hem that wanders, rays above it, and gaps where it thins out.
  vec3 curtain(float a,float h,float hem,float tall,float turns,float seed,vec3 low,vec3 high){
    float t=auroraTime*.0032;
    float bend=texture2D(noiseSheet,vec2(a*turns+t+seed,seed*.37+t*.6)).r-.5;
    float fold=texture2D(noiseSheet,vec2(a*turns*2.+bend*.42-t*1.4,seed*.71)).r;
    float edge=hem+bend*tall*1.15+(fold-.5)*tall*.55;
    float x=(h-edge)/tall;
    if(x<-.1||x>2.)return vec3(0.);
    float rays=texture2D(noiseSheet,vec2(a*turns*3.+bend*.9+seed,.13*x+t*1.7+seed)).b;
    float there=smoothstep(.36,.62,texture2D(noiseSheet,vec2(a*turns-t*.7+seed*2.3,seed*.19+.5)).r);
    float body=smoothstep(-.05,.045,x)*exp(-x*2.1)+.45*exp(-abs(x-.01)*22.);
    vec3 c=mix(low,high,smoothstep(.12,.95,x));
    return c*body*there*(.34+1.05*smoothstep(.28,.78,rays));
  }
  /** The same sky for mirrors: no stars, and only the two large curtains. */
  vec3 nightMirror(vec3 dir){
    float h=asin(clamp(dir.y,-1.,1.)),up=max(0.,h),a=atan(dir.x,-dir.z)*.15915494,north=.5-.5*dir.z;
    vec3 sky=mix(vec3(.052,.056,.2),vec3(.018,.026,.12),smoothstep(.0,.42,up));
    sky=mix(sky,vec3(.007,.01,.055),smoothstep(.36,1.25,up))+vec3(.0,.07,.062)*north*exp(-up*6.)+vec3(.07,.012,.12)*(1.-north)*exp(-up*4.5);
    return sky+curtain(a,h,.2,.36,1.,.12,vec3(.1,1.02,.52),vec3(.44,.13,.95))+curtain(a,h,.45,.46,1.,.57,vec3(.09,.86,.72),vec3(.44,.13,.95))*.9;
  }
  vec3 nightAt(vec3 dir,float stars){
    float h=asin(clamp(dir.y,-1.,1.)),up=max(0.,h);
    float a=atan(dir.x,-dir.z)*.15915494;
    vec3 sky=mix(vec3(.052,.056,.2),vec3(.018,.026,.12),smoothstep(.0,.42,up));
    sky=mix(sky,vec3(.007,.01,.055),smoothstep(.36,1.25,up));
    // The north glows green behind the mountains, the east violet.
    float north=.5+.5*dir.z*-1.;
    sky+=vec3(.0,.07,.062)*north*exp(-up*6.)+vec3(.07,.012,.12)*(1.-north)*exp(-up*4.5);
    vec3 green=vec3(.1,1.02,.52),mint=vec3(.09,.86,.72),violet=vec3(.44,.13,.95),rose=vec3(.72,.16,.86);
    vec3 glow=curtain(a,h,.2,.3,1.,.12,green,violet);
    glow+=curtain(a,h,.45,.42,1.,.57,mint,violet)*.8;
    glow+=curtain(a,h,.072,.13,2.,.33,green*.8,rose*.8)*.85;
    glow+=curtain(a,h,.052,.095,3.,.74,mint*.65,violet)*.8;
    glow+=curtain(a,h,.82,.5,1.,.81,violet,rose)*.55;
    sky+=glow*smoothstep(1.45,.95,h);
    if(stars>0.){
      vec3 q=dir*92.;
      vec3 cell=floor(q),p=fract(q)-.5;
      float s=fract(sin(dot(cell,vec3(12.99,78.23,37.72)))*43758.55);
      float lit=smoothstep(.985,1.,s)*smoothstep(.34,.0,length(p))*(.6+.4*sin(auroraTime*1.7+s*400.));
      sky+=vec3(.8,.9,1.)*lit*stars*smoothstep(.04,.3,h)*(1.-min(1.,dot(glow,vec3(.6))));
    }
    return sky;
  }
`;function Q(e){const t=new T(new R(318,48,24),new P({side:U,depthWrite:!1,uniforms:C(),vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
      ${D}
      void main(){
        gl_FragColor=vec4(nightAt(normalize(ray),1.),1.);
        #include <colorspace_fragment>
      }`}));return t.renderOrder=-12,t.frustumCulled=!1,e.add(t),c=>t.position.copy(c.position)}const O=`
  vec4 iceWorld=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  iceWorld=instanceMatrix*iceWorld;
  #endif
  vWorld=(modelMatrix*iceWorld).xyz;`;function g(e,t,c,r,o={}){return e.customProgramCacheKey=()=>"ice-"+t,e.onBeforeCompile=i=>{Object.assign(i.uniforms,C(),o),i.vertexShader=`varying vec3 vWorld;
`+i.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+O),i.fragmentShader=`varying vec3 vWorld;
`+D+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+c).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+r)},e.userData.prop=!0,e}const y=`
  vec3 iceEye=normalize(cameraPosition-vWorld);
  vec3 iceUp=inverseTransformDirection(normal,viewMatrix);
  vec3 iceBack=reflect(-iceEye,iceUp);
  float rim=pow(1.-clamp(dot(iceUp,iceEye),0.,1.),3.);`,M=`
  vec2 wash=vWorld.xz*.052+vWorld.y*vec2(.031,.047);
  float broad=texture2D(noiseSheet,wash).r;
  float tooth=texture2D(noiseSheet,vec2(vWorld.x+vWorld.z,vWorld.y*1.7)*.11).a;`,N=()=>g(new p({vertexColors:!0,roughness:.34}),"block",M+`
  diffuseColor.rgb*=.74+.34*broad+.3*tooth;`,y+`
  float thin=smoothstep(-1.7,.3,vWorld.y);
  vec3 body=diffuseColor.rgb;
  totalEmissiveRadiance+=body*vec3(.1,.27,.32)*(.55+.75*thin);
  // Light that has travelled through the block comes out greener at the waterline.
  totalEmissiveRadiance+=vec3(.0,.2,.19)*exp(-abs(vWorld.y+1.25)*1.9)*(.5+broad);
  totalEmissiveRadiance+=nightMirror(normalize(vec3(iceBack.x,abs(iceBack.y)+.08,iceBack.z)))*(.1+.72*rim);`),$=()=>g(new p({vertexColors:!0,roughness:.16}),"crystal",`
  vec3 within=normalize(vWorld-cameraPosition);
  float vein=texture2D(noiseSheet,vWorld.xy*.045+within.xz*.35).r*.6+texture2D(noiseSheet,vWorld.zy*.07-within.xy*.5).g*.4;
  diffuseColor.rgb*=.62+.72*vein;`,y+`
  float beat=.82+.18*sin(auroraTime*.9+vWorld.x*.11+vWorld.z*.07);
  float spark=smoothstep(.6,.86,vein);
  totalEmissiveRadiance+=diffuseColor.rgb*(.53+.72*vein*vein)*beat+diffuseColor.rgb*spark*.78;
  totalEmissiveRadiance+=vec3(.008,.24,.31)*exp(-.22*max(0.,vWorld.y-2.))*beat;
  totalEmissiveRadiance+=vec3(.5,.72,1.)*rim*.34+nightMirror(normalize(vec3(iceBack.x,abs(iceBack.y)+.05,iceBack.z)))*(.14+.5*rim);`),G=`
  vec3 grainAt=floor(vWorld*26.);
  float glint=fract(sin(dot(grainAt,vec3(17.13,91.7,43.31)))*24634.63);
  float facing=fract(glint*37.+dot(normalize(cameraPosition-vWorld),vec3(2.1,3.7,1.3))*1.6);
  float twinkle=smoothstep(.988,1.,glint)*smoothstep(.62,1.,facing)*smoothstep(34.,9.,distance(cameraPosition,vWorld));`,V=()=>g(new p({vertexColors:!0,roughness:.86,color:14278388}),"snow",M+`
  diffuseColor.rgb*=.86+.17*broad+.1*tooth;`,y+G+`
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(.035,.055,.13)*(1.2-.6*iceUp.y);
  totalEmissiveRadiance+=vec3(.55,.75,1.)*twinkle*.7;`),z=e=>{const t=g(new p({vertexColors:!0,roughness:.95,color:e?12831989:8224952,fog:!1}),"far"+e,"",`
  float deep=mix(.93,${e?".53":".67"},smoothstep(-4.,58.,vWorld.y));
  vec3 airs=vec3(.052,.062,.205)+vec3(0.,.04,.04)*smoothstep(0.,-200.,vWorld.z);`,{}),c=t.onBeforeCompile;return t.onBeforeCompile=(r,o)=>{c.call(t,r,o),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,airs,deep);
#include <opaque_fragment>`)},t};function X(e){const t={tile:N(),glaze:$(),leaf:V()},c={leaf:z(!0),stone:z(!1)};for(const[r,o]of Object.entries(t))o.userData.finish="ice-"+r;return e.traverse(r=>{if(!(r instanceof F)||!r.name.startsWith("Ice")||r.name.endsWith("shadow"))return;const o=r.material.userData.finish,i=r.name.startsWith("IcePeak")?c:t;i[o]&&(r.material=i[o])}),t}export{C as a,D as b,G as c,Q as d,I as e,J as h,y as m,L as n,X as r,V as s,O as w};
