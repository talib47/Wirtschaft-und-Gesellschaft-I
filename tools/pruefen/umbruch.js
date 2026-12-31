// Sucht in allen Lektionen, Karten und Klausurfragen der Sozialstruktur Wörter, die über zwei Zeilen laufen, Text, der aus seiner Zelle ragt, und Überlauf.
// node tools/pruefen/umbruch.js [URL]   (iPad hoch und quer, Handy 390 und 360 px)
const URL=process.argv[2]||'http://localhost:8766/'+require('path').basename(require('path').resolve(__dirname,'../..'))+'/index.html';
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [n,w,h] of [['ipad',820,1180],['quer',1180,820],['phone',390,844],['klein',360,740]]){const p=await (await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,locale:'de-DE',serviceWorkers:'block'})).newPage();const er=new Set();p.on('pageerror',e=>er.add(e.message));await p.goto(URL);await p.waitForTimeout(300);
const r=await p.evaluate(async()=>{const out=[],ov=[];let nL=0,nK=0,nF=0;const test=id=>{const w=document.createTreeWalker(document.querySelector('#app'),NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode()){if(t.parentElement.closest('svg,script,select,details:not([open])>div'))continue;const re=/[A-Za-zÄÖÜäöüß\u00ad]{5,}/g;let m;while(m=re.exec(t.nodeValue)){const g=document.createRange();g.setStart(t,m.index);g.setEnd(t,m.index+m[0].length);const R=[...g.getClientRects()].filter(x=>x.width>1);if(R.length>1&&Math.abs(R[0].top-R.at(-1).top)>4)out.push(id+':'+m[0]);}}
 const o=document.documentElement.scrollWidth-innerWidth;if(o>0)ov.push(id+':'+o);document.querySelectorAll('#app table').forEach(e=>{if(e.offsetWidth>e.parentElement.clientWidth+1)ov.push(id+' Tabelle '+e.offsetWidth+'>'+e.parentElement.clientWidth);});document.querySelectorAll('#app td,#app .dlist>*,#app .opt,#app .paar>div,#app h1,#app h3').forEach(e=>{if(e.clientWidth&&e.scrollWidth>e.clientWidth+1)ov.push(id+'>'+e.textContent.slice(0,25));});};
 const z=()=>new Promise(r=>setTimeout(r,0)); state.course='soz';
 for(const l of Object.values(LEKT).flat()){openLekt([l.id]);await z();test(l.id);nL++;}
 go('cards');for(const c of allK()){openCards([c],false);cards.flip=true;render();await z();test(c.id);nK++;}
 /* Klausurfragen: Frage, Auswahl, richtig, falsch, weiß ich nicht */
 for(const q of allQ()){const p=prepQ(q);if(p.t!=="sc"){startRound("free",[q]);await z();test(q.id);nF++;continue;}
  for(const [k,set] of [['frage',{}],['auswahl',{shown:true}],['richtig',{done:true,shown:true,ans:p.correct}],['falsch',{done:true,shown:true,ans:q.o.findIndex((_,i)=>i!==p.correct)}],['idk',{done:true,shown:true,idk:true}]]){startRound("free",[q]);Object.assign(practice,set);render();await z();test(q.id+'/'+k);}nF++;}
 practice=null; return {out,ov,nL,nK,nF};});
console.log(n,'Lektionen',r.nL,'Karten',r.nK,'Fragen',r.nF,'| mitten im Wort',r.out.length,r.out.slice(0,25).join(' | '),'\n  Überlauf',r.ov.length,r.ov.slice(0,12).join(' | '),[...er]);}
await b.close();})();
