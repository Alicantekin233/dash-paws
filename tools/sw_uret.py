# Çevrimdışı önbellek listesini (sw.js) üretir. Her yayından önce çalıştır: python3 tools/sw_uret.py
import hashlib,os,json
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
files=['index.html','manifest.webmanifest','bilgi.js','gizlilik.html','lisanslar.html','destek.html']
for d in['lib','assets','oyunlar']:
  for r,_,fs in os.walk(d):files+=[os.path.join(r,f).replace(os.sep,'/') for f in sorted(fs)]
h=hashlib.sha1()
for f in files:h.update(f.encode());h.update(open(f,'rb').read())
v=h.hexdigest()[:10]
open('sw.js','w').write(f"""// Otomatik üretildi: tools/sw_uret.py. Elle düzenleme.
const SURUM='dp-{v}';
const DOSYALAR={json.dumps(['./']+files,ensure_ascii=False)};
self.addEventListener('install',e=>{{self.skipWaiting();e.waitUntil(caches.open(SURUM).then(c=>c.addAll(DOSYALAR.map(f=>new Request(f,{{cache:'no-cache'}})))));}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SURUM).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));}});
self.addEventListener('fetch',e=>{{
  if(e.request.method!=='GET')return;
  let req=e.request;if(req.mode==='navigate'){{let rel=new URL(req.url).pathname.slice(new URL(self.registration.scope).pathname.length);if(rel===''||rel.endsWith('/'))rel+='index.html';req=rel;}}
  e.respondWith(caches.open(SURUM).then(c=>c.match(req,{{ignoreSearch:true}})).then(r=>r||fetch(e.request)));
}});
""")
print(v,len(files),'dosya')
