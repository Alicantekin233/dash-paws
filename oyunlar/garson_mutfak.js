/* Sipariş Var! — Mutfak bonusu
   Her kazanılan vardiyanın sonunda bir kez: Şef Biber bir tarif gösterir, sonra saklar.
   Çocuk malzemeleri aynı sırayla dizer. Hata hakkı 3, bir kez "bir daha göster" hakkı var. */
(function(){
const TARIF=[
  {ad:'Pizza',stil:'pizza',bas:'Hamur hazır! Malzemeleri dilim dilim, saat yönünde koy.',
   m:[['🍅','domates'],['🧀','peynir'],['🍄','mantar'],['🫑','biber'],['🌽','mısır'],['🫒','zeytin'],['🥓','sucuk'],['🧅','soğan'],['🍍','ananas'],['🌿','fesleğen']]},
  {ad:'Hamburger',stil:'yigin',alt:'🍞',ust:'🍔',bas:'Alttan üste doğru katları diz.',
   m:[['🥩','köfte'],['🧀','peynir'],['🥬','marul'],['🍅','domates'],['🧅','soğan'],['🥒','turşu'],['🥓','bacon'],['🍳','yumurta'],['🍄','mantar'],['🥑','avokado']]},
  {ad:'Külah dondurma',stil:'top',bas:'Külahın üstüne topları sırayla koy.',
   m:[['#ff8fab','çilek'],['#7b4a2b','çikolata'],['#fff3c4','vanilya'],['#98e2c6','nane'],['#fff176','limon'],['#9575cd','böğürtlen'],['#ffb74d','portakal'],['#c5e1a5','fıstık'],['#f48fb1','sakız'],['#4fc3f7','mavi şeker']]},
  {ad:'Suşi tabağı',stil:'sira',bas:'Soldan sağa aynı sırayla diz.',
   m:[['🍣','somon'],['🍙','pirinç topu'],['🍤','karides'],['🥒','salatalık'],['🥑','avokado'],['🦀','yengeç'],['🍥','balık kek'],['🥚','yumurta'],['🐙','ahtapot'],['🍘','kraker']]},
  {ad:'Pasta',stil:'pasta',bas:'Önce kat renklerini alttan üste, sonra en üste süsü koy.',
   m:[['#ff8fab','çilek kat'],['#7b4a2b','çikolata kat'],['#fff3c4','vanilya kat'],['#98e2c6','nane kat'],['#ffb74d','portakal kat'],['#9575cd','böğürtlen kat']],
   sus:[['🍓','çilek'],['🍒','kiraz'],['🫐','yaban mersini'],['🕯️','mum'],['🍫','çikolata'],['🌸','şeker çiçek']]},
  {ad:'Uzay içeceği',stil:'bardak',bas:'Bardağa renkleri alttan üste doğru doldur.',
   m:[['#ff5c8a','pembe'],['#ffd23f','sarı'],['#3ec1d3','mavi'],['#7ed957','yeşil'],['#a46bf5','mor'],['#ff8c42','turuncu'],['#ffffff','süt'],['#222244','gece']]}
];
const yAd=()=>Math.min(32,215/(B.sira.length+1));
const renkMi=e=>e[0]==='#';
let B=null;

function adet(n){const k=OY.kucuk?3:Math.min(3+Math.floor((n-1)/10),7);return k;}

window.mutfakBonus=function(n,ri,bitti){
  if(window.__bonusYok)return bitti();
  const T=TARIF[ri%TARIF.length],k=adet(n);
  let sira;
  if(T.stil==='pasta'){const kat=Math.max(2,k-1);sira=OY.shuf(T.m.slice(),Math.random).slice(0,kat).concat([OY.shuf(T.sus.slice(),Math.random)[0]]);}
  else{const havuz=OY.shuf(T.m.slice(),Math.random);sira=[];for(let i=0;i<k;i++)sira.push(havuz[i%havuz.length]);
    if(k>=5&&T.m.length>=6){/* zor seviyede bir malzeme tekrar edebilir */const j=1+Math.floor(Math.random()*(k-1));if(Math.random()<0.4)sira[j]=sira[j-1>=0?j-1:0];}}
  /* seçenekler: tarifteki her şey + 2-3 şaşırtmaca */
  const sec=[];const ekle=x=>{if(!sec.find(s=>s[0]===x[0]))sec.push(x);};sira.forEach(ekle);
  const tum=T.stil==='pasta'?T.m.concat(T.sus):T.m;OY.shuf(tum.slice(),Math.random).forEach(x=>{if(sec.length<Math.min(sira.length+3,9))ekle(x);});
  B={T,sira,sec:OY.shuf(sec,Math.random),kon:[],hata:0,bak:1,bitti,n,durum:'izle'};
  ac();goster();};

function ac(){let o=document.getElementById('mutO');
  if(!o){o=document.createElement('div');o.id='mutO';document.body.appendChild(o);}
  o.hidden=false;o.innerHTML=`<div class="mtop"><b>👨‍🍳 Mutfak bonusu</b><span>${B.T.ad}</span><button class="gh" id="mutAtla">Atla</button></div>
  <div class="msef"><div class="ms">${HV.musteri('sef',3)}</div><div class="mb" id="mutBal"></div></div>
  <div class="mtez"><div id="mutUrun" class="murun st-${B.T.stil}"></div></div>
  <div class="mcan" id="mutCan"></div>
  <div class="msec" id="mutSec"></div>
  <div class="malt"><button class="gh" id="mutBak">👀 Bir daha göster</button></div>`;
  document.getElementById('mutAtla').onclick=()=>kapat(0,true);
  document.getElementById('mutBak').onclick=()=>{if(B.bak>0&&B.durum==='diz'){B.bak--;B.yardim=1;goster(true);}};}

function bal(t){document.getElementById('mutBal').innerHTML=t;}
function canCiz(){document.getElementById('mutCan').innerHTML=[0,1,2].map(i=>i<3-B.hata?'🥄':'<span class="bos">🥄</span>').join('')+
  `<span class="msay">${B.kon.length}/${B.sira.length}</span>`;
  const b=document.getElementById('mutBak');b.disabled=!(B.bak>0&&B.durum==='diz');b.style.opacity=b.disabled?.4:1;}

function goster(tekrar){B.durum='izle';urunCiz(B.sira,true);secCiz(true);canCiz();
  bal(tekrar?'Bir kez daha bak!':'<b>'+B.T.bas+'</b><br>İyi bak, birazdan saklayacağım!');
  const ms=(OY.kucuk?2500:1400)+B.sira.length*(OY.kucuk?900:650);
  if(window.konus)try{konus('sef',3,0);}catch(e){}
  const t=document.getElementById('mutUrun');t.style.setProperty('--sure',ms+'ms');t.classList.remove('sayac');void t.offsetWidth;t.classList.add('sayac');
  clearTimeout(B.tm);B.tm=setTimeout(()=>{if(!B)return;B.durum='diz';urunCiz(B.kon,false);secCiz(false);canCiz();
    bal(B.kon.length?'Kaldığın yerden devam et!':'Şimdi sıra sende! Aynı sırayla diz.');OY.sfx.tik();},ms);}

function parca(x,i,top){const e=x[0];
  if(B.T.stil==='top')return `<i class="mtop-p" style="background:${e};bottom:${62+i*Math.min(30,140/B.sira.length)}px;z-index:${10+i}"></i>`;
  if(B.T.stil==='bardak')return `<i class="mbd-p" style="background:${e};bottom:${i*(150/Math.max(B.sira.length,1))}px;height:${150/Math.max(B.sira.length,1)}px"></i>`;
  if(B.T.stil==='pasta'){const kat=B.sira.length-1;if(i<kat)return `<i class="mps-p" style="background:${e};bottom:${20+i*(110/kat)}px;height:${110/kat}px"></i>`;
    return `<i class="mps-s" style="bottom:${20+110}px">${e}</i>`;}
  if(B.T.stil==='pizza'){const a=(i/B.sira.length)*Math.PI*2-Math.PI/2+Math.PI/B.sira.length,r=58;
    return `<i class="mpz-p" style="left:calc(50% + ${Math.cos(a)*r}px);top:calc(50% + ${Math.sin(a)*r}px)">${e}</i>`;}
  if(B.T.stil==='yigin')return `<i class="myg-p" style="bottom:${30+i*yAd()}px;z-index:${10+i}">${e}</i>`;
  return `<i class="msr-p">${e}</i>`;}

function urunCiz(list,tam){const u=document.getElementById('mutUrun');let h='';const s=B.T.stil;
  if(s==='top')h+='<i class="mkulah">🍦</i><i class="mkulah2"></i>';
  if(s==='bardak')h+='<i class="mbd"></i>';
  if(s==='pasta')h+='<i class="mps-t"></i>';
  if(s==='pizza'){h+='<i class="mpz"></i>';const N=B.sira.length;for(let i=0;i<N;i++){const a=(i/N)*360;h+=`<i class="mpz-c" style="transform:rotate(${a}deg)"></i>`;}
    if(!tam){const a=(list.length/N)*Math.PI*2-Math.PI/2+Math.PI/N;if(list.length<N)h+=`<i class="mpz-ok" style="left:calc(50% + ${Math.cos(a)*58}px);top:calc(50% + ${Math.sin(a)*58}px)">?</i>`;}}
  if(s==='yigin')h+=`<i class="myg-p" style="bottom:4px">${B.T.alt}</i>`;
  if(s==='sira')h+='<i class="msr-t"></i>';
  h+='<div class="'+(s==='sira'?'msr'+(B.sira.length>5?' kucuk':''):'mkat')+'">'+list.map((x,i)=>parca(x,i)).join('')+'</div>';
  if(s==='yigin'&&tam)h+=`<i class="myg-p" style="bottom:${30+list.length*yAd()}px">🍞</i>`;
  if(s==='bardak'&&!tam)h+=`<i class="mbd-c" style="height:150px"></i>`;
  u.innerHTML=h;}

function secCiz(kilit){const d=document.getElementById('mutSec');
  d.innerHTML=B.sec.map((x,i)=>`<button class="msb${kilit?' kil':''}" data-i="${i}">${renkMi(x[0])?`<i class="mrn" style="background:${x[0]}"></i>`:`<span>${x[0]}</span>`}<small>${x[1]}</small></button>`).join('');
  d.querySelectorAll('.msb').forEach(b=>b.onclick=()=>sec(+b.dataset.i,b));}

function sec(i,btn){if(!B||B.durum!=='diz')return;const x=B.sec[i],beklenen=B.sira[B.kon.length];
  if(x[0]===beklenen[0]){B.kon.push(x);OY.sfx.hop();urunCiz(B.kon,false);canCiz();
    if(B.kon.length===B.sira.length){B.durum='bitti';const p=B.hata===0&&!B.yardim?3:B.hata<=1?2:1;
      setTimeout(()=>{if(B){urunCiz(B.sira,true);document.getElementById('mutUrun').classList.add('hazir');}},250);
      bal(p===3?'Mükemmel! Tıpkı tarifteki gibi! 🌟':p===2?'Çok lezzetli oldu!':'Oldu sayılır, afiyet olsun!');OY.sfx.kazan();
      setTimeout(()=>kapat(p),1700);}}
  else{B.hata++;OY.sfx.yok();btn.classList.remove('sal');void btn.offsetWidth;btn.classList.add('sal');canCiz();
    const ad=beklenen[1];
    if(B.hata>=3){B.durum='bitti';bal('Olsun! Sıradaki <b>'+ad+'</b> olacaktı. Bir dahakine!');setTimeout(()=>kapat(0),1900);}
    else bal('Hımm, o değil! '+(B.hata===2&&B.bak>0?'İstersen bir daha bakabilirsin 👀':'Bir daha düşün.'));}}

function kapat(p,atla){if(!B)return;clearTimeout(B.tm);const odul=atla?0:[3,10,18,30][p],f=B.bitti;
  if(odul){S.para+=odul;S.mutfak=(S.mutfak|0)+(p===3?1:0);OY.save('garson',S);}
  document.getElementById('mutO').hidden=true;B=null;
  f({odul,p,atla});}
window.__mutfak=()=>B;
})();
