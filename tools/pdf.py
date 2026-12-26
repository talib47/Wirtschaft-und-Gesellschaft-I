"""Paukzettel Sozialstruktur (PAUK in index.html) als PDF nach pdf/, je Sitzung genau eine A4-Seite.  python3 tools/pdf.py
Aussehen und Muster wie in BiWi II (tools/pdf.py). Braucht Playwright mit Chromium."""
import base64, hashlib, json, os, re, sys
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(ROOT,'pdf')
SCH=os.path.join(ROOT,'tools','schrift')
# Feste TrueType-Schnitte statt System- oder variabler Schrift, sonst entsteht im PDF Type 3 (wirkt unscharf). Siehe tools/schrift/erzeugen.py
face=lambda fam,f,w,st='normal':'@font-face{font-family:"%s";font-weight:%s;font-style:%s;src:url(data:font/ttf;base64,%s)}'%(fam,w,st,base64.b64encode(open(os.path.join(SCH,f+'.ttf'),'rb').read()).decode())
SCHRIFT=''.join([face('Inter PDF','Inter-Regular','100 500'),face('Inter PDF','Inter-Italic','100 500','italic'),face('Inter PDF','Inter-SemiBold',600),face('Inter PDF','Inter-SemiBoldItalic',600,'italic'),
 face('Inter PDF','Inter-Bold','700 900'),face('Inter PDF','Inter-BoldItalic','700 900','italic'),face('Newsreader','Newsreader-500','200 500'),face('Newsreader','Newsreader-600',600),face('Newsreader','Newsreader-700','700 900')])+\
 ':root{--sans:"Inter PDF",sans-serif;--mono:"Inter PDF",sans-serif;--serif:Newsreader,serif}*{font-synthesis:none;font-variant-numeric:normal!important}body{text-rendering:geometricPrecision!important;letter-spacing:0!important}'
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
.list{display:grid;grid-template-columns:1fr 1fr;row-gap:2pt} .list span::before{content:'';display:inline-block;width:3.5pt;height:3.5pt;border-radius:50%;background:var(--f);margin-right:6pt;vertical-align:middle;position:relative;top:-.6pt}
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
def main():
    os.makedirs(OUT,exist_ok=True); lang=[]; soll=set()
    head=open(os.path.join(ROOT,'index.html'),encoding='utf-8').read()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--font-render-hinting=none']); pg=b.new_page()
        pg.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=head) if r.request.url=='https://app.test/' else r.abort())
        pg.goto('https://app.test/')
        Z=pg.evaluate("""()=>Object.keys(PAUK).map(k=>({no:k,t:BASE_SOZ.sitzungen[k],file:paukName(k),g:PAUK[k].map(([t,R])=>[t,R.map(r=>({...r,c:inl(r.c),a:Array.isArray(r.a)?r.a.map(inl):inl(r.a)}))])}))""")
        nam=lambda x:re.sub(r'\[\[(.+?)\]\]',r'<b>\1</b>',x)
        cue=lambda c:re.sub(r'\[\[(.+?)\]\],?',r'<span class="nm">\1</span>',c).replace('↔','<span class="ar">↔</span>')
        hint=lambda r:f'<div class="an h">{r["h"]}</div>' if r.get('h') else ''
        for c in Z:
            body=f'<h1>{re.sub(r" [(][0-9.]+[)]$","",c["t"])}</h1><p class="sub">Sozialstruktur (Erlinghagen), Sitzung {c["no"]}</p>'
            body+=''.join(f'<section style="--f:{ROSE if t=="Nicht verwechseln" else FARBEN[i%len(FARBEN)]}"><h2>{t}</h2><div class="rs">'+''.join(f'<div class="r"><div class="c">{cue(r["c"])}{hint(r)}</div>{nam(antwort(r))}</div>' for r in R)+'</div></section>' for i,(t,R) in enumerate(c['g']))
            pg.set_content(f'<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>{c["t"]}: Paukzettel</title><style>{SCHRIFT}</style><style>*{{box-sizing:border-box}}body{{font-family:var(--sans)}}{PCSS}</style></head><body>{body}</body></html>')
            pg.evaluate('document.fonts.ready'); f=os.path.join(OUT,c['file']); soll.add(c['file']); pg.pdf(path=f,format='A4',prefer_css_page_size=True,print_background=True)
            raw=open(f,'rb').read(); n=len(re.findall(rb'/Type\s*/Page\b',raw))
            if n!=1: lang.append(f"{c['file']}: {n} Seiten")
            if b'/Type3' in raw: print('Achtung, Type-3-Schrift in',c['file'])
            print('neu:',c['file'],len(raw)//1024,'KB')
        b.close()
    if lang: sys.exit('Muss auf eine Seite passen, Text kürzen:\n'+'\n'.join(lang))
main()
