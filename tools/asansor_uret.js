// Asansör Partisi bölümlerini üretir ve çözer: node tools/asansor_uret.js  → oyunlar/asansor_bolum.js
const AK=require('../oyunlar/asansor_kural.js'),fs=require('fs'),path=require('path');
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function par(n){ // [kat, tür, asansör]
  if(n<=5)return[3,2,4];if(n<=15)return[4,3,3];if(n<=30)return[5,4,3];if(n<=50)return[5,5,2];if(n<=75)return[6,5,3];return[6,6,3];}
const key=s=>s.fl.map(f=>f.join('')).join('|')+'/'+s.el.join('')+'/'+s.pos;
function h(s){let v=s.el.length*0.6;const own={};for(const f of s.fl){if(!f.length)continue;let r=1;while(r<f.length&&f[r]===f[0])r++;v+=f.length-r;const t=f[0];if(own[t]!==undefined){v+=Math.min(own[t],r);own[t]=Math.max(own[t],r);}else own[t]=r;}return v;}
function coz(s0,E,W){ // demet araması: en az seferli çözümü arar
  let beam=[];const seen=new Map();const add=(s,arr)=>{const k=key(s),o=seen.get(k);if(o!==undefined&&o<=s.trips)return;seen.set(k,s.trips);arr.push(s);};
  add(AK.kopya(s0),beam);for(let b=1;b<=Math.min(E,s0.fl[0].length);b++){const s=AK.kopya(s0);for(let i=0;i<b;i++)AK.bin(s);add(s,beam);}
  let best=null;
  for(let d=0;d<90&&beam.length;d++){const next=[];
    for(const s of beam){if(AK.bitti(s)){if(!best||s.trips<best)best=s.trips;continue;}if(best&&s.trips+1>=best)continue;
      for(let f=0;f<s.fl.length;f++){if(f===s.pos)continue;const g=AK.kopya(s);AK.git(g,f);
        if(AK.bitti(g)){add(g,next);continue;}
        let u=AK.kopya(g);while(AK.inebilir(u)){AK.in(u);add(AK.kopya(u),next);}
        u=AK.kopya(g);if(!AK.katTamam(u.fl[f]))while(AK.binebilir(u,E)){AK.bin(u);add(AK.kopya(u),next);}}}
    next.sort((a,b)=>(a.trips+1.6*h(a))-(b.trips+1.6*h(b)));beam=next.slice(0,W);
    for(const s of beam)if(AK.bitti(s)&&(!best||s.trips<best))best=s.trips;}
  return best;}
function uret(n){const[F,T,E]=par(n),z=n%10===0?2:n%5===0?1:0,c=[];
  for(let t=0;t<400&&c.length<(n<=30?30:14);t++){const r=rng(n*9973+t*7919+1),all=[];for(let k=0;k<T;k++)for(let i=0;i<4;i++)all.push(k);
    for(let i=all.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[all[i],all[j]]=[all[j],all[i]];}
    const fl=Array.from({length:F},()=>[]);
    if(T<F){const bos=Math.floor(r()*F);let f=0;for(const k of all){while(f===bos||fl[f].length>=4)f=(f+1)%F;fl[f].push(k);}} // bir kat boş başlar
    else for(let f=0;f<F;f++)fl[f]=all.slice(f*4,f*4+4);
    if(fl.some(AK.katTamam))continue;
    const kap=T<F?4:5,p=coz({fl,el:[],pos:0,trips:0,kap},E,n<=30?400:200);if(!p)continue;c.push({f:fl.map(f=>f.join('')),e:E,k:kap,p});}
  if(!c.length)throw new Error('bölüm üretilemedi '+n);
  c.sort((a,b)=>a.p-b.p); // zorluk: sefer sayısına göre sırala, bölümün yerine göre seç
  const q=n<=3?0:z===2?0.97:z===1?0.82:((n-1)%10===0||(n-1)%5===0)?0.1:0.25+0.3*(((n-1)%5)/4);
  return c[Math.min(c.length-1,Math.floor(q*c.length))];}
const N=100,out=[];for(let n=1;n<=N;n++){const lv=uret(n);out.push(lv);process.stdout.write(n+':'+lv.p+' ');}
fs.writeFileSync(path.join(__dirname,'../oyunlar/asansor_bolum.js'),'// Otomatik üretildi: tools/asansor_uret.js. f=katlar (alttan üste; her yazının sonu kapı tarafı), e=asansör kapasitesi, p=hedef sefer.\nconst ASANSOR_BOLUM='+JSON.stringify(out)+';\n');
console.log('\n'+N+' bölüm yazıldı');
