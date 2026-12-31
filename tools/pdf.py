"""PDFs zum Mitnehmen (Sozialstruktur) nach pdf/: je Sitzung Paukzettel (eine Seite) und Ausführlich, dazu beides für alle Sitzungen.
Stoff: Karten und Fragen aus index.html, Paukzettel und Erklärtexte aus tools/stoff.js.  python3 tools/pdf.py
Braucht Playwright mit Chromium. Bricht ab, wenn ein Paukzettel nicht passt oder eine Karte im Erklärtext fehlt."""
import base64, hashlib, json, os, re, sys
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(ROOT,'pdf')
SCH=os.path.join(ROOT,'tools','schrift')
# Feste TrueType-Schnitte statt System- oder variabler Schrift, sonst entsteht im PDF Type 3 (wirkt unscharf). Siehe tools/schrift/erzeugen.py
face=lambda fam,f,w,st='normal':'@font-face{font-family:"%s";font-weight:%s;font-style:%s;src:url(data:font/ttf;base64,%s)}'%(fam,w,st,base64.b64encode(open(os.path.join(SCH,f+'.ttf'),'rb').read()).decode())
SCHRIFT=''.join([face('Inter PDF','Inter-Regular','100 500'),face('Inter PDF','Inter-Italic','100 500','italic'),face('Inter PDF','Inter-SemiBold',600),face('Inter PDF','Inter-SemiBoldItalic',600,'italic'),
 face('Inter PDF','Inter-Bold','700 900'),face('Inter PDF','Inter-BoldItalic','700 900','italic'),face('Newsreader','Newsreader-500','200 500'),face('Newsreader','Newsreader-600',600),face('Newsreader','Newsreader-700','700 900')])+\
 ':root{--sans:"Inter PDF",sans-serif;--mono:"Inter PDF",sans-serif;--serif:Newsreader,serif}*{font-synthesis:none;font-variant-numeric:normal!important}body{text-rendering:geometricPrecision!important;letter-spacing:0!important}'
ACSS='''
@page{size:A4;margin:18mm 18mm 20mm}
*{box-sizing:border-box}
body{margin:0;background:#fff;color:#1b1f1d;font:11pt/1.5 var(--sans)}
.kopf{border-bottom:1.5pt solid #2f6f60;padding-bottom:10pt;margin-bottom:14pt}
.kopf p{margin:0;font-size:10pt;color:#5a6461} .kopf .ein{font-size:11.5pt;color:#1b1f1d;margin-top:8pt}
h1{font:500 25pt/1.15 Newsreader,serif;margin:4pt 0 6pt;color:#2f6f60}
h2{font:600 16pt/1.25 Newsreader,serif;margin:22pt 0 6pt;color:#2f6f60;break-after:avoid}
.fluss{margin:0 0 10pt;orphans:3;widows:3}
h3{font-size:11.5pt;font-weight:600;margin:12pt 0 3pt;break-after:avoid}
.k{break-inside:avoid} .k p{margin:3pt 0} ul,ol{margin:3pt 0;padding-left:16pt} li{margin:1.5pt 0}
.erg{font-size:9pt;font-weight:500;color:#8a6414;margin-left:6pt}
.dlist{display:grid;grid-template-columns:fit-content(38%) 1fr;column-gap:12pt;row-gap:3pt;margin:3pt 0} .dlist .full{grid-column:1/-1} b{font-weight:600}
table{border-collapse:collapse;margin:5pt 0;font-size:10pt;width:100%} th,td{text-align:left;vertical-align:top;padding:4pt 10pt 4pt 0;border-top:.5pt solid #d5dcd9} thead th{border-top:0}
.eq{background:#eef4f2;border-radius:4pt;padding:5pt 9pt;margin:4pt 0;display:inline-block}
.bsp,.cb-ex{background:#f6f3ea;border-left:3pt solid #c49a3a;padding:6pt 10pt;margin:5pt 0;break-inside:avoid} .bh,.exl{font-size:9pt;font-weight:600;color:#8a6414;margin:0 6pt 0 0!important}
.cinfo{font-size:9.5pt;color:#5a6461;margin-top:3pt} .cinfo svg{display:none} .cl{display:block}
.qa{break-inside:avoid;margin:0 0 9pt} .qa p{margin:1pt 0} .qa .q{font-weight:600}
.sitzung+.sitzung{break-before:page} .toc{list-style:none;padding:0;font-size:12pt;line-height:2}
'''
PCSS='''
@page{size:A4;margin:14mm 14mm 11mm}
html{font-size:11pt!important;background:#fff!important}
body{background:#fff!important;color:#2b2830;margin:0;padding:0;max-width:none;font-size:11pt;line-height:1.36;font-weight:400}
.pz{color:inherit}
h1{font:500 23pt/1.15 Newsreader,serif;letter-spacing:-.01em;margin:0;color:#2b2830}
.sub{margin:4pt 0 15pt;font-size:9pt;color:#6f6976}
/* Jedes Thema eine Farbe (--f), „Nicht verwechseln“ immer Rosenholz. Abstände: 17pt zwischen Themen, 11pt zwischen Zeilen, 2pt in Listen */
section{--d:color-mix(in srgb,var(--f) 78%,#201c26);--h:color-mix(in srgb,var(--f) 11%,#fff);display:grid;grid-template-columns:8mm 1fr;column-gap:6mm;margin:0 0 17pt;break-inside:avoid}
section:last-child{margin:0}
h2{writing-mode:vertical-rl;transform:rotate(180deg);text-align:center;font:500 11.5pt/8mm Newsreader,serif;color:var(--d);background:var(--h);border-radius:4pt;margin:0;padding:0;white-space:nowrap}
.rs{display:grid;row-gap:11pt;padding:5pt 0;align-content:center}
.r{display:grid;grid-template-columns:51mm 1fr}
.c{color:#4f4957;padding-right:6pt} .nm{color:var(--d);font-weight:600;background:var(--h);border-radius:3pt;padding:.5pt 3.5pt;margin-left:-3.5pt}
b{font-weight:600;color:var(--d)}
.h{margin-top:4pt;max-width:42mm;line-height:1.35} .an{color:#6f6976;font-size:9.5pt}
.set{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;column-gap:8pt} .set b,.set .an{display:block}
.seq{display:grid;grid-template-columns:6mm 26mm 24mm 1fr;row-gap:2pt;align-items:baseline}
.two{grid-template-columns:6mm minmax(26mm,max-content) 1fr} .two .an{padding-left:3mm}
.tab{display:grid;grid-template-columns:max-content 1fr;column-gap:4mm;row-gap:2pt;align-items:baseline} .tab.drei{grid-template-columns:max-content max-content 1fr}
.list{display:grid;grid-template-columns:1fr 1fr;row-gap:2pt} .list>span::before{content:'';display:inline-block;width:3.5pt;height:3.5pt;border-radius:50%;background:var(--f);margin-right:6pt;vertical-align:middle;position:relative;top:-.6pt}
.no{font:600 11.5pt/1 Newsreader,serif;color:var(--f);font-variant-numeric:lining-nums}
.stair{display:grid;row-gap:2pt} .stair>div{display:flex;align-items:baseline;gap:7pt} .stair .no{width:3mm}
.dir{display:grid;grid-template-columns:1.2fr 1fr;row-gap:2pt} .dir i{font-style:normal;font-weight:600;color:var(--f);margin-right:5pt}
.dir .aus{grid-column:1/-1;margin-top:4pt}
.pair{display:grid;grid-template-columns:1fr 1fr;column-gap:8pt} .ar{color:var(--f);padding:0}
.r:has(.pair) .c{white-space:nowrap;padding:0;letter-spacing:-.01em} .rs:has(.pair){row-gap:9pt;padding:8pt 0;min-height:34mm}
.st{display:inline-block;width:4pt;height:4pt;border-radius:50%;background:#d09a1f;margin-left:4pt;vertical-align:middle;position:relative;top:-.6pt}
'''
FARBEN=['#7a4f97','#1f7f7c','#2f69ad','#b3622b','#5f7d2b','#8a6d1f']; ROSE='#b5445f'
def antwort(r):
    t,a=r.get('t'),r['a']; P=lambda x:(x.split('|')+['',''])[:3]; an=lambda x:f'<span class="an">{x}</span>' if x else ''
    if not t: return f'<div>{a}</div>'
    if t=='set': return '<div class="set">'+''.join(f'<div><b>{P(x)[0]}</b>{an(P(x)[1])}</div>' for x in a)+'</div>'
    if t=='stair': return '<div class="stair">'+''.join(f'<div style="padding-left:{i*5}mm"><span class="no">{i+1}</span><b>{P(x)[0]}</b>{an(P(x)[1])}</div>' for i,x in enumerate(a))+'</div>'
    if t=='seq':
        d=any(P(x)[2] for x in a)
        return f'<div class="seq{"" if d else " two"}">'+''.join(f'<span class="no">{i}</span><b>{P(x)[0]}</b>'+(f'<span class="an">{P(x)[1]}</span><span>{P(x)[2]}</span>' if d else f'<span class="an">{P(x)[1]}</span>') for i,x in enumerate(a,1))+'</div>'
    if t=='tab':
        d=any(P(x)[2] for x in a)
        return f'<div class="tab{" drei" if d else ""}">'+''.join(f'<b>{P(x)[0]}</b>'+(f'<span class="an">{P(x)[1]}</span><span>{P(x)[2]}</span>' if d else f'<span>{P(x)[1]}</span>') for x in a)+'</div>'
    if t=='list': return '<div class="list">'+''.join(f'<span>{x}</span>' for x in a)+'</div>'
    if t=='dir': return '<div class="dir">'+''.join(f'<div class="{"aus" if x[0]=="↓" else ""}"><i>{x[0]}</i>{"<b>" if x[0]=="↓" else ""}{P(x[1:])[0].strip()}{"</b>" if x[0]=="↓" else ""} {an(P(x)[1])}</div>' for x in a)+'</div>'
    if t=='pair': return f'<div class="pair"><span>{a[0]}</span><span>{a[1]}</span></div>'
    sys.exit('Unbekanntes Muster: '+t)

JS="""()=>PDF_S.map(s=>{ const I=n=>typeof n==='string'?n:`soz${s}-k${String(n).padStart(2,'0')}`, K=n=>BASE_SOZ.karten.find(c=>c.id===I(n)), used=new Set(THEO[s].g.flatMap(g=>g[2]).map(I));
  const Q=BASE_SOZ.fragen.filter(q=>q.s==s&&(!q.typ||q.typ==='sc')&&!q.fix&&q.e&&!/klausurrelevant|Literatur/.test(q.q)), st=Q.length/8;
  return {no:s,t:sitName(s),i:THEO[s].i,pauk:paukName(s),aus:pdfName(s),
   offen:BASE_SOZ.karten.filter(c=>c.s==s&&!used.has(c.id)).map(c=>c.id+' '+c.f), fehlt:[...used].filter(n=>!K(n)),
   g:THEO[s].g.map(([t,p,L])=>[t,p,L.map(K).filter(Boolean).map(c=>({f:inl(c.f),erg:/^Ergänzung/.test(c.ctx),b:satzHTML(richText(c.b)),i:infoHTML(c.i)}))]),
   q:[...Array(8)].map((_,i)=>Q[Math.floor(i*st)]).map(q=>({q:inl(q.q),a:inl(q.o[q.a||0]),e:/(^|\\n)\\$ /.test(q.e)?richText(q.e):inl(q.e)})),
   P:PAUK[s].map(([t,R])=>[t,R.map(r=>({...r,c:inl(r.c),a:Array.isArray(r.a)?r.a.map(inl):inl(r.a)}))])}; })"""
def main():
    os.makedirs(OUT,exist_ok=True); lang=[]; soll=set()
    head=open(os.path.join(ROOT,'index.html'),encoding='utf-8').read()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--font-render-hinting=none']); pg=b.new_page()
        pg.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=head) if r.request.url=='https://app.test/' else r.abort())
        pg.goto('https://app.test/'); pg.add_script_tag(content=open(os.path.join(ROOT,'tools','stoff.js'),encoding='utf-8').read())
        Z=pg.evaluate(JS); allp,alla=pg.evaluate('[paukName(0),pdfName(0)]')
        for c in Z:
            if c['fehlt']: sys.exit(f"Sitzung {c['no']}: Karten gibt es nicht: {c['fehlt']}")
            if c['offen']: print('nicht im Text:',c['offen'])
        def pdf(name,css,body,fuss=None):
            f=os.path.join(OUT,name); soll.add(name)
            pg.set_content(f'<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>{name[:-4].replace("_"," ")}</title><style>{SCHRIFT}</style><style>{css}</style></head><body>{body}</body></html>'); pg.evaluate('document.fonts.ready')
            o=dict(path=f,format='A4',prefer_css_page_size=True,print_background=True)
            if fuss: o.update(display_header_footer=True,header_template='<span></span>',footer_template=f'<div style="font:8pt Liberation Sans,Arial,sans-serif;color:#777;width:100%;padding:0 18mm;display:flex;justify-content:space-between"><span>{fuss}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>')
            pg.pdf(**o); raw=open(f,'rb').read(); n=len(re.findall(rb'/Type\s*/Page\b',raw))
            if b'/Type3' in raw: print('Achtung, Type-3-Schrift in',name)
            print('neu:',name,n,'Seiten',len(raw)//1024,'KB'); return n
        nam=lambda x:re.sub(r'\[\[(.+?)\]\]',r'<b>\1</b>',x)
        cue=lambda c:re.sub(r'\[\[(.+?)\]\],?',r'<span class="nm">\1</span>',c).replace('↔','<span class="ar">↔</span>')
        hint=lambda r:f'<div class="an h">{r["h"]}</div>' if r.get('h') else ''
        PC='*{box-sizing:border-box}body{font-family:var(--sans)}'+PCSS+'.blatt+.blatt{break-before:page}'; blatt=[]; aus=[]
        for c in Z:
            x=f'<h1>{c["t"]}</h1><p class="sub">Sozialstruktur (Erlinghagen), Sitzung {c["no"]}</p>'+''.join(f'<section style="--f:{ROSE if t=="Nicht verwechseln" else FARBEN[i%len(FARBEN)]}"><h2>{t}</h2><div class="rs">'+''.join(f'<div class="r"><div class="c">{cue(r["c"])}{hint(r)}</div>{nam(antwort(r))}</div>' for r in R)+'</div></section>' for i,(t,R) in enumerate(c['P']))
            blatt.append(x)
            if pdf(c['pauk'],PC,x)!=1: lang.append(c['pauk'])
            y=f'<div class="kopf"><p>Sozialstruktur · Prof. Erlinghagen · Sitzung {c["no"]}</p><h1>{c["t"]}</h1><p class="ein">{c["i"]}</p></div>'
            y+=''.join(f'<h2>{t}</h2><p class="fluss">{txt}</p>'+''.join(f'<div class="k"><h3>{k["f"]}{"<span class=erg>Ergänzung, nicht wörtlich auf der Folie</span>" if k["erg"] else ""}</h3>{k["b"]}{k["i"]}</div>' for k in K) for t,txt,K in c['g'])
            y+='<h2>So könnte gefragt werden</h2>'+''.join(f'<div class="qa"><p class="q">{q["q"]}</p><p><b>Antwort:</b> {q["a"]}</p><div>{q["e"]}</div></div>' for q in c['q'])
            aus.append(y); pdf(c['aus'],ACSS,y,f'Sozialstruktur · {c["no"]}. {c["t"]}')
        if lang: sys.exit('Muss auf eine Seite passen, Text kürzen: '+', '.join(lang))
        pdf(allp,PC,''.join(f'<div class="blatt">{x}</div>' for x in blatt))
        toc='<div class="sitzung"><div class="kopf"><p>Sozialstruktur · Prof. Erlinghagen · Universität Duisburg-Essen</p><h1>Alle Sitzungen</h1><p>Lernstoff für die Klausur nach den Folien. Als „Ergänzung“ Markiertes ist gedeutet und steht nicht wörtlich auf den Folien.</p></div><ol class="toc">'+''.join(f'<li>{c["no"]}. {c["t"]}</li>' for c in Z)+'</ol></div>'
        pdf(alla,ACSS,toc+''.join(f'<div class="sitzung">{y}</div>' for y in aus),'Sozialstruktur · Alle Sitzungen')
        b.close()
    for f in os.listdir(OUT):
        if f.endswith('.pdf') and f not in soll: os.remove(os.path.join(OUT,f)); print('entfernt:',f)
main()
