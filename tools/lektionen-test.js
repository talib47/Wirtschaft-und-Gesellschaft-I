/* Prüft LEKT in index.html: Jede Karte und Frage einer Sitzung mit Lektionen steht in genau einer Lektion. Aufruf: node tools/lektionen-test.js */
const fs=require("fs"), s=fs.readFileSync(__dirname+"/../index.html","utf8");
const L=eval("("+s.slice(s.indexOf("const LEKT={")+11, s.indexOf("\n]};",s.indexOf("const LEKT={"))+3)+")");
let bad=0;
for(const n in L) for(const [f,t] of [["k","k"],["q","f"]]){
  const ist=[...new Set([...s.matchAll(new RegExp(`id: ?"soz${n}-${t}(\\d+)", ?s: ?${n}\\b`,"g"))].map(m=>+m[1]))], soll=L[n].flatMap(l=>l[f]);
  const fehlt=ist.filter(x=>!soll.includes(x)), zuviel=soll.filter((x,i)=>!ist.includes(x)||soll.indexOf(x)!==i);
  if(fehlt.length||zuviel.length) bad++; console.log(`Sitzung ${n} ${t}: ${ist.length}`, fehlt.length?"fehlt "+fehlt:"", zuviel.length?"zu viel/doppelt "+zuviel:"");
}
process.exit(bad?1:0);
