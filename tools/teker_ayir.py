# Gövdeye kaynaşmış tekerleri silindirle keser. teker_ayir.py in.glb out.glb '{"z":[on,arka..],"r":0.5,"xi":0.5}'  (egim: önce yere paralel yapar)
import trimesh,numpy as np,sys,json
from trimesh.transformations import translation_matrix as TM,rotation_matrix as RM
A=json.loads(sys.argv[3]);m=trimesh.load(sys.argv[1],force='mesh',process=False);r=A['r'];xi=A['xi'];zs=A['z']
if A.get('duz'):
    V=m.vertices;yb=[V[(np.abs(V[:,2]-z)<.2)&(np.abs(V[:,0])>xi)][:,1].min() for z in(zs[0],zs[-1])];a=np.arctan2(yb[0]-yb[1],zs[0]-zs[-1]);m.apply_transform(RM(a,[1,0,0]));print('eğim',yb,np.degrees(a));m.apply_translation([0,-m.bounds[0][1],0])
V=m.vertices;F=m.faces;c=m.triangles_center;tk=np.zeros(len(F),bool);KU=[];sc=trimesh.Scene()
for i,z in enumerate(zs):
    lo=V[(np.abs(V[:,2]-z)<r*.8)&(np.abs(V[:,0])>xi)];q=lo[lo[:,1]<lo[:,1].min()+.02];z=float((q[:,2].min()+q[:,2].max())/2) if len(q)>5 else z;yc=lo[:,1].min()+r;KU.append((z,yc))
    for s,n in((1,'l'),(-1,'r')):
        fm=(np.hypot(V[F][:,:,2]-z,V[F][:,:,1]-yc).max(1)<r*A.get('pay',1.04))&(np.sign(c[:,0])==s)&(np.abs(V[F][:,:,0]).min(1)>xi)&~tk;tk|=fm
        w=m.submesh([np.where(fm)[0]],append=True);xc=s*(np.abs(w.vertices[:,0]).min()+np.abs(w.vertices[:,0]).max())/2;w.apply_translation([-xc,-yc,-z]);nm='w_'+('f' if i==0 else 'r')+n+('' if i<2 else str(i));sc.add_geometry(w,node_name=nm,geom_name=nm,transform=TM([xc,yc,z]));print(nm,int(fm.sum()),round(xc,2),round(yc,2),round(z,2))
bd=m.submesh([np.where(~tk)[0]],append=True)
if A.get('kuyu'):  # kesilen yere koyu çamurluk içi
    tex=np.asarray(m.visual.material.baseColorTexture.convert('RGB')).astype(int).sum(-1);iy,ix=np.where(tex<tex.min()+25);k=len(iy)//2;duv=[(ix[k]+.5)/tex.shape[1],1-(iy[k]+.5)/tex.shape[0]];PV=[];PF=[];PN=[]
    for z,yc in KU:
        for s in(1,-1):
            n=18;R=r*1.09;b0=len(PV)
            for i in range(n+1):
                a=np.radians(-12+204*i/n);y,zz=yc+np.sin(a)*R,z+np.cos(a)*R;PV+=[[s*(xi-.03),y,zz],[s*A['kuyu'],y,zz]];PN+=[[0,-np.sin(a),-np.cos(a)]]*2
            for i in range(n):
                q=b0+i*2;PF+=[[q,q+1,q+2],[q+1,q+3,q+2],[q,q+2,q+1],[q+1,q+2,q+3]]
            c0=len(PV);PV.append([s*(xi-.03),yc,z]);PN.append([s,0,0])
            for i in range(n):PF+=[[c0,b0+i*2,b0+i*2+2],[c0,b0+i*2+2,b0+i*2]]
    pv=np.array(PV);t=trimesh.Trimesh(np.vstack([bd.vertices,pv]),np.vstack([bd.faces,np.array(PF)+len(bd.vertices)]),vertex_normals=np.vstack([bd.vertex_normals,np.array(PN,float)]),process=False);t.visual=trimesh.visual.TextureVisuals(uv=np.vstack([bd.visual.uv,np.tile(duv,(len(pv),1))]),material=m.visual.material);bd=t
sc.add_geometry(bd,node_name='body',geom_name='body');sc.export(sys.argv[2])
