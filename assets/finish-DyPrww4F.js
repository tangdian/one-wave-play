import{d as R}from"./town-paving-eIBvXf15.js";import{an as P,cT as E,ak as B,B as I,c$ as U,a1 as j,a3 as N,cq as y,D as q,cZ as A,S as F,cg as Q}from"./three-core-rP5VFwKs.js";const z={value:0};let g;function Z(){if(g)return g;const t=256,e=new Uint8Array(t*t*4),i=R(904),f=c=>c*c*(3-2*c);function n(c,l=c){const a=Float32Array.from({length:c*l},i);return(o,v)=>{const h=o*c,m=v*l,u=Math.floor(h),x=Math.floor(m),b=f(h-u),W=f(m-x),S=(T,_)=>a[_%l*c+T%c];return(S(u,x)*(1-b)+S(u+1,x)*b)*(1-W)+(S(u,x+1)*(1-b)+S(u+1,x+1)*b)*W}}const r=[n(6),n(13),n(29)],s=[n(17),n(41),n(89)],d=[n(37,3),n(83,5)],p=[n(11,71),n(23,128)];for(let c=0;c<t;c++)for(let l=0;l<t;l++){const a=l/t,o=c/t,v=4*(c*t+l);e[v]=255*(r[0](a,o)*.58+r[1](a,o)*.28+r[2](a,o)*.14),e[v+1]=255*(s[0](a,o)*.5+s[1](a,o)*.3+s[2](a,o)*.2),e[v+2]=255*(d[0](a,o)*.6+d[1](a,o)*.4),e[v+3]=255*(p[0](a,o)*.55+p[1](a,o)*.45)}return g=new U(e,t,t),g.wrapS=g.wrapT=j,g.magFilter=g.minFilter=N,g.needsUpdate=!0,g}const L=()=>({noiseSheet:{value:Z()},auroraTime:z}),ee=[.052,.062,.205],C=`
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
    sky+=glow*(1.-smoothstep(.95,1.45,h));
    if(stars>0.){
      vec3 q=dir*92.;
      vec3 cell=floor(q),p=fract(q)-.5;
      float s=fract(sin(dot(cell,vec3(12.99,78.23,37.72)))*43758.55);
      float lit=smoothstep(.985,1.,s)*(1.-smoothstep(.0,.34,length(p)))*(.6+.4*sin(auroraTime*1.7+s*400.));
      sky+=vec3(.8,.9,1.)*lit*stars*smoothstep(.04,.3,h)*(1.-min(1.,dot(glow,vec3(.6))));
    }
    return sky;
  }
`;function te(t){const e=new P(new E(318,48,24),new B({side:I,depthWrite:!1,uniforms:L(),vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
      ${C}
      void main(){
        gl_FragColor=vec4(nightAt(normalize(ray),1.),1.);
        #include <colorspace_fragment>
      }`}));return e.renderOrder=-12,e.frustumCulled=!1,t.add(e),i=>e.position.copy(i.position)}function G(){const t=document.createElement("canvas");t.width=512,t.height=1024;const e=t.getContext("2d"),i="#ffd589",f="#fff2dc",n="#184776",r="#bb263d";function s(l,a,o,v){e.fillStyle=v,e.beginPath(),e.arc(l,a,o,0,Math.PI*2),e.fill()}function d(l,a){e.fillStyle=a,e.fill(new Path2D(l))}function p(l,a,o,v,h){e.fillStyle=h,e.beginPath();for(let m=0;m<2*v;m++){const u=m*Math.PI/v,x=m%2?o*.32:m%4?o*.71:o;e.lineTo(l+Math.sin(u)*x,a+Math.cos(u)*x)}e.closePath(),e.fill()}for(const[l,a,o]of[[0,r,i],[1,n,i],[2,f,n],[3,"#efae36",r]]){e.save(),e.translate(0,256*l),e.fillStyle=a,e.fillRect(0,0,512,256),e.lineWidth=8,e.strokeStyle=o,e.strokeRect(29,22,461,212),e.lineWidth=2.8,e.setLineDash([8,5]),e.strokeRect(45,35,431,186),e.setLineDash([]),e.fillStyle=o,e.fillRect(7,5,7,246);for(let h=0;h<7;h++)s(29,48+h*27,4.6,a);const v=(h,m)=>{for(const u of[-1,1])e.save(),e.translate(258,128),e.scale(u,1),e.translate(h,0),e.fillStyle=o,e.fillRect(0,-5,m,10),p(m+17,0,18,4,o),e.restore()};if(l===0)v(84,55),s(258,128,67,o),s(258,128,57,a),p(258,128,85,8,f),p(258,128,33,4,n);else if(l===1){for(const h of[-1,1])e.save(),e.translate(255,131),e.scale(h,1),e.rotate(-.41),e.fillStyle=o,e.fillRect(-129,-5,225,10),d("M76 -6 L118 -19 L157 -14 L157 14 L118 19 L76 6 Z",o),e.restore();s(255,126,70,a),s(255,121,56,o),s(269,104,50,a),p(283,118,25,4,f),d("M172 175 Q214 131 257 164 T350 152 Q302 202 250 179 T172 175Z",f)}else l===2?(d("M65 102 L132 102 Q203 48 250 58 Q308 57 360 113 L435 72 L419 128 L435 184 L360 143 Q246 250 130 151 L65 151 Z",n),d("M175 137 Q235 184 342 132 Q245 207 175 137Z",f),s(163,113,10,f),s(163,113,5,n),p(242,105,32,4,i)):(v(82,50),d("M254 43 L346 125 L254 213 L162 125 Z",o),d("M254 62 L317 125 L254 192 L190 125 Z",f),p(254,125,56,4,n),s(254,125,8,i));e.restore()}const c=new A(t);return c.colorSpace=F,c.anisotropy=4,c}function O(t){const e=new y({map:G(),side:q,roughness:.87,emissive:1248280,emissiveIntensity:.34});return e.userData.finish="silk",e.userData.prop=!0,e.customProgramCacheKey=()=>"ice-signal-v1",e.onBeforeCompile=i=>{i.uniforms.breeze=t,i.vertexShader=`uniform float breeze;
`+i.vertexShader.replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        float run=clamp((uv.x-.012)/.976,0.,1.);
        float wave=5.1*run-3.27*breeze+uv.y*6.3;
        #ifdef USE_INSTANCING
          wave+=dot(instanceMatrix[3].xz,vec2(.61,.37));
        #endif
        float crest=wave*1.81+9.2*uv.y+sin(breeze*1.26)*.39;
        float roll=.15*sin(wave)+.042*sin(crest);
        float slope=roll+run*(.765*cos(wave)+.388*cos(crest));
        objectNormal.x-=objectNormal.z*slope*.62;
        objectNormal=normalize(objectNormal);
      `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        transformed.z+=run*roll;
        transformed.x-=.038*run*run*(1.+cos(wave));
        transformed.y+=.037*run*sin(wave+1.24);
      `),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 thread=vMapUv*vec2(70.,136.);
      float detail=1.-smoothstep(.1,.49,max(fwidth(thread.x),fwidth(thread.y)));
      diffuseColor.rgb*=1.+detail*.051*sin(thread.x*6.283)*sin(thread.y*6.283);
      diffuseColor.rgb*=1.12;
    `)},e}const K=`
  vec4 iceWorld=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  iceWorld=instanceMatrix*iceWorld;
  #endif
  vWorld=(modelMatrix*iceWorld).xyz;`;function w(t,e,i,f,n={}){return t.customProgramCacheKey=()=>"ice-"+e,t.onBeforeCompile=r=>{Object.assign(r.uniforms,L(),n);const s=e==="powder",d=`varying vec3 vWorld;
`+(s?`varying vec3 iceLocal;
`:"");r.vertexShader=d+r.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+K+(s?"iceLocal=position;":"")),r.fragmentShader=d+C+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+i).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+f)},t.userData.prop=!0,t}const k=`
  vec3 iceEye=normalize(cameraPosition-vWorld);
  vec3 iceUp=inverseTransformDirection(normal,viewMatrix);
  vec3 iceBack=reflect(-iceEye,iceUp);
  float rim=pow(1.-clamp(dot(iceUp,iceEye),0.,1.),3.);`,D=`
  vec2 wash=vWorld.xz*.052+vWorld.y*vec2(.031,.047);
  float broad=texture2D(noiseSheet,wash).r;
  float tooth=texture2D(noiseSheet,vec2(vWorld.x+vWorld.z,vWorld.y*1.7)*.11).a;`,V=()=>w(new y({vertexColors:!0,roughness:.34}),"block",D+`
  diffuseColor.rgb*=.74+.34*broad+.3*tooth;`,k+`
  float thin=smoothstep(-1.7,.3,vWorld.y);
  vec3 body=diffuseColor.rgb;
  totalEmissiveRadiance+=body*vec3(.1,.27,.32)*(.55+.75*thin);
  // Light that has travelled through the block comes out greener at the waterline.
  totalEmissiveRadiance+=vec3(.0,.2,.19)*exp(-abs(vWorld.y+1.25)*1.9)*(.5+broad);
  totalEmissiveRadiance+=nightMirror(normalize(vec3(iceBack.x,abs(iceBack.y)+.08,iceBack.z)))*(.1+.72*rim);`),$=()=>w(new y({vertexColors:!0,roughness:.16}),"crystal",`
  vec3 within=normalize(vWorld-cameraPosition);
  float vein=texture2D(noiseSheet,vWorld.xy*.045+within.xz*.35).r*.6+texture2D(noiseSheet,vWorld.zy*.07-within.xy*.5).g*.4;
  diffuseColor.rgb*=.62+.72*vein;`,k+`
  float beat=.82+.18*sin(auroraTime*.9+vWorld.x*.11+vWorld.z*.07);
  float spark=smoothstep(.6,.86,vein);
  totalEmissiveRadiance+=diffuseColor.rgb*(.53+.72*vein*vein)*beat+diffuseColor.rgb*spark*.78;
  totalEmissiveRadiance+=vec3(.008,.24,.31)*exp(-.22*max(0.,vWorld.y-2.))*beat;
  totalEmissiveRadiance+=vec3(.5,.72,1.)*rim*.34+nightMirror(normalize(vec3(iceBack.x,abs(iceBack.y)+.05,iceBack.z)))*(.14+.5*rim);`),M=`
  vec3 grainAt=floor(vWorld*26.);
  float glint=fract(sin(dot(grainAt,vec3(17.13,91.7,43.31)))*24634.63);
  float facing=fract(glint*37.+dot(normalize(cameraPosition-vWorld),vec3(2.1,3.7,1.3))*1.6);
  float twinkle=smoothstep(.988,1.,glint)*smoothstep(.62,1.,facing)*smoothstep(34.,9.,distance(cameraPosition,vWorld));`,H=()=>w(new y({vertexColors:!0,roughness:.86,color:14278388}),"snow",D+`
  diffuseColor.rgb*=.86+.17*broad+.1*tooth;`,k+M+`
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(.035,.055,.13)*(1.2-.6*iceUp.y);
  totalEmissiveRadiance+=vec3(.55,.75,1.)*twinkle*.7;`),oe=()=>w(new y({vertexColors:!0,roughness:.72}),"powder",`
  vec2 lay=iceLocal.xy+.44*iceLocal.z;
  float w=texture2D(noiseSheet,lay*.46).r;
  float chips=texture2D(noiseSheet,iceLocal.zy*.67+.36*iceLocal.x).g;
  float snowLine=abs(sin(iceLocal.y*7.-iceLocal.z*4.+w*2.6));
  float striae=(1.-smoothstep(.046,.34,snowLine))*smoothstep(.25,.57,chips);
  float crystal=texture2D(noiseSheet,lay*2.5).a;
  diffuseColor.rgb*=.78+.16*w+.15*chips+.13*crystal;
  diffuseColor.rgb*=1.-vec3(.64,.35,.09)*striae;`,k+M.replace("floor(vWorld","floor(iceLocal*2.")+`
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(.23,.31,.4)*(.85+.36*iceUp.y);
  totalEmissiveRadiance+=vec3(.14,.49,.62)*rim+vec3(.73,.93,1.)*twinkle;`),J=()=>{const t=w(new y({roughness:.95,fog:!1}),"far","",`
  // Snow lies in long drifts down the slopes, and gives way to rock where they are steep.
  vec3 slope=inverseTransformDirection(normal,viewMatrix);
  // The range travels with the camera, see skyline() in scene.ts.
  float across=atan(vWorld.x-.9*cameraPosition.x,vWorld.z-.9*cameraPosition.z)/6.2832;
  float drift=texture2D(noiseSheet,vec2(across*20.,vWorld.y*.0065)).r+.4*texture2D(noiseSheet,vec2(across*70.,vWorld.y*.021)).r;
  float white=smoothstep(.42,.78,slope.y+.0052*vWorld.y+.75*(drift-.7));
  diffuseColor.rgb=mix(vec3(.022,.029,.13),vec3(.42,.5,.9),white);
  float deep=mix(.93,mix(.67,.53,white),smoothstep(-4.,58.,vWorld.y));
  vec3 airs=vec3(.052,.062,.205)+vec3(0.,.04,.04)*smoothstep(0.,-200.,vWorld.z);`,{}),e=t.onBeforeCompile;return t.onBeforeCompile=(i,f)=>{e.call(t,i,f),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,airs,deep);
#include <opaque_fragment>`)},t};function re(t){const e={tile:V(),glaze:$(),leaf:H()},i=J(),f={leaf:i,stone:i},n=O(z);for(const[r,s]of Object.entries(e))s.userData.finish="ice-"+r;return t.traverse(r=>{if(!(r instanceof Q)||!r.name.startsWith("Ice")||r.name.endsWith("shadow"))return;const s=r.material.userData.finish,d=r.name.startsWith("IcePeak")?f:e;(r.name==="IceFlag"||r.name==="IceFlag far")&&s==="petals"?r.material=n:d[s]&&(r.material=d[s])}),e}export{L as a,C as b,ee as c,te as d,z as e,w as h,k as m,Z as n,oe as p,re as r,M as s,K as w};
