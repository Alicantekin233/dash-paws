# Tripo modelinin dokusunu oyuna uyarlar: kırmızı gövde -> yeşil anahtar (oyunda her renge boyanır),
# stop lambaları doğrudan yüzeye boyanır. Kullanım: boya_isle.py giriş.glb çıkış.glb ayar.json
# ayar: {"mavi":1 (mavi gövdeyi de boya say), "kirkal":1 (kırmızı şerit kalsın), "ax":"x|z", "fs":1|-1, "stop":[[xmin,xmax,ymin,ymax,köşe]] (yarı genişlik / yükseklik oranı), "beyaz":[z0,z1,y0,y1] (yandaki beyaz lekeyi boyaya çevir)}
import trimesh,numpy as np,sys,json
from PIL import Image
src,dst,A=sys.argv[1],sys.argv[2],json.loads(sys.argv[3] if len(sys.argv)>3 else '{}')
m=trimesh.load(src,force='mesh',process=False);mat=m.visual.material;img=mat.baseColorTexture.convert('RGB');T=np.asarray(img).astype(np.float32)/255;H,W=T.shape[:2]
r,g,b=T[...,0],T[...,1],T[...,2];O=T.copy();ss=lambda a,b_,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b_-a),0,1))
rk=ss(*A.get('es',[.3,.55]),(r-np.maximum(g,b))/np.maximum(r,.02))*ss(.1,.22,r)
if 'es' in A:rk=rk*(1-ss(.05,.12,(g-b)/np.maximum(r,.02)))  # ahşap güverte boyanmasın
# parlaklık: en parlak kırmızı ~1 kabul; yeşil kanala taşınır, kalan kanallar düşük kalır
def yesil(k,v):
    G=np.stack([v*.12,v,v*.12],-1);O[:]=O*(1-k[...,None])+G*k[...,None]
if not A.get('kirkal'):yesil(rk,np.clip(r*1.02,0,1))
if A.get('mavi'):
    bk=ss(.25,.45,(b-np.maximum(r,g))/np.maximum(b,.02))*ss(.12,.2,b)*(1-rk);med=np.percentile(b[bk>.9],70) if (bk>.9).sum() else .5;yesil(bk,np.clip(b/med*.85,0,1))
if A.get('stop') or A.get('beyaz'):
    V=m.vertices.copy();ext=m.extents;la=0 if A.get('ax',"x")=='x' else 2;lat=2-la;fs=A.get('fs',1)
    c=(m.bounds[0]+m.bounds[1])/2;P=np.stack([(V[:,lat]-c[lat])/(ext[lat]/2),(V[:,1]-m.bounds[0][1])/ext[1],(V[:,la]-c[la])*fs/(ext[la]/2)],-1);N=m.face_normals[:,la]*fs
    uv=m.visual.uv;px=(uv[:,0]%1)*W;py=(1-uv[:,1]%1)*H;D=np.zeros((H,W));B=np.zeros((H,W))
    for fi,f in enumerate(m.faces):
        q=P[f]
        dostop=A.get('stop') and q[:,2].max()<-.55 and N[fi]<-.38
        dob=A.get('beyaz') and np.abs(q[:,0]).min()>.45
        if not(dostop or dob):continue
        X,Y=px[f],py[f];x0,x1,y0,y1=int(X.min())-1,int(X.max())+2,int(Y.min())-1,int(Y.max())+2
        if x1-x0>300 or y1-y0>300:continue
        gx,gy=np.meshgrid(np.arange(max(0,x0),min(W,x1)),np.arange(max(0,y0),min(H,y1)));d=(Y[1]-Y[2])*(X[0]-X[2])+(X[2]-X[1])*(Y[0]-Y[2])
        if abs(d)<1e-6:continue
        l0=((Y[1]-Y[2])*(gx+.5-X[2])+(X[2]-X[1])*(gy+.5-Y[2]))/d;l1=((Y[2]-Y[0])*(gx+.5-X[2])+(X[0]-X[2])*(gy+.5-Y[2]))/d;l2=1-l0-l1;e=.12;ins=(l0>-e)&(l1>-e)&(l2>-e)
        p=l0[...,None]*q[0]+l1[...,None]*q[1]+l2[...,None]*q[2]
        if dostop:
            for x_0,x_1,y_0,y_1,ro in A['stop']:
                hx,hy=(x_1-x_0)/2,(y_1-y_0)/2;asp=ext[lat]/2/ext[1];dx=np.abs(np.abs(p[...,0])-(x_0+hx))*asp-(hx*asp-ro);dy=np.abs(p[...,1]-(y_0+hy))-(hy-ro)
                sd=np.hypot(np.maximum(dx,0),np.maximum(dy,0))+np.minimum(np.maximum(dx,dy),0)-ro;k=np.clip(.5-sd/.012,0,1)*ins;s=(slice(gy[0,0],gy[-1,0]+1),slice(gx[0,0],gx[0,-1]+1));D[s]=np.maximum(D[s],k)
        if dob:
            z0,z1,yy0,yy1=A['beyaz'];k=(p[...,2]>z0)&(p[...,2]<z1)&(p[...,1]>yy0)&(p[...,1]<yy1)&ins;s=(slice(gy[0,0],gy[-1,0]+1),slice(gx[0,0],gx[0,-1]+1));B[s]=np.maximum(B[s],k)
    if B.any():
        sat=(T.max(-1)-T.min(-1))/np.maximum(T.max(-1),.02);k=B*ss(*A.get('be',[.3,.45]),T.max(-1))*(1-ss(.35,.6,sat));yesil(k,np.full((H,W),.86))
    O[:]=O*(1-D[...,None])+np.array([.92,.05,.06])*D[...,None]
mat.baseColorTexture=Image.fromarray((np.clip(O,0,1)*255).astype(np.uint8));sc=trimesh.Scene();sc.add_geometry(m,node_name='body',geom_name='body');sc.export(dst);print(dst,'boya %.2f'%rk.mean(),'ext',m.extents.round(2))
