import{m as C}from"./three-renderer-DjCNnOUR.js";import{c as u}from"./gem-cut-DkZ4D30b.js";import{cT as B,g as _,cV as w,cZ as V,bC as b,cW as h,cq as x,ak as q,bs as I,C as P,am as F}from"./three-core-cwktTCUo.js";const M=Math.PI*2,S=[4867424,3946575,5722224];function W(o,n,i,f,a=()=>0){const m=[];function s(t,r,c,l,p=0){const d=t.index?t.toNonIndexed():t;d.deleteAttribute("uv");const v=d.attributes.position.count,G=new P(r),y=new Float32Array(v*3);for(let g=0;g<v;g++)G.toArray(y,g*3);d.setAttribute("color",new F(y,3)),m.push(d.translate(c,l,p))}const e=Math.min(.024*n,.18*o/(i-1)),A=new B([[.8,-1],[1.25,-.85],[1.34,-.52],[1.16,-.21],[1.16,.45],[1.4,.7],[1.24,.98],[.75,1]].map(([t,r])=>new _(t*e,r*e)),8);for(let t=0;t<i;t++){const r=o*(t/(i-1)-.5)*(f?.8888888888888888:1),c=n*(f?.749+.118*(t%2)+.013*Math.sin(5*t):.86+.14*(t%2)+a()*.0324);s(new w(e*.84,e,c,8),S[t%3],r,c/2),s(A,12159574,r,c-e*.72),s(u().scale(1.92*e,.071*n,1.55*e),9043949,r,c+.062*n);for(const l of[-1,1])s(new V(.57*e,2.83*e,5).rotateZ(-l*.43),7002069,r+l*1.29*e,c+.46*e);for(const l of f?[.097,.612]:[.122,.743]){s(new w(e*1.44,e*1.44,e*2.5,8),8483210,r,l*n);for(const p of[-1,1])s(u().scale(.75*e,.94*e,.78*e),15645042,r,l*n,p*1.4*e)}}for(const t of f?[.097,.612]:[.122,.743])s(new b(o,e*1.78,e*2.32),S[1],0,t*n),s(new b(o,e*.26,e*2.38),13142359,0,t*n+.54*e);return C(m)}function Z(o){const n=[];for(const a of[1.43,1.63])n.push(new h(a,.045,6,48).rotateX(M/4).toNonIndexed());for(let a=0;a<12;a++){const m=a*M/12;n.push(u().scale(.115,a%3?.14:.29,.173).translate(0,0,1.53).rotateY(m))}const i=new x({color:5430985,emissive:2069899,roughness:.19,metalness:.22});i.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=1.-abs(dot(normal,normalize(vViewPosition)));
      outgoingLight+=vec3(.38,1.,.93)*pow(max(0.,edge),2.);
      #include <opaque_fragment>`)};const f=new q({depthWrite:!1,transparent:!0,blending:I,vertexShader:`varying vec2 line;
      void main(){
        line=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 line;
      void main(){
        float strand=pow(.5+.5*cos(line.x*75.398+line.y*3.),6.);
        float taper=1.-smoothstep(.22,1.,line.y);
        gl_FragColor=vec4(.27,1.,.84,(.24+.27*strand)*taper);
        #include <colorspace_fragment>
      }`});return{crystal:u().scale(.8*o,1.6*o,.8*o),band:C(n).scale(o,o,o),shaft:new w(.33*o,.76*o,32*o,32,1,!0).translate(0,16*o,0),lit:i,beam:f,dead:new x({color:3749450,roughness:.95,flatShading:!0})}}export{W as p,Z as s};
