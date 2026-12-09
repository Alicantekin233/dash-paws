// trafik için hafif sürüm: gövde + tekerler tek ağ, sadeleştirilmiş, 512 doku
const {NodeIO}=require('@gltf-transform/core');const {ALL_EXTENSIONS}=require('@gltf-transform/extensions');const {dedup,prune,flatten,join,weld,simplify}=require('@gltf-transform/functions');const {MeshoptSimplifier}=require('meshoptimizer');const sharp=require('sharp');
(async()=>{const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);const d=await io.read(process.argv[2]);const ratio=+process.argv[4]||0.3;
await d.transform(dedup(),flatten(),join(),weld(),simplify({simplifier:MeshoptSimplifier,ratio,error:0.004}),prune());
for(const t of d.getRoot().listTextures()){const j=await sharp(Buffer.from(t.getImage())).resize(512,512).jpeg({quality:86}).toBuffer();t.setImage(j).setMimeType('image/jpeg');}
for(const m of d.getRoot().listMaterials())m.setMetallicFactor(0).setRoughnessFactor(0.6);
let n=0;for(const m of d.getRoot().listMeshes())for(const p of m.listPrimitives())n+=p.getIndices().getCount()/3;console.log(process.argv[3],'meshes',d.getRoot().listMeshes().length,'tris',n);
await io.write(process.argv[3],d);})();
