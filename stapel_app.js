/* ================= Merken: was von dieser App abhängt (02.01.2027) =================
   stapel.js ist in allen vier Apps wortgleich (hier im Hauptordner, stamp.py setzt beide Dateien in die index.html ein).
   Hier stehen die erledigten Stellen und die Frage „Wo bin ich gerade?“. Jede Stelle gehört zu einem Fach (c), die Liste zeigt nur das gewählte. */
const STAPEL_OK={
 /* "karte:soz1-k04":["2027-01-05","Karte geteilt, Beispiel ergänzt"] */
};
const awPlain=h=>String(h||"").replace(/<svg[\s\S]*?<\/svg>/g," ").replace(/<\/(p|li|td|th|h\d|div|tr)>/g,"\n").replace(/<br\s*\/?>/g,"\n").replace(/<[^>]+>/g,"").replace(/\*\*/g,"").replace(/&nbsp;|\u00a0|\u202f/g," ").replace(/&amp;/g,"&").replace(/&shy;|\u00ad/g,"").replace(/[ \t]+/g," ");
const ckNorm=s=>String(s||"").replace(/<[^>]+>/g," ").toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss");
const copyForClaude=(text,holder)=>copyText(text,holder);
const spSicht=e=>(e.c||"soz")===state.course;
/* Wo bin ich gerade? */
function stapelHier(){
  const mach=(...a)=>Object.assign(spMach(...a),{c:state.course}), sh=document.querySelector(".sheet article.lesson"), ses=s=>"Sitzung "+s;
  if(sh){ const t=sh.querySelector("h2").textContent, l=Object.values(LEKT).flat().find(x=>x.t===t); if(l) return mach("lektion",l.id,`${ses(l.s)}: ${l.t}`,""); }
  if(view==="cards"&&cards&&cards.deck&&cards.deck[cards.i]){ const c=cards.deck[cards.i]; return mach("karte",c.id,spKurz(c.f,140),cards.flip?"Rückseite":"Vorderseite"); }
  if(view==="practice"&&practice&&practice.list&&practice.list[practice.i]){ const p=practice.list[practice.i]; return mach("frage",p.q.id,spKurz(p.q.q,140),p.done&&p.t==="sc"&&p.a>=0&&p.q.o?`gewählt: ${spKurz(p.q.o[p.a],80)}`:""); }
  if(view==="who"&&who&&who.list[who.i]){ const x=who.list[who.i].x; return mach("frage",x.id,`Wer sagt das? ${spKurz(x.t||x.q,140)}`,""); }
  if(view==="quiz"&&quiz&&quiz.running&&quiz.items[quiz.cur]){ const q=quiz.items[quiz.cur].q; return mach("frage",q.id,spKurz(q.q,140),"in der Probeklausur"); }
  if(view==="lekt"&&lekt){ const l=lektById(lekt.ids[lekt.i]), a=spAbschnitt($("#app")), da=l&&a&&spTxt(l.t)!==a; if(l) return mach("lektion",l.id,`${ses(l.s)}: ${l.t}`,da?`Abschnitt „${a}“`:"",da?a:""); }
  if(view==="sit"&&sitNo) return mach("sitzung",String(sitNo),`${ses(sitNo)}: ${sessions()[sitNo]}`,spBei());
  return Object.assign(spSeite(state.course+"-"+view,{}),{c:state.course,x:({home:"Übersicht",practice:"Üben",cards:"Karten",who:"Wer sagt das?",quiz:isSoz()?"Probeklausur":"Quiz-Simulation",stats:"Statistik",lex:"Lexikon"})[view]||"Seite"});
}
