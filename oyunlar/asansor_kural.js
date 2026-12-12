/* Asansör Partisi kuralları. Tarayıcı ve bölüm üretici (node) aynı dosyayı kullanır.
   Durum: {fl:[[tür,...],...] (dizinin sonu = kapıya en yakın), el:[...] (sonu = en son binen), pos, trips}. Kat sırası s.kap kişiliktir (4 ya da 5); bir tür 4 kişidir. */
const AK={
  t(x){return typeof x==='number'?x:x.t;},
  binebilir(s,E){return s.el.length<E&&s.fl[s.pos].length>0;},
  bin(s){s.el.push(s.fl[s.pos].pop());},
  inebilir(s){return s.el.length>0&&s.fl[s.pos].length<s.kap;},
  in(s){s.fl[s.pos].push(s.el.pop());},
  git(s,f){if(f===s.pos)return false;s.pos=f;s.trips++;return true;},
  katTamam(f){return f.length===4&&f.every(x=>AK.t(x)===AK.t(f[0]));},
  bitti(s){return s.el.length===0&&s.fl.every(f=>!f.length||AK.katTamam(f));},
  kopya(s){return{fl:s.fl.map(f=>f.slice()),el:s.el.slice(),pos:s.pos,trips:s.trips,kap:s.kap};},
  coz(lv){return{fl:lv.f.map(k=>k.split('').map(Number)),el:[],pos:0,trips:0,kap:lv.k||4};}
};
if(typeof module!=='undefined')module.exports=AK;
