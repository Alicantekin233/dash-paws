/* Dash & Paws: Mixamo animasyonlarını farklı iskeletlere aktarır.
   Her kemiğin dünya-uzayı dönüşü kaynak klipten alınır; dinlenme pozları farklıysa
   (T-poz / A-poz) kemik yönleri önce hizalanır. Kalçanın yalnızca yüksekliği taşınır. */
function retargetClip(srcScene,clip,tgtScene,srcName,fps){
  fps=fps||30;const Q=THREE.Quaternion,V=THREE.Vector3;
  const src=THREE.SkeletonUtils.clone(srcScene);src.position.set(0,0,0);src.quaternion.identity();src.scale.set(1,1,1);src.updateMatrixWorld(true);
  const tgtBones=[];tgtScene.updateMatrixWorld(true);tgtScene.traverse(o=>{if(o.isBone)tgtBones.push(o);});
  const rootInv=new THREE.Matrix4().copy(tgtScene.matrixWorld).invert(),I=new THREE.Matrix4(),_m=new THREE.Matrix4(),_p=new V(),_s=new V();
  const wq=(o,inv)=>{_m.multiplyMatrices(inv,o.matrixWorld);const q=new Q();_m.decompose(_p,q,_s);return q;};
  const wp=(o,inv)=>new V().setFromMatrixPosition(o.matrixWorld).applyMatrix4(inv);
  const srcBy={};src.traverse(o=>{srcBy[o.name]=o;});
  const map=tgtBones.map(b=>srcBy[srcName(b.name)]||null);
  const sRestInv=map.map(s=>s?wq(s,I).invert():null);
  const tRest=tgtBones.map((b,i)=>{const q=wq(b,rootInv);const s=map[i];if(!s)return q;
    const c=b.children.find((x,k)=>x.isBone&&srcBy[srcName(x.name)]);if(!c)return q;const sc=srcBy[srcName(c.name)];
    const dt=wp(c,rootInv).sub(wp(b,rootInv)),ds=wp(sc,I).sub(wp(s,I));if(dt.lengthSq()<1e-10||ds.lengthSq()<1e-10)return q;
    return new Q().setFromUnitVectors(dt.normalize(),ds.normalize()).multiply(q);});
  const tRestL=tgtBones.map(b=>b.quaternion.clone());
  let hipT=-1;tgtBones.forEach((b,i)=>{if(hipT<0&&map[i]&&/Hips$/.test(b.name))hipT=i;});
  const sHip=hipT>=0?map[hipT]:null,sHipY=sHip?wp(sHip,I).y:1;
  const mixer=new THREE.AnimationMixer(src);mixer.clipAction(clip).play();
  const n=Math.max(2,Math.round(clip.duration*fps)+1),times=new Float32Array(n),vals=tgtBones.map(()=>new Float32Array(n*4)),hipV=new Float32Array(n*3);
  const tW=tgtBones.map(()=>new Q()),idx=new Map(tgtBones.map((b,i)=>[b,i]));
  for(let k=0;k<n;k++){const t=Math.min(clip.duration,k/fps);times[k]=t;mixer.setTime(t);src.updateMatrixWorld(true);
    tgtBones.forEach((b,i)=>{const pi=idx.get(b.parent);const pW=pi!==undefined?tW[pi]:wq(b.parent,rootInv);
      const w=map[i]?wq(map[i],I).multiply(sRestInv[i]).multiply(tRest[i]):pW.clone().multiply(tRestL[i]);
      tW[i]=w;pW.clone().invert().multiply(w).toArray(vals[i],k*4);});
    if(sHip){const b=tgtBones[hipT];hipV[k*3]=b.position.x;hipV[k*3+2]=b.position.z;hipV[k*3+1]=b.position.y*(wp(sHip,I).y/sHipY);}}
  const tracks=tgtBones.map((b,i)=>new THREE.QuaternionKeyframeTrack(b.name+'.quaternion',times,vals[i]));
  if(sHip)tracks.push(new THREE.VectorKeyframeTrack(tgtBones[hipT].name+'.position',times,hipV));
  return new THREE.AnimationClip(clip.name,clip.duration,tracks);
}
