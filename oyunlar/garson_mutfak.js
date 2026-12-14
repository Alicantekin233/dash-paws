/* Sipariş Var! — Mutfak bonusu ve Serbest mutfak
   Her kazanılan vardiyanın sonunda bir kez açılır. Türü vardiyaya göre değişir:
   1-10 ezber · 11-20 müşteri isteği · 21-35 farkı bul · 36-50 bant mutfağı · 51+ karışık.
   Hazırlanan ürün bir hayvana gider. İyi bonuslar Serbest mutfakta yeni malzeme açar. */
(function(){
const $=id=>document.getElementById(id);
const TARIF=[
  {ad:'Pizza',stil:'pizza',bas:'Hamur hazır! Malzemeleri dilim dilim, saat yönünde koy.',
   m:[['🍅','domates'],['🧀','peynir'],['🍄','mantar'],['🫑','biber'],['🌽','mısır'],['🫒','zeytin'],['🥓','sucuk'],['🧅','soğan'],['🍍','ananas'],['🌿','fesleğen']]},
  {ad:'Hamburger',stil:'yigin',alt:'🍞',ust:'🍔',bas:'Alttan üste doğru katları diz.',
   m:[['🥩','köfte'],['🧀','peynir'],['🥬','marul'],['🍅','domates'],['🧅','soğan'],['🥒','turşu'],['🥓','bacon'],['🍳','yumurta'],['🍄','mantar'],['🥑','avokado']]},
  {ad:'Külah dondurma',stil:'top',bas:'Külahın üstüne topları sırayla koy.',
   m:[['#ff8fab','çilek'],['#7b4a2b','çikolata'],['#fff3c4','vanilya'],['#98e2c6','nane'],['#fff176','limon'],['#9575cd','böğürtlen'],['#ffb74d','portakal'],['#c5e1a5','fıstık'],['#f48fb1','sakız'],['#4fc3f7','mavi şeker']]},
  {ad:'Suşi tabağı',stil:'sira',bas:'Soldan sağa aynı sırayla diz.',
   m:[['🍣','somon'],['🍙','pirinç topu'],['🍤','karides'],['🥒','salatalık'],['🥑','avokado'],['🦀','yengeç'],['🍥','balık kek'],['🥚','yumurta'],['🐙','ahtapot'],['🍘','kraker'],['🐟','balık']]},
  {ad:'Pasta',stil:'pasta',bas:'Önce kat renklerini alttan üste, sonra en üste süsü koy.',
   m:[['#ff8fab','çilek kat'],['#7b4a2b','çikolata kat'],['#fff3c4','vanilya kat'],['#98e2c6','nane kat'],['#ffb74d','portakal kat'],['#9575cd','böğürtlen kat']],
   sus:[['🍓','çilek'],['🍒','kiraz'],['🫐','yaban mersini'],['🕯️','mum'],['🍫','çikolata'],['🌸','şeker çiçek']]},
  {ad:'Uzay içeceği',stil:'bardak',bas:'Bardağa renkleri alttan üste doğru doldur.',
   m:[['#ff5c8a','pembe'],['#ffd23f','sarı'],['#3ec1d3','mavi'],['#7ed957','yeşil'],['#a46bf5','mor'],['#ff8c42','turuncu'],['#ffffff','süt'],['#222244','gece']]}
];
TARIF.forEach(T=>{T.tum=T.sus?T.m.concat(T.sus):T.m;
  T.ac=T.sus?T.m.map((x,i)=>[x,T.sus[i]]).flat().filter(Boolean):T.m;});
const renkMi=e=>e[0]==='#';
const susMu=(T,x)=>!!(T.sus&&T.sus.find(s=>s[0]===x[0]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const karis=a=>OY.shuf(a.slice(),Math.random);
const YER={yigin:'en üste',top:'en üste',bardak:'en üste',sira:'en sona',pizza:'son dilime'};
let B=null;

function adet(n,mod){if(OY.kucuk)return 3;let k=Math.min(3+Math.floor((n-1)/10),7);if(mod==='bant')k=Math.min(k,5)+(n>45?1:0);return k;}
function turSec(n){if(window.__mtur)return window.__mtur;if(n<=10)return 'ezber';if(n<=20)return 'istek';if(n<=35)return 'fark';if(n<=50)return 'bant';return rnd(['ezber','istek','istek','fark','fark','bant','bant']);}
function hayvanSec(){const A=(typeof alb==='function'?alb():{})||{},ac=Object.keys(A).filter(k=>HV.M[k]&&k!=='sef'&&k!=='unlu');
  const hav=ac.length>=4?ac:HV.KOSU.slice(0,10);return rnd(hav.filter(k=>HV.M[k]));}
function ad(id){return (HV.M[id]||{}).ad||'Müşteri';}
function kon(id,ton){try{if(typeof konus==='function')konus(id,4,ton);}catch(e){}}

/* ---------- çizim (bonus ve serbest mutfak ortak) ---------- */
function ciz(T,list,N,o){o=o||{};const s=T.stil;let h='';N=Math.max(N,1);
  const P=(x,i,st,cls,ic)=>`<i class="${cls}${o.bulunan&&o.bulunan.includes(i)?' bul':''}" data-j="${i}" style="${st}">${ic||''}</i>`;
  if(s==='top'){h+='<i class="mkulah2"></i>';const st=Math.min(30,140/N);list.forEach((x,i)=>h+=P(x,i,`background:${x[0]};bottom:${62+i*st}px;z-index:${10+i}`,'mtop-p'));}
  else if(s==='bardak'){h+='<i class="mbd"></i><div class="mkat bd">';const hh=150/N;list.forEach((x,i)=>h+=P(x,i,`background:${x[0]};bottom:${i*hh}px;height:${hh}px`,'mbd-p'));h+='</div>';}
  else if(s==='pasta'){h+='<i class="mps-t"></i>';const L=list.map((x,i)=>[x,i]).filter(([x])=>!susMu(T,x)),S2=list.map((x,i)=>[x,i]).filter(([x])=>susMu(T,x));
    const Lk=Math.max(L.length,o.katN||1,1),hh=110/Lk;L.forEach(([x,i],k)=>h+=P(x,i,`background:${x[0]};bottom:${20+k*hh}px;height:${hh}px`,'mps-p'));
    const ust=20+L.length*hh;S2.forEach(([x,i],k)=>h+=P(x,i,`bottom:${ust-6}px;left:calc(50% + ${(k-(S2.length-1)/2)*38}px)`,'mps-s',x[0]));}
  else if(s==='pizza'){h+='<i class="mpz"></i>';for(let i=0;i<N;i++)h+=`<i class="mpz-c" style="transform:rotate(${i/N*360}deg)"></i>`;
    const yer=i=>{const a=(i/N)*Math.PI*2-Math.PI/2+Math.PI/N;return `left:calc(50% + ${Math.cos(a)*58}px);top:calc(50% + ${Math.sin(a)*58}px)`;};
    list.forEach((x,i)=>h+=P(x,i,yer(i),'mpz-p',x[0]));if(o.sonraki&&list.length<N)h+=`<i class="mpz-ok" style="${yer(list.length)}">?</i>`;}
  else if(s==='yigin'){const st=Math.min(32,215/(N+1));h+=`<i class="myg-p" style="bottom:4px">🍞</i>`;list.forEach((x,i)=>h+=P(x,i,`bottom:${30+i*st}px;z-index:${10+i}`,'myg-p',x[0]));
    if(o.kapak)h+=`<i class="myg-p" style="bottom:${30+list.length*st}px;z-index:40">🍞</i>`;}
  else{h+='<i class="msr-t"></i><div class="msr'+(N>5?' kucuk':'')+'">';list.forEach((x,i)=>h+=P(x,i,'','msr-p',x[0]));h+='</div>';}
  return h;}

/* ---------- bonus ---------- */
window.mutfakBonus=function(n,ri,bitti){
  if(window.__bonusYok)return bitti();
  const T=TARIF[ri%TARIF.length],mod=turSec(n),k=adet(n,mod);let sira;
  if(T.stil==='pasta'){const kat=Math.max(2,k-1);sira=karis(T.m).slice(0,kat).concat([karis(T.sus)[0]]);}
  else{const hv=karis(T.m);sira=[];for(let i=0;i<k;i++)sira.push(hv[i%hv.length]);
    if(k>=5&&Math.random()<0.4){const j=1+Math.floor(Math.random()*(k-1));sira[j]=sira[j-1];}}
  B={T,ri,n,mod,sira,hedef:sira,kon:[],hata:0,bak:OY.kucuk?2:1,bitti,durum:'izle',yiyen:hayvanSec(),bulunan:[]};
  if(mod==='istek')istekHazirla();
  if(mod==='fark')farkHazirla();
  const sec=[];const ekle=x=>{if(!sec.find(s=>s[0]===x[0]))sec.push(x);};B.hedef.forEach(ekle);sira.forEach(ekle);
  karis(T.tum).forEach(x=>{if(sec.length<Math.min(B.hedef.length+3,9))ekle(x);});B.sec=karis(sec);
  ac();goster();};

function istekHazirla(){const T=B.T,s=B.sira;let tip=T.stil==='pasta'?'degis':rnd(['cikar','ekle','degis']);
  const uniq=[...new Set(s.map(x=>x[0]))];if(tip==='cikar'&&uniq.length<3)tip='degis';
  if(tip==='cikar'){const X=rnd(s.filter(x=>uniq.length>1));B.hedef=s.filter(x=>x[0]!==X[0]);B.istek=`${X[1]} olmasın!`;B.istekE=X[0];}
  else if(tip==='ekle'){const Y=rnd(T.m);B.hedef=s.concat([Y]);B.istek=`Bir de ${YER[T.stil]} ${Y[1]}!`;B.istekE=Y[0];}
  else{const j=T.stil==='pasta'?s.length-1:Math.floor(Math.random()*s.length),X=s[j],havuz=(susMu(T,X)?T.sus:T.m).filter(y=>!s.find(z=>z[0]===y[0]));
    const Y=rnd(havuz.length?havuz:T.m.filter(y=>y[0]!==X[0]));B.hedef=s.map(x=>x[0]===X[0]?Y:x);B.istek=`${X[1]} yerine ${Y[1]} olsun!`;B.istekE=Y[0];}}

function farkHazirla(){const s=B.sira,T=B.T,kac=(!OY.kucuk&&(B.n>=28&&B.n<=35||B.n>50)&&s.length>=5)?2:1;
  const yerler=karis(s.map((x,i)=>i)).slice(0,kac),yeni=s.slice();
  yerler.forEach(j=>{const X=s[j],havuz=(susMu(T,X)?T.sus:T.m).filter(y=>y[0]!==X[0]&&!s.find(z=>z[0]===y[0]));yeni[j]=rnd(havuz.length?havuz:(susMu(T,X)?T.sus:T.m).filter(y=>y[0]!==X[0]));});
  B.farkli=yerler;B.yeni=yeni;}

function ac(){let o=$('mutO');if(!o){o=document.createElement('div');o.id='mutO';o.className='mutO';document.body.appendChild(o);}
  const baslik={ezber:'Ezber',istek:'Müşteri isteği',fark:'Farkı bul',bant:'Bant mutfağı'}[B.mod];
  o.hidden=false;o.innerHTML=`<div class="mtop"><b>👨‍🍳 Mutfak bonusu</b><span>${B.T.ad} · ${baslik}</span><button class="gh" id="mutAtla">Atla</button></div>
  <div class="msef"><div class="ms" id="mutSef">${HV.musteri('sef',3)}</div><div class="mb" id="mutBal"></div></div>
  <div class="mort"><div class="mtez"><div id="mutUrun" class="murun st-${B.T.stil}"></div></div>
   <div class="myiy" id="mutYiy"><div class="myb" id="mutYb" hidden></div><div class="myh" id="mutYh">${HV.musteri(B.yiyen,0)}</div><small>${ad(B.yiyen)}</small></div></div>
  <div class="mcan" id="mutCan"></div>
  <div class="mbant" id="mutBant" hidden></div>
  <div class="msec" id="mutSec"></div>
  <div class="malt"><button class="gh" id="mutBak">👀 Bir daha göster</button></div>`;
  $('mutAtla').onclick=()=>kapat(0,true);
  $('mutBak').onclick=()=>{if(B.bak>0&&['diz','fark','bant'].includes(B.durum)){B.bak--;B.yardim=1;bantDur();goster(true);}};
  $('mutUrun').onclick=e=>{const t=e.target.closest('[data-j]');if(t&&B&&B.durum==='fark')farkTik(+t.dataset.j,t);};}

function bal(t){$('mutBal').innerHTML=t;}
function yb(t,ruh){const e=$('mutYb');if(t===null){e.hidden=true;}else{e.hidden=false;e.innerHTML=t;}if(ruh!==undefined)$('mutYh').innerHTML=HV.musteri(B.yiyen,ruh);}
function canCiz(){const top=B.durum==='fark'?B.farkli.length:B.hedef.length,say=B.durum==='fark'?B.bulunan.length:B.kon.length;
  $('mutCan').innerHTML=[0,1,2].map(i=>i<3-B.hata?'🥄':'<span class="bos">🥄</span>').join('')+`<span class="msay">${B.durum==='izle'?'':say+'/'+top}</span>`;
  const b=$('mutBak');b.disabled=!(B.bak>0&&B.durum!=='izle'&&B.durum!=='bitti');b.style.opacity=b.disabled?.4:1;}
function urun(list,N,o){$('mutUrun').innerHTML=ciz(B.T,list,N,Object.assign({katN:B.T.stil==='pasta'?N-1:0},o));}

function goster(tekrar){B.durum='izle';urun(B.sira,B.sira.length,{kapak:1});secCiz(true);$('mutBant').hidden=true;$('mutSec').hidden=false;canCiz();
  if(!tekrar){bal('<b>'+B.T.bas+'</b><br>Bu '+B.T.ad.toLowerCase()+' '+ad(B.yiyen)+' için. İyi bak, birazdan saklayacağım!');yb(null,0);}
  else bal('Bir kez daha bak!');
  const ms=(OY.kucuk?2500:1400)+B.sira.length*(OY.kucuk?900:650);kon('sef',0);
  const t=$('mutUrun');t.style.setProperty('--sure',ms+'ms');t.classList.remove('sayac','hazir');void t.offsetWidth;t.classList.add('sayac');
  clearTimeout(B.tm);B.tm=setTimeout(()=>{if(!B)return;t.classList.remove('sayac');
    if(B.mod==='istek')return istekBasla(tekrar);
    if(B.mod==='fark')return farkBasla(tekrar);
    if(B.mod==='bant')return bantBasla(tekrar);
    dizBasla(tekrar);},ms);}

function dizBasla(tekrar,mesaj){B.durum='diz';urun(B.kon,B.hedef.length,{sonraki:1});secCiz(false);canCiz();
  bal(mesaj||(B.kon.length?'Kaldığın yerden devam et!':'Şimdi sıra sende! Aynı sırayla diz.'));OY.sfx.tik();}

function istekBasla(tekrar){if(!tekrar){yb('“'+B.istek+'”',1);kon(B.yiyen,'');}
  dizBasla(tekrar,tekrar?'Kaldığın yerden devam et! İsteği unutma.':`Dur! ${ad(B.yiyen)} bir şey istiyor. Tarifi onun isteğine göre yap!`);}

function farkBasla(tekrar){B.durum='gecis';urun([],B.sira.length);$('mutSec').hidden=true;canCiz();
  bal(tekrar?'Şimdi tekrar bak, ne değişti?':'Hop! Şef Biber '+(B.farkli.length>1?'iki şeyi':'bir şeyi')+' değiştirdi…');
  setTimeout(()=>{if(!B||B.durum!=='gecis')return;B.durum='fark';urun(B.yeni,B.yeni.length,{kapak:1,bulunan:B.bulunan});canCiz();
    bal('Değişen '+(B.farkli.length>1?'iki şeye':'şeye')+' dokun!');OY.sfx.tik();},900);}

function farkTik(j,el){if(B.bulunan.includes(j))return;
  if(B.farkli.includes(j)){B.bulunan.push(j);OY.sfx.hop();urun(B.yeni,B.yeni.length,{kapak:1,bulunan:B.bulunan});canCiz();
    const X=B.sira[j],Y=B.yeni[j];bal(`Evet! ${X[1]} gitmiş, yerine ${Y[1]} gelmiş.`);
    if(B.bulunan.length===B.farkli.length)bitir();}
  else{yanlis(el,B.sira[B.farkli.find(f=>!B.bulunan.includes(f))]);}}

/* bant mutfağı */
function bantBasla(tekrar){B.durum='bant';$('mutSec').hidden=true;const b=$('mutBant');b.hidden=false;b.innerHTML='<i class="mbt-y"></i>';
  urun(B.kon,B.hedef.length,{sonraki:1});canCiz();bal(tekrar?'Bant yeniden çalışıyor!':'Malzemeler banttan geçiyor. Sıradakini geçerken yakala!');
  const dur=OY.kucuk?6000:Math.max(2600,4300-Math.max(0,B.n-36)*60);B.bDur=dur;B.kacti=0;
  const at=()=>{if(!B||B.durum!=='bant')return;const ger=B.hedef[B.kon.length];if(!ger)return;
    const x=(B.kacti>=2||Math.random()<0.4)?ger:rnd(B.sec);B.kacti=x[0]===ger[0]?0:B.kacti+1;
    const e=document.createElement('button');e.className='mbt';e.style.animationDuration=dur+'ms';
    e.innerHTML=renkMi(x[0])?`<i class="mrn" style="background:${x[0]}"></i>`:x[0];e.dataset.e=x[0];
    e.onclick=()=>bantTik(x,e);e.addEventListener('animationend',()=>e.remove());b.appendChild(e);};
  at();clearInterval(B.bt);B.bt=setInterval(at,dur/3.6);}
function bantDur(){if(B)clearInterval(B.bt);}
function bantTik(x,e){if(!B||B.durum!=='bant'||e.dataset.ok)return;const ger=B.hedef[B.kon.length];
  if(x[0]===ger[0]){e.dataset.ok=1;e.classList.add('alindi');B.kon.push(x);OY.sfx.hop();urun(B.kon,B.hedef.length,{sonraki:1});canCiz();
    if(B.kon.length===B.hedef.length){bantDur();$('mutBant').hidden=true;bitir();}}
  else yanlis(e,ger);}

/* ortak: seçim ızgarası */
function secCiz(kilit){const d=$('mutSec');
  d.innerHTML=B.sec.map((x,i)=>`<button class="msb${kilit?' kil':''}" data-i="${i}">${renkMi(x[0])?`<i class="mrn" style="background:${x[0]}"></i>`:`<span>${x[0]}</span>`}<small>${x[1]}</small></button>`).join('');
  d.querySelectorAll('.msb').forEach(b=>b.onclick=()=>secTik(+b.dataset.i,b));}
function secTik(i,btn){if(!B||B.durum!=='diz')return;const x=B.sec[i],ger=B.hedef[B.kon.length];
  if(x[0]===ger[0]){B.kon.push(x);OY.sfx.hop();urun(B.kon,B.hedef.length,{sonraki:1});canCiz();if(B.kon.length===B.hedef.length)bitir();}
  else yanlis(btn,ger);}

function yanlis(el,ger){B.hata++;OY.sfx.yok();if(el){el.classList.remove('sal');void el.offsetWidth;el.classList.add('sal');}canCiz();
  if(B.hata>=3){B.durum='bitti';bantDur();bal('Olsun! Doğrusu <b>'+(ger?ger[1]:'')+'</b> olacaktı. Bir dahakine!');yb('Olsun, sonra gelirim 🙂',1);setTimeout(()=>kapat(0),2000);}
  else bal('Hımm, o değil! '+(B.hata===2&&B.bak>0?'İstersen bir daha bakabilirsin 👀':'Bir daha düşün.'));}

function bitir(){B.durum='bitti';bantDur();const p=B.hata===0&&!B.yardim?3:B.hata<=1?2:1;B.p=p;
  const son=B.mod==='fark'?B.yeni:B.hedef;
  setTimeout(()=>{if(!B)return;urun(son,son.length,{kapak:1});$('mutUrun').classList.add('hazir');},250);
  bal(p===3?'Mükemmel! Tıpkı tarifteki gibi! 🌟':p===2?'Çok lezzetli oldu!':'Oldu sayılır, afiyet olsun!');OY.sfx.kazan();
  setTimeout(()=>{if(!B)return;const sozler=B.mod==='istek'?['Tam istediğim gibi!','Beni dinlemişsin, teşekkürler!']:['Mmm, nefis! 😋','Ellerine sağlık!','Bir tane daha!'];
    yb(rnd(sozler),3);kon(B.yiyen,'mutlu');$('mutYiy').classList.add('yiyor');
    let ac=null;if(p>=2)ac=malzemeAc(B.ri);if(ac)bal('🔓 Serbest mutfakta yeni malzeme: <b>'+(renkMi(ac[0])?'':ac[0]+' ')+ac[1]+'</b>');},900);
  setTimeout(()=>kapat(p),3000);}

function kapat(p,atla){if(!B){const o=$('mutO');if(o)o.hidden=true;return;}clearTimeout(B.tm);bantDur();const odul=atla?0:[3,10,18,30][p],f=B.bitti;
  if(odul){S.para+=odul;S.mutfak=(S.mutfak|0)+(p===3?1:0);if(p===3&&Math.random()<0.3&&window.elmasKazan)elmasKazan(1);OY.save('garson',S);}
  $('mutO').hidden=true;B=null;f({odul,p,atla});}
window.__mutfak=()=>B;

/* ---------- serbest mutfak ---------- */
function mac(){if(!S.mutAc||typeof S.mutAc!=='object')S.mutAc={};return S.mutAc;}
function acikSay(ri){return OY.hepsi?TARIF[ri].ac.length:Math.min(mac()[ri]||4,TARIF[ri].ac.length);}
function malzemeAc(ri){const A=mac(),T=TARIF[ri],now=A[ri]||4;if(now>=T.ac.length)return null;A[ri]=now+1;OY.save('garson',S);return T.ac[now];}
function restAcik(ri){if(OY.hepsi)return true;return ri<=Math.floor((Math.max(S.open|0,1)-1)/20)||(mac()[ri]|0)>0;}
let F=null;
window.serbestAc=function(ri){if(typeof toastKapat==='function')toastKapat();
  ri=ri!==undefined?ri:(F?F.ri:0);F={ri,list:[],hv:null};let o=$('serO');
  if(!o){o=document.createElement('div');o.id='serO';o.className='mutO';document.body.appendChild(o);}o.hidden=false;
  const T=TARIF[ri],nAc=acikSay(ri),havs=karis(Object.keys((typeof alb==='function'&&alb())||{}).filter(k=>HV.M[k]&&k!=='sef')).concat(HV.KOSU.filter(k=>HV.M[k])).filter((v,i,a)=>a.indexOf(v)===i).slice(0,5);
  o.innerHTML=`<div class="mtop"><button class="gh" id="serX">←</button><b>🧑‍🍳 Serbest mutfak</b><span></span></div>
  <div class="srest">${TARIF.map((t,i)=>`<button class="gh${i===ri?' sec':''}" data-r="${i}" ${restAcik(i)?'':'disabled'}>${restAcik(i)?['🍕','🍔','🍦','🍣','🎂','🚀'][i]:'🔒'}</button>`).join('')}</div>
  <div class="msef"><div class="ms">${HV.musteri('sef',3)}</div><div class="mb" id="serBal">Kendi ${T.ad.toLowerCase()} tarifini yap, sonra bir hayvana ver! Puan yok, sadece eğlence.</div></div>
  <div class="mort"><div class="mtez"><div id="serUrun" class="murun st-${T.stil}"></div></div>
   <div class="myiy" id="serYiy"><div class="myb" id="serYb" hidden></div><div class="myh" id="serYh"></div><small id="serYad"></small></div></div>
  <div class="sarac"><button class="gh" id="serGeri">↩ Geri al</button><button class="gh" id="serSil">🗑 Temizle</button></div>
  <div class="msec">${T.ac.map((x,i)=>i<nAc?`<button class="msb" data-i="${i}">${renkMi(x[0])?`<i class="mrn" style="background:${x[0]}"></i>`:`<span>${x[0]}</span>`}<small>${x[1]}</small></button>`:`<button class="msb kilitli" disabled><span>🔒</span><small>bonusla açılır</small></button>`).join('')}</div>
  <div class="shv"><b>Kime vereyim?</b><div>${havs.map(h=>`<button class="shb" data-h="${h}">${HV.musteri(h,0)}<small>${ad(h)}</small></button>`).join('')}</div></div>`;
  $('serX').onclick=()=>{o.hidden=true;F=null;if(typeof menuGuncel==='function')menuGuncel();};
  o.querySelectorAll('.srest button').forEach(b=>b.onclick=()=>{OY.sfx.tik();serbestAc(+b.dataset.r);});
  o.querySelectorAll('.msec .msb[data-i]').forEach(b=>b.onclick=()=>{if(F.list.length>=9){$('serBal').textContent='Tabak doldu! Artık bir hayvana ver.';OY.sfx.yok();return;}
    F.list.push(T.ac[+b.dataset.i]);OY.sfx.hop();serCiz();});
  $('serGeri').onclick=()=>{F.list.pop();serCiz();};$('serSil').onclick=()=>{F.list=[];serCiz();};
  o.querySelectorAll('.shb').forEach(b=>b.onclick=()=>ver(b.dataset.h));serCiz();};
function serCiz(){const T=TARIF[F.ri],L=F.list;
  const N=T.stil==='pizza'?8:T.stil==='pasta'?Math.max(L.filter(x=>!susMu(T,x)).length,3):Math.max(L.length,5);
  $('serUrun').innerHTML=ciz(T,L,N,{kapak:T.stil==='yigin'&&L.length>0,katN:T.stil==='pasta'?N:0});}
function ver(h){const T=TARIF[F.ri],L=F.list,e=L.map(x=>x[0]),sv=typeof sever==='function'?sever(h):null;let s,ruh=3;
  const say={};e.forEach(x=>say[x]=(say[x]|0)+1);const enCok=Math.max(0,...Object.values(say));
  if(!L.length){s='Ama tabak boş ki! 😅';ruh=1;}
  else if(sv&&e.includes(sv[0])){s='Bayıldım! En sevdiğim '+sv[0]+' var! 💛';}
  else if(T.stil==='pizza'&&e.includes('🍍'))s='Ananaslı pizza mı?! Hmm… sevdim!';
  else if(T.stil==='yigin'&&!e.includes('🥩')&&L.length>=2)s='Köftesiz burger mi? Değişik!';
  else if(L.length>=3&&enCok===L.length)s='Hepsi aynı! Ama güzel olmuş.';
  else if(L.length>=8)s='Vay, dev gibi! Bunu nasıl yiyeceğim?';
  else if(L.length===1)s='Bu kadar mı? Biraz daha koysana!';
  else s=rnd(['Mmm, nefis! 😋','Şef olmuşsun!','Ellerine sağlık!','Bir tane daha yapar mısın?','Çok lezzetli!']);
  F.hv=h;$('serYh').innerHTML=HV.musteri(h,ruh);$('serYad').textContent=ad(h);const yb=$('serYb');yb.hidden=false;yb.textContent=s;
  const y=$('serYiy');y.classList.remove('yiyor');void y.offsetWidth;if(ruh===3)y.classList.add('yiyor');kon(h,ruh===3?'mutlu':'');
  if(ruh===3){OY.sfx.iyi();S.serbest=(S.serbest|0)+1;OY.save('garson',S);setTimeout(()=>{if(F&&F.hv===h){F.list=[];serCiz();}},1600);}}
window.__serbest=()=>F;
})();
