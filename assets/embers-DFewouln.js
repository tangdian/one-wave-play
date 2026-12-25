import{b as w}from"./boom-C1h06BI5.js";import{cg as p,c_ as b,cM as y,al as M,cL as d,ak as S,bs as k,cw as z}from"./three-core-CcEycMgp.js";import{d as _}from"./sunlight-DKlIUG82.js";const m={way:1,force:0,clock:{value:0},bend:{value:.35}},u=new Map;function C(o,a=!1){const n=o+a;let s=u.get(n);if(!s){const f=new y,r=w(f);if(r.put(o,0,0,0),r.finish(),s=f.children.filter(e=>e instanceof p&&e.name===o).map(e=>({geometry:e.geometry,material:e.material})),a)for(const{material:e}of s)A(e);u.set(n,s)}return s}function A(o){o.customProgramCacheKey=()=>"kite-cloth"+o.userData.finish,o.onBeforeCompile=a=>{a.uniforms.clock=m.clock,a.uniforms.bend=m.bend,a.vertexShader=`uniform float clock;uniform float bend;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float own=instanceMatrix[3].x*.7+instanceMatrix[3].z*.4;
      #else
        float own=0.;
      #endif
      float far=max(0.,transformed.x);
      transformed.z+=sin(transformed.x*1.9-clock*(4.+5.*bend)+own)*far*(.05+.05*bend);
      transformed.y+=cos(transformed.x*1.4-clock*(3.+4.*bend)+own)*far*.05-far*far*.1*(1.-bend);`)}}function U(o,a,n,s=!1,f=!1){const r=C(a,s).map(({geometry:e,material:i})=>{const t=new p(e,i,n);return t.name=a,t.frustumCulled=!1,t.castShadow=f,t.receiveShadow=!0,t.userData.prop=t.userData.passable=!0,t.instanceMatrix.setUsage(b),o.add(t),t});return{meshes:r,set(e,i){for(const t of r)t.setMatrixAt(e,i)},done(e=n){for(const i of r)i.count=e,i.visible=e>0,i.instanceMatrix.needsUpdate=!0}}}function I(o,a){const n=_(1809),s=[],f=[];for(const[h,v,g,c,x]of a)for(let l=0;l<48;l++)s.push(h+(n()-.5)*c,g,v+(n()-.5)*c*.56),f.push(n(),x*(.5+n()*.5),.7+n());const r=new M;r.setAttribute("position",new d(s,3)),r.setAttribute("seed",new d(f,3));const e={value:0},i=new S({transparent:!0,depthWrite:!1,blending:k,uniforms:{time:e},vertexShader:`
      attribute vec3 seed;
      uniform float time;
      varying float alpha;
      void main(){
        float f=fract(seed.x+time*.28*seed.z);
        vec3 p=position;
        p.y+=f*seed.y;
        p.x+=f*(sin(6.*f+seed.x*53.)+.16*seed.y);
        p.z+=f*.82*cos(seed.z*34.+f*7.);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(110.*seed.z/max(-mv.z,1.),1.2,6.);
        alpha=sin(3.14159*f)*smoothstep(3.,12.,-mv.z);
      }`,fragmentShader:`
      varying float alpha;
      void main(){
        vec2 p=(gl_PointCoord-.5)*vec2(2.9,2.);
        gl_FragColor=vec4(1.9,.56,.08,(1.-smoothstep(.18,1.,length(p)))*alpha);
        #include <colorspace_fragment>
      }`}),t=new z(r,i);return t.frustumCulled=!1,o.add(t),e}export{I as e,U as s,m as w};
