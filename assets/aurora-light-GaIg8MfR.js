import{a as B,cy as _e,C as G,an as le,cq as pe,b$ as _t,bM as Te,cN as E,cs as oe,cB as Vt,cJ as Rt,ch as Dt,cV as Yt,cS as Xt,cW as St,d7 as nt,d6 as It,al as ke,D as Nt,am as me,c_ as jt,S as Tt}from"./three-core-rPrUbU8l.js";import{G as Ht,M as qt}from"./three-renderer-C9Wml-GL.js";import{s as ze,a as it,b as de,t as ge,p as Ne}from"./armour-craft-cm2sm4S2.js";import{l as Zt}from"./light-PrLqcpvD.js";const Wt=""+new URL("cape0-BvpZgtlM.glb",import.meta.url).href,$t=""+new URL("cape1-gXI_kp2T.glb",import.meta.url).href,Ot=""+new URL("cape2-BNgdrW19.glb",import.meta.url).href,Kt=""+new URL("cape3-fLZGkp8z.glb",import.meta.url).href,Et=""+new URL("charm0-DvtFmVbC.glb",import.meta.url).href,Gt=""+new URL("charm1-CDYPuR5P.glb",import.meta.url).href,Jt=""+new URL("charm2-BcGJOhWT.glb",import.meta.url).href,Qt=""+new URL("charm3-BsEiw7Al.glb",import.meta.url).href,eo=""+new URL("claw0-wSH_XpHw.glb",import.meta.url).href,to=""+new URL("claw1-CvlgSbPm.glb",import.meta.url).href,oo=""+new URL("claw2-C6s9hxvh.glb",import.meta.url).href,no=""+new URL("claw3-Dm1Ca9nG.glb",import.meta.url).href,so=""+new URL("collar0-Bry7o4mb.glb",import.meta.url).href,ro=""+new URL("collar1-C6Y5twJ-.glb",import.meta.url).href,ao=""+new URL("collar2-DBCkJGnK.glb",import.meta.url).href,io=""+new URL("collar3-CuUt6qzr.glb",import.meta.url).href,co=""+new URL("flag0-CiY1B7iJ.glb",import.meta.url).href,lo=""+new URL("flag1-DJhdDk7x.glb",import.meta.url).href,fo=""+new URL("flag2-BSZyOG-Z.glb",import.meta.url).href,mo=""+new URL("flag3-vEAT6Xly.glb",import.meta.url).href,go=""+new URL("hammer0-jxCeVqhY.glb",import.meta.url).href,uo=""+new URL("hammer1-B8usaxND.glb",import.meta.url).href,po=""+new URL("hammer2-Db_C5vjX.glb",import.meta.url).href,ho=""+new URL("hammer3-BUSqJojN.glb",import.meta.url).href,vo=""+new URL("shoulder0-IJBy6m2z.glb",import.meta.url).href,wo=""+new URL("shoulder1-RQwlTqL8.glb",import.meta.url).href,yo=""+new URL("shoulder2-3WmZSgYx.glb",import.meta.url).href,bo=""+new URL("shoulder3-DyDNO9Mz.glb",import.meta.url).href,xo=""+new URL("staff0-COqQwBpn.glb",import.meta.url).href,_o=""+new URL("staff1-BfseRC5E.glb",import.meta.url).href,So=""+new URL("staff2-DOQ3_zF-.glb",import.meta.url).href,ko=""+new URL("staff3-EcyqcxON.glb",import.meta.url).href,Ao=""+new URL("totem0-aiwb7Nyy.glb",import.meta.url).href,zo=""+new URL("totem1-BESJ9FEI.glb",import.meta.url).href,Bo=""+new URL("totem2-C-cIegvb.glb",import.meta.url).href,Co=""+new URL("totem3-Cf0Olibw.glb",import.meta.url).href;function Mo(e){const i=e.getAttribute("position"),f=e.index;if(!f)return;const t=new Uint32Array(i.count),o=new Map,c=[],n=[];for(let m=0;m<i.count;m++){const r=new B().fromBufferAttribute(i,m),a=[r.x,r.y,r.z].map(g=>Math.round(g*1e6)).join(",");let l=o.get(a);l===void 0&&(l=c.length,o.set(a,l),c.push(r),n.push(new Set)),t[m]=l}for(let m=0;m<f.count;m+=3)for(let r=0;r<3;r++){const a=t[f.getX(m+r)],l=t[f.getX(m+(r+1)%3)];a!==l&&(n[a].add(l),n[l].add(a))}const s=c.map(()=>new B);for(const m of[.43,-.3]){for(let r=0;r<c.length;r++){const a=s[r].setScalar(0),l=c[r];let g=0;for(const u of n[r]){const v=1/Math.max(.002,c[u].distanceTo(l));g+=v,a.addScaledVector(c[u],v)}g&&a.multiplyScalar(1/g).sub(l).clampLength(0,.009)}c.forEach((r,a)=>r.addScaledVector(s[a],m))}for(let m=0;m<i.count;m++){const r=c[t[m]];i.setXYZ(m,r.x,r.y,r.z)}return i.needsUpdate=!0,e.computeBoundingBox(),{ids:t,count:c.length}}function Lo(e,i){const f=e.index;if(!f||!i)return;const{ids:t,count:o}=i,c=e.getAttribute("position"),n=Array.from({length:o},()=>new B),s=new B,m=new B,r=new B,a=new B,l=new B,g=new B,u=new B;for(let w=0;w<f.count;w+=3){const d=f.getX(w),p=f.getX(w+1),h=f.getX(w+2);s.fromBufferAttribute(c,d),m.fromBufferAttribute(c,p),r.fromBufferAttribute(c,h),a.subVectors(m,s),l.subVectors(r,s),g.subVectors(r,m),u.crossVectors(a,l);const _=u.length();if(_<1e-13)continue;u.multiplyScalar(1/_);const y=Math.atan2(_,a.dot(l)),L=Math.atan2(_,-a.dot(g));n[t[d]].addScaledVector(u,y),n[t[p]].addScaledVector(u,L),n[t[h]].addScaledVector(u,Math.PI-y-L)}n.forEach(w=>w.normalize()),e.computeVertexNormals();const v=e.getAttribute("normal");for(let w=0;w<v.count;w++){const d=n[t[w]];u.fromBufferAttribute(v,w);const p=d.dot(u);u.lengthSq()||u.copy(d),p>.12&&u.lerp(d,_e.smoothstep(p,.12,.52)).normalize(),v.setXYZ(w,u.x,u.y,u.z)}v.needsUpdate=!0,e.hasAttribute("uv")&&e.hasAttribute("tangent")&&e.computeTangents()}const Po=["staff","cape","charm","hammer","shoulder","flag","claw","collar","totem"],Fo=new EventTarget,Be=new Map,kt=new WeakMap;function Gn(e){const i=[];return e.traverse(f=>{const t=kt.get(f);t&&i.push(t)}),Promise.all(i)}const Uo=new Ht().setMeshoptDecoder(qt);async function Vo(e){const i=new URL(Object.assign({"../../models/relics/cape0.glb":Wt,"../../models/relics/cape1.glb":$t,"../../models/relics/cape2.glb":Ot,"../../models/relics/cape3.glb":Kt,"../../models/relics/charm0.glb":Et,"../../models/relics/charm1.glb":Gt,"../../models/relics/charm2.glb":Jt,"../../models/relics/charm3.glb":Qt,"../../models/relics/claw0.glb":eo,"../../models/relics/claw1.glb":to,"../../models/relics/claw2.glb":oo,"../../models/relics/claw3.glb":no,"../../models/relics/collar0.glb":so,"../../models/relics/collar1.glb":ro,"../../models/relics/collar2.glb":ao,"../../models/relics/collar3.glb":io,"../../models/relics/flag0.glb":co,"../../models/relics/flag1.glb":lo,"../../models/relics/flag2.glb":fo,"../../models/relics/flag3.glb":mo,"../../models/relics/hammer0.glb":go,"../../models/relics/hammer1.glb":uo,"../../models/relics/hammer2.glb":po,"../../models/relics/hammer3.glb":ho,"../../models/relics/shoulder0.glb":vo,"../../models/relics/shoulder1.glb":wo,"../../models/relics/shoulder2.glb":yo,"../../models/relics/shoulder3.glb":bo,"../../models/relics/staff0.glb":xo,"../../models/relics/staff1.glb":_o,"../../models/relics/staff2.glb":So,"../../models/relics/staff3.glb":ko,"../../models/relics/totem0.glb":Ao,"../../models/relics/totem1.glb":zo,"../../models/relics/totem2.glb":Bo,"../../models/relics/totem3.glb":Co})[`../../models/relics/${e}.glb`],import.meta.url),{scene:f}=await Uo.loadAsync(i.href),t=f.children[0];if(!(t instanceof le)||!(t.material instanceof pe)||!t.material.map)throw new Error("Invalid Pixal3D model "+e);const o=t.geometry;o.center();const c=o.boundingBox.getSize(new B),n=1/Math.max(c.x,c.y,c.z);o.scale(n,n,n);for(const s of[t.material.map,t.material.normalMap,t.material.roughnessMap])s&&(s.anisotropy=8);return{geometry:o,material:t.material,topology:Mo(o)}}function Ro(e){let i=Be.get(e);return i||(i={users:0,asset:Vo(e)},Be.set(e,i),i.asset.catch(()=>{Be.get(e)===i&&Be.delete(e)})),i.users++,i}function Do(e,i){--i.users||setTimeout(()=>{i.users||Be.get(e)!==i||(Be.delete(e),i.asset.then(({geometry:f,material:t})=>{f.dispose();const o=new Set(Object.values(t).filter(n=>n instanceof _t)),c=new Set([...o].map(n=>n.image));for(const n of o)n.dispose();for(const n of c)n?.close?.();t.dispose()},()=>{}))},1500)}function Yo(e){const i=e.clone(),f=new Map;for(const t of Object.keys(i)){const o=i[t];o instanceof _t&&(f.has(o)||f.set(o,o.clone()),Object.assign(i,{[t]:f.get(o)}))}return i.addEventListener("dispose",()=>{for(const t of f.values())t.dispose();f.clear()}),i}const Xo=[8906411,7323391,12943871,16756293].map(e=>new G(e));function Io(e,i,f,t){const o=Yo(e);o.metalness=1,o.roughness=1,o.aoMapIntensity=.16,o.normalScale.setScalar(.32);const c=t==="cape"||t==="flag",n=t==="shoulder"||t==="hammer"||t==="claw";return o.customProgramCacheKey=()=>"relic-surface-v2",o.onBeforeCompile=s=>{s.uniforms.relicTint={value:Xo[i]},s.uniforms.relicFinish={value:new B(c?.06:n?.83:.42,i/3,f?1:0)},s.fragmentShader=`uniform vec3 relicTint;
uniform vec3 relicFinish;
`+s.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        vec3 paint=diffuseColor.rgb;
        float lum=dot(paint,vec3(.25,.64,.11));
        float hi=max(paint.r,max(paint.g,paint.b));
        float lo=min(paint.r,min(paint.g,paint.b));
        float chroma=(hi-lo)/max(.012,hi);
        float warm=smoothstep(.06,.39,(paint.r-paint.b)/max(.025,hi));
        float gold=warm*smoothstep(.23,.56,paint.g/max(.01,paint.r))*smoothstep(.035,.20,hi);
        float steel=(1.-smoothstep(.20,.58,chroma))*smoothstep(.045,.36,hi);
        float jewel=smoothstep(.44,.86,chroma)*smoothstep(.11,.51,hi)*(1.-warm);
        float body=relicFinish.x;
        float rarity=relicFinish.y;
        float hero=relicFinish.z;
        float polish=clamp(.12*metalnessFactor+body*.26+gold*.88+steel*.66,0.,1.);
        float velvet=(1.-smoothstep(.09,.42,body))*(1.-polish);
        float enamel=clamp(.85*jewel*(1.-velvet)+.12*rarity,0.,1.);
        // Preserve the hue of gold, gemstones, seams and painted highlights.
        float dye=(1.-smoothstep(.28,.89,lum))*(1.-.85*gold)*(1.-.72*steel);
        vec3 tint=relicTint/max(.21,dot(relicTint,vec3(.25,.64,.11)));
        paint=mix(paint,lum*tint,dye*(.43-.22*rarity));
        paint=mix(vec3(lum),paint,1.09);
        paint*=mix(vec3(1.),vec3(1.12,1.00,.84),gold);
        diffuseColor.rgb=max(paint,vec3(.001))*(1.02+.12*rarity+.05*hero);
        metalnessFactor=polish*.57;
        roughnessFactor=clamp(.35+.37*roughnessFactor-.24*polish-.22*enamel-.04*hero+.10*velvet,.26,.86);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        // Broadening the specular lobe on high-frequency normals prevents
        // isolated white flashes when the camera pulls away in combat.
        vec3 dx=dFdx(normal),dy=dFdy(normal);
        float variance=min(.18,.12*(dot(dx,dx)+dot(dy,dy)));
        roughnessFactor=sqrt(roughnessFactor*roughnessFactor+variance);`).replace("#include <opaque_fragment>",`
        // Soft overhead reflection and a narrower warm strip. These move with
        // the surface, even on maps without a reflection probe.
        vec3 V=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
        vec3 R=reflect(-V,normal);
        float grazing=1.-clamp(dot(normal,V),0.,1.);
        float fresnel=grazing*grazing*grazing;
        float blur=roughnessFactor*roughnessFactor;
        float gloss=1.-smoothstep(.29,.82,roughnessFactor);
        float band=dot(R,normalize(vec3(.77,.54,.22)));
        float strip=1.-smoothstep(.035,.07+.58*blur,abs(band+.22));
        float softbox=smoothstep(.68-.46*blur,1.,dot(R,normalize(vec3(-.45,.76,.49))));
        float sky=smoothstep(.18,.78,R.y);
        vec3 glow=vec3(.56,.76,1.)*(sky*.29+softbox*.81)
                 +vec3(1.,.87,.64)*strip*(.86+.25*hero);
        vec3 alloy=mix(vec3(.86,.92,1.),vec3(1.,.68,.29),gold);
        float mask=smoothstep(.012,.17,hi);
        vec3 spec=glow*mix(vec3(1.),alloy,polish)*gloss*(.04+.48*polish+.24*enamel);
        vec3 sheen=mix(alloy,relicTint,.6)*fresnel*(.06+.18*rarity+.12*hero+.10*velvet);
        outgoingLight+=mask*(spec+sheen)+diffuseColor.rgb*(.08+.15*polish+.23*enamel);
        #include <opaque_fragment>`)},o}function No(e,i){e.traverse(f=>{if(f===e||!(f instanceof le))return;const t=f.material;if(!(t instanceof pe)||!t.vertexColors||t.map)return;const o=i?t.clone():t;i&&(f.material=o,e.addEventListener("removed",()=>o.dispose()));const c=o.onBeforeCompile,n=o.customProgramCacheKey();o.customProgramCacheKey=()=>n+"-cut-inlay",o.onBeforeCompile=function(s,m){c.call(this,s,m),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
        {
          vec3 pigment=diffuseColor.rgb;
          float peak=max(pigment.r,max(pigment.g,pigment.b));
          float sat=(peak-min(pigment.r,min(pigment.g,pigment.b)))/max(.01,peak);
          float gem=smoothstep(.34,.72,sat)*(1.-smoothstep(.05,.35,pigment.r-pigment.b));
          float metal=smoothstep(.06,.55,peak)*(1.-gem);
          vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
          vec3 ray=reflect(-eye,normal);
          float side=1.-clamp(dot(normal,eye),0.,1.);
          float horizon=smoothstep(-.15,.35,ray.y);
          float edge=1.-smoothstep(.02,.22,abs(dot(ray,vec3(.75,.56,.35))+.24));
          float spot=smoothstep(.79,1.,dot(ray,normalize(vec3(-.58,.63,.41))));
          float glint=smoothstep(.88,.99,dot(ray,normalize(vec3(.87,.4,-.3))));
          float detail=1.-.60*smoothstep(.09,.75,length(fwidth(normal)));
          edge*=detail;
          glint*=detail;
          spot*=detail;
          vec3 sheen=mix(vec3(.65,.81,1.),vec3(1.,.73,.39),smoothstep(.01,.38,pigment.r-pigment.b));
          // Dark reflected horizon makes even narrow rounded bezels read at a distance.
          vec3 gilded=outgoingLight*(.49+.42*horizon)+sheen*(.17*horizon+.82*edge+1.17*spot+.52*glint);
          vec3 jewel=outgoingLight*(.43+.34*horizon)+pigment*(.12+.79*side+.47*max(-ray.y,0.))
             +vec3(.79,.94,1.)*(.28*edge+1.08*spot+1.48*glint+.26*side*side);
          outgoingLight=mix(outgoingLight,gilded,metal);
          outgoingLight=mix(outgoingLight,jewel,gem*smoothstep(.08,.48,peak));
        }
        #include <opaque_fragment>`)},o.needsUpdate=!0})}function At(e,i,f,t,o,c,n){if(typeof window>"u"||!e.parent)return;const s=Po[i*3+Math.floor(f/4)],m=s+f%4,r=Ro(m);let a=!0;const l=()=>{a=!1,e.removeEventListener("removed",l),e.userData.pixal&&(e.material.dispose(),e.geometry.dispose()),Do(m,r)};e.addEventListener("removed",l),e.userData.relicMount=!0;const g=r.asset.then(({geometry:u,material:v,topology:w})=>{if(!a)return;const d=u.clone();c(d,t),Lo(d,w),d.computeBoundingBox(),d.computeBoundingSphere();const p=Io(v,o,t,s);p.name=e.material.name,i!==1&&(e.geometry.dispose(),e.material.dispose()),e.geometry=d,e.material=p,e.userData.pixal=m,e.userData.tier=o,n?.(),No(e,i===1),Fo.dispatchEvent(new Event("ready"))}).catch(u=>{a&&console.warn("装备模型加载失败",m,u)});kt.set(e,g)}const{smoothstep:Ve,lerp:Xe}=_e,ue=new B(.363,.519,-.161),be=new B(ue.x,.384,ue.z);function jo(e){const i=e.getObjectByName("Snowdrop");if(i)return i;const f=e.getObjectByName("StarWandSatin");if(!(f instanceof oe))return;const t=f.skeleton.bones.findIndex(n=>n.name==="Chest");if(t<0)return;const o=new Vt;o.name="Snowdrop";const c=f.skeleton.boneInverses[t].clone().multiply(f.bindMatrix);return o.position.copy(ue).applyMatrix4(c),o.quaternion.setFromRotationMatrix(c),f.skeleton.bones[t].add(o),o}function st(e,i,f){const t=l=>i.bones.findIndex(g=>g.name===l),o=t("Hips"),c=t("Chest"),n=t("Cape"),s=t("StaffSocket"),m=e.getAttribute("position"),r=new Uint16Array(m.count*4),a=new Float32Array(m.count*4);for(let l=0;l<m.count;l++){const g=m.getY(l),u=g>.349,v=f!==1?0:u?Ve(g,.349,.465):Ve(g,.247,.349);r[l*4]=f===0?s:f===2?c:u?o:n,r[l*4+1]=f===1?u?c:o:0,a[l*4]=1-v,a[l*4+1]=v}e.setAttribute("skinIndex",new Te(r,4)),e.setAttribute("skinWeight",new E(a,4))}function To(e,i,f,t){const o=e.getAttribute("position"),c=e.boundingBox.max.y-e.boundingBox.min.y,n=d=>.5+o.getY(d)/c,s=new Rt,m=new B;for(let d=0;d<o.count;d++)Math.abs(n(d)-.28)<.045&&s.expandByPoint(m.fromBufferAttribute(o,d));const r=s.getCenter(new B),a=s.getSize(m),l=.023/Math.max(.085,a.x,a.z),g=[.315,.35,.392,.425][f]*(t?1.045:1),u=[.141,.079,.041,.022][f],v=[.76,.71,.77,.73][i],w=.629+g*(.4-v);for(let d=0;d<o.count;d++){const p=n(d),h=p<.15?u+.36*p:p<.28?Xe(u+.054,.32,(p-.15)/.13):p<.4?Xe(.32,w,(p-.28)/.12):.629+g*(p-v),_=Xe(l,g,Ve(p,.34,.49)),y=1-Ve(p,.29,.5);o.setXYZ(d,-.251+_*(o.getX(d)-r.x*y),h,.059+_*(o.getZ(d)-r.z*y))}}function zt(e,i){return[.128,.144,.157,.174][e]*(i?1.055:1)}function Ho(e,i,f,t){const o=e.getAttribute("position"),c=e.boundingBox.getSize(new B),n=[.524,.584,.652,.705][f]*(t?1.035:1),s=[.245,.282,.308,.325][f];for(let m=0;m<o.count;m++){const r=.5-o.getY(m)/c.y,a=2*o.getX(m)/c.x,l=Ve(r,.16,.84),g=-a*n*.5*Xe(.91,1,l),u=i===4?.034*Math.cos(3*Math.PI*a):i===5?-.023*a*a:i===6?.026*Math.cos(6*Math.PI*a):.054*a*a,v=.475-s*r+(f>=2?u:0)*l*l,w=-.098-.291*r+.107*a*a-.16*o.getZ(m);o.setXYZ(m,g,v,w)}}function Bt(e,i,f,t,o){const c=Math.floor(f/4);if(e.computeBoundingBox(),c===2){const n=zt(t,o);e.scale(n,n,n).translate(be.x,be.y,be.z)}else c===0?To(e,f,t,o):Ho(e,f,t,o),e.getAttribute("position").needsUpdate=!0,e.computeVertexNormals(),e.index&&e.hasAttribute("uv")&&e.hasAttribute("tangent")&&e.computeTangents();e.computeBoundingBox(),e.computeBoundingSphere(),i&&st(e,i,c)}function Ct(e,i=!1){const f=e.onBeforeCompile,t=e.customProgramCacheKey();e.customProgramCacheKey=()=>t+(i?"-cowl":"-linen"),e.onBeforeCompile=function(o,c){f.call(this,o,c);const n=`varying vec3 loom;
`+(i?`varying vec2 sewing;
`:"");o.vertexShader=n+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      loom=position;
      ${i?"sewing=uv;":""}
    `),o.fragmentShader=n+o.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 dye=diffuseColor.rgb;
        float hi=max(max(dye.r,dye.g),dye.b);
        float chroma=hi-min(min(dye.r,dye.g),dye.b);
        float wool=smoothstep(.19,.54,hi)*(1.-smoothstep(.15,.29,chroma));
        ${i?qo:""}
        float hide=smoothstep(.076,.23,dye.r-dye.b)*(1.-smoothstep(.16,.43,hi));
        // Let sub-pixel warp and weft disappear together in the field.
        vec3 knot=loom*1490.;
        vec3 rib=cos(knot)*(1.-smoothstep(vec3(1.),vec3(3.08),fwidth(knot)));
        float nap=dot(rib,vec3(.059,.048,.039))+.052*dot(rib,rib.yzx);
        float fold=sin(loom.y*147.+2.*sin(loom.z*53.+loom.x*35.));
        float grain=sin(dot(loom,vec3(558.,129.,374.))+sin(loom.y*399.));
        grain*=1.-smoothstep(.002,.009,length(fwidth(loom)));
        diffuseColor.rgb*=1.+wool*(-.049+.051*fold+nap)+hide*(.15*grain+.27*nap);
      `).replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        metalnessFactor=mix(.49,.018,max(hide,wool));
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(.34,.61+.08*grain,hide);
        roughnessFactor=mix(roughnessFactor,.86+.19*nap,wool);
      `).replace("#include <opaque_fragment>",`
        outgoingLight+=wool*dye*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.)*.17;
        #include <opaque_fragment>
      `)}}const qo=`
  float b=sewing.y;
  float x=abs(fract(sewing.x*.25)-.5);
  float line=abs(b-3.47);
  float footprint=clamp(fwidth(b)*.46+.05,.11,.96);
  float repeatFade=1.-smoothstep(.39,1.99,fwidth(sewing.x));
  float motif=abs(line+.27-2.8*x);
  float gilt=1.-smoothstep(.15,.15+footprint,motif);
  float inlay=1.-smoothstep(.77,.77+footprint,line);
  float thread=1.-smoothstep(.16,.16+footprint,abs(b-1.32));
  float seam=1.-smoothstep(.23,.23+footprint,abs(b-5.49));
  vec3 silk=mix(vec3(.061,.154,.34),vec3(.028,.064,.148),inlay);
  silk=mix(silk,vec3(.52,.71,.83),thread*.67+inlay*.24);
  silk=mix(silk,vec3(.94,.63,.23),max(gilt*repeatFade,seam));
  float w=smoothstep(.91,1.04+footprint,b)*(1.-smoothstep(5.46,5.68+footprint,b));
  diffuseColor.rgb=mix(dye,dye*silk,w);
`,{PI:X,sin:V,cos:R,abs:Se}=Math,xe=X*2,M=16055295,J=10800612,K=5495807,fe=2130653,T=16759616,q=16771721,H=(e,i,f)=>new B(e,i,f);class He{positions=[];colors=[];indices=[];vertex(i,f){const t=new G(f);this.positions.push(.001*i.x,.001*i.y,.001*i.z),this.colors.push(t.r,t.g,t.b)}add(i,f,t){const o=this.positions.length/3,c=i.getAttribute("position");for(let n=0;n<c.count;n++)this.vertex(new B().fromBufferAttribute(c,n).add(f),t);if(i.index)for(const n of i.index.array)this.indices.push(n+o);else for(let n=0;n<c.count;n++)this.indices.push(n+o)}rod(i,f,t,o,c=t){const n=new Dt().setFromUnitVectors(H(0,1,0),f.clone().sub(i).normalize()),s=new Yt(c,t,i.distanceTo(f),t>=9?14:8).applyQuaternion(n);this.add(s,i.clone().lerp(f,.5),o)}gem(i,f,t,o,c=0){const n=new G(o),s=n.clone().lerp(new G(M),.36).getHex(),m=n.clone().multiplyScalar(.42).getHex(),r=(l,g,u)=>H(i.x+f*l*R(c)-t*g*V(c),i.y+f*l*V(c)+t*g*R(c),i.z+f*u),a=8;for(let l=0;l<a;l++){const g=(w,d,p)=>r(d*V(w*xe/a),d*R(w*xe/a),p),u=g(l,1,0),v=g(l+1,1,0);for(const w of[-1,1]){const d=g(l,.52,.55*w),p=g(l+1,.52,.55*w),h=this.positions.length/3;this.vertex(u,m),this.vertex(v,o),this.vertex(d,l%3===0?s:o),this.vertex(p,l%2?s:o),this.vertex(r(0,0,.72*w),l%4===1?M:s),w===1?this.indices.push(h,h+2,h+1,h+1,h+2,h+3,h+2,h+4,h+3):this.indices.push(h,h+1,h+2,h+1,h+3,h+2,h+2,h+3,h+4)}}}bead(i,f,t,o=10){this.add(new Xt(f,o,Math.ceil(o*.7)),i,t)}hoop(i,f,t,o=0,c=0,n=3){this.add(new St(f,n,8,40).rotateX(o).rotateZ(c),i,t)}wire(i,f,t){const o=new nt(i);this.add(new It(o,(i.length-1)*2,f,6),H(0,0,0),t)}surface(i){const f=new ke;f.setIndex(this.indices),f.setAttribute("position",new E(this.positions,3)),f.setAttribute("color",new E(this.colors,3)),f.computeVertexNormals();const t=new pe({name:i===1?"Woven cloth":"Dawn relic",side:Nt,vertexColors:!0,metalness:i===1?.14:.31,roughness:i===1?.46:.29});return{geo:f,mat:t}}skin(i,f){const{geo:t,mat:o}=this.surface(f);st(t,i.skeleton,f);const c=new oe(t,o);return c.bind(i.skeleton,i.bindMatrix),c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c}}function Zo(e,i,f){const t=(n,s,m=0)=>H(-251+n,629+s,59+m),o=i%2?T:J,c=[K,12875007,fe,1828311][i];e.rod(t(0,-598),t(0,-105),8,[5471406,6301073,1389162,1339257][i],13),e.rod(t(0,-383),t(0,-225),12,2107207);for(const n of[-590,-383,-225,-136,-106])e.rod(t(0,n-6),t(0,n+6),16,o);e.gem(t(0,-611),14,26,c);for(const n of[-1,1])e.rod(t(0,-213),t(16*n,-135),3,o,7),e.rod(t(16*n,-135),t(0,-87),7,o,4);if(i===0){for(const n of[-1,1])e.rod(t(0,-110),t(n*58,-50),12,J,7),e.rod(t(n*58,-50),t(n*73,17),7,M,1);for(let n=0;n<6;n++){const s=V(n*X/3),m=R(n*X/3);e.rod(t(0,0),t(83*s,83*m),9,K,5);for(const r of[-1,1])e.rod(t(42*s,42*m),t(68*s+18*m*r,68*m-18*s*r),6,M,2);e.gem(t(77*s,77*m),9,13,M,-n*X/3)}e.gem(t(0,0),26,31,fe),e.hoop(t(0,0),28,M)}else if(i===1){e.hoop(t(0,-14),72,T,.35,.2,5),e.rod(t(0,-125),t(0,-82),17,q,6),e.gem(t(0,0),27,31,10236404);for(let n=0;n<5;n++){const s=xe*n/5,m=V(s),r=R(s);e.gem(t(m*57,r*57,10*R(3*s)),19,n===0?43:33,n%2?c:10639615,-s),e.gem(t(r*92,-m*92),6,12,q,-s)}}else if(i===2){e.gem(t(0,3),35,104,fe,-.07);for(const n of[-1,1])e.gem(t(34*n,-13,n*8),21,83,K,-.35*n),e.gem(t(48*n,-45),12,56,M,-.63*n),e.gem(t(7*n,-25,n*26),19,70,M,.14*n);e.rod(t(0,-125),t(0,-82),12,J,30),e.hoop(t(0,-80),29,T,X/2)}else{for(let n=0;n<3;n++)e.hoop(t(0,n*35-44),53+n*12,n===1?M:c,1.23,.27,6-n);e.rod(t(0,-116),t(0,-49),17,c,4),e.rod(t(0,-71),t(22,11),1,T,15),e.rod(t(22,11),t(-19,0),14,q),e.rod(t(-19,0),t(16,99),16,T,1)}if(f){e.hoop(t(0,0),98,q,0,0,2);for(let n=0;n<4;n++)e.gem(t(98*V(X*n/2),98*R(X*n/2)),9,16,T,-X*n/2)}}function Wo(e,i,f){const t=f?q:[10978559,T,M,16751891][i-4],o=[2299209,1128074,1449577,10558e3][i-4],c=[7751898,2714074,2920929,15743512][i-4];function n(r,a,l=0){const g=Se(r),u=R(X*r*3.7+.14*V(6*a)),v=i===4?35*V(X*g*5)**4+25*R(X*g*7):i===5?10:30*V(X*g*6)**2;return H(r*(136+236*a**1.1+25*V(X*a)),468+18*R(X*r)-a*(255+19*R(X*r))-a**2*(38*g**4+v),-111-278*a+48*r*r+104*g**3*a-(10+18*a)*u-l)}const s=72,m=22;for(let r=0;r<=m;r++)for(let a=0;a<=s;a++){const l=2*a/s-1,g=r/m,u=e.positions.length/3,v=new G(o).lerp(new G(c),g*g).multiplyScalar(.9+.21*R(X*l*3.7));e.vertex(n(l,g),a===0||a===s||r===m||f&&r===m-2?t:v.getHex()),a&&r&&e.indices.push(u-s-2,u-s-1,u,u,u-1,u-s-2)}if(i===4){for(let r=0;r<39;r++){const a=n(1.85*(r*.618%1)-.92,.32+.66*(r*.419%1),8),l=r%4===0?9:4;e.gem(a,l*.56,l*1.7,r%3?M:t),r%4===0&&e.gem(a,l*.55,l*1.1,K,X/2)}for(const r of[-1,1])for(let a=0;a<16;a++){const l=g=>n(r*(.92-.92*g),.32+.5*Math.sin(g*X/2),10);e.rod(l(a/16),l((a+1)/16),2,t)}e.gem(n(0,.75,14),16,42,t),e.gem(n(0,.75,28),10,27,4727429);for(const r of[-1,1])for(let a=0;a<3;a++)e.gem(n(r*(.28+a*.27),1.12,10),7,19,t,.3*r)}else if(i===5){for(let r=-16;r<=16;r++)e.bead(n(r/16,1),19+3*R(r*2),r%2?J:M,6);for(const r of[-1,1])for(let a=1;a<14;a++)e.bead(n(r,a/14),19,M,6);for(const r of[-.34,0,.34])e.gem(n(r,.55,26),31,r===0?75:55,T,-r),e.gem(n(r,.53,52),11,20,K,-r);e.rod(n(-.45,.68,34),n(.45,.68,34),12,T);for(let r=-12;r<12;r++)e.rod(n(r/12,.89,16),n((r+1)/12,.89,16),4,T)}else for(let r=0;r<3;r++){const a=4+r;for(let l=-a;l<=a;l++){const g=l/a,u=.42+.23*r,v=28-r*5,w=n(g*.85,u-.27,v),d=n(g*1.04,u+.2+.05*R(l*X),v),p=n(g-.16,u,v),h=n(g+.16,u,v),_=n(g,u,v+28),y=e.positions.length/3;e.vertex(w,o),e.vertex(p,c),e.vertex(h,i===6?2594286:12854540),e.vertex(d,i===6?M:q),e.vertex(_,i===6?r%2?9626623:4571135:16610838),e.indices.push(y,y+4,y+1,y,y+2,y+4,y+1,y+4,y+3,y+4,y+2,y+3),(i===7||f)&&e.rod(_,d,4,t,1)}}if(f)for(let r=-2;r<=2;r++)e.gem(n(r*.38,.94,48),10,20,q)}const qe=(e,i,f=0)=>H(be.x*1e3+e,be.y*1e3+i,be.z*1e3+f);function $o(e){const i=jo(e);if(!i?.parent||i.parent.getObjectByName("Mantle stay"))return i;const f=i.parent,t=new He,o=(a,l,g=0)=>H(ue.x*1e3+a,ue.y*1e3+l,ue.z*1e3+g),c=2572653,n=11652060;t.wire([H(97,428,-48),H(157,422,-83),H(191,419,-139),o(-98,-47,7),o(-56,-2),o(-31,10),o(0,0)],8,c),t.wire([H(139,431,-82),H(192,429,-139),o(-98,-38,8),o(-59,5),o(-27,17),o(0,6)],4,n);for(const a of[-1,1]){t.wire([o(-157,-81,26),o(-104,-47,8+9*a),o(-64,-17,10*a),o(-31,6,9*a),o(-1,3,3*a)],2.21,T),t.gem(o(-24,11,7*a),7.3,11,M,-.5);for(let l=0;l<3;l++){const g=-83+l*19,u=-7+l*10,v=(8+l)*a,w=-.16-l*.32;t.gem(o(g,u,v),12,43-5*l,n,w),t.gem(o(g+1,u,v+6*a),8.6,39-6*l,l===1?J:M,w)}t.gem(o(-68,-18,16*a),12.9,19.7,c,-.65),t.gem(o(-68,-18,21*a),8,15,8116723,-.65)}t.hoop(o(0,0),7,n,0,0,2.86);const{geo:s,mat:m}=t.surface(2),r=new le(s,m);return r.position.copy(ue).negate().applyQuaternion(i.quaternion).add(i.position),r.quaternion.copy(i.quaternion),r.name="Mantle stay",r.castShadow=r.receiveShadow=!0,f.add(r),i}function ct(e,i,f){const t=(ue.y-be.y)*1e3,o=t-i,c=Math.max(2,Math.round(o/9)),n=o/c;for(let s=0;s<c;s++){const m=qe(0,t-(s+.5)*n),r=new St(4.4,1.54,6,14).scale(1,n/6.5,1);e.add(r.rotateY(s%2?.28:1.74),m,s%2?f:M)}}function lt(e){const{geo:i,mat:f}=e.surface(2),t=new le(i,f);return t.castShadow=t.receiveShadow=!0,t}function Oo(e,i,f){const t=qe;if(i===8){for(const o of[-1,1])e.rod(t(0,0),t(0,54*o),5,o===1?q:T,36),e.rod(t(0,54*o),t(0,66*o),48,T,45),e.rod(t(44*o,-55),t(44*o,55),5,q),e.gem(t(44*o,0),9,19,T);e.hoop(t(0,0),11,M,X/2)}else if(i===9){for(let o=0;o<17;o++){const c=s=>t(-57*R((s/17-.5)*4.2),57*V((s/17-.5)*4.2)),n=s=>2+15*V(X*s/17);e.rod(c(o),c(o+1),n(o),o%4?M:J,n(o+1))}e.rod(t(28,51),t(19,22),3,T),e.gem(t(19,-6),23,44,K),e.bead(t(19,-22),23,fe),e.gem(t(19,-16,-20),7,11,M)}else if(i===10){for(const o of[-1,1]){const c=[[0,18],[22,39],[47,35],[61,19],[60,-5],[0,-67]];for(const n of[-1,1])for(let s=1;s<c.length;s++){const[m,r]=c[s-1],[a,l]=c[s],g=e.positions.length/3;e.vertex(t(m*o,r),s<4?M:K),e.vertex(t(a*o,l),s<4?K:fe),e.vertex(t(0,-9,n*35),s%2===0?K:fe),e.indices.push(g,g+1,g+2)}e.gem(t(21*o,60),9,19,M,-.49*o),e.gem(t(0,-10,35*o),7,15,M)}e.gem(t(0,61),10,27,K),e.rod(t(-26,43),t(26,43),5,T)}else{e.bead(t(0,0),48,fe),e.hoop(t(0,0),69,M,1.22,.52,6),e.hoop(t(0,0),64,J,.99,-.77,4);for(const o of[-1,1])e.gem(t(54*o,35*o),9,18,K,-.52),e.bead(t(-13,19,o*39),10,M)}if(f)for(let o=0;o<6;o++)e.gem(t(88*V(o*X/3),88*R(o*X/3)),6,13,q,-o*X/3)}function Ko(e,i,f,t){const o=(a,l,g=0)=>H(-251+a,l,59+g),c=[K,11364863,4762367,1502401][i],n=f===3?T:f===2?12563455:J;function s(a,l,g,u,v,w,d,p=-12){const h=g-a,_=u-l,y=Math.hypot(h,_),L=new G(n).multiplyScalar(.52).getHex(),k=new G(d).lerp(new G(M),.53).getHex(),A=[L,n,M,d,k,d,M,n,L],C=[[-1,0],[-.92,.21],[-.68,.28],[-.64,.22],[0,.58],[.64,.22],[.68,.28],[.92,.21],[1,0]];for(const U of[1,-1])for(let D=0;D<=8;D++){const N=D/8,Z=.017+.98*V(X*N)**.79*(1.35-.7*N);for(let Y=0;Y<C.length;Y++){const[P,S]=C[Y],F=w*4*N*(1-N)+v*P*Z,b=e.positions.length/3;if(e.vertex(o(a+N*h-F*_/y,l+N*_+F*h/y,p+U*S*v*Z),D===8?M:D===0?L:A[Y]),D&&Y){const x=b-C.length;U===1?e.indices.push(x-1,b-1,b,x-1,b,x):e.indices.push(x-1,b,b-1,x-1,x,b)}}}}function m(a,l,g){e.rod(o(0,a-8),o(0,a+8),l,2503761);for(const u of[-1,1])e.rod(o(0,a+5*u),o(0,a+10*u),l+1,g,l-2);e.rod(o(0,a-2),o(0,a+2),l+1,g)}if(m(397,16,n),t){m(212,17,T);for(const a of[-1,1])e.gem(o(13*a,212),7,22,q,-a*.4)}if(!f)return;t||m(228,16,n);for(const a of[-1,1])e.rod(o(0,404),o(22*a,447),6,n,8),e.rod(o(22*a,447),o(5*a,488),8,n,4),e.gem(o(24*a,447),10,22,c),f===1&&(s(0,464,90*a,579,15,-a*23,fe),s(0,459,61*a,526,10,-a*15,J),e.gem(o(60*a,506,-12),9,19,c,-a*.46));if(f===1)return;const r=f===3;if(i===0||i===1&&r||i===3){const a=i===3?106:i===1?113:101;e.hoop(o(0,629,-13),a,n,0,0,4),e.hoop(o(0,629,-13),a-8,r?q:c,0,0,2)}if(i===0)if(r){s(0,690,0,817,21,0,K);for(const a of[-1,1]){for(let l=0;l<3;l++)s(38*a,561-14*l,a*(143+13*l),767-59*l,20,-31*a,K);e.gem(o(80*a,708,-13),18,47,M,-a*.31),e.gem(o(51*a,542,-13),14,35,K,-a*.45)}}else for(let a=0;a<6;a++){const l=xe*a/6;s(62*V(l),629+62*R(l),155*V(l),629+155*R(l),16,0,K),e.gem(o(115*V(l+.24),629+115*R(l+.24),-13),9,24,M,-l-.24)}else if(i===1)if(r)for(let a=0;a<5;a++){const l=xe*a/5;s(69*V(l),629+69*R(l),177*V(l),629+177*R(l),30,0,c),e.gem(o(125*V(l+.61),629+125*R(l+.61),-13),13,31,q,-l-.61)}else{e.hoop(o(0,629),154,n,.98,-.64,7);for(const a of[-1,1])e.bead(o(124*a,538+91*(1-a)),21,c),e.gem(o(112*a,629+95*a),18,41,q,-.64)}else if(i===2){for(const a of[-1,1])s(28*a,513,115*a,r?799:750,22,0,fe),r&&(s(42*a,491,173*a,702,18,0,K),s(70*a,562,169*a,591,14,-a*9,M),e.gem(o(66*a,707,-14),13,80,M,-a*.04)),e.wire([o(0,473,-6),o(41*a,480,-8),o(78*a,501,-10),o(102*a,538,-12)],4,n),e.gem(o(102*a,538,-12),11,39,K,-a*.45);r&&s(0,701,0,835,19,0,K)}else{const a=r?6:3;for(let l=0;l<a;l++){const g=xe*l/a,u=r?173:148;s(74*V(g-1),629+74*R(g-1),u*V(g),629+u*R(g),r?25:19,39,c),r&&s(113*V(g-.69),629+113*R(g-.69),164*V(g-.38),629+164*R(g-.38),11,12,q)}}if(r)for(const a of[-1,1])s(0,489,69*a,436,13,13*a,c)}function Eo(e,i,f,t,o){const c=qe,n=zt(t,o)*500,s=i.boundingBox.getSize(new B).multiplyScalar(500),m=[15499584,4752895,11492853,5302527][f-8],r=t===3?T:t===2?13154299:J,a=t===3?q:M;if(e.hoop(c(0,s.y+5),8,r,0,0,2.8),e.rod(c(0,s.y-13),c(0,s.y-2),5.4,r,3.1),e.bead(c(0,s.y-5),4.43,a,8),o){const g=s.y+7;e.wire([c(-26,g+10),c(-12,g),c(0,g-2),c(12,g),c(26,g+10)],3,T);for(let u=-1;u<=1;u++)e.gem(c(19*u,g+9),6,21-9*Se(u),T,-u*.47),e.gem(c(19*u,g+9,4),4,14-7*Se(u),u?q:m,-u*.47)}if(!t)return;const l=c(0,-n-8);for(const g of[-1,1]){const u=c(g*s.x*.7,-s.y*.59);e.wire([l,c(.33*g*n,-n*.97),u,c(.5*g*s.x,-s.y*.45)],3.5,r),e.gem(u,6,14,a,-g*.46)}if(e.gem(c(0,-n-17),11,19,r),e.gem(c(0,-n-17,6),7,13,m),t===2){const g=n+14,u=(f-9.5)*.46;e.hoop(c(0,0),g,r,.78,u,3);for(const v of[-1,1]){const w=c(v*g*R(u),v*g*V(u));e.gem(w,11,23,r,u),e.gem(w.clone().add(H(0,0,6)),8,18,m,u)}}else if(t===3){e.hoop(c(0,0,-6),n+9,T,0,0,4),e.hoop(c(0,0,-6),n+15,q,0,0,1.8);for(const g of[-1,1]){for(let u=0;u<3;u++){const v=g*(n+12+u*2),w=34-24*u;e.gem(c(v,w,-5),10,36-u*5,r,-g*.83),e.gem(c(v,w,1),6,27-u*4,u===1?m:q,-g*.83)}for(let u=0;u<3;u++){const v=.54+.2*u;e.bead(c(g*(n+12)*V(v),(n+12)*R(v),-6),u===1?6:4,u===1?m:a,8)}}}}function Go(e,i,f,t,o){const c=i.getAttribute("position"),n=R(.61),s=V(.61);let m=1/0,r=-1/0;for(let d=0;d<c.count;d++){const p=n*c.getY(d)+s*c.getZ(d);m=Math.min(m,p),r=Math.max(r,p)}const a=(r-m)*2.5,l=new Float32Array(21).fill(1/0);for(let d=0;d<c.count;d++){if(Se(c.getX(d))>.075)continue;const p=Math.round(20*(r-n*c.getY(d)-s*c.getZ(d))/(r-m));l[p]=Math.min(l[p],1e3*(n*c.getZ(d)-s*c.getY(d)))}if(!l.some(Number.isFinite))return;const g=(d,p,h=0)=>{const _=p/20;let y=1/0;for(let A=0;A<l.length;A++)y=Math.min(y,l[A]+Se(_-A)*6);const L=r*1e3-a*p,k=y-(h+3)*a;return H(-d*a,L*n-k*s,L*s+k*n)},u=(d,p,h,_=1)=>e.wire(d.map(([y,L])=>g(y,L,_)),p*a,h),v=(d,p,h,_,y)=>{const L=e.positions.length;e.gem(H(0,0,0),h*a,_*a,y);const k=g(d,p,h*.3);for(let A=L;A<e.positions.length;A+=3){const C=e.positions[A+1],U=e.positions[A+2];e.positions[A]+=.001*k.x,e.positions[A+1]=C*n-U*s+.001*k.y,e.positions[A+2]=C*s+U*n+.001*k.z}},w=o?q:t>=2?T:J;if(f===4){const d=(p,h)=>{const _=.01+p*4.5,y=V(X*p)*h;return[R(_)*67+y*.72,158+V(_)*55-y*.76]};for(let p=0;p<24;p++){const h=p/24,_=(p+1)/24;for(const[y,L,k,A]of[[0,13,12614440,16773812],[13,30,16768902,12481572]]){const C=e.positions.length/3;for(const U of[h,_])for(const D of[y,L]){const[N,Z]=d(U,D);e.vertex(g(N,Z,D===13?9:1),D===y?k:A)}e.indices.push(C,C+1,C+2,C+1,C+3,C+2)}}v(33,142,8,30,q),v(33,142,26,6,q),v(33,142,8,11,11958527),u([[0,209],[0,224],[0,253]],2.4,T),v(0,246,10,19,q),v(0,247,6,12,11490303)}else if(f===5){for(let d=0;d<6;d++){const p=d*X/3,h=(_,y)=>[_*R(p)-y*V(p),199+y*R(p)+_*V(p)];u([h(0,0),h(0,54),h(0,83)],4,M);for(const _ of[-1,1])u([h(0,32),h(_*14,44),h(_*20,56)],3.2,J)}v(0,199,18,24,w),v(0,199,12,16,fe)}else if(f===6){for(const d of[-1,1])u([[0,290],[d*21,260],[d*12,200],[d*26,148],[0,122]],3,8560634),u([[0,209],[d*39,159],[d*50,116]],2.3,J);v(0,161,14,27,9464831),v(0,243,16,43,K)}else{for(const d of[-1,1]){for(let p=0;p<3;p++){const h=166+p*26;u([[d*12,h],[d*(44-p*7),h-15],[d*(87-p*12),h-61]],4.6-p*.6,p===0?q:T)}u([[0,325],[d*26,285],[d*14,250],[0,215]],3,T)}v(0,185,19,48,q),v(0,185,11,34,15088914),v(0,284,10,17,16755510)}}function Jo(e,i,f,t,o){const c=i.getAttribute("position"),n=i.boundingBox,s=[14060799,3574782,K,16734501][f-4],m=t===3?T:t===2?13942015:J;Go(e,i,f,t,o);for(const r of[-1,1]){const a=[];for(let l=0;l<10;l++){const g=_e.lerp(n.max.y,n.min.y,.22+.071*l);let u=-1/0,v=0;for(let p=0;p<c.count;p++){const h=r*c.getX(p)-3*Se(c.getY(p)-g);h>u&&(u=h,v=p)}const w=H(c.getX(v)*1e3,c.getY(v)*1e3,c.getZ(v)*1e3-4);if(a.push(w),l%3===0&&o&&e.gem(w,10,16,q),t===1&&l%3===0&&(e.gem(w,14,34,m,r*.4),e.gem(w.clone().add(H(0,0,-10)),8,17,s,r*.4)),t<2)continue;const d=t===3;if(f===4&&l%2===1){const p=w.clone().add(H((d?47:32)*r,-12,-28));if(e.gem(p,9,d?33:24,s),e.gem(p,6,18,M,X/2),e.rod(w,p,3,m),d){const h=p.clone().add(H(0,-48,0));e.rod(p,h,2,m),e.gem(h,7,18,q)}}else if(f===5)e.bead(w,d?21:16,l%2?M:J,9),d&&l%3===0&&(e.gem(w.clone().add(H(24*r,0,-12)),17,51,T,-r*.88),e.gem(w.clone().add(H(30*r,5,-21)),10,29,s,-r*.88));else if(f===6&&l%2===0){const p=w.clone().add(H(18*r,-28,-7));e.gem(p,18,d?77:48,K,.41*r),d&&e.gem(p.clone().add(H(22*r,12,-13)),12,58,M,r*.86)}else if(f===7&&l%2===0){const p=w.clone().add(H(25*r,d?16:0,-16));e.gem(p,17,d?81:52,s,-r*(.76+.075*l)),d&&e.gem(p.clone().add(H(9*r,11,-11)),10,72,q,-r*(.76+.075*l))}}if(!(f===7&&t<2)&&(e.wire(a,t===3?5:t?3.5:2.5,m),t>=2)){const l=a.map(g=>g.clone().add(H(-9*r,0,-4)));e.wire(l,2,t===3?q:M);for(const g of[1,4,7])e.rod(l[g],a[g],3,m)}}}function Qo(e,i){if(i)if(i===1){const o=(n,s,m=0)=>{const r=Se(n),a=.12+.33*s+.12*(1-r)*s,l=n*(136+236*a**1.1+25*V(X*a))-25*n**5*a**7+8*V(X*2*n)*a**1.25,g=468+18*R(X*n)-a*(255+19*R(X*n))-a**1.25*(41*r**4+18*V(X*r*2.24)**2),u=.71*R(X*n*3.7+.14*V(6*a))+.33*R(X*n*7.4+1.3*a),v=-111-278*a+48*n*n+104*r**3*a-(10+18*a)*u-10;return H(l,g+.49*m,v-m)};for(let n=0;n<=72;n++){const s=n/36-1;for(let m=0;m<=7;m++){const r=e.positions.length/3;e.vertex(o(s,m/7),m===7?8889273:m===6?M:15134194),n&&m&&e.indices.push(r-9,r-1,r,r,r-8,r-9)}}const c=n=>Array.from({length:61},(s,m)=>o(m/30-1,n,1.8));e.wire(c(1),3.65,3626133),e.wire(c(.94),1.74,M),e.wire(c(.7),1.47,8889273);for(let n=0;n<16;n++){const s=n/8-1,m=s+.0625,r=Array.from({length:7},(a,l)=>o(s+l/48,.7+.18*V(X*l/6),3.4));e.wire(r,1.54,8889273),e.bead(o(s,.697,4),3.06,M,6);for(const a of[-1,1]){const l=o(m,.66,4);e.wire([l,o(m+a*.024,.56,4.3),o(m,.46,4)],1.54,8889273)}n%2===0&&e.bead(o(m,.56,4.58),3.42,5211842,7)}}else{const o=qe;e.hoop(o(0,0),43,3493241,0,0,6.3),e.hoop(o(0,54),9,8889273,0,0,2.4);for(const n of[-1,1])e.hoop(o(0,0,4.6*n),42.5,J,0,0,2.4);e.hoop(o(0,0),36,M,0,0,2);for(let n=0;n<6;n++){const s=n*X/3,m=(r,a)=>o(r*R(s)-a*V(s),r*V(s)+a*R(s));e.gem(m(0,23),4.9,19.4,15134194,s);for(const r of[-1,1])e.rod(m(0,18),m(11*r,26),1.94,8889273,1.35),e.bead(m(11*r,26),1.79,J,6);e.bead(m(0,42),3.56,M)}e.gem(o(0,0),16,17,8889273);for(const n of[-1,1])e.gem(o(0,0,7*n),10.8,12.9,5752044);e.gem(o(0,-54),7,14,M)}else for(const o of[-1,1]){const c=(s,m,r=0)=>H(-251+o*s,m,59+r),n=[c(0,537),c(34,556),c(61,584),c(68,613)];e.wire(n,5.6,8889273);for(const s of[-1,1])e.wire(n.map(m=>m.clone().add(H(0,0,4.9*s))),1.2,J),e.gem(c(53,579,6.4*s),9.5,15,T,-o*.51),e.gem(c(53,579,11*s),6,10,fe,-o*.51);for(let s=0;s<3;s++){const m=66-s*6,r=610-s*15;e.gem(c(m,r),7,32-s*5,J,-o*(.13+s*.29)),e.gem(c(m+1,r+2,2),5.6,27-s*5,M,-o*(.13+s*.29))}for(const s of[158,414]){const m=s===158?12.72:13.75;for(let r=0;r<3;r++)e.wire(Array.from({length:22},(a,l)=>{const g=xe*r/3+4.29*l/21;return H(-251+m*V(g),s+l*3.19,59+o*m*R(g))}),.697,T)}}}const en=[["StarWandSatin","StarWandAlloy","StarWandCrystalSatin","LightGlowStaff"],["FrostworkSatin","FrostworkAlloy"],[]],ft=new WeakMap,Mt=[Zo,Wo,Oo];function Lt(e,i,f,t){const o=new He;return i<4?Ko(o,i,f,t):i<8?Jo(o,e,i,f,t):Eo(o,e,i,f,t),o}function Jn(e,i,f,t,o){const c=Math.floor(i/4),n=new He;Mt[c](n,i,t);const{geo:s,mat:m}=n.surface(c),r=new le(s,m);return e.add(r),r.addEventListener("removed",()=>{r.userData.pixal||(s.dispose(),m.dispose())}),At(r,0,i,t,f,(a,l)=>Bt(a,void 0,i,f,l),()=>{const a=Lt(r.geometry,i,f,t);if(a.positions.length){const l=a.surface(c);r.add(new le(l.geo,l.mat)),r.addEventListener("removed",()=>{l.geo.dispose(),l.mat.dispose()})}o()}),r}function Qn(e,i,f,t,o=[]){const c=e.getObjectByName("StarWandSatin");if(!(c instanceof oe)||!c.parent)return;const n=ft.get(e)??[];ft.set(e,n);for(let s=0;s<3;s++){const m=i[s],r=n[s],a=Math.floor(m/4)===s,l=a?"MageRelic"+m+(f[s]?"Heroic":""):"StarterMage"+s,g=a?o[s]??2:-1;if(r?.name===l&&r.userData.quality===g)continue;r?.removeFromParent(),n[s]=void 0;for(const d of en[s]){const p=e.getObjectByName(d);p&&(p.visible=!a)}const u=new He;a?Mt[s](u,m,f[s]):Qo(u,s);const v=s===2&&$o(e);v&&ct(u,a?65:54,f[s]?T:J);const w=v?lt(u):u.skin(c,s);!a&&s===1&&Ct(w.material),v&&w.position.copy(ue).negate(),w.name=l,a||(w.userData.starter=s),w.userData.quality=g,w.addEventListener("removed",()=>{w.userData.pixal||(w.geometry.dispose(),w.material.dispose())}),v?v.add(w):c.parent.add(w),n[s]=w,t?.(w),a&&At(w,0,m,f[s],g,(d,p)=>Bt(d,v?void 0:c.skeleton,m,g,p),()=>{const d=Lt(w.geometry,m,g,f[s]);if(v&&ct(d,w.geometry.boundingBox.getSize(new B).y*500+5,f[s]?T:J),d.positions.length){const p=v?lt(d):d.skin(c,s);p.name=l+"Trim",w.add(p),w.addEventListener("removed",()=>{p.removeFromParent(),p.geometry.dispose(),p.material.dispose()})}t?.(w)})}}const tn=`
  float gHash(vec3 p){
    p=fract(p*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yxz+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float gNoise(vec3 p){
    vec3 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(
      mix(mix(gHash(i),gHash(i+vec3(1.,0.,0.)),f.x),mix(gHash(i+vec3(0.,1.,0.)),gHash(i+vec3(1.,1.,0.)),f.x),f.y),
      mix(mix(gHash(i+vec3(0.,0.,1.)),gHash(i+vec3(1.,0.,1.)),f.x),mix(gHash(i+vec3(0.,1.,1.)),gHash(i+1.),f.x),f.y),f.z);
  }
`;function on(e,i,f){const t=e.onBeforeCompile,o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+"-"+i,e.onBeforeCompile=function(c,n){t.call(this,c,n),f(c)}}const nn=e=>{e.vertexShader=`varying vec3 bindAt;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bindAt=position;`),e.fragmentShader=`varying vec3 bindAt;
`+tn+e.fragmentShader};function sn(e,i){on(e,i?"relic":"plate",f=>{nn(f),f.fragmentShader=f.fragmentShader.replace("#include <metalnessmap_fragment>",`
        #include <metalnessmap_fragment>
        vec3 ore=diffuseColor.rgb;
        float hi=max(ore.r,max(ore.g,ore.b)),lo=min(ore.r,min(ore.g,ore.b));
        float grey=1.-smoothstep(.34,.6,(hi-lo)/max(hi,.001));
        float gilt=smoothstep(.2,.42,ore.r)*smoothstep(.4,.52,ore.g/max(ore.r,.001))*(1.-smoothstep(.2,.36,ore.b/max(ore.r,.001)));
        float plate=${i?"0.":"grey*smoothstep(.008,.05,hi)*(1.-.75*smoothstep(.5,.78,lo))"};
        float metal=max(plate,gilt);
        // Brushing runs round the limbs. Wear gathers in soft patches.
        float near=1.-smoothstep(.0016,.006,length(fwidth(bindAt)));
        float brushed=gNoise(bindAt*vec3(70.,620.,70.));
        float worn=gNoise(bindAt*26.)*.6+gNoise(bindAt*61.)*.4;
        ${i?`float chalk=smoothstep(.45,.75,lo);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.5,.5,.53)*(.9+.16*worn),chalk);`:""}
        diffuseColor.rgb*=1.+metal*((brushed-.5)*.2*near+(worn-.5)*.22);
        roughnessFactor=mix(roughnessFactor,.3+.22*worn,metal);
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        {
          vec3 px=dFdx(vViewPosition),py=dFdy(vViewPosition);
          float h=(brushed*.12+worn)*.0022;
          vec3 a=cross(py,normal),b=cross(normal,px);
          float det=dot(px,a);
          vec3 slope=sign(det)*(dFdx(h)*a+dFdy(h)*b);
          normal=normalize(max(abs(det),1e-9)*normal-slope*metal*near);
        }
      `).replace("#include <opaque_fragment>",`
        {
          vec3 look=normalize(vViewPosition);
          vec3 ray=inverseTransformDirection(reflect(-look,normal),viewMatrix);
          float up=ray.y+(worn-.5)*.12;
          vec3 heaven=mix(vec3(.74,.87,1.02),vec3(.2,.4,.8),smoothstep(.04,.85,up));
          vec3 earth=mix(vec3(.44,.31,.22),vec3(.1,.075,.085),1.-smoothstep(-.75,-.02,up));
          vec3 mirror=mix(earth,heaven,smoothstep(-.09,.08,up));
          mirror+=vec3(1.,.86,.62)*.75*exp(-pow(abs(up-.07)*6.5,2.));
          // Follow the brightness of the level, so plate stays dim at dusk.
          float lit=dot(outgoingLight,vec3(.3,.55,.15))/max(.04,dot(diffuseColor.rgb,vec3(.3,.55,.15)));
          float rim=pow(1.-clamp(dot(normal,look),0.,1.),4.);
          vec3 tint=mix(ore*1.35+.05,vec3(1.),rim*.6);
          vec3 shine=tint*mirror*clamp(lit,.25,1.25)*(1.+.8*rim);
          outgoingLight=mix(outgoingLight,outgoingLight*.62+shine*.82,metal);
        }
        #include <opaque_fragment>
      `)})}const rn=`
{
  vec2 thread=vec2(costumeAt.x+.61*costumeAt.z,costumeAt.y+.32*costumeAt.z)*vec2(220.,196.);
  vec2 visibility=1.-smoothstep(vec2(.18),vec2(.55),fwidth(thread));
  vec2 warp=cos(thread*6.283185)*visibility;
  float floss=.5+.5*sin((thread.x+thread.y)*3.14159)*min(visibility.x,visibility.y);
  float yarn=mix(warp.x,warp.y,floss);
  diffuseColor.rgb*=.98+.105*yarn+.04*warp.x*warp.y;
  roughnessFactor=clamp(roughnessFactor-.09*yarn,.26,1.);
}
`,Ie=`
  float edge=pow(1.-facing,3.);
  outgoingLight+=edge*(.14*sqrt(max(diffuseColor.rgb,vec3(0.)))+vec3(.028,.032,.04));
`,an=`
  #ifdef USE_MAP
    vec2 thread=vMapUv;
    float root=thread.y;
    float u=thread.x+.012*sin(root*6.6+4.3*thread.x)+.004*sin(13.*root+16.*thread.x);
    float phase=u*6.283185;
    float grain=fwidth(u);
    float flutes=(.61*sin(16.*phase+.8*sin(3.*phase))+.39*sin(28.*phase+root*4.7))*(1.-smoothstep(.013,.055,grain));
    float fibre=(.54*sin(71.*phase+3.1*sin(6.*phase+root*8.))+.46*cos(92.*phase+root*6.))*(1.-smoothstep(.003,.014,grain));
    float stray=cos(166.*phase+sin(73.*phase)+root*4.)*(1.-smoothstep(.0015,.006,grain));
    float ridge=.118*flutes+.105*fibre+.067*stray;
    diffuseColor.rgb*=clamp(.91+.114*root+ridge,.63,1.24);
    roughnessFactor=clamp(roughnessFactor-.064-.18*ridge,.22,.61);
  #endif
`,cn=`
  #ifdef USE_MAP
    vec2 hDx=dFdx(thread),hDy=dFdy(thread);
    vec3 dAcross=dFdy(vViewPosition)*hDx.y-dFdx(vViewPosition)*hDy.y;
    float sense=sign(hDx.x*hDy.y-hDx.y*hDy.x);
    dAcross*=sense*inversesqrt(max(dot(dAcross,dAcross),1.e-14));
    normal=normalize(normal+dAcross*(.063*flutes+.071*fibre+.046*stray));
    vec3 along=cross(normal,dAcross);
    float beam=dot(along,normalize(normalize(vViewPosition)+vec3(-.34,.54,.69)));
    float knot=1.-smoothstep(.028,.17,abs(beam+.038*flutes));
    float smoothLock=smoothstep(.04,.17,root)*smoothstep(.01,.11,1.-root);
    diffuseColor.rgb+=smoothLock*(.1*knot*knot+.015*(1.-abs(beam)))*mix(vec3(.17,.21,.31),sqrt(max(vec3(0.),diffuseColor.rgb)),.72);
  #endif
`,ln=`
  #ifdef USE_MAP
    vec2 q=(vMapUv-.5)*vec2(3.9,-3.9);
    float r=length(q);
    float grain=max(length(dFdx(q)),length(dFdy(q)));
    float pupil=length((q-vec2(0.,.09))/vec2(.446,.595));
    float visible=(1.-smoothstep(.065,.19,grain))*(1.-smoothstep(.888,1.,r));
    float irisEdge=smoothstep(.95,1.11,pupil);
    float angle=atan(q.y,q.x+.000001);
    float f=.61*sin(angle*39.+sin(21.*r+angle*12.))+.39*sin(angle*91.+r*18.);
    float rays=(1.-smoothstep(.019,.082,grain))*f;
    float lens=1.-smoothstep(-.88,.4,q.y);
    vec3 glow=sqrt(max(diffuseColor.rgb,vec3(0.)));
    float arc=exp(-64.*pow(abs(r-.759-.036*rays),2.));
    diffuseColor.rgb+=visible*irisEdge*glow*(arc*(.098+.27*lens)+rays*(.12+.18*lens));
    diffuseColor.rgb+=visible*vec3(.056,.085,.16)*exp(-7.*dot(q-vec2(.36,.23),q-vec2(.36,.23)));
    diffuseColor.rgb+=visible*glow*.12*exp(-49.*abs(pupil-1.071));
    diffuseColor.rgb=max(vec3(0.),diffuseColor.rgb);
    roughnessFactor=mix(roughnessFactor,.235,visible);
  #endif
`,fn={Iris:`
    outgoingLight+=vec3(.063,.087,.146)*pow(1.-facing,2.);
  `,Cotton:Ie,Linen:Ie,"Woven cloth":Ie,Hair:`
    float silk=1.-smoothstep(.06,.32,abs(dot(normal,normalize(vec3(-.18,.85,.49)))-.65));
    // The colour transform on saturated copper can leave a negative blue
    // component in shadow. A NaN here also poisons the film's bloom taps.
    vec3 fibre=sqrt(max(diffuseColor.rgb,vec3(0.)));
    float rim=1.-facing;
    float glint=1.-smoothstep(.008,.06,abs(dot(normal,normalize(vec3(-.18,.85,.49)))-.69));
    outgoingLight+=fibre*(.13*silk*silk+.19*rim*rim*rim)+.046*glint*mix(fibre,vec3(1.),.45);
  `,Skin:`
    outgoingLight+=vec3(.13,.036,.016)*pow(1.-facing,2.4)*smoothstep(.02,.6,diffuseColor.r);
  `,Metal:`
    float strip=1.-smoothstep(.02,.19,abs(reflect(-viewDir,normal).y-.25));
    outgoingLight+=mix(diffuseColor.rgb,vec3(1.),.25)*(.31*strip+.19*pow(1.-facing,3.));
  `};function mn(e){const i=new Set;e.traverse(f=>{if(!(f instanceof le)||!(f.material instanceof pe))return;const t=f.material,o=fn[t.name];if(!o||i.has(t))return;i.add(t);const c=t.onBeforeCompile,n=t.customProgramCacheKey();t.customProgramCacheKey=()=>n+"-costume-"+t.name,t.onBeforeCompile=function(s,m){c.call(this,s,m),o===Ie&&!n.endsWith("-cloak")&&(s.vertexShader=`varying vec3 costumeAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
costumeAt=position;`),s.fragmentShader=`varying vec3 costumeAt;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+rn)),t.name==="Hair"&&(s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+an).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+cn)),t.name==="Iris"&&(s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{`+ln+"}")),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
        {
          vec3 viewDir=normalize(vViewPosition);
          float facing=clamp(dot(viewDir,normal),0.,1.);
          ${o}
        }
        #include <opaque_fragment>`)}})}const{sin:ce,cos:Fe,PI:je}=Math,{smoothstep:Ue}=_e,$e=new WeakMap;function gn(e){const i=e.geometry;if(i.hasAttribute("groom"))return;const f=$e.get(i);if(f){e.geometry=f;return}const{position:t,uv:o,normal:c,color:n,skinWeight:s,skinIndex:m}=i.attributes;if(!o||!n||!t||!m||!s)return;const r=e.name==="BraidSatin",a=e.name==="CrownSatin";if(e.name==="UnderhairSatin"||e.name==="HairBaseSatin"){i.setAttribute("groom",new E(new Float32Array(o.count*2).fill(.5),2));return}const g=[];for(let b=0;b<o.count;){let x=1;for(;b+x<o.count&&o.getY(b+x)===0;)x++;let I=b+x;for(;I<o.count&&o.getY(I)>0;)I+=x;if(x<3||I>o.count||o.getX(b+x-1)>.999||o.getY(I-1)<.99)return;const j=ce(93.137*(g.length+1)+.72*e.name.charCodeAt(0))*534.391;g.push({start:b,n:x,m:(I-b)/x,seed:j-Math.floor(j)}),b=I}if(r&&g.length===6){const b=un(e,g);$e.set(i,b),e.geometry=b;return}const u=2;let v=0,w=0;for(const{n:b,m:x}of g)v+=(b+1)*((x-1)*u+1),w+=6*b*(x-1)*u;const d=new ke,p=new me(new Float32Array(v*3),3),h=p.clone(),_=p.clone(),y=new me(new Float32Array(v*2),2),L=y.clone(),k=new me(new Uint16Array(v*4),4),A=new me(new Float32Array(v*4),4),C=new Uint16Array(w),U=new B,D=new B,N=new B,Z=new B,Y=new G,P=new G;let S=0,F=0;for(const{start:b,n:x,m:I,seed:j}of g){const O=(I-1)*u,W=j*je*2;for(let $=0;$<=O;$++){const ee=$/O,Q=Math.floor($/u),te=b+Q*x;if(U.set(0,0,0),a){for(let ne=0;ne<x;ne++)U.add(D.fromBufferAttribute(t,te+ne)),$%2&&U.add(D.fromBufferAttribute(t,te+x+ne));U.divideScalar(x*(1+$%2))}const re=x<8?.13:x<11?.57:a?1.31:1,ae=ce(je*ee);for(let ne=0;ne<=x;ne++,S++){const z=te+ne%x,he=ne/x;if(D.fromBufferAttribute(t,z),N.fromBufferAttribute(c,z),Y.setRGB(n.getX(z),n.getY(z),n.getZ(z)),$%2?(D.lerp(Z.fromBufferAttribute(t,z+x),.5),N.add(Z.fromBufferAttribute(c,z+x)).normalize(),P.setRGB(n.getX(z+x),n.getY(z+x),n.getZ(z+x)),Y.lerp(P,.5)):Q>0&&Q<I-1&&(D.multiplyScalar(.72).addScaledVector(Z.fromBufferAttribute(t,z-x),.14).addScaledVector(Z.fromBufferAttribute(t,z+x),.14),N.multiplyScalar(.66).addScaledVector(Z.fromBufferAttribute(c,z-x),.17).addScaledVector(Z.fromBufferAttribute(c,z+x),.17).normalize(),Y.lerp(P.setRGB(n.getX(z-x),n.getY(z-x),n.getZ(z-x)),.19),Y.lerp(P.setRGB(n.getX(z+x),n.getY(z+x),n.getZ(z+x)),.16)),a){Z.copy(U).sub(D);const se=Math.atan2(U.x,-U.z-.1),Ze=ae*(.012*ce(W+.64+ee*5)+.007*Fe(W*3+ee*4.1)),Re=ae*(.004+.009*ce(W*.9+3.7*ee));D.addScaledVector(Z,.09*Fe(W+3*ee)*ae),D.x+=Ze*Fe(se)+Re*ce(se),D.z+=Ze*ce(se)-Re*Fe(se),Z.set(D.x,(D.y-.676)*.93,(D.z+.079)*1.1).normalize(),N.dot(Z)>0&&N.lerp(Z,.49).normalize();const De=.5+.31*ce(5.3*se+1.1)+.19*ce(12*se+4),rt=1-Ue(ee,0,.18),Ae=.873+.18*De+.085*j-.12*rt;Y.r=(Y.r*.7+.27)*Ae,Y.g=(Y.g*.71+.168)*Ae*(.9+.14*j),Y.b=(Y.b*.73+.068)*Ae*(.84+.27*j)}if(p.setXYZ(S,D.x,D.y,D.z),h.setXYZ(S,N.x,N.y,N.z),_.setXYZ(S,Y.r,Y.g,Y.b),L.setXY(S,j,re),y.setXY(S,he,ee),k.setXYZW(S,m.getX(z),m.getY(z),m.getZ(z),m.getW(z)),$%2&&m.getX(z)===m.getX(z+x)&&m.getY(z)===m.getY(z+x)?A.setXYZW(S,(s.getX(z)+s.getX(z+x))*.5,(s.getY(z)+s.getY(z+x))*.5,0,0):A.setXYZW(S,s.getX(z),s.getY(z),s.getZ(z),s.getW(z)),$<O&&ne<x){const se=S+x+1;C[F++]=S,C[F++]=S+1,C[F++]=se,C[F++]=S+1,C[F++]=se+1,C[F++]=se}}}}d.setIndex(new me(C,1)),Object.entries({position:p,normal:h,color:_,uv:y,groom:L,skinWeight:A,skinIndex:k}).forEach(([b,x])=>d.setAttribute(b,x)),$e.set(i,d),e.geometry=d}function un(e,i){const{position:f,skinIndex:t}=e.geometry.attributes,o=new ke,c=[],n=[],s=[],m=[],r=[],a=[],l=[],g=[],u=12,v=124,w=new B,d=new B,p=new B,h=new G,_=new G(9982768),y=new G(16767624);for(const L of[0,3]){const k=i.slice(L,L+3),{n:A,m:C}=k[0],U=[];for(let P=0;P<C;P++){const S=new B;for(const{start:F}of k)for(let b=0;b<A;b++)S.add(w.fromBufferAttribute(f,F+P*A+b));U.push(S.multiplyScalar(1/(3*A)))}const D=new nt(U.filter((P,S)=>!(S%3)||S===C-1)),N=t.getX(k[0].start),Z=Math.abs(U.at(-1).z-U[0].z)/.342,Y=Array.from({length:v+1},(P,S)=>{const F=S/v,b=D.getPoint(F),x=D.getTangent(F),I=new B(b.x,.55*(b.y-.56),b.z+.068);I.addScaledVector(x,-x.dot(I)).normalize();const j=new B().crossVectors(x,I).normalize();b.addScaledVector(I,.005*Ue(F,0,.13));const O=Z*(.17+.83*Ue(F,0,.12))*(1-.14*Ue(F,.87,1));return{a:b,radial:I,span:j,r:O}});for(const[P,S]of k.entries()){const F=Y.map(({a:b,radial:x,span:I,r:j},O)=>{const W=2*je*(O/v*3.07+P/3)+.17*ce(9*O/v);return b.clone().addScaledVector(I,.015*j*ce(W)).addScaledVector(x,.0108*j*ce(2*W))});for(let b=0;b<=v;b++){const{radial:x,r:I}=Y[b],j=F[Math.min(v,b+1)].clone().sub(F[Math.max(b-1,0)]).normalize();d.crossVectors(j,x).normalize();const O=new B().crossVectors(d,j);for(let W=0;W<=u;W++){const $=c.length/3,ee=2*je*W/u,Q=Fe(ee),te=ce(ee);p.copy(O).multiplyScalar(Q).addScaledVector(d,.86*te).normalize(),w.copy(F[b]).addScaledVector(O,.0108*I*Q).addScaledVector(d,.0128*I*te);const re=Ue(p.dot(x),-.39,.89);if(h.copy(_).lerp(y,.14+.8*re).multiplyScalar(.83+.13*S.seed+.09*p.y),c.push(w.x,w.y,w.z),n.push(p.x,p.y,p.z),s.push(h.r,h.g,h.b),r.push(N,0,0,0),a.push(1,0,0,0),l.push(W/u,b/v),g.push(S.seed,.52),b<v&&W<u){const ae=$+u+1;m.push($,$+1,ae,$+1,ae+1,ae)}}}}}return o.setIndex(m),o.setAttribute("position",new E(c,3)),o.setAttribute("normal",new E(n,3)),o.setAttribute("color",new E(s,3)),o.setAttribute("uv",new E(l,2)),o.setAttribute("groom",new E(g,2)),o.setAttribute("skinIndex",new Te(r,4)),o.setAttribute("skinWeight",new E(a,4)),o}const Oe=15706696,mt=16768904,Ye=16775143,dn=2372453,gt=10869485;function pn(e){const i=e.getObjectByName("BraidSatin");if(!(i instanceof oe))return;const{uv:f,position:t}=i.geometry.attributes,o=i.skeleton.getBoneByName("Head");if(!o||!f||o.getObjectByName("Braid clasp"))return;const c=i.skeleton.bones.indexOf(o),n=new B,s=new B;let m=0,r=0;for(let h=0;h<t.count;h++)s.fromBufferAttribute(t,h),f.getY(h)===1&&(n.add(s),m++),r=Math.max(r,Math.abs(s.x));if(!m)return;n.multiplyScalar(1/m);const a=!!e.getObjectByName("DawnHammer"),l=ze(!1),g=a?Oe:gt,u=a?mt:Ye,v=a?8:6;it(l,dn,[0,0,-2],[0,0,-31],[[14,0],[29,.4],[31,.78],[28,1],[0,1]],16),it(l,g,[0,0,-20],[0,0,-33],[[30,0],[32,.21],[32,.6],[29,.81],[25,.89],[24,.54]],16),l.ring(u,[0,0,-31],26.5,1.58);for(let h=0;h<v;h++){const _=h*ge/v,y=(A,C,U)=>[A*Math.cos(_)-C*Math.sin(_),A*Math.sin(_)+C*Math.cos(_),U],L=a?h%2?33:44:38;if(!a)for(const A of de)l.pipe(gt,[y(0,19,-33),y(A*8,26,-34),y(A*8,31,-34)],1.68,1),l.ball(Ye,y(A*8,31,-34),1.5);l.facet(u,g,y(0,21,-39),[y(0,6,-35),y(6,22,-34),y(0,L,-35),y(-6,22,-34)]);const k=_+Math.PI/v;l.ball(a?mt:8907519,[20*Math.sin(k),20*Math.cos(k),-33],2.04)}for(const h of de){for(let _=0;_<3;_++){const y=8-10*_,L=63-7*_;l.facet(a?Ye:6396123,g,[38*h,y,-24],[[21*h,y-8,-23],[35*h,y+5,-22],[L*h,y+10,-17],[50*h,y-2,-21],[34*h,y-8,-22]])}a||(l.pipe(Oe,[[h*24,-9,-26],[h*33,-27,-20],[h*31,-44,-17]],1.31),l.ball(Ye,[h*32,-34,-20],3.2),l.gem(7396863,[h*31,-49,-17],[4.3,9.3,4.3]))}l.ring(Oe,[0,0,-38],12,2.61),l.gem(a?1338039:4639743,[0,0,-39],[12,13.9,8.35]),l.ball(14940927,[2.8,4.7,-45],1.93);const w=l.done(),d=r/.243*.001;w.deleteAttribute("_jointGlow"),w.scale(d,d,d).translate(n.x,n.y,n.z),w.applyMatrix4(i.skeleton.boneInverses[c].clone().multiply(i.bindMatrix));const p=new le(w,new pe({name:"Dawn relic",vertexColors:!0,metalness:.38,roughness:.31}));p.name="Braid clasp",p.castShadow=p.receiveShadow=!0,o.add(p)}const{sin:Me,cos:ut,PI:hn}=Math;function vn(e){if(Zt||e.getObjectByName("Loose strands"))return;const i=e.getObjectByName("CrownSatin");if(!(i instanceof oe)||!i.parent)return;const f=[],t=[],o=[],c=[],n=[],s=[],m=[],r=[],a=new B,l=new B,g=new B,u=new B,v=new G,w=new G;for(const h of["Waves","Crown","SideCurls","Bangs","Silver","Parting","Braid"]){const _=e.getObjectByName(h+"Satin");if(!(_ instanceof oe))continue;const{position:y,normal:L,uv:k,color:A,skinIndex:C,skinWeight:U,groom:D}=_.geometry.attributes;if(!D)continue;const N=h==="Braid",Z=h==="Bangs"||h==="Silver";for(let Y=0,P=0;Y<k.count;Y=P){let S=1;for(;Y+S<k.count&&k.getY(Y+S)===0;)S++;for(P=Y+S;P<k.count&&k.getY(P)>0;)P+=S;if(S<9||P>k.count)continue;const F=(P-Y)/S,b=D.getX(Y),x=N?1:Z||h==="Crown"?3:2;for(let I=0;I<x;I++){const j=b*55.42+I*2.36,O=N?.011:.11+.124*I+.05*Me(j),W=91e-5+43e-5*ut(j*.6),$=N?3:1+Math.floor((F-2)*.065*(1+Me(j))),ee=F-2;for(let Q=$;Q<=ee;Q++){const te=(Q-$)/(ee-$),re=Me(te*hn),ae=Y+Q*S,ne=(1+O+(.041+.038*b)*Me(te*7.03+j)+.12*(te-.5)*ut(j))%1*(S-1),z=ae+Math.floor(ne),he=z+1,se=ne-Math.floor(ne);a.fromBufferAttribute(y,z).lerp(u.fromBufferAttribute(y,he),se),l.fromBufferAttribute(L,z).lerp(u.fromBufferAttribute(L,he),se).normalize(),g.fromBufferAttribute(y,he).sub(u.fromBufferAttribute(y,z)).normalize();const Re=(N?86e-5:Z?.004+.004*b:.005+.01*b)*re*(.76+.35*Me(j+te*4));a.addScaledVector(l,Re-.0023*(1-re));const De=W*(.1+.91*re**.64),Ae=b>.79&&I===0&&!N?2.36:1,at=f.length/3;v.setRGB(A.getX(z),A.getY(z),A.getZ(z)),v.lerp(w.setRGB(A.getX(he),A.getY(he),A.getZ(he)),se),v.lerp(w.setHex(h==="Silver"?16773101:I===1?11098931:16770721),.48);for(const ie of[-1,0,1]){u.copy(a).addScaledVector(g,ie*De*Ae).addScaledVector(l,ie?0:.52*De*Ae),f.push(u.x,u.y,u.z),u.copy(l).addScaledVector(g,.66*ie).normalize(),t.push(u.x,u.y,u.z);const We=ie?.87:1.05;c.push(We*v.r,We*v.g,We*v.b),o.push(.25+.042*ie,te),n.push(C.getX(z),C.getY(z),C.getZ(z),C.getW(z)),s.push(U.getX(z),U.getY(z),U.getZ(z),U.getW(z)),m.push(b,.09)}if(Q<ee)for(const ie of[at,at+1])r.push(ie,ie+1,ie+3,ie+1,ie+4,ie+3)}}}}const d=new ke;d.setIndex(r),d.setAttribute("position",new E(f,3)),d.setAttribute("normal",new E(t,3)),d.setAttribute("color",new E(c,3)),d.setAttribute("uv",new E(o,2)),d.setAttribute("groom",new E(m,2)),d.setAttribute("skinIndex",new Te(n,4)),d.setAttribute("skinWeight",new E(s,4));const p=new oe(d,i.material);p.name="Loose strands",p.castShadow=!1,p.receiveShadow=!0,p.position.copy(i.position),p.quaternion.copy(i.quaternion),p.scale.copy(i.scale),p.bind(i.skeleton,i.bindMatrix),p.frustumCulled=!1,i.parent.add(p)}const wn=7552819,dt=3481642,yn=5187632,pt=10312001,Ke=12618066,Ee=15577682,ht=16047009,bn=1517906,xn=2376832,_n=5687034,{sin:Sn,cos:vt,pow:kn,sign:An,abs:zn}=Math,wt=e=>An(e)*kn(zn(e),.818);function Bn(){const e=ze(!1);for(const f of de){let t=function(m,r,a=32){const l=Ne(a,r.length-1,(w,d)=>n(r[Math.round(d*(r.length-1))],w*ge),!1),g=l.attributes.normal,u=new B,v=new B;for(let w=0;w<r.length;w++){const d=w*(a+1);u.fromBufferAttribute(g,d).add(v.fromBufferAttribute(g,d+a)).normalize(),g.setXYZ(d,u.x,u.y,u.z),g.setXYZ(d+a,u.x,u.y,u.z)}e.cast(l,m)};const o=f===1?74:-79,c=(m,r,a)=>[o+m+f*.042*a,r,a],n=([m,r,a,l],g)=>{const u=wt(vt(g)),v=a+(l-a)*(.5+.5*u),w=1+.09*u-.041*vt(2*g);return c(r*w*wt(Sn(g)),m,v)};t(dt,[[0,0,0,0],[0,29,-35,88],[2,33,-38,94],[9,34,-39,96],[12,33,-39,96]]),t(Ke,[[9,34,-39.4,96],[11,35,-40,97],[13,35,-40,97],[14,33,-39,96]]),t(wn,[[13,33.2,-39,96],[17,34.5,-39,97],[27,34,-39,96],[36,33,-38,93],[43,32,-36,83],[47,31,-35,67],[53,30,-35,52],[63,30,-36,41],[75,28,-35,37],[94,30,-38,36],[108,33,-43,39],[115,34,-42,38]]),t(yn,[[47,31,-36,69],[49,32,-37,65],[54,32,-37,55],[57,30,-36,46]]),t(xn,[[96,29,-37,36],[101,34,-41,41],[108,39,-46,47],[121,41,-51,49],[126,40,-51,49],[128,35,-43,41],[122,27,-32,35],[106,24,-31,31]]),t(Ee,[[101,33,-41,41],[103,36,-44,44],[105,37,-45,45],[106,37,-45,45]]),t(Ke,[[119,41,-51,49],[120,42,-52,50],[123,42,-52,50],[124,41,-51,49]]);for(const m of de){const r=[c(m*29,15,72),c(m*27,29,78),c(m*20,37,85),c(m*12,41,88),c(0,42,90)];e.pipe(pt,r,1.7,1.32,0,6);const a=(g,u)=>c(14*u,60+g*11,[42,36.4,34.7,34][g]);for(let g=0;g<4;g++){const u=a(g,m);if(e.ball(Ke,u,[4.23,4.28,3.05]),e.ball(dt,[u[0],u[1],u[2]+2],[2.8,2.8,1.89]),g<3){const v=a(g+1,-m);e.pipe(ht,[u,c(0,u[1]+5.5,(u[2]+v[2])*.5+5.55+m),v],1.32,1.2,0,5)}}const l=[c(21*m,55,42),c(20*m,71,30),c(21*m,91,29),c(22*m,101,34)];e.pipe(pt,l,2.25,1.8,0,6),e.pipe(Ee,[c(17*m,118,45),c(14*m,114,47),c(0,109,49)],1.63,1.05,0,5)}e.gem(bn,c(0,111,47),[11.7,13.2,4.94]),e.gem(Ee,c(0,111,51),[8.6,10.4,3.06]),e.gem(_n,c(0,111,53.67),[5.87,7.18,2.41]);const s=.77;for(let m=0;m<13;m++){const r=s+(ge-2*s)*(m+.1)/13;e.pipe(ht,[n([20,34.69,-39.5,97.5],r),n([20,34.69,-39.5,97.5],r+.16)],.66,.66,0,4)}}const i=e.done().scale(.001,.001,.001);return i.deleteAttribute("_jointGlow"),i}function Cn(e){const i=e.getObjectByName("Aurora");if(!(i instanceof oe)||!i.parent||i.parent.getObjectByName("Snow boots"))return;const f=i.skeleton,t=de.map(h=>["Foot","Shin","Thigh"].map(_=>f.bones.findIndex(y=>y.name===_+(h>0?"L":"R")))),o=t.flat(),c=i.geometry,n=c.index?.array;if(!n||o.some(h=>h<0))return;const{position:s,skinIndex:m}=c.attributes,r=h=>s.getY(h)<.117&&o.includes(m.getX(h));for(let h=0;h<s.count;h++){const _=s.getY(h);if(_>=.138||_<.084||!o.includes(m.getX(h)))continue;const y=1-.36*(1-_e.smoothstep(_,.124,.138)),L=s.getX(h),k=L<0?-.079:.074;s.setX(h,k+(L-k)*y),s.setZ(h,s.getZ(h)*y)}s.needsUpdate=!0;const a=[];for(let h=0;h<n.length;h+=3)r(n[h])&&r(n[h+1])&&r(n[h+2])||a.push(n[h],n[h+1],n[h+2]);c.setIndex(a);const l=Bn(),g=l.attributes.position,u=new Uint16Array(g.count*4),v=new Float32Array(g.count*4),{smoothstep:w}=_e;for(let h=0;h<g.count;h++){const _=h*4,y=g.getY(h)/.84,L=w(y,.041,.105),k=w(y,.147,.259);u.set(t[g.getX(h)>0?1:0],_),v[_]=1-L,v[_+1]=L-k,v[_+2]=k}l.setAttribute("skinIndex",new me(u,4)),l.setAttribute("skinWeight",new me(v,4));const d=new pe({vertexColors:!0,name:"Chestnut leather"});Ct(d);const p=new oe(l,d);p.name="Snow boots",p.position.copy(i.position),p.quaternion.copy(i.quaternion),p.scale.copy(i.scale),p.bind(f,i.bindMatrix),p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0,i.parent.add(p)}function Mn(e){const i=e.getObjectByName("CastingHandSatin");if(!(i instanceof oe))return;const f=i.geometry,{position:t,color:o}=f.attributes,c=f.morphAttributes.position?.[i.morphTargetDictionary?.Fan??0],n=320,s=18,m=s*16,r=54,a=m+r;if(!c||!f.morphTargetsRelative||t.count!==n+5*a||f.userData.fitted)return;const l=new me(new Float32Array(t.count*3),3),g=new B,u=new B;for(let d=0;d<t.count;d++)g.fromBufferAttribute(t,d).add(u.fromBufferAttribute(c,d)),l.setXYZ(d,g.x,g.y,g.z);for(let d=0;d<5;d++){const p=n+d*a;for(const h of[t,l]){const _=(k,A)=>new B().fromBufferAttribute(h,p+k*s+A),y=(k,A)=>{const C=Math.floor(A);return _(k,C).lerp(_(k,C+1),A-C)},L=k=>y(k,13.5).sub(y(k,4.5)).normalize();for(let k=0;k<6;k++)for(let A=0;A<9;A++){const C=(A-4)/4,U=k/5,D=8.22+3.89*U+C*C*(.42-.98*U),N=Math.floor(D),Z=D-N,Y=13.5+C*(1.38+.62*Math.sin(Math.PI*U)),P=y(N,Y).lerp(y(N+1,Y),Z),S=24e-5+18e-5*(1-C*C)*Math.sin(Math.PI*U);P.addScaledVector(L(N).lerp(L(N+1),Z).normalize(),S);const F=p+m+k*9+A;if(h.setXYZ(F,P.x,P.y,P.z),h===t){const b=new G(16757667).lerp(new G(16766138),.71*(1-C*C));k===5&&b.setHex(16773085),o.setXYZ(F,b.r,b.g,b.b)}}}}const v=new ke().setAttribute("position",l).setIndex(f.index);v.computeVertexNormals(),f.computeVertexNormals();const w=v.attributes.normal;for(let d=0;d<t.count;d++)g.fromBufferAttribute(l,d).sub(u.fromBufferAttribute(t,d)),c.setXYZ(d,g.x,g.y,g.z),g.fromBufferAttribute(w,d).sub(u.fromBufferAttribute(f.attributes.normal,d)),w.setXYZ(d,g.x,g.y,g.z);f.morphAttributes.normal=[w],f.userData.fitted=!0}function Ln(e){const i=e?new B(.267,.305,.059):new B(-.313,.304,.074),f=(e?new B(-.065,.053,-.022):new B(.05,.063,-.03)).normalize(),t=f.clone().cross(new B(0,0,e?-1:1)).normalize(),o=f.clone().cross(t).normalize();return{tip:i,along:f,lateral:t,across:o}}const{sin:yt,cos:bt,PI:Ge}=Math,Le=15116350,Je=16768137,Pe=7686692,Qe=995425,Pn=11193305;function Fn(e,i){if(e.getObjectByName("VambraceChasing"))return;const f=e.getObjectByName(i?"VambraceSatin":"Portrait");if(!(f instanceof oe))return;const t=f.skeleton.bones,o=i?"L":"R";if(!t.some(A=>A.name==="Hand"+o))return;const{tip:c,along:n,lateral:s,across:m}=Ln(i),r=[],a=[],l=[],g=[],u=[],v=new B,w=new G,d=i?12:14,p=i?60.5:84,h=i?28.4:32.9,_=i?28.6:36.1;for(const A of["L","R"]){let C=function(S,F,b,x,I=1){const j=p+S,O=(i?-21.8+.043*S:1.2+.098*S)+bt(F)*(h+b),W=(i?10.4-.069*S:26+.027*S)+yt(F)*(_+b);v.copy(c).addScaledVector(n,j*.001).addScaledVector(s,O*.001).addScaledVector(m,W*.001),r.push(Y?-v.x:v.x,v.y,v.z),w.setHex(x).multiplyScalar(I),a.push(w.r,w.g,w.b);const $=i?0:_e.clamp(.392-.018*S,.06,.79);return g.push(N,Z,0,0),u.push($,1-$,0,0),r.length/3-1},U=function(S,F,b){Y?l.push(S,b,F):l.push(S,F,b)},D=function(S){for(let F=0;F<d*3;F++)for(const[b,[x,I,j]]of S.entries()){const O=C(x,F*Ge*2/(d*3),I,j);if(!b)continue;const W=O+S.length*(F===d*3-1?1-d*3:1);U(O-1,W-1,W),U(W,O,O-1)}};const N=t.findIndex(S=>S.name==="Hand"+A),Z=t.findIndex(S=>S.name==="Forearm"+A);if(N<0||Z<0)continue;const Y=A!==o,P=i?5.4:10.8;D([[-P,-7,Pe],[-P,-.6,Le],[1-P,.53,Je],[2-P,.48,Le],[2.48-P,-.23,Pe],[2.86-P,-.24,Qe],[P-2.86,-.24,Qe],[P-2.48,-.23,Pe],[P-2,.48,Le],[P-1,.53,Je],[P,-.6,Le],[P,-7,Pe]]);for(let S=0;S<d;S++){const F=S*Ge*2/d,b=i?2.83:7.19,x=r.length/3,I=[[1,-.34,Pe],[.89,1.01,Je],[.64,1.01,Le],[.57,.78,Qe],[.29,1.83,S%2?4371678:Pn]];for(const[O,[W,$,ee]]of I.entries())for(let Q=0;Q<4;Q++){const te=Q*Ge*.5,re=C(bt(te)*W*b,F+yt(te)*W*.171,$,ee,[1.19,.86,.68,1.04][Q]);if(O===0)continue;const ae=Q===3?re-3:re+1;U(re-4,ae,ae-4),U(re-4,re,ae)}const j=x+(I.length-1)*4;U(j,j+2,j+1),U(j,j+3,j+2)}}const y=new ke;y.setAttribute("position",new E(r,3)),y.setAttribute("color",new E(a,3)),y.setAttribute("skinIndex",new Te(g,4)),y.setAttribute("skinWeight",new E(u,4)),y.setIndex(l),y.computeVertexNormals();const L=new pe({vertexColors:!0,metalness:.35,roughness:.35});L.name="Dawn relic",sn(L,!0);const k=new oe(y,L);k.name="VambraceChasing",k.bind(f.skeleton,f.bindMatrix),k.position.copy(f.position),k.quaternion.copy(f.quaternion),k.scale.copy(f.scale),k.frustumCulled=!1,k.castShadow=k.receiveShadow=!0,f.parent.add(k)}function Un(e){const i=e.getObjectByName("EyesGlass");if(!(i instanceof le))return;const f=i.geometry;if(f.hasAttribute("iris"))return;const t=f.getAttribute("position"),o=!!e.getObjectByName("DawnHammer"),c=o?2.34/2.47:1,n=new me(new Float32Array(2*t.count),2);for(let s=0;s<t.count;s++){const m=Math.abs(t.getX(s))*c/1.055,r=o?(t.getY(s)-.55)*c+.534:t.getY(s),a=(t.getZ(s)-(o?.034:0))*c,l=.61+((r-.4974)*Math.cos(.22)-a*Math.sin(.22))/1.09;n.setXY(s,(m-.061)/.0265,(l-.727)/.03)}f.setAttribute("iris",n)}const Vn=`
  #include <color_fragment>
  {
    vec2 q=irisAt;
    float r=length(q),grain=max(length(dFdx(q)),length(dFdy(q)));
    float close=1.-smoothstep(.04,.21,grain);
    float aa=max(.013,grain*.66);
    float ring=1.-smoothstep(1.01-aa,1.01+aa,r);
    float pupil=length((q-vec2(0.,.013))/vec2(.423,.504));
    float aperture=smoothstep(.94-aa*1.8,1.02+aa*1.8,pupil);
    float rim=1.-smoothstep(.868,.978,r);
    float arc=atan(q.y,q.x+.00001);
    float whorl=arc+.034*sin(r*12.+.81*sin(arc*5.));
    float silk=.35*cos(39.*whorl)+.22*cos(55.*arc+4.*r)+.43*sin(23.*arc-8.*r);
    float silkFade=(1.-smoothstep(.021,.09,grain))*smoothstep(.36,.6,r);
    float glimmer=.5+.5*cos(17.*arc+sin(31.*arc+5.*r));
    float lower=1.-smoothstep(-.84,.27,q.y);
    vec3 iris=mix(vec3(.011,.028,.102),vec3(.072,.446,.9),lower);
    iris*=1.+silk*.43*silkFade;
    float caustic=exp(-49.*pow(abs(r-.795-.017*silk),2.))*lower;
    iris+=vec3(.122,.423,.344)*caustic*(.4+.65*glimmer*silkFade);
    iris+=vec3(.029,.114,.19)*exp(-68.*abs(pupil-1.061))*(.33+lower);
    vec3 deep=vec3(.006,.012,.043)+vec3(.023,.042,.104)*lower;
    iris=mix(deep,iris,aperture*rim);
    iris*=1.-.53*smoothstep(.04,.69,q.y);
    iris+=vec3(.134,.214,.37)*exp(-29.*dot(q-vec2(.49,.23),q-vec2(.49,.23)));
    diffuseColor.rgb=mix(diffuseColor.rgb,iris,ring*close*.936);
  }
`,{cos:ye,sin:Ce,PI:Pt}=Math,et=1651558,Rn=6567463,tt=5797010,ot=11060186,Ft=15266804,we=16038217,ve=16768903,Ut=12021803,Dn=5230335;function Yn(e,i,f,t){for(const o of de)e.spin(we,[[f-5,-4],[f-.8,-3],[f,-2],[f,0],[f-1,.96],[f-4,1.43]],[0,i+o*t,0],void 0,0,18),e.ring(ve,[0,i+o*t-1,0],f,.71,[Pt/2,0,0])}function Xn(e,i){e.spin(Rn,[[0,25],[6,31],[9,47],[8,99],[10,163],[10,233],[10,416],[12,502],[7,547],[0,554]]);const f=[[11,0],[11.78,.105],[12.17,.21],[12.23,.72],[12.37,.85],[12.06,.93],[11,1]],t=Ne(306,f.length-1,(c,n)=>{const[s,m]=f[Math.round(n*(f.length-1))],r=c*17*ge;return[s*Ce(r),230+10.2*(17*c+m),s*ye(r)]},!1),o=[1319760,2704505,3428480,2441328,5534369,1979485,1319760].map(c=>new G(c));t.setAttribute("color",new E(o.flatMap(c=>Array.from({length:307},()=>c.toArray()).flat()),3)),e.cast(t,16777215);for(const[c,n,s]of[[48,9,13],[151,8,14],[234,7,15],[409,7,15],[489,8,17],[537,13,21]]){e.spin(et,[[s-5,c-n-2],[s-1,c-n],[s-1,c+n],[s-5,c+n+2]]),Yn(i,c,s,n);for(let m=0;m<6;m++){const r=ge*m/6;i.gem(m%2?ot:ve,[Ce(r)*s,c-1,ye(r)*s],[2.7,n*.668,2.7])}}for(const[c,n,s]of[[158,67,12],[414,68,13]]){e.spin(Ft,[[9,c-1],[s,c+1],[s,c+n],[9,c+n+1]],void 0,void 0,0,20);for(let m=0;m<3;m++){const r=(a,l)=>{const g=m*ge/3+a*4.29+.26*l;return[(s+.38)*Ce(g),c+n*a,(s+.38)*ye(g)]};e.cast(Ne(32,1,r),tt)}}for(let c=0;c<8;c++){const n=c*ge/8,s=(m,r)=>[m*Ce(n),r,m*ye(n)];i.pipe(c%2?Ut:we,[s(9,52),s(8.24,96),s(9.84,145)],1.1,.61,0,5),c%2&&i.pipe(ve,[s(9,39),s(11,29),s(10,17)],2,.31,0,6)}}function In(e,i,f){for(const t of de){const o=[[0,492,0],[12*t,518,2*t],[0,542,8*t],[-21*t,562,6*t],[-45*t,589,-5*t],[-54*t,622,-14*t],[-47*t,647,-9*t],[-19*t,676,2*t],[0,698,6*t],[9*t,717,0]],c=new nt(o.map(s=>new B(...s))),n=(s,m,r)=>{const a=c.getPointAt(s),l=c.getTangentAt(s),g=(1-.88*Math.pow(s,9))*(8.4+1.9*ye(s*ge*2));return[a.x+m*g*l.y,a.y-m*g*l.x,a.z+g*r]};for(const[s,m,r,a,l]of[[-1,0,-.69,.57,we],[-.69,.57,-.47,.48,Ut],[-.47,.48,0,.78,et],[0,.78,.47,.48,tt],[.47,.48,.69,.57,ve],[.69,.57,1,0,we]])for(const g of de)(l===et||l===tt?e:i).cast(Ne(44,1,(v,w)=>n(v,s+(r-s)*w,g*(m+(a-m)*w))),l);for(let s=0;s<4;s++){const m=.394+.106*s;for(const r of de)i.gem(ve,n(m,0,.749*r),[3,4.86,3],0,[0,0,t*(.61-.42*s)])}for(let s=0;s<3;s++){const m=t*(51-s*8),r=610+s*8;i.pipe(s===1?ot:we,[[0,544+s*5,0],[t*32,558+s*9,t*8],[m,586+s*7,t*6],[m+t*3,r,0]],5,.38),i.gem(s===1?ot:ve,[m+t*2,r-2,0],[3.6,9,3.2],0,[0,0,-.27*t])}i.pipe(we,[[0,539,8*t],[9*t,558,6*t],[0,574,0]],5.4,2.9),i.pipe(ve,[[0,685,0],[14*t,698,0],[10*t,710,0],[0,726,0]],2.8,1.17),i.gem(Ft,[0,698,t*10],[5.6,12,3]);for(let s=0;s<4;s++){const m=.67*s+.49;f.gem(12976127,[t*9*Ce(m),698+9*ye(m),t*7],[1.2,1.9,1.2])}}for(const t of[575,682])i.spin(we,[[1,t-6],[6.7,t-1],[6.7,t+2],[1,t+6]]),i.ring(ve,[0,t,0],6.7,1.11,[Pt/2,0,0]);e.gem(Dn,[0,718,0],[5.1,12,5.1])}function xt(e,i,f,t){const o=[[.001,-1,0],[.31,-.694,.5],[.956,-.178,0],[1,-.1,0],[.938,.249,.5],[.68,.49,0],[.001,1,0]],c=[],n=[],s=[2329817,6477564,3563451,3321071,2510520,5105407,2201071];for(let r=0;r<10;r++){const a=(l,g)=>{const[u,v,w]=o[g],d=(l+w)*ge/10,p=(g===2||g===3?.041:g===4?.079:0)*(l%2?1:-1);return[f*u*Ce(d),i+t*(v+p),f*u*ye(d)]};for(let l=0;l<o.length-1;l++){const g=a(r,l),u=a(r+1,l),v=a(r,l+1),w=a(r+1,l+1);c.push(...g,...u,...v,...v,...u,...w);for(let d=0;d<2;d++){const p=new G(s[(r*2+l*3+d)%s.length]);l===2&&p.lerp(new G(12517375),.18);for(let h=0;h<3;h++)n.push(p.r,p.g,p.b)}}}const m=new ke().setAttribute("position",new E(c,3)).setAttribute("color",new E(n,3));m.computeVertexNormals(),e.cast(m,16777215)}function Nn(e){const i=e.getObjectByName("StarWandSatin");if(!(i instanceof oe)||i.geometry.userData.chased)return;const f=ze(!1),t=ze(!1),o=ze(!1),c=ze(!1);Xn(f,t),In(f,t,c),xt(o,629,30,55),xt(o,19,12,23);const n={StarWandSatin:f,StarWandAlloy:t,StarWandCrystalSatin:o,LightGlowStaff:c};for(const[s,m]of Object.entries(n)){const r=e.getObjectByName(s);if(!(r instanceof oe))continue;const a=m.done().translate(-251,0,59).scale(.001,.001,.001);a.deleteAttribute("_jointGlow"),st(a,i.skeleton,0),a.userData.chased=!0,r.geometry=a}}function jn(e){return e.userData.wandFlare??={value:0}}function Tn(e,i){e.emissive.setHex(0),e.roughness=.219;const f=e.onBeforeCompile,t=e.customProgramCacheKey();e.customProgramCacheKey=()=>t+"-sapphire",e.onBeforeCompile=function(o,c){f.call(this,o,c),o.uniforms.crystalPower=i,o.vertexShader=`varying vec3 lensPoint;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bool large=position.y>.22;
      vec3 centre=vec3(-.251,large?.629:.019,.059);
      lensPoint=(position-centre)/(large?vec3(.03,.055,.03):vec3(.012,.023,.012));
    `),o.fragmentShader=`varying vec3 lensPoint; uniform float crystalPower;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
      {
        vec3 v=normalize(vViewPosition),ray=reflect(-v,normal);
        float fresnel=pow(1.-clamp(dot(v,normal),0.,1.),2.);
        float light=smoothstep(-.25,.53,ray.y);
        float glint=pow(max(0.,dot(ray,normalize(vec3(-.41,.67,.59)))),36.);
        vec3 scatter=refract(-v,normal,.656);
        vec3 p=lensPoint+.33*scatter;
        float seam=abs(fract(dot(p,vec3(1.21,-2.6,.9))+.058*sin(p.z*14.))-.5);
        float facet=1.-smoothstep(.0,.039+fwidth(seam),seam);
        float depth=1.-smoothstep(.0,.54,length(p.xy-.22*scatter.xy));
        float lamp=crystalPower;
        vec3 glass=diffuseColor.rgb*(.312+.83*light+.68*fresnel+.41*facet+depth*1.6);
        vec3 shine=vec3(.22,.79,1.)*(.23*fresnel+.17*depth)+glint*1.08;
        vec2 q=abs(lensPoint.xy+vec2(.16,-.192)-.054*v.xy);
        float star=max(0.,1.-sqrt(q.x)*1.39-sqrt(q.y)*1.92);
        shine+=vec3(.87,.98,1.)*(3.6*star*star+pow(depth,5.)*.29);
        outgoingLight=outgoingLight*.185+glass*(1.+lamp)+shine+lamp*vec3(.22,.68,.95);
      }
      #include <opaque_fragment>
    `)}}function es(e){Cn(e),Mn(e),Fn(e,!!e.getObjectByName("VambraceSatin")),Nn(e),e.traverse(i=>{if(!(i instanceof le))return;i.castShadow=i.receiveShadow=!0;const f=i.material;!(f instanceof pe)||f.name!=="Honey silk"||(i.frustumCulled=!1,!f.map&&(f.map=new jt(new Uint8Array([255,211,151,255]),1,1),f.map.colorSpace=Tt,f.map.needsUpdate=!0,f.needsUpdate=!0))})}const Hn={Peach:`
  outgoingLight+=baseTint*vec3(.73,.625,.56)*softKey*shade;
  outgoingLight+=vec3(.09,.035,.025)*pow(1.-facing,2.)*softKey;
 `,Glass:`
  outgoingLight+=baseTint*(.32+.37*softKey)+vec3(.18,.41,.63)*pow(1.-facing,3.);
  outgoingLight+=vec3(.39,.62,.95)*pow(facet,235.);
 `,"Honey silk":`
  outgoingLight+=baseTint*vec3(.45,.378,.296)*softKey*shade;
  // Opposite sides of the parting reflect at different points as the
  // light moves along the plait. The stronger lobe is the narrower one.
  float shift=.064*(lockSeed-.5)+.376*(strand-.5)+.067*(strandCurl-.5)*resolved;
  vec3 fibre=normalize(hairAlong+normal*(shift-.134));
  vec3 fibre2=normalize(hairAlong+normal*(shift+.252));
  vec3 halfway=normalize(viewDir+studioKey);
  float th=dot(fibre,halfway),th2=dot(fibre2,halfway);
  float gleam=pow(max(0.,1.-th*th),118.),honey=pow(max(0.,1.-th2*th2),23.);
  float show=softKey*(.3+.7*lockDepth)*(.52+.48*facing);
  outgoingLight+=show*(vec3(1.,.93,.84)*.43*gleam*(.19+strand)+vec3(.82,.43,.1)*.27*honey);
  outgoingLight+=vec3(.34,.157,.064)*pow(1.-facing,3.)*show;
 `,"Brushed gold":`
  outgoingLight+=baseTint*(.33+.68*softKey)*shade;
  float strip=pow(max(0.,1.-abs(dot(normal,normalize(vec3(.42,1.,-.35))))),6.);
  outgoingLight+=vec3(1.,.73,.34)*(.53*strip+.88*pow(facet,64.)+.14*pow(1.-facing,2.));
 `,"Dawn relic":`
  float pale=smoothstep(.2,.55,min(baseTint.r,min(baseTint.g,baseTint.b)));
  float azure=smoothstep(.02,.16,baseTint.b-baseTint.r);
  outgoingLight+=baseTint*mix(.42,.05,pale)*(.4+.6*softKey)*shade;
  outgoingLight+=vec3(.75,.87,1.)*pow(facet,90.)*(.35+.3*azure);
  outgoingLight+=vec3(.16,.27,.42)*pow(1.-facing,3.)*(.3+azure);
 `,"Woven cloth":`
  outgoingLight+=baseTint*(.28+.43*softKey)*shade;
  outgoingLight+=vec3(.07,.135,.27)*pow(1.-facing,2.8)*softKey;
 `,"Lapis lacquer":`
  outgoingLight+=baseTint*(.32+.46*softKey)*shade;
  outgoingLight+=vec3(.18,.48,.84)*(.51*pow(facet,40.)+.18*pow(1.-facing,2.));
 `,"Chestnut leather":"outgoingLight+=baseTint*.45*softKey*shade;",Pelt:"outgoingLight+=baseTint*.43*softKey*shade;",Satin:"outgoingLight+=baseTint*.43*softKey*shade;","Ivory and lapis":"outgoingLight+=baseTint*.35*softKey*shade;"},qn=`
  vec2 hairUv=vMapUv;
  float lockSeed=hairCord.x;
  float n=hairCord.y;
  float u=hairUv.x,v=hairUv.y;
  float drift=hNoise(vec2(u*3.3+11.*lockSeed,v*1.88+lockSeed*31.))-.5;
  float ribbon=u+.023*drift+.007*sin(6.*v+lockSeed*19.+4.5*u);
  // The broad locks share a palette. Each has its own root, middle,
  // and fine fibres that taper off as the camera pulls back.
  float across=ribbon*n+lockSeed*8.;
  float span=fwidth(u)*n;
  float body=hNoise(vec2(across*10.,v*1.45+4.*lockSeed));
  float silk=hNoise(vec2(across*44.+.61*drift,v*2.8+lockSeed*47.));
  float wire=hNoise(vec2(across*131.+.81*silk+drift,v*3.1+lockSeed*13.));
  float baby=hNoise(vec2(across*326.+.81*silk+drift,v*4.2+lockSeed*5.));
  float resolved=1.-smoothstep(.38,1.14,131.*span);
  float soft=1.-smoothstep(.3,1.08,44.*span);
  float detail=1.-smoothstep(.3,1.16,326.*span);
  float slopeHair=.6*body+.24*silk+.12*wire+.04*baby;
  float strand=.5+.38*(body-.5)*(1.-smoothstep(.04,.117,span))+
    .36*(silk-.5)*soft+.43*(wire-.5)*resolved+.42*(baby-.5)*detail;
  float lockDepth=smoothstep(.092,.75,strand);
  float strandCurl=.42*silk+.58*wire;
  diffuseColor.rgb*=mix(vec3(.362,.239,.179),vec3(1.023,.975,.925),lockDepth);
  diffuseColor.rgb*=.876+.17*lockSeed+.31*(baby-.5)*detail;
  float roots=(1.-smoothstep(.042,.27,v))*.51;
  diffuseColor.rgb*=mix(vec3(1.),vec3(.57,.3,.19),roots);
  diffuseColor.rgb*=1.+(texture2D(map,hairUv).rgb-.945)*.48;
`,Zn=`
  float hHash(vec2 p){
    vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    v+=dot(v,v.yzx+33.33);
    return fract((v.x+v.y)*v.z);
  }
  float hNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hHash(i),hHash(i+vec2(1.,0.)),f.x),mix(hHash(i+vec2(0.,1.)),hHash(i+1.),f.x),f.y);
  }
`,Wn=`
  #include <normal_fragment_maps>
  vec3 hairPx=dFdx(vViewPosition),hairPy=dFdy(vViewPosition);
  vec2 hairUx=dFdx(vMapUv),hairUy=dFdy(vMapUv);
  vec3 hairAlong=hairPy*hairUx.x-hairPx*hairUy.x;
  hairAlong-=normal*dot(hairAlong,normal);
  float parity=hairUx.x*hairUy.y-hairUy.x*hairUx.y>0.?1.:-1.;
  hairAlong=dot(hairAlong,hairAlong)>1e-20?normalize(hairAlong)*parity:vec3(0.,1.,0.);
  vec3 hairSide=cross(hairAlong,normal);
  float slope=dFdx(slopeHair)*dot(hairPx,hairSide)/max(1e-9,dot(hairPx,hairPx))+dFdy(slopeHair)*dot(hairPy,hairSide)/max(1e-9,dot(hairPy,hairPy));
  slope*=.13+.5*soft+.37*resolved;
  normal=normalize(normal+hairSide*clamp(slope*.0027,-.193,.193));
`;function ts(e,i=1){Un(e),mn(e),e.getObjectByName("BraidSatin")instanceof oe&&(e.traverse(o=>{o instanceof le&&o.material.name==="Honey silk"&&gn(o)}),vn(e),pn(e));const t=new Set;e.traverse(o=>{if(!(o instanceof le)||!(o.material instanceof pe))return;(o.name==="StarWandCrystalSatin"||o.name==="ClaspJewelSatin")&&(o.material=o.material.clone(),o.material.emissive.setRGB(.028,.38,.73),o.material.roughness=.21,o.name==="StarWandCrystalSatin"&&Tn(o.material,jn(e)));const c=o.material,n=Hn[c.name]??(c.name==="Glow"?" ":void 0);if(!n||t.has(c))return;t.add(c);for(const r of[c.map,c.normalMap,c.roughnessMap])r&&(r.anisotropy=8);const s=c.onBeforeCompile,m=c.customProgramCacheKey();c.customProgramCacheKey=()=>m+"-aurora-"+c.name+"-"+i,c.onBeforeCompile=function(r,a){s.call(this,r,a),c.name==="Glass"&&o.name==="EyesGlass"&&(r.vertexShader=`attribute vec2 iris; varying vec2 irisAt;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 irisAt=iris;`),r.fragmentShader=`varying vec2 irisAt;
`+r.fragmentShader.replace("#include <color_fragment>",Vn)),c.name==="Honey silk"&&(r.vertexShader=`attribute vec2 groom; varying vec2 hairCord;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 hairCord=groom;`),r.fragmentShader=`varying vec2 hairCord;
`+Zn+r.fragmentShader.replace("#include <map_fragment>",qn).replace("#include <normal_fragment_maps>",Wn)),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
       {
         vec3 stageLight=outgoingLight;
         vec3 baseTint=diffuseColor.rgb;
         vec3 viewDir=normalize(vViewPosition);
         float facing=clamp(dot(normal,viewDir),0.,1.);
         vec3 studioKey=normalize(vec3(-.48,.57,.86));
         float softKey=.36+.64*smoothstep(-.54,.98,dot(normal,studioKey));
         float facet=clamp(dot(normal,normalize(viewDir+studioKey)),0.,1.);
         float shade=1.-smoothstep(.27,1.12,dot(outgoingLight,vec3(.25,.65,.1)));
         ${n}
         float coolEdge=smoothstep(.13,.84,dot(normal,normalize(vec3(.9,.38,-.22))));
         outgoingLight+=vec3(.115,.30,.48)*coolEdge*pow(1.-facing,1.8)${c.name==="Pelt"?"*.3":""};
         // A steady cool outline keeps the mage readable inside a pack.
         outgoingLight+=vec3(.27,.56,.84)*smoothstep(.52,.95,1.-facing)*${c.name==="Pelt"?".14":".62"};
         outgoingLight=mix(stageLight,outgoingLight,${i.toFixed(3)});

       }
       #include <opaque_fragment>
     `)}})}export{Gn as a,st as b,on as c,Qn as d,sn as e,mn as f,jo as g,Ln as h,ts as i,jn as j,Jn as m,tn as n,es as p,Fo as r,Ct as t,At as u};
