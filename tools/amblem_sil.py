# Üretilen modelde çıkan marka benzeri amblemleri dokudan siler. amblem_sil.py in.glb out.glb '[[yön(1 ön,-1 arka), y oranı, yarı en m, yarı boy m, "b"|"k"], ...]'  b=boya k=koyu
import trimesh,numpy as np,sys,json
from PIL import Image
sc=trimesh.load(sys.argv[1]);L=json.loads(sys.argv[3]);m=sc.geometry['body'];T0=sc.graph.get('body')[0];mat=m.visual.material;T=np.asarray(mat.baseColorTexture.convert('RGB')).astype(np.float32).copy();H,W=T.shape[:2]
V=trimesh.transform_points(m.vertices,T0);h=V[:,1].max();N=m.face_normals;uv=m.visual.uv;px=(uv[:,0]%1)*W;py=(1-uv[:,1]%1)*H;n=0
for yon,yo,hw,hh,tip in L:
    y0=h*yo;Z=V[:,2]*yon;loc=(np.abs(V[:,0])<.35)&(np.abs(V[:,1]-y0)<.2);zmax=Z[loc].max()
    for fi,f in enumerate(m.faces):
        q=V[f]
        if q[:,0].min()>hw or q[:,0].max()<-hw or q[:,1].min()>y0+hh or q[:,1].max()<y0-hh or Z[f].min()<zmax-.6:continue
        X,Y=px[f],py[f];x0,x1,a0,a1=int(X.min())-1,int(X.max())+2,int(Y.min())-1,int(Y.max())+2
        if x1-x0>400 or a1-a0>400:continue
        gx,gy=np.meshgrid(np.arange(max(0,x0),min(W,x1)),np.arange(max(0,a0),min(H,a1)));d=(Y[1]-Y[2])*(X[0]-X[2])+(X[2]-X[1])*(Y[0]-Y[2])
        if abs(d)<1e-6 or gx.size==0:continue
        l0=((Y[1]-Y[2])*(gx+.5-X[2])+(X[2]-X[1])*(gy+.5-Y[2]))/d;l1=((Y[2]-Y[0])*(gx+.5-X[2])+(X[0]-X[2])*(gy+.5-Y[2]))/d;l2=1-l0-l1
        p=l0[...,None]*q[0]+l1[...,None]*q[1]+l2[...,None]*q[2];e=.15;k=(l0>-e)&(l1>-e)&(l2>-e)&((p[...,0]/hw)**2+((p[...,1]-y0)/hh)**2<1)
        T[gy[k],gx[k]]=(28,235,28) if tip=='b' else (24,25,28);n+=int(k.sum())
im=Image.fromarray(T.clip(0,255).astype(np.uint8))
for g in sc.geometry.values():g.visual.material.baseColorTexture=im
sc.export(sys.argv[2]);print(sys.argv[2],n)
