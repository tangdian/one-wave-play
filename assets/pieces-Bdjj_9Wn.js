import{aq as u}from"./scene-D5jjdCly.js";import{cg as m,cX as d,cL as p}from"./three-core-rPrUbU8l.js";const i={way:1,force:0,clock:{value:0},bend:{value:.35}},l=new Map;function x(a,n=!1){const f=a+n;let r=l.get(f);if(!r){const c=new p,o=u(c);if(o.put(a,0,0,0),o.finish(),r=c.children.filter(e=>e instanceof m&&e.name===a).map(e=>({geometry:e.geometry,material:e.material})),n)for(const{material:e}of r)e.userData.finish!=="sculpt"&&w(e);l.set(f,r)}return r}function w(a){a.customProgramCacheKey=()=>"kite-cloth"+a.userData.finish,a.onBeforeCompile=n=>{n.uniforms.clock=i.clock,n.uniforms.bend=i.bend,n.vertexShader=`uniform float clock;uniform float bend;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float own=instanceMatrix[3].x*.7+instanceMatrix[3].z*.4;
      #else
        float own=0.;
      #endif
      float far=max(0.,transformed.x);
      transformed.z+=sin(transformed.x*1.9-clock*(4.+5.*bend)+own)*far*(.05+.05*bend);
      transformed.y+=cos(transformed.x*1.4-clock*(3.+4.*bend)+own)*far*.05-far*far*.1*(1.-bend);`)}}function g(a,n,f,r=!1,c=!1){const o=x(n,r).map(({geometry:e,material:s})=>{const t=new m(e,s,f);return t.name=n,t.frustumCulled=!1,t.castShadow=c,t.receiveShadow=!0,t.userData.prop=t.userData.passable=!0,t.instanceMatrix.setUsage(d),a.add(t),t});return{meshes:o,set(e,s){for(const t of o)t.setMatrixAt(e,s)},done(e=f){for(const s of o)s.count=e,s.visible=e>0,s.instanceMatrix.needsUpdate=!0}}}export{x as p,g as s,i as w};
