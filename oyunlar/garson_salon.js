/* Sipariş Var! — salon görünümü: restorana göre duvar ve dekor, sandalye, masa önü, eller ve çatal-bıçak.
   Müşterinin ruh haline göre eller: 0 bekler, 1 çatalı masaya tıklatır, 2 çatal-bıçakla masaya vurur, 3 yer. */
(function(){
const K='stroke="#3a2a22" stroke-width="2" stroke-linejoin="round"';
const GUMUS='#cfd8dc',GUMUS2='#90a4ae';
const ALET={
  catal:`<rect x="13.5" y="18" width="3" height="28" rx="1.5" fill="${GUMUS}" stroke="${GUMUS2}" stroke-width="1"/><path d="M9 4v10q0 5 6 5t6-5V4M13 4v10M17 4v10" fill="none" stroke="${GUMUS2}" stroke-width="2.2" stroke-linecap="round"/>`,
  bicak:`<rect x="13.5" y="22" width="3.4" height="24" rx="1.7" fill="#8d6e63" stroke="#5d4037" stroke-width="1"/><path d="M13.5 23V5q6 2 5.5 13l-2 5z" fill="${GUMUS}" stroke="${GUMUS2}" stroke-width="1.2"/>`,
  kasik:`<rect x="13.5" y="18" width="3" height="28" rx="1.5" fill="${GUMUS}" stroke="${GUMUS2}" stroke-width="1"/><ellipse cx="15" cy="10" rx="5.5" ry="8" fill="${GUMUS}" stroke="${GUMUS2}" stroke-width="1.4"/>`,
  cubuk:`<path d="M10 2L14 46M19 2L16 46" stroke="#a1662f" stroke-width="2.6" stroke-linecap="round"/>`,
  bos:''};
const TAKIM=[['catal','bicak'],['catal','bicak'],['kasik','kasik'],['bos','cubuk'],['catal','kasik'],['catal','kasik']];
function pati(renk){return `<ellipse cx="15" cy="48" rx="10" ry="8" fill="${renk}" ${K}/><path d="M10 44v5M15 43v6M20 44v5" stroke="#3a2a22" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>`;}
function el(alet,renk,yon){return `<svg class="el ${yon}" viewBox="0 0 30 58">${ALET[alet]}${pati(renk)}</svg>`;}
function riBul(){try{if(typeof G!=='undefined'&&G&&G.rest)return Math.max(0,REST.indexOf(G.rest));}catch(e){}return Math.floor(((S.open|0||1)-1)/20)%6;}
window.masaSus=function(id){const o=(HV.M[id]||{}),r=o.tur==='penguen'?'#27356b':(o.renk||'#c8a27a'),t=TAKIM[riBul()];
  return `<div class="eller">${el(t[0],r,'eL')}${el(t[1],r,'eR')}</div>`;};

/* duvarlar */
const D=[
 {ad:'pizza',bg:'linear-gradient(#0000 calc(100% - 10px),#6d3b2a 0),linear-gradient(90deg,#e3cdb0 2px,#0000 0) 0 0/38px 17px,linear-gradient(#e3cdb0 2px,#0000 0) 0 0/38px 17px,#b4553d',
  sol:'<div class="tahta"><b>MENÜ</b><i>🍕 ........ 40</i><i>🥗 ........ 25</i><i>🥤 ........ 10</i></div>',
  sag:'<div class="firin"><div class="ag"><i>🔥</i></div><span>🪵🪵</span></div>',ust:'isik'},
 {ad:'burger',bg:'linear-gradient(#0000 calc(100% - 10px),#263238 0),repeating-conic-gradient(#e53935 0 25%,#fff 0 50%) 0 calc(100% - 10px)/16px 16px repeat-x,#2bb3a8',
  sol:'<div class="neon">BURGER</div>',sag:'<div class="juk"><i></i><i></i><i></i></div>',ust:'neonserit'},
 {ad:'dondurma',bg:'linear-gradient(#0000 calc(100% - 10px),#c48b9f 0),repeating-linear-gradient(90deg,#ffd6e3 0 18px,#d7f5ea 18px 36px)',
  sol:'<div class="dolap"><i style="background:#ff8fab"></i><i style="background:#7b4a2b"></i><i style="background:#fff3c4"></i><i style="background:#98e2c6"></i></div>',sag:'<div class="tabelaY">🍦</div>',ust:'bayrak'},
 {ad:'susi',bg:'linear-gradient(#0000 calc(100% - 10px),#4e342e 0),repeating-linear-gradient(90deg,#e0c097 0 14px,#d1ad80 14px 16px)',
  sol:'<div class="fener2"><i>🏮</i><i>🏮</i></div>',sag:'<div class="noren"><i></i><i></i><i></i><b>🍣</b></div>',ust:''},
 {ad:'pasta',bg:'linear-gradient(#0000 calc(100% - 10px),#ad6b85 0),radial-gradient(#fff9 2.5px,#0000 3px) 0 0/16px 16px,#f7b8cf',
  sol:'<div class="vitrin"><i>🎂</i><i>🧁</i><i>🍰</i></div>',sag:'<div class="saat">🕰️</div>',ust:'bayrak'},
 {ad:'uzay',bg:'linear-gradient(#0000 calc(100% - 10px),#0d1b3d 0),linear-gradient(90deg,#3b4d7a 2px,#0000 0) 0 0/44px 100%,linear-gradient(#22305a,#16213f)',
  sol:'<div class="lomb">🪐</div>',sag:'<div class="lomb">🌍</div>',ust:'neonmavi'}];
window.duvarCiz=function(sal,ri){if(!sal)return;ri=ri===undefined?riBul():ri;const d=D[ri%D.length];let w=sal.querySelector('.duvar');
  if(!w){w=document.createElement('div');w.className='duvar';sal.insertBefore(w,sal.firstChild);}
  w.dataset.r=d.ad;w.style.cssText='background:'+d.bg+';'+(d.ust2||'');
  let ust='';if(d.ust==='isik'||d.ust==='bayrak')ust='<div class="'+d.ust+'">'+Array.from({length:14},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'</div>';else if(d.ust)ust='<div class="'+d.ust+'"></div>';
  w.innerHTML=ust+'<div class="ds">'+d.sol+'</div><div class="dg">'+d.sag+'</div>';};
/* öfkeli masa sesi: tak tak */
window.takSes=function(){try{OY.tone(120,0.06,'square',0.09);setTimeout(()=>OY.tone(105,0.06,'square',0.09),170);}catch(e){}};
})();
