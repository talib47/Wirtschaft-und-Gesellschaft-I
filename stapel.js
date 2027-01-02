/* ================= Merken: Stapel für „Prüf den Stapel“ (01.01.2027, wortgleich in allen vier Apps) =================
   Ein Lesezeichen auf jeder Seite, immer am selben Platz: unten neben „Aa“, beim Lernen oben rechts in der Leiste.
   Ein Tipp (am Laptop die Taste M) merkt sich die Stelle, auf der man gerade ist: Karte, Frage, Lektion mit Abschnitt, Essay, Auswertung, Seite.
   Ist Text markiert, gehört der markierte Satz dazu. Danach kann man in einem kleinen Zettel einen Grund antippen oder etwas dazuschreiben, muss aber nicht.
   Gespeichert in state.stapel[schlüssel] = {t Zeit, art, id, x Titel, s Stelle, g [Gründe], n Notiz, v Ansicht}; gelöscht = {t, weg:1}, damit der
   Geräte-Abgleich das Löschen mitnimmt. Claude liest den Stapel aus fortschritt.json (Zweig fortschritt, nur lesen).
   Was von der App abhängt (stapelHier: wo bin ich gerade?) und STAPEL_OK stehen in stapel_app.js.
   Erledigt: Claude trägt den Schlüssel in STAPEL_OK ein, mit Datum und einem Satz, was sich geändert hat. Ältere Einträge mit diesem Schlüssel
   wandern dann in der App unter „Erledigt“. Der Zweig fortschritt wird dafür nie beschrieben. */
const SP_GRUND={falsch:"Falsch",schwer:"Zu kompliziert",unklar:"Unklar",duenn:"Zu wenig",unnoetig:"Überflüssig",ansicht:"Ansicht"};
const SP_ART={karte:"Karte",frage:"Frage",lektion:"Lektion",essay:"Essay",aufgabe:"Aufgabe",wertung:"Auswertung",sitzung:"Sitzung",seite:"Seite"};
const spTxt=h=>awPlain(h).replace(/\s+/g," ").trim();
const spKurz=(t,n)=>{ t=spTxt(t); return t.length>n?t.slice(0,t.lastIndexOf(" ",n))+" …":t; };
const spSlug=t=>ckNorm(t).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40);
/* Zuletzt markierter Text: Beim Tippen auf das Lesezeichen verliert der Browser die Markierung manchmal schon vorher */
let spSel={t:"",z:0};
document.addEventListener("selectionchange",()=>{ const s=getSelection(), a=s&&s.anchorNode&&(s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement); const t=s?String(s).trim():""; if(t.length>2&&a&&a.closest("#app,.sheet")) spSel={t:t.replace(/\s+/g," ").slice(0,300),z:Date.now()}; });
const spMark=()=>{ const s=String(getSelection()||"").trim(); return (s.length>2||Date.now()-spSel.z<1500)?spSel.t:""; };
/* Abschnitt, der gerade oben auf dem Bildschirm steht */
function spAbschnitt(root){ const H=[...root.querySelectorAll("h2,h3,.merkt,.tief>summary .tt")].filter(h=>h.offsetParent); let b=null; H.forEach(h=>{ if(h.getBoundingClientRect().top<window.innerHeight*.45) b=h; }); return b?spKurz(b.textContent,80):""; }
/* Eintrag bauen. Ist Text markiert, gehört er zur Stelle */
function spMach(art,id,x,s,extra){ const m=spMark(); return {key:art+":"+id+(m?"#"+spSlug(m):extra?"#"+spSlug(extra):""),art,id,x,s:m?`Markiert: „${m}“`:s||""}; }
const spBei=()=>{ const a=spAbschnitt($("#app")); return a?`bei „${a}“`:""; };
const spSeite=(v,N)=>{ const a=spAbschnitt($("#app")); return spMach("seite",v,N[v]||"Seite",a?`bei „${a}“`:"",a); };
const spOk=(k,e)=>{ const o=STAPEL_OK[k]; return o&&e.t<new Date(o[0]+"T23:59:59").getTime()?o:null; };
const spDa=k=>{ const e=(state.stapel||{})[k]; return e&&!e.weg&&!spOk(k,e)?e:null; };
const stapelListe=()=>Object.entries(state.stapel||{}).filter(([k,e])=>spDa(k)&&(typeof spSicht!=="function"||spSicht(e))).sort((a,b)=>b[1].t-a[1].t);
function spSetzen(k,e){ state.stapel[k]=Object.assign(e,{t:Date.now()}); save(); spKnopf(); }
/* Antippen: merken bzw. Zettel der schon gemerkten Stelle öffnen */
function stapelTipp(){ if(document.getElementById("spz")){ spZu(); return; } const h=stapelHier(), da=spDa(h.key); if(!da) spSetzen(h.key,Object.assign({art:h.art,id:h.id,x:h.x,s:h.s,g:[],n:"",v:view},h.c?{c:h.c}:{})); spSel.z=0; spZettel(h.key,!da); }
/* Von der Auswertung: geänderte Wertung still mitnehmen */
let spGesagt=false;
function stapelAuto(id,x,s,zurueck){ const k="wertung:"+id+"#"+spSlug(x+" "+s.replace(/Talib:.*$/,"")); if(zurueck){ if(spDa(k)) spSetzen(k,{weg:1}); return; } spSetzen(k,{art:"wertung",id,x:spKurz(x,160),s:s.slice(0,300),g:["falsch"],n:"",v:view}); toast(spGesagt?"Geändert":"Geändert und für Claude gemerkt"); spGesagt=true; }
let spTimer=null;
function spZu(){ clearTimeout(spTimer); const z=document.getElementById("spz"); if(z) z.remove(); document.querySelectorAll(".mk").forEach(b=>b.setAttribute("aria-expanded","false")); }
function spZettel(k,neu){
  spZu(); const e=spDa(k); if(!e) return; const z=document.createElement("div"); z.id="spz"; z.setAttribute("role","dialog"); z.setAttribute("aria-label","Gemerkt");
  const bau=()=>{ z.innerHTML=`<div class="spk"><b>${neu?"Gemerkt":"Schon gemerkt"}</b><span>${esc(SP_ART[e.art]||"")}${e.s?" · "+esc(spKurz(e.s,70)):""}</span></div>
    <div class="spg" role="group" aria-label="Warum?">${Object.entries(SP_GRUND).map(([g,l])=>`<button data-g="${g}" aria-pressed="${(e.g||[]).includes(g)}">${l}</button>`).join("")}</div>
    <input id="spn" type="text" maxlength="300" placeholder="Notiz (muss nicht)" aria-label="Notiz" value="${esc(e.n||"")}"><div class="spf"><button id="spw">${neu?"Rückgängig":"Entfernen"}</button><button id="spo">Fertig</button></div>`;
    z.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{ const g=b.dataset.g, i=(e.g=e.g||[]).indexOf(g); if(i<0) e.g.push(g); else e.g.splice(i,1); b.setAttribute("aria-pressed",i<0); spSetzen(k,e); bleib(8000); });
    const n=z.querySelector("#spn"); n.oninput=()=>{ e.n=n.value; clearTimeout(spTimer); clearTimeout(n._t); n._t=setTimeout(()=>spSetzen(k,e),500); }; n.onfocus=()=>clearTimeout(spTimer); n.onkeydown=x=>{ if(x.key==="Enter"){ e.n=n.value; spSetzen(k,e); spZu(); } };
    z.querySelector("#spw").onclick=()=>{ spSetzen(k,{weg:1}); spZu(); toast("Nicht mehr gemerkt"); if(view==="stats") renderStats(); };
    z.querySelector("#spo").onclick=()=>{ e.n=n.value; spSetzen(k,e); spZu(); if(view==="stats") renderStats(); }; };
  const bleib=ms=>{ clearTimeout(spTimer); spTimer=setTimeout(spZu,ms); };
  ["pointerdown","pointerup","click"].forEach(t=>z.addEventListener(t,x=>x.stopPropagation())); z.addEventListener("keydown",x=>{ x.stopPropagation(); if(x.key==="Escape") spZu(); });
  bau(); document.body.appendChild(z); document.querySelectorAll(".mk").forEach(b=>b.setAttribute("aria-expanded","true")); if(neu) bleib(7000);
}
/* Der Knopf: einmal unten neben „Aa“, einmal in jeder Lernleiste */
const SP_SVG=`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4.6c0-.6.5-1.100 1.100-1.100h8.800c.6 0 1.100.5 1.100 1.100v15.400L12 15.900 6.500 20z"/></svg>`;
function spNeu(cls){ const b=document.createElement("button"); b.type="button"; b.className="mk "+(cls||""); b.title="Merken (Taste M)"; b.innerHTML=SP_SVG; b.onpointerdown=e=>{ e.stopPropagation(); e.preventDefault(); }; b.onclick=e=>{ e.stopPropagation(); stapelTipp(); }; return b; }
function spKnopf(){ let on=false; try{ on=!!spDa(stapelHier().key); }catch(e){} document.querySelectorAll(".mk").forEach(b=>{ b.classList.toggle("on",on); b.setAttribute("aria-label",on?"Gemerkt, Zettel öffnen":"Diese Stelle merken"); }); }
(function(){
  const u=document.createElement("div"); u.id="merk"; u.appendChild(spNeu()); document.body.insertBefore(u,document.getElementById("zoom"));
  const rein=()=>{ const f=document.querySelector("#focusbar .fbin"), s=document.querySelector("#sessbar .sbin"); if(f&&!f.querySelector(".mk")) f.appendChild(spNeu("mkl")); if(s&&!s.querySelector(".mk")) s.insertBefore(spNeu("mkl"),s.querySelector("#sbNext")); };
  let tick=0; const spaeter=()=>{ if(tick) return; tick=requestAnimationFrame(()=>{ tick=0; rein(); spKnopf(); }); };
  new MutationObserver(spaeter).observe(document.getElementById("app"),{childList:true}); new MutationObserver(spaeter).observe(document.getElementById("sessbar"),{childList:true});
  /* Nach dem Zeichnen der Lernleiste (status.js) */
  const fb=new MutationObserver(spaeter), warte=()=>{ const f=document.getElementById("focusbar"); if(f) fb.observe(f,{childList:true}); else requestAnimationFrame(warte); }; warte();
  let roll=0; window.addEventListener("scroll",()=>{ if(!["lesson","lekt"].includes(view)||roll) return; roll=setTimeout(()=>{ roll=0; spKnopf(); },250); },{passive:true});
  /* Anderswo tippen schließt den Zettel */
  document.addEventListener("pointerdown",e=>{ if(document.getElementById("spz")&&!e.target.closest("#spz,.mk")){ spZu(); e.stopPropagation(); window.__noClick=Date.now(); } },true);
  document.addEventListener("keydown",e=>{ if((e.key==="m"||e.key==="M")&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!(e.target.closest&&e.target.closest("textarea,input,select"))){ e.preventDefault(); stapelTipp(); } });
})();
/* Statistik: der Stapel und was Claude daraus gemacht hat */
const stapelText=L=>`Prüf den Stapel (${APP.name}, ${L.length} ${L.length===1?"Stelle":"Stellen"}).\n\n${L.map(([k,e],i)=>`${i+1}. ${SP_ART[e.art]||e.art} [${k}]: ${e.x}${e.s?"\n   Stelle: "+e.s:""}${(e.g||[]).length?"\n   Grund: "+e.g.map(g=>SP_GRUND[g]||g).join(", "):""}${e.n?"\n   Notiz: "+e.n:""}`).join("\n")}\n\nLies die Regel „Prüf den Stapel“ in der CLAUDE.md, behebe die Stellen und such nach ähnlichen Fällen.`;
function stapelBlock(){
  const L=stapelListe(), OK=Object.entries(state.stapel||{}).filter(([k,e])=>!e.weg&&spOk(k,e)&&(typeof spSicht!=="function"||spSicht(e))).map(([k,e])=>[k,e,spOk(k,e)]).sort((a,b)=>a[2][0]<b[2][0]?1:-1).slice(0,12);
  return `<div class="block" id="stapel"><h3>Stapel für Claude</h3>${L.length?`<p class="small muted" style="margin:0 0 4px">Schreib im Projekt „Prüf den Stapel“.${ghToken?"":" Dieses Gerät ist nicht verbunden, darum bitte kopieren und mitschicken."}</p>
    <div class="tlist">${L.map(([k,e])=>`<button class="titem" data-sp="${esc(k)}"><span class="t">${esc(e.x)}</span><span class="d">${[SP_ART[e.art],e.s,(e.g||[]).map(g=>SP_GRUND[g]).filter(Boolean).join(", "),e.n].filter(Boolean).map(esc).join(" · ")}</span></button>`).join("")}</div>
    <div class="row" style="margin-top:10px"><button class="btn ghost small" id="spCopy">Stapel kopieren</button></div><div id="spBox"></div>`
    :`<p class="small muted" style="margin:0">Noch leer. Das Lesezeichen merkt sich jede Stelle, an der etwas falsch, unklar oder zu kompliziert ist.</p>`}
    ${OK.length?`<details class="tief" style="margin-top:12px"><summary><span class="tt">Erledigt</span><span class="ta">${OK.length}</span></summary><div class="tlist">${OK.map(([,e,o])=>`<div class="titem"><span class="t">${esc(e.x)}</span><span class="d">${esc(o[1])}</span></div>`).join("")}</div></details>`:""}</div>`;
}
function bindStapel(){ document.querySelectorAll("[data-sp]").forEach(b=>b.onclick=()=>spZettel(b.dataset.sp,false)); if($("#spCopy")) $("#spCopy").onclick=()=>copyForClaude(stapelText(stapelListe()),"#spBox"); }
