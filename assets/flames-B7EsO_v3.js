import{av as d,d2 as f,ci as h,ak as u,I as x,Z as y,bp as w,D as g,an as b}from"./three-core-CcEycMgp.js";function z(l,v){const s=new d(1,1).translate(0,.5,0),t=new f;t.index=s.index,t.setAttribute("position",s.attributes.position),t.setAttribute("uv",s.attributes.uv);const i=[],n=[];v.forEach((e,c)=>{for(const a of[0,1]){const p=c*2.4+a*3;i.push(e.x+.14*e.width*Math.cos(p)*a,e.y,e.z+.14*e.width*Math.sin(p)*a),n.push(e.width*(1-.22*a),e.height*(1-.3*a),c*1.73+a*5.1,+!!e.cold)}}),t.setAttribute("source",new h(new Float32Array(i),3)),t.setAttribute("shape",new h(new Float32Array(n),4)),t.instanceCount=i.length/3;const r={value:0},m=new u({transparent:!0,depthWrite:!1,side:g,uniforms:{time:r},blending:w,blendSrc:y,blendDst:x,vertexShader:`
      attribute vec3 source;
      attribute vec4 shape;
      varying vec2 at;
      varying vec2 seed;
      varying float near;
      void main(){
        vec4 p=modelMatrix*vec4(source,1.);
        vec3 side=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
        // Lean the top towards an overhead camera so the fire never collapses to a line.
        vec3 away=normalize(vec3(cameraPosition.x-p.x,0.,cameraPosition.z-p.z));
        float over=clamp((cameraPosition.y-p.y)/max(length(cameraPosition-p.xyz),.1),0.,1.);
        p.xyz+=side*position.x*shape.x+vec3(0.,1.,0.)*position.y*shape.y-away*position.y*shape.y*over*.45;
        vec4 mv=viewMatrix*p;
        near=smoothstep(1.4,4.,-mv.z);
        at=uv; seed=shape.zw;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform float time;
      varying vec2 at;
      varying vec2 seed;
      varying float near;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      float tongue(vec2 p,float width,float height,float lean,float s){
        float h=p.y/height;
        float wave=(noise(vec2(p.y*2.6-time*2.3+s,s*3.))-.5)*.5*h+lean*h*h;
        float w=width*pow(max(0.,1.-h),.72)*smoothstep(-.06,.2,h);
        w*=.78+.44*noise(vec2(p.x*3.+s,p.y*3.4-time*3.1+s));
        return w-abs(p.x+wave);
      }
      void main(){
        vec2 p=vec2(at.x*2.-1.,at.y);
        float s=seed.x;
        float d=tongue(p,.52,.94+.06*sin(time*5.+s),.10*sin(time*1.7+s),s);
        d=max(d,tongue(p-vec2(.34,0.),.3,.62+.1*sin(time*6.3+s),-.2,s+4.));
        d=max(d,tongue(p+vec2(.36,0.),.28,.56+.1*sin(time*7.1+s*2.),.22,s+9.));
        // Loose licks break away from the tips.
        float lick=noise(vec2(p.x*4.+s,p.y*4.-time*3.4))-.34-.9*abs(p.x)-.35*p.y;
        d=max(d,min(lick*.34,p.y-.3));
        float heat=clamp(d*3.1-p.y*.36+.28,0.,1.);
        float alpha=smoothstep(.0,.055,d);
        vec3 outer=mix(vec3(.93,.115,.012),vec3(.01,.55,.5),seed.y);
        vec3 body=mix(vec3(1.7,.52,.045),vec3(.13,1.35,1.12),seed.y);
        vec3 core=mix(vec3(2.3,1.72,.56),vec3(1.1,2.2,1.9),seed.y);
        vec3 c=mix(outer,body,smoothstep(.12,.42,heat));
        c=mix(c,core,smoothstep(.5,.86,heat));
        alpha*=near*smoothstep(0.,.05,at.y);
        float halo=exp(-6.*(p.x*p.x+(p.y-.3)*(p.y-.3)))*.17*near*smoothstep(0.,.2,at.y)*smoothstep(1.,.75,abs(p.x));
        gl_FragColor=vec4(c*alpha+outer*halo,alpha*.93);
        #include <colorspace_fragment>
      }`}),o=new b(t,m);return o.name="Flames",o.frustumCulled=!1,o.renderOrder=3,l.add(o),r}export{z as f};
