// Hedef sefer sayılarını sıkılaştırır: oyundaki ipucu aramasını iki genişlikte çalıştırır, daha kısa çözüm bulursa p'yi düşürür.
const AK=require('../oyunlar/asansor_kural.js'),fs=require('fs'),path=require('path'),F=path.join(__dirname,'../oyunlar/asansor_bolum.js');
const src=fs.readFileSync(F,'utf8'),L=JSON.parse(src.slice(src.indexOf('=[')+1,src.lastIndexOf(']')+1));
const key=s=>s.fl.map(f=>f.join('')).join('|')+'/'+s.el.join('')+'/'+s.pos,
  hh=s=>{let v=s.el.length*0.6;const own={};for(const f of s.fl){if(!f.length)continue;let r=1;while(r<f.length&&f[r]===f[0])r++;v+=f.length-r;const t=f[0];if(own[t]!==undefined){v+=Math.min(own[t],r);own[t]=Math.max(own[t],r);}else own[t]=r;}return v;};
function bul(s0,E,W){const t0=AK.kopya(s0);t0.trips=0;const seen=new Map();let beam=[],best=null;const add=(s,arr,fa)=>{const k=key(s),o=seen.get(k);if(o!==undefined&&o<=s.trips)return;seen.set(k,s.trips);s.fa=fa;arr.push(s);};
  add(t0,beam,null);let u=AK.kopya(t0);while(AK.inebilir(u)){AK.in(u);add(AK.kopya(u),beam,{a:'in'});}
  u=AK.kopya(t0);if(!AK.katTamam(u.fl[u.pos]))while(AK.binebilir(u,E)){AK.bin(u);add(AK.kopya(u),beam,{a:'bin'});}
  for(let d=0;d<70&&beam.length;d++){const next=[];
    for(const s of beam){if(AK.bitti(s)){if(!best||s.trips<best.trips)best=s;continue;}if(best&&s.trips+1>=best.trips)continue;
      for(let f=0;f<s.fl.length;f++){if(f===s.pos)continue;const g=AK.kopya(s);AK.git(g,f);const fa=s.fa||{a:'git',f};
        if(AK.bitti(g)){add(g,next,fa);continue;}
        let v=AK.kopya(g);while(AK.inebilir(v)){AK.in(v);add(AK.kopya(v),next,fa);}
        v=AK.kopya(g);if(!AK.katTamam(v.fl[f]))while(AK.binebilir(v,E)){AK.bin(v);add(AK.kopya(v),next,fa);}}}
    next.sort((a,b)=>(a.trips+1.6*hh(a))-(b.trips+1.6*hh(b)));beam=next.slice(0,W);for(const s of beam)if(AK.bitti(s)&&(!best||s.trips<best.trips))best=s;}
  return best&&best.trips;}
let deg=0;L.forEach((lv,i)=>{for(const W of[120,300]){const t=bul(AK.coz(lv),lv.e,W);if(t&&t<lv.p){lv.p=t;deg++;}}process.stdout.write((i+1)+':'+lv.p+' ');});
fs.writeFileSync(F,src.slice(0,src.indexOf('=[')+1)+JSON.stringify(L)+';\n');console.log('\n'+deg+' kez hedef düştü');
