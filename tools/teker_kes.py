# Kaynaşmış tekerleri gövdeden keser: python3 -I teker_kes.py in.glb out.glb
import sys,trimesh,numpy as np
src,dst=sys.argv[1:3]
sc=trimesh.load(src,force='scene');m=sc.to_geometry()
V=m.vertices;F=m.faces;W=(V[:,0].max()-V[:,0].min())/2
C=m.visual.to_color().vertex_colors[:,:3].astype(float);dark=C.max(1)<60
sel=(np.abs(V[:,0])>W*0.62)&(V[:,1]<V[:,1].max()*0.3)
out=trimesh.Scene();taken=np.zeros(len(F),bool);info={}
for name,sx,sz in[('w_fl',-1,1),('w_fr',1,1),('w_rl',-1,-1),('w_rr',1,-1)]:
  vs=sel&(np.sign(V[:,0])==sx)&(np.sign(V[:,2])==sz)
  Q=V[vs];z0=Q[Q[:,1]<Q[:,1].min()+0.03][:,2].mean();P=V[vs&dark&(np.abs(V[:,2]-z0)<0.6)&(V[:,1]<1.0)];zc=(P[:,2].min()+P[:,2].max())/2;r=(P[:,2].max()-P[:,2].min())/2;y0=P[:,1].min();r=min(r,(P[np.abs(P[:,2]-zc)<0.1][:,1].max()-y0)/2)
  yc=y0+r
  d=np.hypot(V[:,1]-yc,V[:,2]-zc);inw=(d<r*1.07)&(np.sign(V[:,0])==sx)&(np.abs(V[:,0])>W*0.5)
  fm=inw[F].all(1)&~taken;taken|=fm
  sub=m.submesh([np.where(fm)[0]],append=True);xc=(P[:,0].min()+P[:,0].max())/2;print(name,len(P),zc,yc,r)
  sub.apply_translation([-xc,-yc,-zc]);out.add_geometry(sub,node_name=name,geom_name=name,transform=trimesh.transformations.translation_matrix([xc,yc,zc]))
  info[name]=(round(xc,2),round(yc,2),round(zc,2),round(r,2),int(fm.sum()))
b=m.submesh([np.where(~taken)[0]],append=True);out.add_geometry(b,node_name='body',geom_name='body')
out.export(dst);print(info,'body faces',int((~taken).sum()))
