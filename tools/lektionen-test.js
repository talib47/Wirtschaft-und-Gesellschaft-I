/* Prüft LEKT in index.html: Jede Karte und Frage einer Sitzung mit Lektionen steht in genau einer Lektion. Aufruf: node tools/lektionen-test.js */
const fs=require("fs"), s=fs.readFileSync(__dirname+"/../index.html","utf8");
const L=eval("("+s.slice(s.indexOf("const LEKT={")+11, s.indexOf("\n]};",s.indexOf("const LEKT={"))+3)+")");
let bad=0;
const all=t=>[...s.matchAll(new RegExp('\\{id: ?"(soz\\d+-'+t+'\\d+)", ?s: ?(\\d+)\\b','g'))].map(m=>({id:m[1],s:+m[2]}));
const I=(n,t)=>x=>typeof x==="string"?x:`soz${n}-${t}${String(x).padStart(2,"0")}`;
for(const n in L) for(const [f,t] of [["k","k"],["q","f"]]){
  const ist=[...new Set(all(t).filter(x=>x.s===+n).map(x=>x.id))], soll=L[n].flatMap(l=>l[f].map(I(n,t)));
  const fehlt=ist.filter(x=>!soll.includes(x)), zuviel=soll.filter((x,i)=>!ist.includes(x)||soll.indexOf(x)!==i);
  if(fehlt.length||zuviel.length) bad++; console.log(`Sitzung ${n} ${t}: ${ist.length}`, fehlt.length?"fehlt "+fehlt:"", zuviel.length?"zu viel/doppelt "+zuviel:"");
}
for(const n in L) for(const l of L[n]) if((l.c||[]).length!==2||l.c.some(c=>!l.q.includes(c))){ bad++; console.log("Kurz prüfen falsch:",l.id); }
process.exit(bad?1:0);
