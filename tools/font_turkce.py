# Yazı tiplerinde eksik Türkçe harfleri (Ş ş İ Ğ ğ) aynı kalınlıkta üretir. Yazı tipleri SIL OFL lisanslıdır; değişen dosyanın iç adı farklıdır.
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
K='assets/fonts/'
def cont(gs,n):
    p=DecomposingRecordingPen(gs);gs[n].draw(p);o=[];c=[]
    for op in p.value:
        c.append(op)
        if op[0] in('closePath','endPath'):o.append(c);c=[]
    return o
def sinir(gs,cs):
    b=BoundsPen(gs)
    for c in cs:
        for op,a in c:getattr(b,op)(*a)
    return b.bounds
def yap(f):
    t=TTFont(K+f);cm=t.getBestCmap();gs=t.getGlyphSet();g=t['glyf'];hm=t['hmtx'];yeni={}
    def ekle(ch,base,ek,dx,dy):
        pen=TTGlyphPen(None)
        for cs,x,y in((cont(gs,cm[ord(base)]),0,0),(ek,dx,dy)):
            tp=TransformPen(pen,(1,0,0,1,x,y))
            for c in cs:
                for op,a in c:getattr(tp,op)(*a)
        ad='uni%04X'%ord(ch);yeni[ad]=(pen.glyph(),hm[cm[ord(base)]]);return ad
    # sedil: Ç ile C arasındaki fark
    def sb(n):return sinir(gs,cont(gs,n))
    out={}
    Cb=sb(cm[ord('c')]);ced=None
    if 0xB8 in cm:ced=cont(gs,cm[0xB8])
    nokta=max(cont(gs,cm[ord('i')]),key=lambda c:sinir(gs,[c])[1]);nb=sinir(gs,[nokta]);kal=nb[3]-nb[1]
    cb=sinir(gs,ced)
    for ch,b in(('Ş','S'),('ş','s')):
        B=sb(cm[ord(b)]);cedc=sb(cm[ord('Ç' if ch=='Ş' else 'ç')]);out[ch]=ekle(ch,b,ced,(B[0]+B[2])/2-(cb[0]+cb[2])/2,cedc[1]-cb[1])
    I=sb(cm[ord('I')]);out['İ']=ekle('İ','I',[nokta],(I[0]+I[2])/2-(nb[0]+nb[2])/2,I[3]+kal*0.28-nb[1])
    def breve(w,h,k):
        y=h;return [[('moveTo',((-w/2,y),)),('qCurveTo',((-w/2,0),(0,0))),('qCurveTo',((w/2,0),(w/2,y))),('lineTo',((w/2-k,y),)),('qCurveTo',((w/2-k,k*0.95),(0,k*0.95))),('qCurveTo',((-w/2+k,k*0.95),(-w/2+k,y))),('closePath',())]]
    for ch,b in(('Ğ','G'),('ğ','g')):
        B=sb(cm[ord(b)]);w=(B[2]-B[0])*(0.56 if ch=='Ğ' else 0.66);k=min(kal*0.62,w*0.3);out[ch]=ekle(ch,b,breve(w,k*1.75,k),(B[0]+B[2])/2,B[3]+kal*0.25)
    for ad,(gl,m) in yeni.items():
        g[ad]=gl;gl.recalcBounds(g);hm[ad]=(m[0],gl.xMin)
    t.setGlyphOrder(t.getGlyphOrder() if all(a in t.getGlyphOrder() for a in yeni) else t.getGlyphOrder()+[a for a in yeni if a not in t.getGlyphOrder()])
    for tb in t['cmap'].tables:
        if tb.isUnicode():
            for ch,a in out.items():tb.cmap[ord(ch)]=a
    for n in t['name'].names:
        if n.nameID in(1,3,4,6,16):n.string=('DP'+str(n.toUnicode())[:3]+'TR').replace(' ','')
    for tag in('GSUB','GPOS','GDEF','hdmx','LTSH','VDMX'):
        if tag in t and tag!='GPOS':del t[tag]
    t['maxp'].numGlyphs=len(t.getGlyphOrder());t['hhea'].ascent=t['hhea'].ascent
    t.flavor='woff2';t.save(K+f);print(f,'tamam')
for f in sys.argv[1:]:yap(f)
