/* Sipariş Var! — elmas, güçlendiriciler (çanta), restoranı büyütme, mağaza
   🪙 jeton oynayarak kazanılır. 💎 elmas oyunda az kazanılır, mağazada (ebeveyn onayıyla) alınır.
   Can/enerji beklemesi ve şans kutusu yok. Şimdilik mağaza TEST modunda: ödeme alınmaz. */
(function(){
const $=id=>document.getElementById(id);
const GUC={
  zil:{e:'🔔',ad:'Hatırlatma zili',d:'Seçili masanın siparişini cezasız tekrar gösterir.',j:40,el:2},
  cay:{e:'🍵',ad:'Sabır çayı',d:'Bekleyen bütün müşterilerin sabrı yarı yarıya dolar.',j:60,el:3},
  kopek:{e:'🐕',ad:'Yardımcı köpek',d:'Tepsindeki bir tabağı doğru masaya kendisi götürür.',j:80,el:4},
  sef:{e:'👨‍🍳',ad:'Şefin ipucu',d:'Mutfakta Şef Biber eksik tabağı jetonsuz gösterir.',j:30,el:1},
  devam:{e:'❤️',ad:'Devam et',d:'Restoran kapanınca kaldığın yerden sürdürürsün.',j:300,el:5}};
const BUYU=[
  {ad:'Küçük büfe',e:'🏪',d:'Her şey buradan başladı!',f:0},
  {ad:'Yeni tezgâh',e:'🧁',d:'Bahşişler %10 artar.',f:150,bah:0.10},
  {ad:'Bekleme bankı',e:'🪑',d:'Müşteriler %15 daha sabırlı.',f:300,sab:0.15},
  {ad:'Büyük mutfak',e:'🍳',d:'Garson %10 daha hızlı.',f:500,hiz:0.10},
  {ad:'Teras',e:'🌳',d:'Bahşişler %15 daha artar.',f:800,bah:0.15},
  {ad:'İkinci kat',e:'🏢',d:'Günün vardiyası 2 elmas verir.',f:1200,gun:1},
  {ad:'Altın tabela',e:'🌟',d:'Ünlü misafirler daha sık gelir, bahşiş %25 daha artar.',f:1800,bah:0.25,unlu:1}];
const PAKET=[[20,'29,99 TL'],[60,'79,99 TL'],[150,'179,99 TL']];

function hazirla(){if(typeof S==='undefined')return;if(typeof S.elmas!=='number')S.elmas=3;
  if(!S.guc||typeof S.guc!=='object'){S.guc={zil:2,cay:2,kopek:1,sef:2,devam:1};OY.save('garson',S);}
  if(typeof S.buyu!=='number')S.buyu=0;}
window.buyuK=function(){hazirla();const k={bah:1,sab:1,hiz:1,gun:0,unlu:0};for(let i=1;i<=Math.min(S.buyu|0,BUYU.length-1);i++){const b=BUYU[i];
  if(b.bah)k.bah+=b.bah;if(b.sab)k.sab+=b.sab;if(b.hiz)k.hiz+=b.hiz;if(b.gun)k.gun=1;if(b.unlu)k.unlu=1;}return k;};
window.elmasKazan=function(n,neden){hazirla();S.elmas+=n;OY.save('garson',S);elmasGuncel();return '💎 +'+n+' elmas'+(neden?' · '+neden:'');};
function elmasGuncel(){hazirla();document.querySelectorAll('.elmasS').forEach(e=>e.textContent=S.elmas);}
window.elmasGuncel=elmasGuncel;

/* ---------- çanta (oyun içi) ---------- */
function cantaAc(){if(!G||G.bekle){return;}hazirla();let c=$('canta');if(!c){c=document.createElement('div');c.id='canta';document.body.appendChild(c);}
  if(!c.hidden&&c.dataset.ac){c.hidden=true;c.dataset.ac='';return;}c.dataset.ac=1;c.hidden=false;
  c.innerHTML='<b>🎒 Çantan</b>'+['zil','cay','kopek','sef'].map(k=>{const g=GUC[k],n=S.guc[k]|0;
    return `<button class="cb" data-k="${k}" ${n?'':'disabled'}><span>${g.e}</span><i>${n}</i><small>${g.ad}</small></button>`;}).join('')+
    '<button class="cb cbm" data-k="magaza"><span>🛒</span><small>Daha fazla</small></button>';
  c.querySelectorAll('.cb').forEach(b=>b.onclick=()=>{const k=b.dataset.k;c.hidden=true;c.dataset.ac='';if(k==='magaza')return magazaAc('guc',true);kullan(k);});}
function harca(k){S.guc[k]--;OY.save('garson',S);}
function kullan(k){if(!G)return;
  if(k==='zil'){const m=G.masa[G.sel];if(!m||m.son||!m.sor){OY.toast('🔔 Önce siparişini aldığın bir masaya dokun');return;}
    harca(k);goster(m,m.need.slice(),1800);ucan(G.sel,'🔔');OY.sfx.ding();return;}
  if(k==='cay'){if(!G.a.sabir){OY.toast('🍵 Bu vardiyada müşteriler zaten sabırlı');return;}const bek=G.masa.filter(m=>!m.son);if(!bek.length)return;
    harca(k);bek.forEach(m=>{m.sb=Math.min(m.sbM,m.sb+m.sbM*0.5);m.ev=evre(m);ucan(G.masa.indexOf(m),'🍵');});OY.sfx.iyi();ciz();return;}
  if(k==='kopek'){if(G.faz!=='servis'||!G.tepsi.length){OY.toast('🐕 Köpek, tepside tabak varken yardım eder');return;}
    let i=-1,t=-1;G.masa.some((m,mi)=>{if(m.son||m.kedi)return false;const kk=G.tepsi.findIndex(d=>m.need.includes(d));if(kk>=0){i=mi;t=kk;return true;}return false;});
    if(i<0){OY.toast('🐕 Tepsideki tabakların hiçbiri bekleyen bir masaya ait değil');return;}
    harca(k);const s0=G.sel,v0=G.vardi;G.sel=i;G.vardi=true;ucan(i,'🐕 Hav!');servis(t);if(G){G.vardi=v0;if(G.sel===i)G.sel=s0;ciz();}return;}
  if(k==='sef'){OY.toast('👨‍🍳 Mutfakta Şef Biber’e dokununca jetonsuz ipucu verir');}}
window.cantaAc=cantaAc;
window.sefBedava=function(){hazirla();if((S.guc.sef|0)>0){harca('sef');return true;}return false;};

/* kaybedince devam */
window.devamBtn=function(){hazirla();if(!G||G.devamK)return [];
  const n=S.guc.devam|0;if(n)return [['❤️ Devam et (çantada '+n+')',()=>devamEt('canta')]];
  return [['❤️ Devam et · 5 💎',()=>devamEt('elmas')]];};
function devamEt(ne){if(!G)return;
  if(ne==='canta')harca('devam');else{if(S.elmas<5){$('dlg').hidden=true;return magazaAc('elmas',false,()=>{if(G)bak();});}S.elmas-=5;OY.save('garson',S);}
  $('dlg').hidden=true;G.devamK=1;G.rp=3;G.bekle=false;G.masa.forEach(m=>{if(!m.son){m.sb=m.sbM;m.ev=0;}});clearInterval(G.tm);G.tm=setInterval(tik,250);
  OY.toast('❤️ Restoran yeniden açıldı! Puan 3’ten devam',1800);OY.sfx.iyi();ciz();}

/* ---------- restoranı büyüt (Restoranım ekranında) ---------- */
window.buyuCiz=function(){hazirla();const yer=$('rBuyu');if(!yer)return;const s=S.buyu|0,son=s>=BUYU.length-1,nx=BUYU[s+1];
  yer.innerHTML=`<div class="byb"><b>🏗️ Restoranını büyüt</b><span>${BUYU[s].e} ${BUYU[s].ad}</span></div>
   <div class="byy">${BUYU.map((b,i)=>`<i class="${i<=s?'ok':''}" title="${b.ad}">${b.e}</i>`).join('<u></u>')}</div>
   ${son?'<p class="byd">Restoranın tamamen büyüdü! Usta işletmeci oldun. 🏆</p>':
   `<p class="byd">Sıradaki: <b>${nx.e} ${nx.ad}</b> · ${nx.d}</p><div class="byk"><button class="gh" id="byJ">🪙 ${nx.f} jetonla kur</button><button class="gh" id="byE">💎 ${Math.ceil(nx.f/40)} elmasla hemen</button></div>`}`;
  if(son)return;
  $('byJ').onclick=()=>{if(S.para<nx.f){OY.toast('Bunun için '+nx.f+' jeton gerekiyor. Vardiyalarda bahşiş topla!');OY.sfx.yok();return;}S.para-=nx.f;kur();};
  $('byE').onclick=()=>{const c=Math.ceil(nx.f/40);if(S.elmas<c){magazaAc('elmas',false,buyuCiz);return;}S.elmas-=c;kur();};
  function kur(){S.buyu=s+1;OY.save('garson',S);OY.sfx.kazan();OY.toast(nx.e+' '+nx.ad+' kuruldu! '+nx.d,2200);elmasGuncel();if($('rPara'))$('rPara').textContent=S.para;buyuCiz();}};
window.buyuSalon=function(){hazirla();const s=$('salon');if(!s)return;let d=$('buyuS');if(!d){d=document.createElement('div');d.id='buyuS';s.appendChild(d);}
  const b=S.buyu|0;s.classList.toggle('altin',b>=6);
  d.innerHTML=(b>=2?'<i style="left:3%;bottom:2%">🪑🪑</i>':'')+(b>=4?'<i style="right:3%;bottom:2%">🪴🌳</i>':'')+(b>=1?'<i style="left:3%;top:2%">🧁</i>':'')+(b>=5?'<i style="right:3%;top:2%">🏢</i>':'');};

/* ---------- mağaza ---------- */
window.magazaAc=function(sekme,oyunda,sonra){hazirla();if(typeof toastKapat==='function')toastKapat();let o=$('magO');
  if(!o){o=document.createElement('div');o.id='magO';o.className='mutO';document.body.appendChild(o);}
  o.hidden=false;o.dataset.s=sekme||'guc';const kapat=()=>{o.hidden=true;if(typeof menuGuncel==='function'&&!G)menuGuncel();elmasGuncel();if(sonra)sonra();};
  const ciz=()=>{const s=o.dataset.s;
    o.innerHTML=`<div class="mtop"><button class="gh" id="magX">←</button><b>🛒 Mağaza</b><span></span><span class="pill">🪙 ${S.para}</span><span class="pill">💎 ${S.elmas}</span></div>
     <div class="srest"><button class="gh ${s==='guc'?'sec':''}" data-s="guc">🎒 Güçlendiriciler</button><button class="gh ${s==='elmas'?'sec':''}" data-s="elmas">💎 Elmas</button></div>
     <div id="magIc" class="magic"></div>`;
    o.querySelector('#magX').onclick=kapat;o.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{o.dataset.s=b.dataset.s;ciz();});
    const ic=o.querySelector('#magIc');
    if(s==='guc'){ic.innerHTML='<p class="mnot">Güçlendiriciler zor vardiyalarda işe yarar. Oyunda 🎒 düğmesinden kullanılır.</p>'+Object.keys(GUC).map(k=>{const g=GUC[k];
        return `<div class="mgr"><span class="mge">${g.e}</span><div><b>${g.ad}</b> <i>çantada ${S.guc[k]|0}</i><small>${g.d}</small></div><div class="mgb"><button class="gh" data-al="${k}:j">🪙 ${g.j}</button><button class="gh" data-al="${k}:e">💎 ${g.el}</button></div></div>`;}).join('');
      ic.querySelectorAll('[data-al]').forEach(b=>b.onclick=()=>{const [k,t]=b.dataset.al.split(':'),g=GUC[k];
        if(t==='j'){if(S.para<g.j){OY.toast('Yeterli jeton yok');OY.sfx.yok();return;}S.para-=g.j;}else{if(S.elmas<g.el){o.dataset.s='elmas';ciz();OY.toast('Elmas yetmedi');return;}S.elmas-=g.el;}
        S.guc[k]=(S.guc[k]|0)+1;OY.save('garson',S);OY.sfx.iyi();OY.toast(g.e+' '+g.ad+' çantana eklendi');ciz();});}
    else if(window.UYG&&UYG.magazaTest===false){ic.innerHTML='<p class="mnot">💎 Elmaslar oyunda kazanılır: ilk kez 3 yıldız, her 5. vardiya, günün vardiyası, hazine sandıkları ve kusursuz mutfak bonusu.</p><div class="mtest">Elmas paketleri yakında</div>';}
    else{ic.innerHTML=`<p class="mnot">💎 Elmaslar oyunda da kazanılır: ilk kez 3 yıldız, her 5. vardiya, günün vardiyası ve kusursuz mutfak bonusu.</p>
       <div class="mgate" id="mGate"></div>`;kapiCiz(ic.querySelector('#mGate'),()=>{
        ic.querySelector('#mGate').innerHTML='<div class="mtest">TEST MODU · ödeme alınmaz</div>'+PAKET.map(([n,f],i)=>`<button class="mpk" data-p="${i}"><span>💎 ${n}</span><b>${f}</b></button>`).join('');
        ic.querySelectorAll('.mpk').forEach(b=>b.onclick=()=>{const [n]=PAKET[+b.dataset.p];S.elmas+=n;OY.save('garson',S);OY.sfx.kazan();OY.toast('💎 +'+n+' elmas (test)');ciz();});});}};
  ciz();};

/* ebeveyn kapısı: yazıyla verilen sayıyı rakamla yazma */
const BIR=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'],ON=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan'];
function kapiCiz(el,gecti){const n=21+Math.floor(Math.random()*78);window.__kapiN=n;const yazi=(ON[Math.floor(n/10)]+' '+BIR[n%10]).trim();
  el.innerHTML=`<div class="mkapi"><b>👨‍👩‍👧 Ebeveyn onayı</b><p>Satın almalar ebeveyn içindir. Devam etmek için <b>“${yazi}”</b> sayısını rakamla yazın.</p>
   <input id="mKapi" inputmode="numeric" maxlength="3" autocomplete="off"><button class="gh" id="mKapiB">Onayla</button></div>`;
  el.querySelector('#mKapiB').onclick=()=>{if(+el.querySelector('#mKapi').value===n)gecti();else{OY.sfx.yok();kapiCiz(el,gecti);}};}
window.__kapi=()=>{const t=document.querySelector('.mkapi p b');return t&&t.textContent;};
window.__magaza={GUC,BUYU,kullan,hazirla};
})();
