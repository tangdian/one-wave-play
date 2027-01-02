import{a as P,cJ as C,cK as w,cg as M,cq as b,dd as B,cy as u}from"./three-core-rP5VFwKs.js";function S(t,c){const m=t.onBeforeCompile,i=t.customProgramCacheKey();return t.transparent=!0,t.customProgramCacheKey=()=>i+"-sightline",t.onBeforeCompile=(s,r)=>{m.call(t,s,r),s.uniforms.sightFocus={value:c},s.fragmentShader=`uniform vec3 sightFocus;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 axis=(viewMatrix*vec4(sightFocus,1.)).xyz;
      float along=max(0.,dot(-vViewPosition,axis)/max(.001,dot(axis,axis)));
      vec3 gap=vViewPosition+axis*along;
      float vertical=mix(.32,1.,smoothstep(.66,1.,along));
      float across=length(gap*vec3(1.,vertical,vertical));
      float fade=smoothstep(1.12*along+.09,1.85*along+.25,across);
      float ahead=length(axis)*(1.-along);
      diffuseColor.a*=mix(1.,fade,smoothstep(-.08,.50,ahead));
      vec2 eye=cameraPosition.xz-sightFocus.xz;
      float endOn=1.-smoothstep(.21,.59,abs(eye.x)/max(.001,length(eye)));
      float closePost=(1.-smoothstep(4.45,6.9,abs(ahead)))*(1.-smoothstep(1.42,4.4,abs(gap.x)));
      diffuseColor.a*=1.-endOn*closePost;
      diffuseColor.a*=smoothstep(.35,1.24,vViewPosition.z);
      if(diffuseColor.a<.01)discard;
      #include <opaque_fragment>
    `)},t}function z(t,c){const m=t.userData.solids??[],i=m.find(o=>o.name===c);if(!i||i.matrices.length!==1)return()=>{};const s=new Map,r=new P;for(const o of i.geometries){const a=o.attributes.position;for(let e=0;e<a.count;e++){r.fromBufferAttribute(a,e).applyMatrix4(i.matrices[0]);const n=Math.floor(r.y);s.has(n)||s.set(n,new C),s.get(n).expandByPoint(r)}}const g=[...s.values()].map(o=>o.getBoundingSphere(new w)),h=[];for(const o of t.children){if(!(o instanceof M)||o.name!==c&&o.name!==c+" far")continue;const a=o.material;if(!(a instanceof b))continue;const e=a.clone();e.onBeforeCompile=a.onBeforeCompile,e.customProgramCacheKey=a.customProgramCacheKey,e.transparent=!0,o.material=e,h.push({mesh:o,layer:e})}if(!h.length||!g.length)return()=>{};t.userData.solids=m.filter(o=>o!==i);const p=new B;return(o,a)=>{p.set(o,a);const e=p.distance();let n=1;if(e>.01)for(const{center:l,radius:f}of g){const d=p.closestPointToPointParameter(l,!1),x=(1-d)*e;if(x<=-f)continue;p.at(u.clamp(d,0,1),r);const y=r.distanceTo(l)-f,v=u.smoothstep(x,-f,.38);n=Math.min(n,1-v*(1-u.smoothstep(y,.85,2.25)))}for(const{mesh:l,layer:f}of h)f.opacity=n,l.visible=l.count>0&&n>=.01}}export{z as f,S as s};
