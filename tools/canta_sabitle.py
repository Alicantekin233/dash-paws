"""Kuryelerin sırt çantasını tek parça yapar: çanta noktalarının tümü Spine1 kemiğine bağlanır (bükülmez).
   Kullanım: python3 tools/canta_sabitle.py   (maskeler: assets/models/m_*.png, 6 = çanta)"""
import json,struct,os
import numpy as np
from PIL import Image
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','models')
XB=dict(aras=-.035,elif_=-.1,mini=-.13,can=-.045)
CT={5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5126:'<f4'};NC={'VEC2':2,'VEC3':3,'VEC4':4,'SCALAR':1}
def yap(pre,n):
    f=f'{D}/{pre}_{n}.glb';d=bytearray(open(f,'rb').read());L=struct.unpack('<I',d[12:16])[0];j=json.loads(d[20:20+L]);B=20+L+8;A=j['meshes'][0]['primitives'][0]['attributes']
    def bak(k):
        a=j['accessors'][A[k]];v=j['bufferViews'][a['bufferView']];t=np.dtype(CT[a['componentType']]);c=NC[a['type']]
        return np.ndarray((a['count'],c),t,d,B+v.get('byteOffset',0)+a.get('byteOffset',0),(v.get('byteStride') or t.itemsize*c,t.itemsize)),a
    p,pa=bak('POSITION');P=p.astype(float)
    if pa.get('normalized'):P=P/32767/2;P[:,1]+=.5
    u,ua=bak('TEXCOORD_0');U=u.astype(float)/(65535 if ua.get('normalized') else 1)
    M=np.rint(np.array(Image.open(f'{D}/m_{n}.png'))/32).astype(int);N=len(M);X=np.clip((U*N).astype(int),2,N-3)
    l=M[X[:,1],X[:,0]];v6=np.zeros(len(l),bool)
    for a in(-1,0,1):
        for b in(-1,0,1):v6|=M[X[:,1]+a,X[:,0]+b]==6
    q=P[l==6];q=q[(q[:,1]>.2)&(q[:,1]<.7)];y0,y1=np.percentile(q[:,1],[1,99]);zm=np.percentile(abs(q[:,2]),98)+.012;xb=XB['elif_' if n=='elif' else n]
    R=(P[:,1]>y0-.03)&(P[:,1]<y1+.03)&(abs(P[:,2])<zm)
    S=(v6&(P[:,0]<xb+.05)&(P[:,1]>.2)&(P[:,1]<.72))|(R&(P[:,0]<xb)&np.isin(l,(0,3,6)))
    J=[j['nodes'][i].get('name','').split(':')[-1] for i in j['skins'][0]['joints']];jo,_=bak('JOINTS_0');we,_=bak('WEIGHTS_0')
    w=np.bincount(jo[S].ravel(),we[S].ravel()/255,minlength=len(J));print(pre,n,S.sum(),len(S),'y %.2f-%.2f z %.2f'%(y0,y1,zm),{J[i]:round(w[i]/S.sum(),2) for i in np.argsort(-w)[:7] if w[i]>0})
    jo[S]=[J.index('Spine1'),0,0,0];we[S]=[255,0,0,0];open(f,'wb').write(d)
for n in('aras','elif','mini','can'):
    for pre in'kn':yap(pre,n)
