# Tripo helikopterini oyuna hazırlar: ön +Z, zemin y=0, boy L, tepedeki kısa pervane parçaları kesilir.
# Çıktı: gövde + 'mast' ve 'tail' boş düğümleri (pervanelerin oturacağı yer).
import trimesh,numpy as np,sys,json
src,dst,L=sys.argv[1],sys.argv[2],float(sys.argv[3])
m=trimesh.load(src,force='mesh',process=False);V=m.vertices.copy();F=m.faces;uv=m.visual.uv
ext=m.bounds[1]-m.bounds[0];la=0 if ext[0]>ext[2] else 2;H=ext[1]
tex=np.asarray(m.visual.material.baseColorTexture.convert('RGB'))/255.0
u_=np.clip((uv[:,0]%1)*tex.shape[1],0,tex.shape[1]-1).astype(int);v_=np.clip((1-uv[:,1]%1)*tex.shape[0],0,tex.shape[0]-1).astype(int);c=tex[v_,u_]
blue=(c[:,2]>0.5)&(c[:,2]>c[:,0]*1.6)&(c[:,2]>c[:,1]*1.3)
x=V[:,la];mid=(x.min()+x.max())/2;front=1 if blue[x>mid].sum()>blue[x<mid].sum() else -1
print('blue +',int(blue[x>mid].sum()),'blue -',int(blue[x<mid].sum()),'front',front)
R=np.array([[0,0,-front],[0,1,0],[front,0,0]],float) if la==0 else np.diag([front,1,front]).astype(float)
ctr=(m.bounds[0]+m.bounds[1])/2;ctr[1]=m.bounds[0][1];s=L/ext[la]
P=((V-ctr)@R.T)*s;N=m.vertex_normals@R.T;Hs=H*s
# pervane göbeği: gövdenin ön yarısı ile kuyruk arasında, en yüksek gri bölge. Önce kuyruk dikmesini dışarıda tut (z < -0.25L).
cen=P[F].mean(1);top=cen[:,1]>Hs*0.70;body=cen[:,2]>-0.22*L
hub_cand=P[(P[:,1]>Hs*0.72)&(P[:,2]>-0.22*L)]
hx,hz=np.median(hub_cand[:,0]),np.median(hub_cand[:,2])
# göbek yarıçapı dışında kalan yüksek, ince parçalar = pervane kanadı
rr=np.hypot(cen[:,0]-hx,cen[:,2]-hz);
gray=np.abs(c[F].mean(1).max(1)-c[F].mean(1).min(1))<0.12
blade=top&body&(rr>0.045*L)&gray
print('blade faces',int(blade.sum()),'hub',round(float(hx),2),round(float(hz),2))
keep=~blade
hubtop=float(P[F[keep]][...,1][(rr[keep]<0.05*L)&top[keep]].max()) if ((rr[keep]<0.05*L)&top[keep]).any() else Hs
# kuyruk dikmesi: en arkadaki yüksek bölge
tailv=P[(P[:,2]<P[:,2].min()+0.06*L)];ty=float((tailv[:,1].min()+tailv[:,1].max())/2);tz=float(P[:,2].min()+0.03*L);tx=float(tailv[:,0].max())
vi,inv=np.unique(F[keep],return_inverse=True)
g=trimesh.Trimesh(P[vi],inv.reshape(-1,3),vertex_normals=N[vi],process=False);g.visual=trimesh.visual.TextureVisuals(uv=uv[vi],material=m.visual.material)
sc=trimesh.Scene();sc.add_geometry(g,node_name='body',geom_name='body')
info={'mast':[float(hx),hubtop,float(hz)],'tail':[tx+0.05,ty,tz],'L':L,'H':float(Hs)}
sc.metadata['extras']=info;print(json.dumps(info))
sc.export(dst)
json.dump(info,open(dst+'.json','w'))
