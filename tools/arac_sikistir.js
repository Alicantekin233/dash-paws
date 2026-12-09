const {NodeIO}=require('@gltf-transform/core');const {ALL_EXTENSIONS}=require('@gltf-transform/extensions');const {dedup,prune,quantize}=require('@gltf-transform/functions');const sharp=require('sharp');
(async()=>{const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);const d=await io.read(process.argv[2]);await d.transform(dedup(),prune());
for(const t of d.getRoot().listTextures()){const j=await sharp(Buffer.from(t.getImage())).jpeg({quality:88}).toBuffer();t.setImage(j).setMimeType('image/jpeg');}
for(const m of d.getRoot().listMaterials())m.setMetallicFactor(0).setRoughnessFactor(0.6);
await io.write(process.argv[3],d);})();
