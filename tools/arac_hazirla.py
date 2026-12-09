# Tripo aracını oyuna hazırlar: gövde + ayrı tekerlekler, ön +Z, zemin y=0, gerçek boy.
# Kullanım: arac_hazirla.py giriş.glb çıkış.glb UZUNLUK EN_FAZLA_YÜKSEKLİK [flip] [whole] [rot=açı] [ax=0|2] [fs=1|-1]
# Gövdeye yapışık çıkan tekerler, karşı taraftaki (ya da aynı taraftaki) ayrı tekerin kopyasıyla değiştirilir;
# yapışık tekerin yüzleri gövdeden kesilir.
import trimesh,numpy as np,sys,json
src,dst,L=sys.argv[1],sys.argv[2],float(sys.argv[3]);HM=float(sys.argv[4]) if len(sys.argv)>4 else 9;flip='flip' in sys.argv[5:];whole='whole' in sys.argv[5:]  # whole: tekerleri ayırma (trafik için)
m=trimesh.load(src,force='mesh',process=False)
opt={a.split('=')[0]:a.split('=')[1] for a in sys.argv[5:] if '=' in a}  # rot=derece (y ekseni), ax=0|2 uzun eksen, fs=1|-1 ön yönü
if 'rot' in opt:m.apply_transform(trimesh.transformations.rotation_matrix(np.radians(float(opt['rot'])),[0,1,0]))
V=m.vertices.copy();F=m.faces;uv=m.visual.uv
w=trimesh.Trimesh(V,F,process=False);w.merge_vertices(merge_tex=True,merge_norm=True)
assert len(w.faces)==len(F)
lab=trimesh.graph.connected_component_labels(w.face_adjacency,node_count=len(F))
ext=m.bounds[1]-m.bounds[0];long_ax=0 if ext[0]>ext[2] else 2;
if 'ax' in opt:long_ax=int(opt['ax'])
lat_ax=2-long_ax;H=ext[1]
comps=[]
for l in np.unique(lab):
    fm=lab==l;vi=np.unique(F[fm]);b=np.array([V[vi].min(0),V[vi].max(0)]);comps.append((l,fm,b,fm.sum()))
comps.sort(key=lambda c:-c[3])
wheels=[]
for l,fm,b,n in comps[1:]:
    e=b[1]-b[0]
    round_=abs(e[long_ax]-e[1])<0.25*max(e[long_ax],e[1]);low=b[0][1]<0.03*H+m.bounds[0][1];side=abs((b[0][lat_ax]+b[1][lat_ax])/2)>0.2*ext[lat_ax]
    if round_ and low and side and e[1]>0.2*H and n>150:wheels.append(fm)
if whole:wheels=[]
print('components',len(comps),'separate wheels',len(wheels))
tex=np.asarray(m.visual.material.baseColorTexture.convert('RGB'))/255.0
u_=np.clip((uv[:,0]%1)*tex.shape[1],0,tex.shape[1]-1).astype(int);v_=np.clip((1-uv[:,1]%1)*tex.shape[0],0,tex.shape[0]-1).astype(int);c=tex[v_,u_]
red=(c[:,0]>0.6)&(c[:,1]<0.35)&(c[:,2]<0.35)
x=V[:,long_ax];mid=(x.min()+x.max())/2
rp,rn=red[x>mid+0.3*ext[long_ax]].sum(),red[x<mid-0.3*ext[long_ax]].sum()
top=V[:,1]>m.bounds[0][1]+0.8*H;rc=(x[top].mean()-mid)/ext[long_ax]
# arka stoplar kırmızıdır; belirsizse tavan arkaya yakındır
front=(1 if rn>rp else -1) if abs(rn-rp)>40 else ((-1 if rc>0 else 1) if abs(rc)>0.02 else 1)
if 'fs' in opt:front=int(opt['fs'])
if flip:front=-front
print('red +',rp,'red -',rn,'roof shift',round(float(rc),3),'front sign',front,'long axis',long_ax)
s=min(L/ext[long_ax],HM/H);L=s*ext[long_ax]
R=np.array([[0,0,-front],[0,1,0],[front,0,0]],float) if long_ax==0 else np.diag([front,1,front]).astype(float)
assert np.isclose(np.linalg.det(R),1)
ctr=(m.bounds[0]+m.bounds[1])/2;ctr[1]=m.bounds[0][1]
P=((V-ctr)@R.T)*s;N=m.vertex_normals@R.T;Ht=H*s
# ayrı tekerler: [P, N, uv, faces(local)]
def take(fm):
    vi,inv=np.unique(F[fm],return_inverse=True);return [P[vi].copy(),N[vi].copy(),uv[vi].copy(),inv.reshape(-1,3)]
W=[]
wm=np.zeros(len(F),bool)
for fm in wheels:
    g=take(fm);o=(g[0].min(0)+g[0].max(0))/2;r=(g[0][:,1].max()-g[0][:,1].min())/2;W.append({'g':g,'o':o,'r':r,'wd':g[0][:,0].max()-g[0][:,0].min()});wm|=fm
# eksik tekerleri bul: gövdenin yere değen köşe kümeleri
if 0<len(W)<4:
    bv=np.unique(F[~wm]);lowv=bv[P[bv,1]<0.05*Ht]
    for sg in(-1,1):
        zs=np.sort(P[lowv][np.sign(P[lowv,0])==sg][:,2])
        if len(zs)<8:continue
        cuts=np.where(np.diff(zs)>0.08*L)[0];groups=np.split(zs,cuts+1)
        for gz in groups:
            if len(gz)<8:continue
            zc=(gz.min()+gz.max())/2
            if any(np.sign(q['o'][0])==sg and abs(q['o'][2]-zc)<0.14*L for q in W):continue
            mir=[q for q in W if np.sign(q['o'][0])==-sg and abs(q['o'][2]-zc)<0.14*L]
            same=[q for q in W if np.sign(q['o'][0])==sg]
            if mir:
                d=mir[0];p=d['g'][0].copy();n=d['g'][1].copy();p[:,0]*=-1;n[:,0]*=-1;p[:,2]+=zc-d['o'][2];f=d['g'][3][:,::-1].copy();how='mirror'
            elif same:
                d=same[0];p=d['g'][0].copy();n=d['g'][1].copy();p[:,2]+=zc-d['o'][2];f=d['g'][3].copy();how='copy'
            else:continue
            o=np.array([sg*abs(d['o'][0]),d['o'][1],zc]);r=d['r']
            cen=P[F].mean(1);cut=(~wm)&(np.sign(cen[:,0])==sg)&(np.abs(cen[:,0])>abs(o[0])-d['wd']/2-0.03)&(np.hypot(cen[:,2]-zc,cen[:,1]-o[1])<r*1.06)
            print('fused wheel at side',sg,'z',round(float(zc),2),'->',how,'cut faces',int(cut.sum()))
            wm|=cut;W.append({'g':[p,n,d['g'][2].copy(),f],'o':o,'r':r,'wd':d['wd'],'syn':1})
print('wheels total',len(W))
sc=trimesh.Scene();info={'L':round(L,3),'wheels':[]}
def add(g,name,origin=None):
    p=g[0].copy()
    if origin is not None:p-=origin
    t=trimesh.Trimesh(p,g[3],vertex_normals=g[1],process=False);t.visual=trimesh.visual.TextureVisuals(uv=g[2],material=m.visual.material)
    T=np.eye(4)
    if origin is not None:T[:3,3]=origin
    sc.add_geometry(t,node_name=name,geom_name=name,transform=T)
used={}
for q in W:
    nm='w_'+('f' if q['o'][2]>0 else 'r')+('l' if q['o'][0]>0 else 'r')
    if nm in used:nm+=str(len(used))
    used[nm]=1;add(q['g'],nm,q['o']);info['wheels'].append([nm,[round(float(t),3) for t in q['o']],round(float(q['r']),3)])
add(take(~wm),'body')
info['bbox']=np.array([P.min(0),P.max(0)]).round(3).tolist();print(json.dumps(info))
sc.export(dst)
