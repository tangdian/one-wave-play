import{r as At,v as z,t as G,d as E,e as Et,f as Ct,g as Nt,k as Tt,h as k,i as qt,s as et}from"./enemies-DnCm-kCn.js";/* empty css               */import{p as Pt,l as J,g as U,j as ut,k as Ht,m as pt,h as Q,s as at,n as Bt,b as V,d as X,e as mt,o as x,q as Kt,r as Zt,u as Rt,v as It,w as Dt,x as Wt,y as $t,z as _t,i as st,A as ot,f as Ft,c as Ot,B as zt,C as Gt,D as Jt,E as Ut}from"./journey-B1JkDeYK.js";import{o as nt,t as rt,b as Qt}from"./choose-gear-MXQ6YTuQ.js";import{c as W}from"./class-looks-DiARy1Ox.js";import{e as Vt}from"./talent-tree-eQMDApXf.js";import{r as Xt,s as Yt,g as it}from"./encounter-81ylQMPG.js";import{s as bt}from"./covers-RVa3SLgB.js";import{d as te}from"./program-BbBBKphW.js";import{m as P}from"./heroic-BQSvgPR4.js";import{f as ft,t as ht,s as _,b as lt}from"./floors-BrvajKSB.js";/* empty css            */import"./windmill-D1x19VsP.js";import"./layout-prB4TQaC.js";import"./stages-DpJmewd8.js";import"./orientation-BKA07gO9.js";import"./districts-BI_wiD14.js";import"./layout-BOOCEust.js";import"./layout-JljcSBpG.js";import"./land-6cFm-QR1.js";import"./layout-dz-ZO92F.js";import"./layout-hiIbCwBs.js";import"./layout-4O4pMbgU.js";import"./types-DDVZjXde.js";import"./expedition-B1qluN5Z.js";import"./index-CCk0GRvw.js";import"./preload-helper-PPVm8Dsz.js";import"./aurora-light-GaIg8MfR.js";import"./three-core-rPrUbU8l.js";import"./three-renderer-C9Wml-GL.js";import"./armour-craft-cm2sm4S2.js";import"./gem-cut-DO04X25K.js";import"./light-PrLqcpvD.js";import"./guardian-finish-C9M6VkKs.js";import"./encounter-B9TEFZ6p.js";import"./encounter-D8xoAI9N.js";import"./encounter-DGLviabk.js";import"./springs-Bs8gmj17.js";import"./encounter-CPRCT7Xz.js";import"./encounter-Dg9QnhTQ.js";const H=new URLSearchParams(location.search),r=Pt(H.get("hero")),u=At(r);let i=J(),v=!1;const c=i.practice,Z=Q(r,c),C=Math.floor(Math.random()*4294967295)+1,ee=U(i.endless[r].best,c);let b=ee.includes(Number(H.get("start")))?Number(H.get("start")):1;const f=document.createElement("main"),F=document.createElement("dialog"),m=document.createElement("dialog"),L=document.createElement("div");f.className="towerPage";m.className="towerModal";L.className="towerAlert";L.setAttribute("role","alert");document.title="无尽之塔 · 一波流";document.documentElement.lang="zh-CN";document.body.className="tower";document.body.append(f,F,m,L);const T=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${t}"/></svg>`,vt=T("M20 12H4m7-7-7 7 7 7"),N=T("M3 12h18m-7-7 7 7-7 7"),O=T("M20 5v6h-6m6 0a8 8 0 1 0-2 7"),Y=T("M8 13 5 22l7-4 7 4-3-9M12 2a6 6 0 1 0 .01 12A6 6 0 0 0 12 2Z"),ct=T("M4 17 2 6l5 4 5-7 5 7 5-4-2 11ZM5 21h14"),ae=`<svg class="towerCrest" viewBox="0 0 64 74" fill="none" stroke="currentColor" aria-hidden="true">
  <path d="M32 1 62 38 32 73 2 38Z" opacity=".46"/>
  <path d="M32 8 56 38 32 66 8 38Z" fill="#2e4360" stroke-width="1.6"/>
  <path d="m17 55 4-21-4-6h30l-4 6 4 21H35v-9l-3-4-3 4v9ZM22 26l10-20 10 20Z" fill="#e5be73"/>
  <path d="M20 35h24M32 16v8M26 29h12" stroke="#192438" stroke-width="2.5"/>
  <path d="m32 0 2 4-2 4-2-4Z M0 38l5-2 4 2-4 2Zm64 0-5-2-4 2 4 2Z" fill="currentColor"/>
</svg>`,tt=t=>Math.floor(t/60)+" 分 "+Math.floor(t%60)+" 秒",B=(t,e=C)=>_(e,t).chapter??"town",K=(t,e)=>te[B(t,e)][0],gt=t=>Vt(ot[t][1]).replaceAll("-"+ot[t][1],"-tower-"+t);function q(t,e){return`<i class="tItem" style="--rarity:${t?Ct[t.q]:Nt.Common};${t?Xt(u,t.id,t.q,t.l):""}">${t?"":Yt(u,e)}</i>`}function dt(t){L.textContent=t,window.setTimeout(()=>{L.textContent===t&&(L.textContent="")},4500)}function g(t){const e=J(c);return at(e.endless[r].run)!==at(i.endless[r].run)?(i=e,m.close(),v=!1,$(),dt("进度已在其他页面更新，已载入最新一层。"),!1):t(e.endless[r],e)?Bt(e)?(i=e,!0):(dt("未能保存，请检查浏览器存储空间后重试。"),!1):!1}function se(){const t=ht(i,r),e={max:k,heading:"无尽专用 · 可随时在塔内备战时重配",onSaved:$,commit:a=>g(o=>(o.plan=a,!0))};r==="mage"?rt(F,{...e,role:r,initial:t,forecast:a=>Qt(i,a)}):rt(F,{...e,role:r,initial:t,restart:!1})}function S(t,e){m.innerHTML=`<button data-action="close" aria-label="关闭">×</button><h2 id="towerHeading">${t}</h2>${e}`,m.setAttribute("aria-labelledby","towerHeading"),m.showModal(),m.scrollTop=0}const R=t=>E.item(u,t,3,1,2),A=t=>i.armory.owned.includes(Tt(R(t)));function kt(t,e){if(c)return"";const a=i.armory.wish[u],o=t.pity??0,s=a<0?"选择心愿":A(a)?"心愿已达成":R(a).title,n=Array.from({length:x},(d,p)=>"<i"+(p<o?' class="lit"':"")+"></i>").join(""),l=o===x-1?"下次必出英雄橙装":"英雄橙装保底 · 还需 "+(x-o)+" 次";return`<button class="tWish" data-action="wish" data-ready="${o===x-1}">
    <span class="tPips" aria-hidden="true">${n}</span>
    <span>${e<10?"第 10 层起 · ":""}${l}</span>
    <b>★ ${s} ›</b>
  </button>`}function oe(){const t=i.armory.wish[u],e=E.data[u].map((s,n)=>R(n)),a=e.filter(s=>A(s.id)).length,o=x-(i.endless[r].pity??0);S("英雄橙装 · "+a+" / "+e.length,`<div class="tTargets">
    <p>从第 10 层起，再击败至多 <b>${o}</b> 位首领必出英雄橙装。提前出橙会重新计数，阵亡仍保留进度。</p>
    <p>保底优先给未收藏的心愿装备，否则优先补齐收藏。心愿与旅馆共用。</p>
    ${E.slotsFor(u).map((s,n)=>`<h3>${s}</h3><div class="tOptions">${e.filter(l=>l.slot===n).map(l=>`<button data-action="inspect" data-id="${l.id}" aria-pressed="false">${q(l,l.slot)}<span>${l.title}</span>${l.id===t?"<i>★</i>":A(l.id)?"<i>✓</i>":""}</button>`).join("")}</div>`).join("")}
    <div class="tPreview" aria-live="polite"></div>
  </div>`),yt(t>=0?t:Math.max(0,e.findIndex(s=>!A(s.id))))}function yt(t){const e=R(t),a=t===i.armory.wish[u];for(const o of m.querySelectorAll("[data-action=inspect]"))o.setAttribute("aria-pressed",String(Number(o.dataset.id)===t));m.querySelector(".tPreview").innerHTML=`
    <div><b>${e.title}${A(t)?" · 已收藏":""}</b>
    <button data-action="setWish" data-id="${a?-1:t}">${a?"取消心愿":"设为心愿"}</button></div>
    <small>${E.label(e.base)}　${E.label(e.affix)}</small>
    <p>${e.effect}</p>`}function ne(t){return t?.length?`<div class="tHaul">${t.map(({item:e,floor:a,fresh:o,guaranteed:s})=>{const n=z.get(e);return`<button data-action="loot" data-item="${e}">${q(n,n.slot)}
      <span><small>第 ${a} 层${s?" · 保底":""}${!c&&o?" · 新收藏":""}</small><b>${G(n)}</b></span>试穿 ›</button>`}).join("")}</div>`:""}function re(t){const e=V(t);return`<ul class="tHistory">${Object.keys(e).map(a=>`<li>${gt(a)}<div><b>${X(a,e[a])}</b><p>${mt(a,e[a])}</p></div></li>`).join("")}</ul>`}function ie(){S("攀登规则",`<div class="tRules">
    <details name="tower-rule"><summary>带着自己的装备进塔</summary><p>三职业分别记录进度和最高通关层。沿用背包里已穿戴的装备，技能全部开放，6 点天赋自己分配。层间恢复生命与技能，法师每层补充 1 瓶药水。</p></details>
    ${r==="paladin"?'<details name="tower-rule"><summary>圣骑士怎样应对破阵重击</summary><p>从第 5 层起，指挥官和精英会在你脚下标出红圈。用飞盾打断，或在重击落下前走出圈。两种做法都能反击圈内的敌人，伤害相当于一记满层巨锤。试着把怪聚在红圈里。</p><p>复仇之怒期间不会出现新的破阵重击。神圣风暴只能补少量生命，怪群贴身时留 1 颗圣能，用荣耀圣令回血。</p></details>':""}
    <details name="tower-rule"><summary>每层选一项强化</summary><p>清光敌人后三选一。职业与传说强化再选一次可进阶到 Ⅱ 级，通用强化可叠加。首杀前把整群怪拉齐，额外获得一次当层刷新，刷新后仍可选回原来的强化。每五层有首领，优先出现传说强化。随着层数提升，敌人会变强并获得更多词缀。</p></details>
    <details name="tower-rule"><summary>首领掉落永久装备</summary><p>每五层获得 1 件本职业装备，优先补齐收藏。第 5 层保底蓝装，第 10 层起掉落英雄装备，第 20 层起保底英雄紫装。正式挑战中，从第 10 层起每个职业最多打 5 位首领必得一件英雄橙装。保底优先掉落尚未收藏的心愿装备。装备与冒险共用，阵亡或结束挑战仍然保留。</p></details>
    <details name="tower-rule"><summary>自动保存，随时回塔</summary><p>进度保存在本浏览器，每次从当前层起点继续。阵亡后本局强化清空。通关第 10 层后可从第 6 层起步，之后每过五层再开一个起点。跳层只补选强化，跳过的首领不掉装备。</p></details>
    ${c?"<p>练习记录、装备与正式存档完全分开。可直接选择首领层，练习背包已开放全套装备。</p>":""}
  </div>`)}function le(t,e){const a=qt(i.armory,u),o=t.run;return`<aside class="tRoster">
    <div class="tLine"><h2>出战英雄</h2><span>最高通关</span></div>
    <div class="tHeroes">${Ot.map((s,n)=>{const l=W[n],d=i.endless[s],p=!d.run&&b>1&&U(d.best,c).includes(b)?"&start="+b:"";return`<a href="${Q(s,c)+p}" ${r===s?'aria-current="true"':""}>
        <img src="${l.image}" alt=""><span><b>${l.name}</b>
        <small>${d.run?"攀登中 · 第 "+d.run.floor+" 层":l.tip.split("，")[0]}</small></span>
        <strong>${d.best?d.best+" 层":"—"}</strong></a>`}).join("")}</div>
    <div class="tLine"><h2>当前装备</h2><button data-action="kit" aria-keyshortcuts="I" title="换装 · I">${it(3)} 换装</button></div>
    <button class="tKit" data-action="kit" aria-label="打开装备背包">${a.map((s,n)=>`<span title="${s?G(s):et[u][n]}">${q(s,n)}${s?s.title:et[u][n]}</span>`).join("")}</button>
    <button class="tTrain" data-action="train" aria-keyshortcuts="N" title="天赋 · N" data-unspent="${e<k}">${it(6)}<b>无尽天赋</b><span>${e===k?"已分配 "+e+" / "+k:"分配 "+(k-e)+" 点"}</span> ›</button>
    ${o?.picks.length?`<button class="tTrain tKnown" data-action="list">${Y}<b>本局强化</b><span>已选 ${o.picks.length} 项</span> ›</button>`:""}
  </aside>`}function ce(t){const e=t.last,a=e?.item&&z.get(e.item);return a?`<button class="tLoot" data-action="loot">${q(a,a.slot)}<span><small>${c?"练习掉落":e?.guaranteed?e.fresh?"保底 · 新装备已入背包":"保底 · 已收藏":e?.fresh?"新装备已入背包":"已收藏同款装备"}</small><b>${G(a)}</b></span>试穿 ›</button>`:""}function de(t){const e=t.run,a=e?.seed??C,o=e?.floor??b,s=$t(o),n=_(a,o),l=ft(e??{seed:a,floor:o,picks:[]},r),d=_t(s,t.pity),p=U(t.best,c),y=_(a,s),w=l.boss?lt(n)+" · 首领":n.spawns.length+" 名敌人",I=l.affixes.map(h=>`<button data-action="affixes" title="${P[h][2]}">${P[h][0]}</button>`).join(""),j=e?.picks.at(-1),St=!e&&p.length>1?`<label class="tStart">起点<select aria-label="选择起始层">${p.map(h=>`<option value="${h}" ${b===h?"selected":""}>第 ${h} 层${st(h)?" · 首领":""}</option>`).join("")}</select></label>`:"",Lt=e?j?"已获得「"+X(j,V(e.picks)[j])+"」":"已保存":b>1?"补选 "+(b-1)+" 项强化 · 跳层无掉落":"",D=Et(ht(i,r),r),jt=!e&&b===1&&D<k?`<button class="tSpend" data-action="train">还有 ${k-D} 点天赋可分配 ›</button>`:"";return`<div class="tLayout">${le(t,D)}<section class="tStage">
    <div class="tCover" style="background-image:url('${bt(B(o,a),r)}')">
      <div class="tMap"><h2>${K(o,a)}</h2><div><small>第 ${o} 层</small> · ${w}${I}</div></div>
    </div>
    <ol class="tPath">${Array.from({length:5},(h,xt)=>{const M=s-4+xt;return`<li ${M===o?'aria-current="step"':""} class="${M<o?"done":""}"><i>${M<o?"✓":st(M)?ct:M}</i><b>${K(M,a)}</b></li>`}).join("")}</ol>
    <div class="tReward">${ct}<div><b>第 ${s} 层 · ${lt(y)}</b><small>${c?"练习掉落":"永久掉落"} · ${d.guaranteed?"必得英雄橙装":(d.heroic?"英雄":"")+(d.purple===100?"紫装":"蓝装")+"保底 · "+d.orange+"% 橙装"}</small></div></div>
    ${kt(t,s)}
    <div class="tStartRow"><div>${St}<small>${Lt}</small>${jt}</div>
      <button class="tGo" data-action="fight" aria-keyshortcuts="Enter">${e?"继续":b>1?"补选强化":"挑战"} ${N}</button>
    </div>
  </section></div>
  <div class="tFoot">${e?`<span>累计击杀 ${e.kills}　·　一波清场 ${e.waves} 次　·　${tt(e.seconds)}</span>${e.drops?.length?`<button class="tBounty" data-action="haul">战利品 ${e.drops.length} 件 ›</button>`:""}<button data-action="giveup">结束本局</button>`:t.previous?`<a href="${Z}&fallen=1">上局战报 ›</a>${wt(t)}`:""}</div>`}function ue(t){const e=Kt(t),a=t.picks.length+1,o=V(t.picks),s=e?"第 "+t.start+" 层起步　·　补选 "+a+" / "+(t.start-1):"第 "+a+" 层通关　·　"+tt(t.last?.seconds??0)+(t.last?.wave?"　·　一波清场":"");return`<section class="tDraft">
    <h2>${e?"补选强化":"选择强化"}</h2>
    <div class="tBanner">${s}　·　下一层 ${K(t.floor,t.seed)}</div>
    ${ce(t)}
    <div class="tCards">${Zt(r,t,v).map((n,l)=>{const d=Rt(r,!0).includes(n),p=It.includes(n),y=o[n]??0,w=y>0&&!p,I=w?Dt(n):mt(n,y+1),j=p?y?"通用强化 · 叠加后":"通用强化 · 可叠加":(d?"传说":"职业")+(w?"进阶 · Ⅰ → Ⅱ":"强化");return`<button data-card="${n}" aria-keyshortcuts="${l+1}" data-upgrade="${w}" class="${d?"legend":p?"common":""}">
        <i>${gt(n)}</i><b>${X(n,y+1)}</b><small>${j}</small>
        <span>${I}</span><strong><kbd>${l+1}</kbd> ${w?"进阶":"选取"}</strong>
      </button>`}).join("")}</div>
    <div class="tDraftBar">
      ${e&&t.picks.length?`<button data-action="undo">${vt} 撤回</button>`:""}
      ${t.picks.length?`<button data-action="list">${Y} 已选 ${t.picks.length} 项</button>`:""}
      ${t.reroll==="ready"?`<button data-action="reroll">${O} 免费刷新 ×1</button>`:t.reroll==="used"?`<button data-action="compare">${O} ${v?"查看刷新后的选项":"看回原来的选项"}</button>`:e?"":"<span>首杀前拉齐整群怪，可免费刷新一次</span>"}
      <button class="tExit" data-action="giveup">结束本局</button>
      <a href="${pt(i)}">保存离开 ${N}</a>
    </div>
  </section>`}function wt(t){const e=t.previous;if(!e?.kit)return"";const a=Ft(r,{...e.kit,floor:e.floor,picks:e.picks}),o=e.defeat?"&left="+e.defeat.left:"";return`<a class="tRetry" href="${a}&from=${c?"practice":"challenge"}${o}">${O} 重练第 ${e.floor} 层</a>`}function pe(t){const e=t.previous,a=c?0:e.drops?.filter(o=>o.fresh).length??0;return`<section class="tFallen">
    <img src="${W[u].image}" alt="">
    <div class="tBanner">${W[u].name} · ${e.kit?K(e.floor,e.kit.seed):"本局结束"}</div>
    <h2>止步第 ${e.floor} 层</h2>
    ${e.defeat?`<p class="tDefeat">${Wt(e.defeat)}${e.defeat.foe?"<br>最后一击来自 <b data-attacker></b>":""}</p>`:`<p>从第 ${e.start} 层出发　·　最高通关 ${t.best} 层</p>`}
    <dl>${[["本局击杀",e.kills],["一波清场",e.waves+" 次"],["本局用时",tt(e.seconds)]].map(([o,s])=>`<div><dt>${o}</dt><dd>${s}</dd></div>`).join("")}</dl>
    <div class="tSummary">
      ${e.picks.length?`<button data-action="list">${Y} 本局强化 · ${e.picks.length} 项 ›</button>`:""}
      ${e.drops?.length?`<button data-action="haul">${e.drops.slice(-3).map(o=>q(z.get(o.item),0)).join("")} 战利品 · ${e.drops.length} 件 ›</button>`:""}
    </div>
    ${kt(t,$t(e.floor))}
    <p>${a?"已永久收藏 "+a+" 件新装备。":""}${e.kit?"重练会还原当时的装备、天赋与强化，不计战绩。":c?"本局强化已清空，练习装备仍可自由选择。":"本局强化已清空，装备仍在背包中。"}</p>
    <div class="tAgain">${wt(t)}<a class="tGo" href="${Z}">重新备战 ${N}</a></div>
  </section>`}function $(){i.guest=r==="mage"?void 0:r;const t=i.endless[r],e=t.run,a=e&&ut(e),o=!e&&t.previous&&H.get("fallen")==="1",s=a?ue(e):o?pe(t):de(t),n=o?t.previous:void 0,l=n?.kit?B(n.floor,n.kit.seed):B(e?.floor??b,e?.seed??C);document.body.style.setProperty("--scene",'url("'+bt(l,r)+'")'),f.innerHTML=`<header class="tTop">
    <a href="${pt(i)}">${vt} ${c?"练习大厅":"炉火旅馆"}</a>
    <h1>${ae} 无尽之塔</h1>
    <button data-action="rules" aria-keyshortcuts="/">规则 <kbd>?</kbd></button>
  </header>
  <div class="tMode">${c?"练习 · 独立存档":"正式挑战 · "+(t.best?"最高通关 "+t.best+" 层":e?"攀登中":t.previous?"再度攀登":"本职业首次攀登")}</div>
  ${s}
  <div class="tSwitch">${c?`<a href="${Z}&lab=1">模拟记录与试玩 ${N}</a>`:""}<a href="${Q(r,!c)}">${c?"正式挑战":"练习"} ${N}</a></div>`;const d=f.querySelector("[data-attacker]");d&&(d.textContent=n?.defeat?.foe??"");const p=f.querySelector("select");p&&(p.onchange=()=>{b=Number(p.value),$(),f.querySelector("select")?.focus({preventScroll:!0})})}function Mt(t){const e=t.target.closest("[data-action],[data-card]");if(!e)return;const a=i.endless[r].run,o=e.dataset.card;if(o&&a&&g(s=>zt(r,s.run,o,v))){v=!1,$(),window.scrollTo(0,0);return}switch(e.dataset.action){case"close":m.close();break;case"rules":ie();break;case"affixes":{const s=ft(a??{seed:C,floor:b,picks:[]},r).affixes;S("本层词缀",s.map(n=>`<h3>${P[n][0]}</h3><p>${P[n][2]}</p>`).join(""));break}case"wish":oe();break;case"inspect":yt(Number(e.dataset.id));break;case"setWish":{const s=Number(e.dataset.id);!c&&g((n,l)=>(l.armory.wish[u]=s,!0))&&(m.close(),$());break}case"haul":S("本局战利品",ne(a?.drops??i.endless[r].previous?.drops));break;case"train":se();break;case"loot":m.close(),nt(i,$,u,void 0,!1,e.dataset.item??a?.last?.item);break;case"kit":nt(i,$,u);break;case"list":S(a?"本局强化":"上局强化",re(a?.picks??i.endless[r].previous?.picks??[]));break;case"compare":v=!v,$();break;case"undo":a&&g(s=>Ut(s.run))&&$();break;case"reroll":v=!1,a&&g(s=>Jt(s.run))&&$();break;case"giveup":S("结束本局？",`<p>当前层进度与本局强化将清空。最高通关记录、天赋和已获得的装备都会保留。</p>
        <div class="tConfirm"><button data-action="abandon">结束本局</button><button data-action="close">继续攀登</button></div>`);break;case"abandon":m.close(),g(s=>(delete s.run,!0))&&location.replace(Z);break;case"fight":{if(!a&&!g(n=>!!Gt(n,b,c,C)))return;const s=i.endless[r].run;if(ut(s)){$(),window.scrollTo(0,0);return}location.assign(Ht(r,c,s));break}}}window.addEventListener("keydown",t=>{if(t.repeat||t.altKey||t.ctrlKey||t.metaKey||document.querySelector("dialog[open]")||document.activeElement?.matches("select,input,textarea")||t.key==="Enter"&&document.activeElement!==document.body)return;const a={KeyI:"kit",KeyN:"train",Slash:"rules",Enter:"fight"}[t.code],o=a?f.querySelector('[data-action="'+a+'"]'):/^[1-3]$/.test(t.key)?f.querySelectorAll("[data-card]")[Number(t.key)-1]:void 0;o&&(t.preventDefault(),o.click())});f.addEventListener("click",Mt);m.addEventListener("click",Mt);window.addEventListener("pageshow",t=>{t.persisted&&location.reload()});window.addEventListener("storage",t=>{t.key?.startsWith("one-wave.windmill.")&&!document.querySelector("dialog[open]")&&(i=J(c),$())});$();
