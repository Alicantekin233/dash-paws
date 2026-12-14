/* Sipariş Var! — "bir daha!" katmanı
   1) Hızlı Servis modu  2) Yol haritası + sandıklar  3) Vardiya hedefleri
   4) Oyunda kazanılan süper güçler  5) His: yükselen ses, övgü yazıları, konfeti, yıldız dolumu */
(function(){
const $=id=>document.getElementById(id);
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const REST_E=['🍕','🍔','🍦','🍣','🎂','🚀'];
function kayit(){if(!S.hedef||typeof S.hedef!=='object')S.hedef={};if(!S.sandik||typeof S.sandik!=='object')S.sandik={};if(typeof S.hizliRekor!=='number')S.hizliRekor=0;}
function sesNota(i,t){try{OY.tone(523*Math.pow(1.059,Math.min(i,24)),t||0.12,'triangle',0.16);}catch(e){}}

/* ================= 5) HİS ================= */
function ovuc(yazi,renk){const e=document.createElement('div');e.className='ovguY';e.textContent=yazi;e.style.setProperty('--r',renk||'#ffca28');document.body.appendChild(e);setTimeout(()=>e.remove(),1100);}
function konfeti(n){const k=document.createElement('div');k.className='konf';document.body.appendChild(k);
  for(let i=0;i<(n||70);i++){const p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.background='hsl('+Math.floor(Math.random()*360)+',90%,60%)';
    p.style.animationDelay=Math.random()*0.5+'s';p.style.animationDuration=1.6+Math.random()*1.2+'s';p.style.setProperty('--x',(Math.random()*120-60)+'px');k.appendChild(p);}
  setTimeout(()=>k.remove(),3500);}
function jetonYag(n){const k=document.createElement('div');k.className='konf';document.body.appendChild(k);
  for(let i=0;i<n;i++){const p=document.createElement('b');p.textContent='🪙';p.style.left=Math.random()*100+'%';p.style.animationDelay=Math.random()*0.9+'s';p.style.setProperty('--x',(Math.random()*60-30)+'px');k.appendChild(p);}
  setTimeout(()=>k.remove(),3200);}
window.konfeti=konfeti;
const OVGU={3:['İYİ!','#66bb6a'],5:['SÜPER!','#29b6f6'],8:['MÜKEMMEL!','#ab47bc'],12:['EFSANE!','#ff7043'],16:['DURDURULAMAZ!','#ec407a'],20:['GARSON KRALI!','#ffca28']};
const _seriArt=window.seriArt,_seriSifir=window.seriSifir;
window.seriArt=function(){const r=_seriArt.apply(this,arguments);if(!G)return r;sesNota(G.seri);
  if(OVGU[G.seri])ovuc(OVGU[G.seri][0],OVGU[G.seri][1]);else if(G.seri>20&&G.seri%5===0)ovuc('🔥 '+G.seri+'!','#ff7043');
  if(G.seri%5===0)gucVer(G.seri%10===0?'saat':'tepsi');return r;};
window.seriSifir=function(){if(G){G.hdHata=1;const s=$('salon');if(s){s.classList.remove('sars2');void s.offsetWidth;s.classList.add('sars2');}}return _seriSifir.apply(this,arguments);};
function yildizDoldur(st){const d=document.querySelector('#dlg .st');if(!d)return;
  d.innerHTML=[0,1,2].map(i=>'<b class="yd'+(i<st?' dolu':'')+'" style="animation-delay:'+(0.25+i*0.35)+'s">⭐</b>').join('');
  for(let i=0;i<3;i++)setTimeout(()=>{if(i<st)sesNota(4+i*4,0.2);},250+i*350);}

/* ================= 3) HEDEFLER ================= */
function hedefSec(n,a){if(n<3)return null;const r=OY.rng(n*7+3),t=['hatasiz','seri','ucyildiz'];if(a.sabir)t.push('kizma','kizma');
  const tip=t[Math.floor(r()*t.length)];const hd={tip};if(tip==='seri')hd.k=Math.min(5+Math.floor(n/8),16);return hd;}
function hedefYazi(h){return {hatasiz:'Hiç yanlış tabak götürme',seri:'Seriyi 🔥'+h.k+'’e çıkar',ucyildiz:'3 yıldızla bitir',kizma:'Hiçbir müşteri kızmasın'}[h.tip];}
window.hedefSatir=function(){if(!G)return null;G.hd=hedefSec(G.n,G.a);return G.hd?'🎯 Hedef: <b>'+hedefYazi(G.hd)+'</b> (+25 🪙)':null;};
window.hedefBitir=function(st){if(!G)return '';G.st=st;kayit();const h=G.hd;if(!h)return '';
  const ok=h.tip==='hatasiz'?!G.hdHata:h.tip==='seri'?(G.enSeri|0)>=h.k:h.tip==='ucyildiz'?st===3:!G.hdKiz;
  if(!ok)return '🎯 Hedef kaçtı: '+hedefYazi(h);const ilk=!S.hedef[G.n];S.hedef[G.n]=1;if(ilk&&!G.gunluk){S.para+=25;}OY.save('garson',S);
  return '🎯 Hedef tamam! '+hedefYazi(h)+(ilk&&!G.gunluk?' · 🪙 +25':'');};
function hedefCip(){const c=$('hdCip');if(!c)return;if(!G||!G.hd){c.hidden=true;return;}c.hidden=false;c.textContent='🎯 '+hedefYazi(G.hd);}
window.hedefCip=hedefCip;

/* ================= 4) SÜPER GÜÇLER ================= */
function gucVer(k){if(!G)return;G.sg=G.sg||{tepsi:0,saat:0};G.sg[k]++;sgCiz();ovuc(k==='tepsi'?'🍽️ SÜPER TEPSİ!':'⏱️ ZAMAN SAATİ!','#ffd54f');OY.sfx.kazan();}
function sgCiz(){let b=$('sgBar');if(!b){b=document.createElement('div');b.id='sgBar';document.body.appendChild(b);}
  if(!G||!G.sg||(!G.sg.tepsi&&!G.sg.saat)){b.hidden=true;return;}b.hidden=false;
  b.innerHTML=(G.sg.tepsi?'<button data-k="tepsi">🍽️<i>'+G.sg.tepsi+'</i><small>Süper tepsi</small></button>':'')+(G.sg.saat?'<button data-k="saat">⏱️<i>'+G.sg.saat+'</i><small>Zamanı dondur</small></button>':'');
  b.querySelectorAll('button').forEach(x=>x.onclick=()=>sgKullan(x.dataset.k));}
window.sgCiz=sgCiz;
function sgKullan(k){if(!G||G.bekle)return;
  if(k==='tepsi'){if(G.faz!=='servis'||!G.tepsi.length){OY.toast('🍽️ Tepside tabak varken kullan: hepsi masalarına uçar!');return;}
    G.sg.tepsi--;const s0=G.sel,v0=G.vardi;let say=0;
    for(let tur=0;tur<12&&G&&G.tepsi.length;tur++){let i=-1,t=-1;G.masa.some((m,mi)=>{if(m.son||m.kedi)return false;const kk=G.tepsi.findIndex(d=>m.need.includes(d));if(kk>=0){i=mi;t=kk;return true;}return false;});
      if(i<0)break;G.sel=i;G.vardi=true;ucan(i,'🍽️');servis(t);say++;}
    if(G){G.vardi=v0;G.sel=s0;ciz();}if(!say)OY.toast('Tepsideki tabakların sahibi yok');sgCiz();return;}
  if(k==='saat'){if(!G.a.sabir){OY.toast('⏱️ Bu vardiyada zaman zaten durmuyor, sakin ol!');return;}G.sg.saat--;G.don=performance.now()+10000;$('salon').classList.add('donuk');
    OY.sfx.ding();setTimeout(()=>{const s=$('salon');if(s)s.classList.remove('donuk');},10000);sgCiz();}}
window.donukMu=()=>!!(G&&G.don&&performance.now()<G.don);

/* vardiya bitişi: efektler */
window.bitisEfekt=function(st){const d=$('dlg');setTimeout(()=>{yildizDoldur(st);if(st>=2)konfeti(st===3?90:45);if(G&&G.jeton>0)jetonYag(Math.min(18,6+Math.floor(G.jeton/15)));},60);
  const b=$('sgBar');if(b)b.hidden=true;};

/* ================= 2) YOL HARİTASI ================= */
const ARA=92,KENAR=150;
function nx(i){return 50+Math.sin(i*0.85)*30;}
window.haritaCiz=function(el){kayit();const NN=(typeof N==='number'?N:100),open=OY.hepsi?NN:(S.open|0||1),H=NN*ARA+KENAR*2;
  const Y=i=>H-KENAR-(i-1)*ARA;let yol='';for(let i=1;i<=NN;i++){yol+=(i===1?'M':'L')+nx(i)*4.2+' '+Y(i)+' ';}
  let h='<div class="hrt" style="height:'+H+'px">';
  for(let r=0;r<Math.ceil(NN/20);r++){const y0=Y(r*20+20)-ARA/2,y1=Y(r*20+1)+ARA/2+(r===0?KENAR:0);
    h+='<div class="bolge b'+(r%6)+'" style="top:'+y0+'px;height:'+(y1-y0)+'px"></div>';}
  h+='<svg class="yolS" viewBox="0 0 420 '+H+'" preserveAspectRatio="none"><path d="'+yol+'" class="y1"/><path d="'+yol+'" class="y2"/></svg>';
  const SUS=['🌳','🌲','🌷','🏡','🌻','🍄','🪨','🌼'];for(let i=0;i<NN*1.2;i++){const r=OY.rng(i*13+5);const y=KENAR/2+r()*(H-KENAR);const x=r()<0.5?3+r()*14:83+r()*14;h+='<span class="sus" style="left:'+x+'%;top:'+y+'px">'+SUS[Math.floor(r()*SUS.length)]+'</span>';}
  for(let r=0;r*20<NN;r++){const i=r*20+1,acik=open>=i,sol=nx(i)>50;
    h+='<div class="bina'+(acik?'':' kil')+'" style="top:'+(Y(i)-30)+'px;'+(sol?'left:4%':'right:4%')+'"><span>'+(acik?REST_E[r%6]:'🔒')+'</span><b>'+REST[r%REST.length]+'</b></div>';}
  for(let k=1;k*10<NN;k++){const i=k*10,y=(Y(i)+Y(i+1))/2,ac=S.sandik[k],hazir=open>i&&!ac,x=nx(i)>50?18:70;
    h+='<button class="snd'+(ac?' acik':hazir?' hazir':'')+'" data-k="'+k+'" style="top:'+(y-22)+'px;left:'+x+'%">'+(ac?'📭':'🎁')+(hazir?'<i>Aç!</i>':'')+'</button>';}
  for(let i=1;i<=NN;i++){const s=S.stars[i]|0,z=OY.zor(i),ac=i<=open,cur=i===open;
    h+='<button class="nd'+(z===2?' zz':z===1?' z':'')+(s?' bit':'')+(cur?' cur':'')+(ac?'':' kil')+'" data-n="'+i+'" style="left:'+nx(i)+'%;top:'+Y(i)+'px"'+(ac?'':' disabled')+'>'+
      (z===2?'<em>👑</em>':'')+'<span>'+i+'</span>'+(s?'<small>'+'★'.repeat(s)+'<u>'+'★'.repeat(3-s)+'</u></small>':'')+(S.hedef[i]?'<q>🎯</q>':'')+'</button>';}
  const gy=Y(Math.min(open,NN));h+='<div class="hGar" style="left:'+nx(Math.min(open,NN))+'%;top:'+(gy-78)+'px">'+HV.garson(Object.assign({},HV.VARS,S.gar||{}),3,false)+'</div>';
  h+='</div>';el.className='lvH';el.innerHTML=h;
  el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;OY.audio();
    if(b.classList.contains('snd'))return sandikAc(+b.dataset.k,b);if(b.dataset.n)basla(+b.dataset.n);};
  setTimeout(()=>{const c=el.querySelector('.nd.cur')||el.querySelector('.nd');const m=$('menu');if(c&&m){const r=c.getBoundingClientRect(),mr=m.getBoundingClientRect();m.scrollTop+=r.top-mr.top-m.clientHeight*0.55;}},30);};
const SAND_G=['zil','cay','kopek','sef','devam'];
function sandikAc(k,b){kayit();if(S.sandik[k]){OY.toast('Bu sandığı zaten açtın');return;}if(!b.classList.contains('hazir')){OY.toast('🎁 Vardiya '+(k*10)+'’u bitirince açılır');return;}
  S.sandik[k]=1;const g=SAND_G[(k-1)%SAND_G.length];S.para+=50;if(window.elmasKazan)elmasKazan(2);S.guc=S.guc||{};S.guc[g]=(S.guc[g]|0)+1;OY.save('garson',S);
  b.classList.add('patla');OY.sfx.kazan();konfeti(60);jetonYag(12);
  const ad={zil:'🔔 Hatırlatma zili',cay:'🍵 Sabır çayı',kopek:'🐕 Yardımcı köpek',sef:'👨‍🍳 Şefin ipucu',devam:'❤️ Devam et'}[g];
  setTimeout(()=>OY.dlg({title:'🎁 Hazine sandığı!',lines:['🪙 +50 jeton','💎 +2 elmas',ad+' çantana eklendi'],btns:[['Süper!',()=>{haritaCiz($('lv'));if(typeof menuGuncel==='function')menuGuncel();}]]}),500);}

/* ================= 1) HIZLI SERVİS ================= */
let H=null;
function hzRi(){return Math.floor(((OY.hepsi?100:(S.open|0||1))-1)/20)%6;}
window.hizliAc=function(){kayit();if(typeof toastKapat==='function')toastKapat();let o=$('hzO');
  if(!o){o=document.createElement('div');o.id='hzO';document.body.appendChild(o);}o.hidden=false;
  o.innerHTML=`<div class="hzT"><button class="gh" id="hzX">←</button><b>⚡ Hızlı Servis</b><span class="hzS" id="hzSkor">0</span><span class="hzR">En iyi<br><b id="hzRek">${S.hizliRekor}</b></span></div>
   <div class="hzC" id="hzCan"></div>
   <div class="hzSah" id="hzSah"><div class="hzMasa" id="hzMasa"></div><div class="hzBal" id="hzBal"></div><div class="hzSb"><i id="hzSb"></i></div></div>
   <div class="hzSec" id="hzSec"></div>
   <div class="hzBas" id="hzBas"><div class="hzK"><h2>⚡ Hızlı Servis</h2><p>Siparişi gör, aklında tut, tabakları hızlıca masaya koy. Her müşteri biraz daha hızlı! 3 hatada biter.</p>
     <p class="hzRb">🏆 En iyi: <b>${S.hizliRekor}</b></p><button id="hzBasla">▶ Başla</button></div></div>`;
  duvarCiz($('hzSah'),hzRi());$('hzX').onclick=hizliKapat;$('hzBasla').onclick=()=>{OY.audio();hzBasla();};};
function hizliKapat(){if(H){clearTimeout(H.t1);cancelAnimationFrame(H.raf);}H=null;$('hzO').hidden=true;if(typeof menuGuncel==='function')menuGuncel();}
function hzBasla(){const ri=hzRi();H={ri,skor:0,can:3,seri:0,durum:'',yemek:MENULER[ri],ic:ICLER[ri],ta:TATLILAR[ri],kazanc:0};$('hzBas').hidden=true;canCiz();$('hzSkor').textContent='0';yeniMusteri();}
function canCiz(){$('hzCan').innerHTML=[0,1,2].map(i=>i<H.can?'❤️':'<span>🤍</span>').join('');}
function hzHavuz(){const s=H.skor,n=Math.min(6+Math.floor(s/4),12);let p=H.yemek.slice(0,n);if(s>=8)p=p.concat(H.ic.slice(0,Math.min(2+Math.floor((s-8)/6),5)));if(s>=18)p=p.concat(H.ta.slice(0,3));return p;}
function yeniMusteri(){if(!H)return;const s=H.skor,kol=OY.kucuk,havuz=hzHavuz(),k=Math.min(1+Math.floor(s/5),4)-(kol&&s>=10?1:0);
  const sip=[];for(let i=0;i<Math.max(1,k);i++)sip.push(rnd(havuz));
  const id=rnd(HV.KOSU.filter(x=>HV.M[x]));H.m={id,sip,kon:[],kalan:sip.slice()};
  H.gos=Math.max(kol?1100:650,(kol?3000:2300)-s*70)+sip.length*(kol?500:300);H.sab=Math.max(kol?5000:2600,(kol?9000:7000)-s*160)+sip.length*700;
  const sec=[...new Set(sip.concat(OY.shuf(havuz.slice(),Math.random)))].slice(0,Math.min(6+Math.floor(s/6),9));H.sec=OY.shuf(sec,Math.random);
  masaCiz(0);$('hzMasa').classList.remove('gel');void $('hzMasa').offsetWidth;$('hzMasa').classList.add('gel');
  $('hzBal').innerHTML=sip.map(ye).join('');$('hzBal').className='hzBal ac';$('hzSb').style.width='100%';$('hzSb').style.background='#66bb6a';
  secCiz(true);H.durum='izle';try{konus(id,3,'');}catch(e){}
  clearTimeout(H.t1);H.t1=setTimeout(()=>{if(!H)return;$('hzBal').className='hzBal';$('hzBal').innerHTML='❓';H.durum='koy';secCiz(false);H.t0=performance.now();sabirAkis();},H.gos);}
function masaCiz(ruh){const m=H.m;$('hzMasa').innerHTML='<div class="masa h'+ruh+'"><i class="sand"></i><div class="yuz">'+HV.musteri(m.id,ruh)+'</div><i class="ayak"></i><div class="m">'+(m.kon.length?m.kon.map(ye).join(''):'<i class="tabak"></i>')+'</div>'+masaSus(m.id)+'</div>';}
function sabirAkis(){if(!H||H.durum!=='koy')return;const f=1-(performance.now()-H.t0)/H.sab,b=$('hzSb');b.style.width=Math.max(0,f*100)+'%';
  if(f<0.35)b.style.background='#e53935';else if(f<0.65)b.style.background='#ffb300';
  const ruh=f<0.3?2:f<0.6?1:0;if(ruh!==H.ruh){H.ruh=ruh;masaCiz(ruh);if(ruh===2&&window.takSes)takSes();}
  if(f<=0)return hata('⏰ Geç kaldın!');H.raf=requestAnimationFrame(sabirAkis);}
function secCiz(kilit){$('hzSec').innerHTML=H.sec.map((d,i)=>'<button class="'+(kilit?'kil':'')+'" data-i="'+i+'">'+ye(d)+'</button>').join('');
  $('hzSec').querySelectorAll('button').forEach(b=>b.onclick=()=>hzSecim(H.sec[+b.dataset.i],b));}
function hzSecim(d,b){if(!H||H.durum!=='koy')return;const j=H.m.kalan.indexOf(d);
  if(j<0){b.classList.add('yanlis');return hata('Bu değildi!');}
  H.m.kalan.splice(j,1);H.m.kon.push(d);sesNota(H.seri+H.m.kon.length);masaCiz(H.ruh|0);
  if(!H.m.kalan.length){H.durum='ok';cancelAnimationFrame(H.raf);H.skor++;H.seri++;$('hzSkor').textContent=H.skor;$('hzSkor').classList.remove('zip');void $('hzSkor').offsetWidth;$('hzSkor').classList.add('zip');
    H.ruh=3;masaCiz(3);const hiz=(performance.now()-H.t0)/H.sab;if(hiz<0.35){ovuc('⚡ ŞİMŞEK!','#4fc3f7');}else if(OVGU[H.seri])ovuc(OVGU[H.seri][0],OVGU[H.seri][1]);
    if(H.skor===S.hizliRekor+1&&S.hizliRekor>0){ovuc('🏆 YENİ REKOR!','#ffca28');konfeti(40);}
    $('hzBal').className='hzBal ac';$('hzBal').innerHTML='😋';try{konus(H.m.id,3,'mutlu');}catch(e){}
    clearTimeout(H.t1);H.t1=setTimeout(yeniMusteri,650);}}
function hata(ne){if(!H)return;H.durum='hata';cancelAnimationFrame(H.raf);H.can--;H.seri=0;canCiz();OY.sfx.yok();masaCiz(2);if(window.takSes)takSes();
  $('hzBal').className='hzBal ac kizgin';$('hzBal').innerHTML='<small>'+ne+'</small> '+H.m.sip.map(ye).join('');
  const o=$('hzO');o.classList.remove('sars2');void o.offsetWidth;o.classList.add('sars2');
  clearTimeout(H.t1);H.t1=setTimeout(()=>{if(!H)return;if(H.can<=0)hzBitti();else yeniMusteri();},1300);}
function hzBitti(){const s=H.skor,r0=S.hizliRekor,rekor=s>r0,od=Math.min(s*2,80);H.durum='bitti';if(rekor)S.hizliRekor=s;S.para+=od;OY.save('garson',S);
  const fark=r0-s;$('hzRek').textContent=S.hizliRekor;
  const not=rekor?(r0?'🏆 YENİ REKOR! Eski rekor '+r0+' idi.':'🏆 İlk rekorun!'):fark<=3?'😱 Rekora sadece '+fark+(fark===1?' servis':' servis')+' kaldı!':'Rekorun '+r0+'. Bir daha dene!';
  if(rekor){konfeti(90);OY.sfx.kazan();}
  const b=$('hzBas');b.hidden=false;b.innerHTML=`<div class="hzK"><h2>${s} servis</h2><p class="hzNot${rekor?' rek':''}">${not}</p><p>🪙 +${od} jeton</p>
    <button id="hzBasla">🔁 Bir daha</button><button class="gh" id="hzCik">Çık</button></div>`;
  $('hzBasla').onclick=()=>{OY.audio();hzBasla();};$('hzCik').onclick=hizliKapat;}
window.__hizli=()=>H;
})();
