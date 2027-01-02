# Tripo dronunu oyuna hazırlar: ön (+x) -> +Z, zemin y=0, en geniş yatay ölçü L metre.
# Kullanım: dron_hazirla.py giriş.glb çıkış.glb L
import trimesh,numpy as np,sys
src,dst,L=sys.argv[1],sys.argv[2],float(sys.argv[3])
m=trimesh.load(src,force='mesh',process=False);V=m.vertices.copy();b=m.bounds;ext=b[1]-b[0]
R=np.array([[0,0,-1],[0,1,0],[1,0,0]],float);ctr=(b[0]+b[1])/2;ctr[1]=b[0][1];s=L/max(ext[0],ext[2])
P=((V-ctr)@R.T)*s;N=m.vertex_normals@R.T
g=trimesh.Trimesh(P,m.faces,vertex_normals=N,process=False);g.visual=trimesh.visual.TextureVisuals(uv=m.visual.uv,material=m.visual.material)
sc=trimesh.Scene();sc.add_geometry(g,node_name='body',geom_name='body');sc.export(dst);print(dst,'yükseklik',round(float(P[:,1].max()),2),'en',round(float(np.ptp(P[:,0])),2),'boy',round(float(np.ptp(P[:,2])),2))
