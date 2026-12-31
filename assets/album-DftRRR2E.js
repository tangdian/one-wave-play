import{i as Z,p as B,k as C,s as N,h as O,c as V,a as F,b as I,r as J,m as K}from"./10-aurora-lake-D441ui4_.js";import{c as Q}from"./class-looks-DiARy1Ox.js";import{m as h,i as g}from"./symbols-DoW87Ctf.js";import{e as E,a as i,h as w,c as y,r as j}from"./program-BbBBKphW.js";import{l as W,z as x,t as X}from"./i18n-CrIKOl8l.js";import{c as Y,f as _,e as ee}from"./language-3lLVqaoa.js";import{s as te}from"./covers-RVa3SLgB.js";/* empty css               */import"./enemies-DnCm-kCn.js";const ae=Object.assign({"../../../art/chapters-v1/01-windmill.png":K,"../../../art/chapters-v1/02-ember-rift.png":J,"../../../art/chapters-v1/03-rose-abbey.png":I,"../../../art/chapters-v1/04-sunstep.png":F,"../../../art/chapters-v1/05-cinderwatch.png":V,"../../../art/chapters-v1/06-tide-harbor.png":O,"../../../art/chapters-v1/07-glow-cavern.png":N,"../../../art/chapters-v1/08-kite-rampart.png":C,"../../../art/chapters-v1/09-puppet-theatre.png":B,"../../../art/chapters-v1/10-aurora-lake.png":Z}),re={town:"01-windmill",rift:"02-ember-rift",abbey:"03-rose-abbey",swamp:"07-glow-cavern",sunstep:"04-sunstep",harbor:"06-tide-harbor",kite:"08-kite-rampart",ice:"10-aurora-lake",puppet:"09-puppet-theatre",cinderwatch:"05-cinderwatch"},P=e=>ae["../../../art/chapters-v1/"+re[e]+".png"],b=e=>te(e,c)??P(e),S=_(x),{guide:m,synopsis:se,parts:H,ui:r,cast:oe}=Y(S),ne=[["town","wipe",h("retry")],["abbey","sss",h("star")],["sunstep","loot",g("M3 9l4-5h10l4 5-9 12z M3 9h18M12 21L8 9l4-5 4 5z")]],L=["intro","outro"],n=new URLSearchParams(location.search),k=n.get("practice")==="1",d=n.get("tavern"),u=new URLSearchParams;k&&u.set("practice","1");(d==="paladin"||d==="bear")&&u.set("tavern",d);const U=u.size?"?"+u:"./",z=u.has("tavern")?"&tavern="+d:"",v=n.get("hero");let c=v==="paladin"||v==="bear"?v:"mage",s=E(n.get("chapter"))??i.find(e=>L.some(t=>!w(e,t)))??i[0];function f(e,t,a=""){return`<a data-id="${e}" data-part="${t}">${a}<span>${H[t]}</span>
    <i aria-hidden="true">${h("check")}</i></a>`}document.title=r.replay+" · "+r.series;document.documentElement.lang=S;document.body.innerHTML=`
  <main class="album">
    <header>
      <a class="return" href="${U}">${h("arrow")}${r.home}</a>
      <h1>${r.replay}</h1>
      ${W()}
      <div class="cast" role="group" aria-label="${r.hero}">
        <span>${oe.h}</span>
        ${Q.map(e=>`<button data-hero="${e.role??"mage"}"><img src="${e.image}" alt="">${x?e.name:e.en}</button>`).join("")}
      </div>
    </header>
    <div class="screen">
      <section class="feature" aria-label="${r.preview}">
        <img class="still" alt="" fetchpriority="high">
        <div class="caption" aria-live="polite"></div>
      </section>
      <aside aria-label="${r.bonus}">
        <h2>${r.bonus}</h2>
        ${ne.map(([e,t,a])=>f(e,t,a)).join("")}
      </aside>
    </div>
    <section class="programme" aria-label="${r.episodes}">
      <div class="legend"><h2>${r.main}</h2><span class="progress"></span></div>
      <ol>${i.map(e=>`<li>
        <button data-select="${e}" aria-label="${r.preview} ${y(e)} ${m[e].join(" ")}">
          <b>${y(e)}</b><img src="${b(e)}" alt="" data-cover="${e}">
          <span><strong>${m[e][1]}</strong><small>${m[e][0]}</small></span>
        </button>
        ${L.map(t=>f(e,t)).join("")}
      </li>`).join("")}</ol>
    </section>
    <footer>${g("M12 3L2 20H22L12 3ZM12 9V13M12 16v.1")}${r.spoilers}</footer>
  </main>`;const D=document.querySelector(".still"),ce=document.querySelector(".caption"),G=Array.from(document.querySelectorAll("[data-hero]")),p=Array.from(document.querySelectorAll("[data-select]"));for(const e of document.querySelectorAll(".album img:not(.cast img)"))e.onerror=()=>{e.onerror=null,e.src=P(E(e.dataset.cover??null)??s)};function $(){for(const t of G)t.setAttribute("aria-pressed",String(t.dataset.hero===c));for(const t of document.querySelectorAll("[data-part]")){const a=t.dataset.id,o=t.dataset.part,l=o!=="intro"&&o!=="outro",q=l?i.some(T=>w(T,o)):w(a,o);t.href=j(a,o,c,k)+z,t.classList.toggle("watched",q);const M=(l?r.bonus:m[a][0])+" · "+H[o]+(q?" · "+r.seen:"");t.setAttribute("aria-label",M),t.title=M}const e=document.querySelector(".chain");e.href=j(s,"intro",c,k)+z+"&chain=1",document.querySelector(".progress").textContent=r.seen+" "+document.querySelectorAll(".programme .watched").length+" / "+i.length*L.length}function R(){for(const a of p)a.setAttribute("aria-pressed",String(a.dataset.select===s));D.src=b(s);const[e,t]=m[s];ce.innerHTML=`<div class="locale">${ee(S,y(s))}　${e}</div><h2>${t}</h2>
    <p>${se[s]}</p>
    <div class="play">${f(s,"intro",g("M7 4L20 12L7 20Z"))}
      ${f(s,"outro")}
      <a class="chain">${g("M3 5l10 7L3 19zM13 5l9 7-9 7")}${r.chain}</a>
    </div>`,$()}function A(){n.set("hero",c),n.set("chapter",s),history.replaceState(null,"","?"+n)}document.querySelector(".album [data-language]").onclick=()=>{A(),X(),location.reload()};for(const e of G)e.onclick=()=>{c=e.dataset.hero,A();for(const t of document.querySelectorAll("img[data-cover]")){const a=b(t.dataset.cover);t.getAttribute("src")!==a&&(t.src=a)}D.src=b(s),$()};for(const[e,t]of p.entries())t.onclick=()=>{s=i[e],A(),R()},t.onkeydown=a=>{const o=a.key==="ArrowUp"?-1:a.key==="ArrowDown"?1:0;if(!o)return;a.preventDefault();const l=p[(e+o+p.length)%p.length];l.focus(),l.click()};window.addEventListener("keydown",e=>{e.key==="Escape"&&(location.href=U)});window.addEventListener("pageshow",e=>{e.persisted&&$()});window.addEventListener("storage",$);R();
