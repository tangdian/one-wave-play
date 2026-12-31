import{m as z}from"./aurora-light-GaIg8MfR.js";import{m as P,b as S}from"./guardian-finish-C9M6VkKs.js";import{cx as u,cK as k,ak as b,C,an as g,av as q,cJ as B,a as f,cy as L}from"./three-core-rPrUbU8l.js";const F=[3604352,2595583,12538111,16745752],_=[[[.08,-.16,-.6],[.61,3.11,0],[.1,-.18,-.1]],[[.19,.06,-.57],[.24,-.95,-.03],[.05,.13,.05]],[[.32,-.38,.03],[.08,-.15,.06],[.85,3.31,.02]]];function G(e){const t=Math.max(0,e-.28),o=Math.min(1,t/.72),a=Math.max(0,t-.72);return{y:.87+2.04*(2*o-o*o)+.52*Math.sin(o*Math.PI)+.095*Math.sin(a*2.35),size:L.smoothstep(t,0,.36),spin:-Math.PI*2*(1-o)**2+a*1.08,ready:t>=.44}}function I(e){const t=new b({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new C(e)},clock:{value:0}},vertexShader:`varying vec2 v;
      void main(){
        v=2.*uv-1.;
        vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
        center.z-=.56;
        center.xy+=position.xy*length(modelMatrix[0].xyz);
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`varying vec2 v;
      uniform vec3 tint;
      uniform float clock;
      void main(){
        float r=length(v), a=atan(v.y,v.x);
        float pulse=.5+.5*sin(clock*3.);
        float rays=pow(.5+.5*cos(11.*a-clock*1.3),6.)+.42*pow(.5+.5*cos(17.*a+clock),8.);
        float rim=1.-smoothstep(.0,.025,abs(r-.485-.016*pulse));
        float glow=1.-smoothstep(.16,.94,r);
        float gleam=pow(max(0.,1.-r),2.)+rim*.35;
        gl_FragColor=vec4(tint*(1.+gleam+.5*pulse)+gleam*.29,
          min(.96,glow*(.66+.15*pulse+.28*rays)+rim*.32));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=new g(new q(3.1,3.1),t);return o.frustumCulled=!1,o}function J(e){const t=new u,o=new u,a=new u;t.name="FloatingLoot";const p=F[e.q],i=I(p);t.add(o,i),o.add(a),t.visible=!1;const[h,v,y]=_[e.r][e.slot];a.rotation.set(h,v,y);function l(){const r=new B;a.traverse(s=>{s instanceof g&&(s.updateMatrix(),s.geometry.computeBoundingBox(),r.union(s.geometry.boundingBox.clone().applyMatrix4(s.matrix)))});const n=r.getSize(new f),d=1.6/Math.max(.001,n.x,n.y,n.z);a.scale.setScalar(d),a.position.copy(r.getCenter(new f)).multiplyScalar(-d).applyQuaternion(a.quaternion)}const c=!!e.l,w=e.r===0?z(a,e.id,e.q,c,l):e.r===1?P(a,e.id,e.q,c,l):S(a,e.id,e.q,c,1,l);l();const m=new k;function M(r){const n=G(r);return t.visible=n.size>0,t.scale.setScalar(n.size),t.position.set(0,n.y,.18),o.rotation.y=n.spin,i.material.uniforms.clock.value=r,n.ready}function x(r){return t.getWorldPosition(m.center),m.radius=.82,r.ray.intersectsSphere(m)}return{root:t,color:p,draw:M,hit:x,dispose(){w.removeFromParent(),i.material.dispose(),i.geometry.dispose(),t.removeFromParent()}}}export{J as f};
