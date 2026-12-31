import{aD as f}from"./scene-yUiojIxf.js";import{l as m}from"./light-PrLqcpvD.js";import{bC as v,d2 as y,ci as d,ak as g,I as u,Z as x,bp as w,an as b,b_ as S,a1 as z,a3 as M}from"./three-core-cwktTCUo.js";let t;function A(){if(t)return t;let r=178131;const o=new Uint8Array(1024*32*4);for(let a=0;a<o.length;a++)r=Math.imul(r,1664525)+1013904223>>>0,o[a]=r>>>24;return t=new S(o,32,32,32),t.wrapS=t.wrapT=t.wrapR=z,t.magFilter=t.minFilter=M,t.needsUpdate=!0,t}function q(r,o,a={value:0}){const l=new v(1.28,1.18,1.28).translate(0,.59,0),i=new y;i.index=l.index,i.setAttribute("position",l.attributes.position);const s=[],c=[];o.forEach((e,p)=>{f(r,e.x,e.y+e.height*.32,e.z,Math.max(2.35,e.width*1.87+e.height*.44),e.cold?5177317:16746551,e.cold?.47:e.height>4?.96:.53,a),s.push(e.x,e.y,e.z),c.push(e.width,e.height,p*1.73,+!!e.cold)}),i.setAttribute("source",new d(new Float32Array(s),3)),i.setAttribute("shape",new d(new Float32Array(c),4)),i.instanceCount=o.length;const h=new g({transparent:!0,depthWrite:!1,uniforms:{time:a,flow:{value:A()}},defines:{SAMPLES:m?5:9},blending:w,blendSrc:x,blendDst:u,vertexShader:`
      uniform float time;
      attribute vec3 source;
      attribute vec4 shape;
      varying vec3 entry,ray,base;
      varying vec2 seed;
      varying vec3 worldScale;
      varying float strength;
      varying vec4 breath;
      void main(){
        base=(modelMatrix*vec4(source,1.)).xyz;
        seed=shape.zw;
        worldScale=max(shape.xyx,vec3(.0001));
        vec3 eye=(cameraPosition-base)/worldScale;
        entry=position;
        ray=position-eye;
        float phase=time*(.98+.16*cos(seed.x))+seed.x;
        breath=vec4(sin(phase*1.7),cos(phase*1.3),sin(phase*4.9),cos(phase*2.5));
        strength=smoothstep(1.24,3.65,length(cameraPosition-base))*smoothstep(.001,.041,shape.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(base+worldScale*position,1.);
      }`,fragmentShader:`
      uniform float time;
      uniform highp sampler3D flow;
      uniform mat4 projectionMatrix;
      varying vec3 entry,ray,base;
      varying vec2 seed;
      varying vec3 worldScale;
      varying float strength;
      varying vec4 breath;
      vec4 curl(vec3 p){
        return texture(flow,p*(1./32.))-.5;
      }
      // Hot gas starts in three pockets in the coal bed. Eddies in the
      // rising column join, tear and shed tips from each pocket.
      vec2 plume(vec3 p,vec3 scroll){
        float y=p.y;
        vec3 coord=p*vec3(3.6,3.22,3.6)+scroll;
        vec4 eddy=curl(coord);
        vec4 detail=curl(coord*2.38+eddy.xyz*.82+vec3(1.35,time*.73,2.8));
        vec2 lean=vec2(.118,-.041)+.168*breath.xy;
        vec2 q=p.xz-lean*y*y-(.072+.396*y)*eddy.xy-.09*detail.zw;
        float up=y-.17*eddy.z-.06*detail.r;
        float wide=.276*(1.-up*(1.085+.11*breath.z));
        float centre=wide-length(q);
        vec2 offset=vec2(.248,.046)*(1.-up*.128);
        float left=.152-up*(.223+.067*breath.w)-length(q+offset+eddy.yw*.22);
        float right=.171-up*(.238-.063*breath.z)-length(q-offset+eddy.zx*.258);
        float strand=.114-.21*up-length(q+offset.yx+detail.wz*.084);
        float body=max(max(strand,centre),max(left,right));
        float edge=body+.182*eddy.w+.083*detail.y;
        float hot=clamp(edge*3.94+.266-.251*y+.272*eddy.z,0.,1.);
        float fuel=smoothstep(.012,.156,y)*(1.-smoothstep(.966,1.176,y));
        return vec2(edge,hot)*fuel-vec2(.114,0.)*(1.-fuel);
      }
      void main(){
        if(strength<.001)discard;
        vec3 dir=normalize(ray);
        vec3 farSide=step(vec3(0.),dir)*vec3(1.28,1.18,1.28)-vec3(.64,0.,.64);
        vec3 exitDistance=abs(farSide-entry)/max(vec3(.000001),abs(dir));
        float span=min(exitDistance.x,min(exitDistance.y,exitDistance.z));
        float stride=span/float(SAMPLES);
        float density=0.,energy=0.,weight=0.,aura=0.;
        vec3 scroll=vec3(seed.x*8.31,-time*2.46+seed.x*7.21,seed.x*4.88);
        for(int i=0;i<SAMPLES;i++){
          float along=stride*(float(i)+.5);
          vec3 p=entry+dir*along;
          vec2 sampleHeat=plume(p,scroll);
          float cover=smoothstep(-.048,.026,sampleHeat.x);
          float glow=clamp(1.+sampleHeat.x*3.,0.,1.);
          density+=cover;
          energy+=cover*sampleHeat.y;
          weight+=along*cover;
          aura+=glow*glow;
        }
        float optical=stride*density;
        float hot=clamp(.93*energy/max(.001,density)+.53*optical-.075,0.,1.);
        float alpha=1.-exp2(-optical*12.5);
        float haze=aura*stride;
        if(haze<.001)discard;
        vec3 rim=mix(vec3(.94,.029,.002),vec3(.024,.43,.60),seed.y);
        vec3 body=mix(vec3(1.86,.466,.016),vec3(.061,1.52,1.22),seed.y);
        vec3 core=mix(vec3(2.39,1.52,.302),vec3(1.37,2.63,2.22),seed.y);
        vec3 c=mix(rim,body,smoothstep(.039,.42,hot));
        c=mix(c,core,smoothstep(.415,.87,hot));
        // Test the emitting column against the basket, not the front of
        // its bounding box. Keep the depth buffer intact for other motes.
        float depth=mix(.5*span,weight/max(.0001,density),min(1.,density));
        vec4 clip=projectionMatrix*viewMatrix*vec4(base+(entry+dir*depth)*worldScale,1.);
        gl_FragDepth=.5+.5*clip.z/clip.w;
        gl_FragColor=vec4(c*alpha+body*haze*.106,.928*alpha)*strength;
        #include <colorspace_fragment>
      }`}),n=new b(i,h);return n.name="Flames",n.frustumCulled=!1,n.renderOrder=3,r.add(n),a}export{q as f};
