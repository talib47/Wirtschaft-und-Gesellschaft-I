"""Feste TrueType-Schnitte für die PDFs. Nur nötig, wenn Schriftschnitte fehlen (braucht fonttools, brotli, installiertes Inter).
Grund: Aus OTF- und variablen Schriften macht Chromium im PDF Type 3 (Anzeige ungleichmäßig, wirkt unscharf), aus festem TTF echtes TrueType."""
import os, sys
from fontTools.ttLib import TTFont, newTable
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools import subset
H=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(os.path.dirname(H))
INTER=sys.argv[1] if len(sys.argv)>1 else '/usr/share/fonts/opentype/inter'
def ttf(f):
    gs=f.getGlyphSet(); order=f.getGlyphOrder(); G={}
    for n in order:
        p=TTGlyphPen(gs); gs[n].draw(Cu2QuPen(p,f['head'].unitsPerEm/2000,reverse_direction=True)); G[n]=p.glyph()
    f['loca']=newTable('loca'); g=f['glyf']=newTable('glyf'); g.glyphOrder=order; g.glyphs=G
    for n in order: g[n].recalcBounds(g); f['hmtx'][n]=(f['hmtx'][n][0],getattr(g[n],'xMin',0))
    del f['CFF ']
    if 'VORG' in f: del f['VORG']
    m=f['maxp']; m.tableVersion=0x00010000
    for k in 'maxZones maxTwilightPoints maxStorage maxFunctionDefs maxInstructionDefs maxStackElements maxSizeOfInstructions maxPoints maxContours maxCompositePoints maxCompositeContours maxComponentElements maxComponentDepth'.split(): setattr(m,k,0)
    m.maxZones=1; f['post'].formatType=2.0; f['post'].extraNames=[]; f['post'].mapping={}; f.sfntVersion='\0\1\0\0'
def save(f,name):
    o=subset.Options(); o.layout_features=['kern','liga','calt','ccmp','locl','mark','mkmk','lnum','tnum']; o.hinting=False; o.name_IDs=['*']
    s=subset.Subsetter(o); s.populate(unicodes=[*range(0x20,0x180),*range(0x300,0x330),*range(0x370,0x400),*range(0x2000,0x2070),*range(0x2070,0x20D0),0x2122,*range(0x2190,0x21FF),*range(0x2200,0x2300),0x25CB,0x25CF,0x2713,0x2715]); s.subset(f)
    f.save(os.path.join(H,name)); print(name,os.path.getsize(os.path.join(H,name))//1024,'KB')
for n in 'Regular Italic SemiBold SemiBoldItalic Bold BoldItalic'.split():
    f=TTFont(f'{INTER}/Inter-{n}.otf'); ttf(f); save(f,f'Inter-{n}.ttf')
for w in (500,600,700):
    f=instantiateVariableFont(TTFont(os.path.join(ROOT,'fonts/newsreader-latin.woff2')),{'wght':w,'opsz':18}); f.flavor=None
    for r in f['name'].names:
        if r.nameID==6: r.string=f'Newsreader-{w}'
    save(f,f'Newsreader-{w}.ttf')
