import{_ as T,a as Z,b as B,c as C,d as N,e as O,f as V,g as F,h as I,i as J}from"./10-aurora-lake-CH8MnCjg.js";import{c as K}from"./class-looks-BPElvNws.js";import{m as g,i as h}from"./symbols-CKsFiwgJ.js";import{e as z,f as i,h as $,g as y,r as M}from"./program-yq_y785L.js";import{l as Q,z as E,a as W}from"./i18n-CZw-8AD5.js";import{c as X,f as Y,e as ee}from"./language-B1OtcIfD.js";import{s as te}from"./covers-RVa3SLgB.js";/* empty css               */import"./language-preference-CAUXAmll.js";const ae=Object.assign({"../../../art/chapters-v1/01-windmill.png":J,"../../../art/chapters-v1/02-ember-rift.png":I,"../../../art/chapters-v1/03-rose-abbey.png":F,"../../../art/chapters-v1/04-sunstep.png":V,"../../../art/chapters-v1/05-cinderwatch.png":O,"../../../art/chapters-v1/06-tide-harbor.png":N,"../../../art/chapters-v1/07-glow-cavern.png":C,"../../../art/chapters-v1/08-kite-rampart.png":B,"../../../art/chapters-v1/09-puppet-theatre.png":Z,"../../../art/chapters-v1/10-aurora-lake.png":T}),re={town:"01-windmill",rift:"02-ember-rift",abbey:"03-rose-abbey",swamp:"07-glow-cavern",sunstep:"04-sunstep",harbor:"06-tide-harbor",kite:"08-kite-rampart",ice:"10-aurora-lake",puppet:"09-puppet-theatre",cinderwatch:"05-cinderwatch"},x=e=>ae["../../../art/chapters-v1/"+re[e]+".png"],b=e=>te(e,c)??x(e),k=Y(E),{guide:m,synopsis:oe,parts:P,ui:r,cast:se}=X(k),ne=[["town","wipe",g("retry")],["abbey","sss",g("star")],["sunstep","loot",h("M3 9l4-5h10l4 5-9 12z M3 9h18M12 21L8 9l4-5 4 5z")]],S=["intro","outro"],n=new URLSearchParams(location.search),w=n.get("practice")==="1",d=n.get("tavern"),u=new URLSearchParams;w&&u.set("practice","1");(d==="paladin"||d==="bear")&&u.set("tavern",d);const H=u.size?"?"+u:"./",j=u.has("tavern")?"&tavern="+d:"",_=n.get("hero");let c=_==="paladin"||_==="bear"?_:"mage",o=z(n.get("chapter"))??i.find(e=>S.some(t=>!$(e,t)))??i[0];function f(e,t,a=""){return`<a data-id="${e}" data-part="${t}">${a}<span>${P[t]}</span>
    <i aria-hidden="true">${g("check")}</i></a>`}document.title=r.replay+" · "+r.series;document.documentElement.lang=k;document.body.innerHTML=`
  <main class="album">
    <header>
      <a class="return" href="${H}">${g("arrow")}${r.home}</a>
      <h1>${r.replay}</h1>
      ${Q()}
      <div class="cast" role="group" aria-label="${r.hero}">
        <span>${se.h}</span>
        ${K.map(e=>`<button data-hero="${e.role??"mage"}"><img src="${e.image}" alt="">${E?e.name:e.en}</button>`).join("")}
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
        ${S.map(t=>f(e,t)).join("")}
      </li>`).join("")}</ol>
    </section>
    <footer>${h("M12 3L2 20H22L12 3ZM12 9V13M12 16v.1")}${r.spoilers}</footer>
  </main>`;const U=document.querySelector(".still"),ce=document.querySelector(".caption"),D=Array.from(document.querySelectorAll("[data-hero]")),p=Array.from(document.querySelectorAll("[data-select]"));for(const e of document.querySelectorAll(".album img:not(.cast img)"))e.onerror=()=>{e.onerror=null,e.src=x(z(e.dataset.cover??null)??o)};function v(){for(const t of D)t.setAttribute("aria-pressed",String(t.dataset.hero===c));for(const t of document.querySelectorAll("[data-part]")){const a=t.dataset.id,s=t.dataset.part,l=s!=="intro"&&s!=="outro",A=l?i.some(R=>$(R,s)):$(a,s);t.href=M(a,s,c,w)+j,t.classList.toggle("watched",A);const q=(l?r.bonus:m[a][0])+" · "+P[s]+(A?" · "+r.seen:"");t.setAttribute("aria-label",q),t.title=q}const e=document.querySelector(".chain");e.href=M(o,"intro",c,w)+j+"&chain=1",document.querySelector(".progress").textContent=r.seen+" "+document.querySelectorAll(".programme .watched").length+" / "+i.length*S.length}function G(){for(const a of p)a.setAttribute("aria-pressed",String(a.dataset.select===o));U.src=b(o);const[e,t]=m[o];ce.innerHTML=`<div class="locale">${ee(k,y(o))}　${e}</div><h2>${t}</h2>
    <p>${oe[o]}</p>
    <div class="play">${f(o,"intro",h("M7 4L20 12L7 20Z"))}
      ${f(o,"outro")}
      <a class="chain">${h("M3 5l10 7L3 19zM13 5l9 7-9 7")}${r.chain}</a>
    </div>`,v()}function L(){n.set("hero",c),n.set("chapter",o),history.replaceState(null,"","?"+n)}document.querySelector(".album [data-language]").onclick=()=>{L(),W(),location.reload()};for(const e of D)e.onclick=()=>{c=e.dataset.hero,L();for(const t of document.querySelectorAll("img[data-cover]")){const a=b(t.dataset.cover);t.getAttribute("src")!==a&&(t.src=a)}U.src=b(o),v()};for(const[e,t]of p.entries())t.onclick=()=>{o=i[e],L(),G()},t.onkeydown=a=>{const s=a.key==="ArrowUp"?-1:a.key==="ArrowDown"?1:0;if(!s)return;a.preventDefault();const l=p[(e+s+p.length)%p.length];l.focus(),l.click()};window.addEventListener("keydown",e=>{e.key==="Escape"&&(location.href=H)});window.addEventListener("pageshow",e=>{e.persisted&&v()});window.addEventListener("storage",v);G();
