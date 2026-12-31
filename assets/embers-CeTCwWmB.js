import{d as w}from"./town-paving-CxUqtTYU.js";import{al as g,cN as r,ak as x,bx as u,cw as y}from"./three-core-rPrUbU8l.js";function _(c,d){const e=w(1809),i=[],s=[];for(const[m,h,p,l,v]of d)for(let n=0;n<48;n++)i.push(m+(e()-.5)*l,p,h+(e()-.5)*l*.56),s.push(e(),v*(.5+e()*.5),.7+e());const t=new g;t.setAttribute("position",new r(i,3)),t.setAttribute("seed",new r(s,3));const o={value:0},f=new x({transparent:!0,depthWrite:!1,blending:u,uniforms:{time:o},vertexShader:`
      attribute vec3 seed;
      uniform float time;
      varying float alpha,heat,stretch;
      varying vec2 axis;
      void main(){
        float phase=seed.x*53.+position.z*.24;
        float life=fract(seed.x+time*.31*seed.z);
        float wind=.14*seed.y;
        float twist=phase+life*6.55;
        float reach=(.136*seed.y+.086)*life;
        vec3 p=position;
        // Convective lift slows with height. A common drift carries the
        // cooling fragments downwind, each tumbling on its own eddy.
        p.y+=life*(1.5-.5*life)*seed.y;
        p.x+=wind*life*life+sin(twist)*reach;
        p.z+=cos(twist)*reach;
        vec3 velocity=vec3(2.*wind*life+sin(twist)*(.136*seed.y+.086)+6.55*reach*cos(twist),
            seed.y*(1.5-life),cos(twist)*(.136*seed.y+.086)-6.55*reach*sin(twist));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec3 line=mat3(modelViewMatrix)*velocity;
        axis=normalize(line.xy+vec2(.0001,0.));
        stretch=mix(.78,.27,min(1.,length(line.xy)/max(.1,seed.y)));
        gl_Position=projectionMatrix*mv;
        float pulse=.81+.19*sin(phase*4.+time*14.3);
        gl_PointSize=clamp((42.+19.*pulse)*seed.z/max(-mv.z,1.),1.58,12.);
        alpha=smoothstep(0.,.18,life)*(1.-smoothstep(.58,1.,life))*smoothstep(1.8,5.3,-mv.z)*pulse;
        heat=clamp(1.2-life*1.4+.14*sin(phase+life*14.),0.,1.);
      }`,fragmentShader:`
      varying float alpha,heat,stretch;
      varying vec2 axis;
      void main(){
        vec2 q=vec2(gl_PointCoord.x-.5,.5-gl_PointCoord.y)*2.;
        vec2 p=vec2(dot(q,axis),dot(q,vec2(-axis.y,axis.x))/stretch);
        float core=1.-smoothstep(.07,.88,length(p));
        float glow=1.-smoothstep(.09,1.,length(q));
        vec3 radiance=mix(vec3(1.46,.123,.023),vec3(2.82,1.48,.39),heat);
        gl_FragColor=vec4(radiance,(core+.176*glow)*alpha);
        #include <colorspace_fragment>
      }`}),a=new y(t,f);return a.frustumCulled=!1,c.add(a),o}export{_ as e};
