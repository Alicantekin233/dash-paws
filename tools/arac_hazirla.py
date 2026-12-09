# Tripo aracını oyuna hazırlar: gövde + ayrı tekerlekler, ön +Z, zemin y=0, gerçek boy
import trimesh,numpy as np,sys,json
src,dst,L=sys.argv[1],sys.argv[2],float(sys.argv[3]);HM=float(sys.argv[4]) if len(sys.argv)>4 else 9;flip=len(sys.argv)>5 and sys.argv[5]=='flip'
m=trimesh.load(src,force='mesh',process=False)
V=m.vertices.copy();F=m.faces
# bağlantı: konuma göre kaynaklanmış kopya üzerinde
w=trimesh.Trimesh(V,F,process=False);w.merge_vertices(merge_tex=True,merge_norm=True)
assert len(w.faces)==len(F)
lab=trimesh.graph.connected_component_labels(w.face_adjacency,node_count=len(F))
ext=m.bounds[1]-m.bounds[0];long_ax=0 if ext[0]>ext[2] else 2;lat_ax=2-long_ax
comps=[]
for l in np.unique(lab):
    fm=lab==l;vi=np.unique(F[fm]);b=np.array([V[vi].min(0),V[vi].max(0)]);comps.append((l,fm,b,fm.sum()))
comps.sort(key=lambda c:-c[3]);H=ext[1]
wheels=[]
for l,fm,b,n in comps[1:]:
    e=b[1]-b[0]
    round_=abs(e[long_ax]-e[1])<0.25*max(e[long_ax],e[1]);low=b[0][1]<0.03*H+m.bounds[0][1];side=abs((b[0][lat_ax]+b[1][lat_ax])/2)>0.2*ext[lat_ax]
    if round_ and low and side and e[1]>0.2*H and n>150:wheels.append((l,fm,b))
print('components',len(comps),'wheels',len(wheels))
tex=np.asarray(m.visual.material.baseColorTexture.convert('RGB'))/255.0;uv=m.visual.uv
def col(vi):
    u=np.clip((uv[vi,0]%1)*tex.shape[1],0,tex.shape[1]-1).astype(int);v=np.clip((1-uv[vi,1]%1)*tex.shape[0],0,tex.shape[0]-1).astype(int);return tex[v,u]
# ön taraf: arka stoplar kırmızı
c=col(np.arange(len(V)));red=(c[:,0]>0.6)&(c[:,1]<0.35)&(c[:,2]<0.35)
x=V[:,long_ax];mid=(x.min()+x.max())/2
rp,rn=red[x>mid+0.3*ext[long_ax]].sum(),red[x<mid-0.3*ext[long_ax]].sum()
top=V[:,1]>m.bounds[0][1]+0.8*H;rc=(x[top].mean()-mid)/ext[long_ax]
front=(-1 if rc>0 else 1) if abs(rc)>0.02 else (1 if rn>rp else -1)  # tavan arkaya yakındır
print('roof shift',round(float(rc),3))
if flip:front=-front
print('red +',rp,'red -',rn,'front sign',front,'long axis',long_ax)
# dönüşüm: uzun eksen -> Z, ön -> +Z, merkez, zemin 0, ölçek
s=min(L/ext[long_ax],HM/ext[1]);L=s*ext[long_ax]
R=np.eye(3)
if long_ax==0: R=np.array([[0,0,-front],[0,1,0],[front,0,0]],float)  # x->z
else: R=np.diag([front,1,front]).astype(float)
ctr=(m.bounds[0]+m.bounds[1])/2;ctr[1]=m.bounds[0][1]
P=((V-ctr)@R.T)*s
assert np.isclose(np.linalg.det(R),1)
N=m.vertex_normals@R.T
sc=trimesh.Scene();info={'L':round(L,3),'wheels':[]}
def sub(fm,name,origin=None):
    vi,inv=np.unique(F[fm],return_inverse=True);p=P[vi].copy()
    if origin is not None:p-=origin
    g=trimesh.Trimesh(p,inv.reshape(-1,3),vertex_normals=N[vi],process=False)
    g.visual=trimesh.visual.TextureVisuals(uv=uv[vi],material=m.visual.material)
    T=np.eye(4)
    if origin is not None:T[:3,3]=origin
    sc.add_geometry(g,node_name=name,geom_name=name,transform=T)
wm=np.zeros(len(F),bool)
for i,(l,fm,b) in enumerate(wheels):
    vi=np.unique(F[fm]);p=P[vi];o=(p.min(0)+p.max(0))/2;r=(p[:,1].max()-p[:,1].min())/2
    nm='w_'+('f' if o[2]>0 else 'r')+('l' if o[0]>0 else 'r');sub(fm,nm,o);wm|=fm;info['wheels'].append([nm,[round(float(t),3) for t in o],round(float(r),3)])
sub(~wm,'body')
bb=np.array([P.min(0),P.max(0)]);info['bbox']=bb.round(3).tolist();print(json.dumps(info))
sc.export(dst)
