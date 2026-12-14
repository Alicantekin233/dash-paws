/* Sipariş Var! ek parçalar: hayvan sesleri, komik hatalar, albüm ve müdavimler, sürpriz olaylar, seri,
   patron masası, Restoranım, evcil hayvan, günün vardiyası, hafıza karnesi.
   Ana oyunun (garson.html) değişkenlerini yalnız çağrıldıkları anda kullanır. */

/* ── 1. hayvan sesleri: her türün kendi anlamsız konuşması ── */
const SES={koyun:[620,1.15,'triangle',1],penguen:[520,0.9,'square',0],kopek:[300,0.85,'square',0],tavsan:[760,1.3,'sine',0],baykus:[340,0.75,'sine',1],kurbaga:[180,0.8,'square',0],
  kedi:[680,1,'triangle',1],kaz:[460,1.2,'square',0],domuz:[240,0.9,'sawtooth',0],ayi:[160,0.7,'triangle',0],panda:[260,0.8,'triangle',0],koala:[300,0.6,'sine',1],fare:[1100,1.6,'sine',0],
  tilki:[560,1.1,'triangle',0],kaplan:[220,0.8,'sawtooth',0],aslan:[130,0.65,'sawtooth',0],inek:[150,0.55,'sawtooth',1],fil:[110,0.55,'triangle',1],zurafa:[420,0.75,'sine',1],
  maymun:[700,1.5,'square',0],rakun:[520,1.25,'triangle',0],kirpi:[880,1.4,'sine',0],ordek:[600,1.1,'square',0],tavuk:[820,1.35,'square',0],civciv:[1300,1.7,'sine',0],geyik:[380,0.8,'sine',1],insan:[300,1,'triangle',0]};
function konus(id,kac,ton){const ac=OY.audio();if(!ac||!OY.ses)return;const o=HV.M[id]||{},p=SES[o.tur]||SES.ayi,[f0,hiz,dal,kay]=p,n=kac||(3+Math.floor(Math.random()*4));let t=ac.currentTime+0.02;
  for(let i=0;i<n;i++){const d=(0.075+Math.random()*0.06)/hiz,f=f0*(ton==='mutlu'?1.25+i*0.06:ton==='kizgin'?0.85:1)*(0.8+Math.random()*0.5)*(o.olcek?1.3:1),os=ac.createOscillator(),g=ac.createGain();
    os.type=dal;os.frequency.setValueAtTime(f,t);if(kay)os.frequency.exponentialRampToValueAtTime(f*(Math.random()<0.5?1.25:0.8),t+d);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(dal==='sine'||dal==='triangle'?0.16:0.06,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+d);os.connect(g);g.connect(ac.destination);os.start(t);os.stop(t+d+0.02);t+=d+0.035/hiz;}}

/* ── 2. her hayvanın sevdiği şey (albümde görünür) ve yanlış tabaktaki komik tepkisi ── */
const SEVER={koyun:['🌿','Ot yerim ben, ot!'],penguen:['🐟','Balığım nerede?'],kopek:['🦴','Kemik yok mu?'],tavsan:['🥕','Ben havuç yerim!'],baykus:['🐛','Hu-huu? Bu değil!'],kurbaga:['🪰','Bu sinek değil ki!'],
  kedi:['🐟','Miyav? Benim değil!'],kaz:['🌾','Vak! Hiç yakışmadı!'],domuz:['🍎','Elma isterdim!'],ayi:['🍯','Bal nerede, bal?'],panda:['🎋','Bambu daha güzel!'],koala:['🌿','Okaliptüs lütfen!'],
  fare:['🧀','Peynir? Peynir?'],tilki:['🍇','Üzümler nerede?'],kaplan:['🥩','Grrr! Bu değil!'],aslan:['🍖','Kral bunu yemez!'],inek:['🌾','Mööö? Saman yok mu?'],fil:['🥜','Fıstık isterdim!'],
  zurafa:['🍃','Yapraklar nerede?'],maymun:['🍌','Muz yok mu?'],rakun:['🍪','Kurabiye sanmıştım!'],kirpi:['🍄','Mantar olsa ya!'],ordek:['🍞','Vak! Ekmek kırıntısı?'],tavuk:['🌽','Gıt gıt! Mısır?'],
  civciv:['🌻','Cik! Benim değil!'],geyik:['🍓','Bu benim değil!'],insan:['🍕','Bu benim değil!']};
function sever(id){const o=HV.M[id]||{};return SEVER[o.tur]||['😋','Bu benim değil!'];}
/* yanlış tabak: hayvan önce komik tepki verir, sonra gider (ya da affeder) */
function komik(i,tabak,gider){const m=G.masa[i];if(!m)return;const sv=sever(m.yuz);m.komik={tabak,sv,until:performance.now()+1700};konus(m.yuz,4,'kizgin');masaGuncelle(i);
  setTimeout(()=>{if(G&&G.masa[i]===m){m.komik=null;masaGuncelle(i);}},1750);}

/* ── 3. albüm ve müdavimler ── */
function alb(){if(!S.alb||typeof S.alb!=='object')S.alb={};return S.alb;}
function mudavim(id){return(alb()[id]|0)>=10;}
function albumEkle(i){const m=G.masa[i],A=alb(),id=m.yuz,eski=A[id]|0;A[id]=eski+1;
  const g0=G;if(eski===0){setTimeout(()=>G===g0&&ucan(i,'📖 Yeni çıkartma!'),650);const say=Object.keys(A).length;if(say===10||say===20||say===30){S.para+=say*5;setTimeout(()=>OY.toast('📖 Albümde '+say+' çıkartma! +'+say*5+' jeton',2600),1300);}}
  else if(eski+1===10){setTimeout(()=>{if(G!==g0)return;ucan(i,'💛 Müdavim oldu!');OY.toast(HV.M[id].ad+' artık müdavimin! En sevdiği: '+sever(id)[0],2800);OY.sfx.kazan();},650);}}
function toastKapat(){$('toast').classList.remove('on');}
function albumAc(){toastKapat();$('albumO').hidden=false;const A=alb(),ids=Object.keys(HV.M).filter(k=>k!=='sef'),acik=ids.filter(k=>A[k]).length,md=ids.filter(mudavim).length;
  $('albumBas').textContent=acik+' / '+ids.length+' çıkartma · '+md+' müdavim';
  $('albumIc').innerHTML=ids.map(id=>{const n=A[id]|0,mu=n>=10;return'<div class="ck'+(n?'':' kap')+(mu?' mu':'')+'">'+(n?HV.musteri(id,mu?3:0):'<div class="sil">'+HV.musteri(id,0)+'</div>')+
    '<b>'+(n?HV.M[id].ad:'?')+'</b><span>'+(mu?'💛 Sever: '+sever(id)[0]:n?'<i style="width:'+n*10+'%"></i>':'')+'</span></div>';}).join('');}

/* ── 4. sürpriz olaylar ── */
const OLAY={dg:{e:'🎂',ad:'Doğum günü!',d:'Bir masada doğum günü var. Pastayı unutma!'},karanlik:{e:'🕯️',ad:'Elektrik kesildi!',d:'Yüzler karanlıkta. Siparişin hangi masada olduğunu aklında tut.'},
  kedi:{e:'🐈',ad:'Yavru kedi!',d:'Bir yavru kedi masaya çıktı. Önce ona dokun, sonra servis yap.'},unlu:{e:'⭐',ad:'Ünlü misafir!',d:'Film yıldızı Pars Abla geldi. Hatasız servis yaparsan imzalı fotoğraf!'}};
function olaySec(){const n=G.n,R=Math.random;if(G.gunluk&&G.tur===1)return R()<0.5?'dg':'kedi';if(G.olayVar||n<3)return null;if(n===3&&G.tur===2)return'dg';
  const c=['dg'];if(n>=5)c.push('kedi');if(n>=8&&!OY.kucuk)c.push('karanlik');if(n>=12){c.push('unlu');if(buyuK().unlu)c.push('unlu');}return R()<(G.tur===1?0.18:0.3)?c[Math.floor(R()*c.length)]:null;}
function olayKur(){const t=olaySec();G.olay=t;$('salon').classList.remove('karanlik');if(!t)return;G.olayVar=true;const R=Math.random,i=Math.floor(R()*G.masa.length),m=G.masa[i];
  if(t==='dg'){m.dg=true;m.ord.push('🎂');m.need.push('🎂');}
  if(t==='kedi'){m.kedi=true;}
  if(t==='unlu'){const j=G.masa.findIndex(q=>!q.acele&&!q.ilk&&!q.ord[0].endsWith('x')&&!q.patron);if(j>=0){G.masa[j].yuz='unlu';G.masa[j].unlu=true;}}
  if(t==='karanlik')$('salon').classList.add('karanlik');
  const o=OLAY[t],g0=G;setTimeout(()=>{if(G!==g0||$('menu').hidden===false)return;ikon(o.e);OY.toast(o.e+' '+o.ad+' '+o.d,3400);},400);}
function kediKovala(i){const m=G.masa[i];yuru(i,()=>{if(!m.kedi)return;m.kedi=false;OY.tone(900,0.12,'triangle',0.12);OY.tone(1250,0.18,'triangle',0.1,OY.ac&&OY.ac.currentTime+0.1);
  masaGuncelle(i);const q=YER[G.a.masa][i],e=document.createElement('div');e.className='kacan';e.textContent='🐈';e.style.left=q[0]+'%';e.style.top=q[1]+'%';$('salon').appendChild(e);setTimeout(()=>e.remove(),900);});}
function dogumGunu(i){const m=G.masa[i];G.jeton+=20;G.masa.forEach((q,k)=>{if(!q.son||q.son==='ok'){q.sarki=performance.now()+1800;masaGuncelle(k);}});
  [523,523,587,523,698,659].forEach((f,k)=>OY.tone(f,0.24,'triangle',0.12,OY.ac&&OY.ac.currentTime+k*0.22));ucan(i,'🎉 +20 🪙');
  setTimeout(()=>{if(G)G.masa.forEach((q,k)=>{q.sarki=0;masaGuncelle(k);});},1900);}

/* ── 5. seri ── */
function seriArt(){G.seri=(G.seri|0)+1;G.enSeri=Math.max(G.enSeri|0,G.seri);$('seriB').textContent=G.seri>=2?'🔥'+G.seri:'';$('garson').classList.toggle('ates',G.seri>=3);
  if(G.seri===5||G.seri===10||G.seri===15){OY.sfx.kazan();ikon('🔥');}return Math.min(1+0.1*G.seri,2);}
function seriSifir(){if((G.seri|0)>=3)ikon('💨');G.seri=0;$('seriB').textContent='';$('garson').classList.remove('ates');}

/* ── 6. büyük gecede patron masası ── */
function patronKur(){if(OY.zor(G.n)!==2||G.tur!==G.a.tur)return;const a=G.a,m=G.masa[0],al=G.menu.slice(0,a.menu),R=Math.random,k=G.n<50?5:6,o=[];
  for(let i=0;i<k;i++)o.push(al[Math.floor(R()*al.length)]);m.ord=o;m.need=o.slice();m.ilk=null;m.patron=true;m.yuz='aslan';m.acele=false;
  const g0=G;setTimeout(()=>{if(G!==g0)return;ikon('👑');OY.toast('👑 Kral Yele’nin ziyafeti! Bir masa '+k+' yemek istiyor.',3200);},300);}

/* ── yazısız geri bildirim: garsonun başında büyük simge ── */
function ikon(e){const g=$('garson');if(!g)return;let s=g.querySelector('.ikon');if(!s){s=document.createElement('span');s.className='ikon';g.appendChild(s);}s.textContent=e;s.classList.remove('on');void s.offsetWidth;s.classList.add('on');}

/* ── 7. Restoranım ── */
const RS={zemin:[['Dama','repeating-conic-gradient(#f3e3c8 0 25%,#ead4b0 0 50%) 0 0/56px 56px',0],['Ahşap','repeating-linear-gradient(90deg,#c9945f 0 44px,#b9834f 44px 46px)',0],['Mavi çini','repeating-conic-gradient(#d6ecf7 0 25%,#b8dcef 0 50%) 0 0/44px 44px',30],
    ['Pembe','repeating-conic-gradient(#ffe0ec 0 25%,#ffcadf 0 50%) 0 0/50px 50px',30],['Çimen','radial-gradient(#9ed36a 20%,transparent 21%) 0 0/24px 24px,#8cc95a',40],['Yıldızlı','radial-gradient(#fff 1.5px,transparent 2px) 0 0/30px 30px,radial-gradient(#ffd54a 1px,transparent 1.5px) 15px 15px/30px 30px,#1d1b4b',80]],
  masa:[['Beyaz','#fff',0],['Kırmızı kareli','repeating-conic-gradient(#e53935 0 25%,#fff 0 50%) 0 0/16px 16px',20],['Mavi','#bbdefb',20],['Sarı','#fff3b0',20],['Yeşil kareli','repeating-conic-gradient(#43a047 0 25%,#fff 0 50%) 0 0/16px 16px',30],['Altın','radial-gradient(circle at 40% 35%,#fff6c8,#f2c230)',80]],
  duvar:[['Ceviz','#6d3b2a',0],['Lacivert','#27356b',20],['Yeşil','#2e7d32',20],['Pembe','#d81b60',30],['Altın','#c79a1e',60]],
  bitki:[['Yok','',0],['Saksı','🪴',20],['Kaktüs','🌵',20],['Ayçiçeği','🌻',30],['Palmiye','🌴',40],['Balonlar','🎈',40],['Işıklar','✨',60]],
  tabela:[['Yok','',0],['Ahşap tabela','ah',0],['Neon tabela','ne',40]]};
function rest(){if(!S.rs||typeof S.rs!=='object')S.rs={ad:'',zemin:0,masa:0,duvar:0,bitki:0,tabela:1};return S.rs;}
function restUygula(el){const r=rest(),sal=el||$('salon');if(el&&window.duvarCiz)duvarCiz(el);sal.style.background=RS.zemin[r.zemin][1];sal.style.boxShadow='inset 0 0 0 5px '+RS.duvar[r.duvar][1]+',inset 0 0 40px rgba(0,0,0,.25)';
  sal.style.setProperty('--masa',RS.masa[r.masa][1]);const b=RS.bitki[r.bitki][1];sal.querySelectorAll('.bitki').forEach(e=>e.remove());
  if(b)[[4,48],[96,48],[4,96],[96,96]].forEach(([x,y])=>{const e=document.createElement('span');e.className='bitki';e.textContent=b;e.style.left=x+'%';e.style.top=y+'%';sal.appendChild(e);});
  let tb=sal.querySelector('.tabela');const t=RS.tabela[r.tabela][1];if(!t){if(tb)tb.remove();return;}if(!tb){tb=document.createElement('div');sal.appendChild(tb);}tb.className='tabela '+t;tb.textContent=restAd();}
function restAd(){const r=rest(),tur=(G&&G.rest)||'Pizzacı';return(r.ad?r.ad+'’in ':'Benim ')+tur;}
function restAc(){toastKapat();$('rDolap').hidden=false;restCiz();buyuCiz();}
function restCiz(){const r=rest();$('rPara').textContent=S.para;const on=$('rOn');restUygula(on);$('rAd').value=r.ad||'';let h='';
  for(const k of['zemin','masa','duvar','bitki','tabela']){h+='<div class="dr"><b>'+{zemin:'Zemin',masa:'Masa örtüsü',duvar:'Duvar',bitki:'Süs',tabela:'Tabela'}[k]+'</b><div>';
    RS[k].forEach(([ad,v,f],i)=>{const al=!f||S.sahip['r:'+k+':'+i];h+='<button class="'+(r[k]===i?'s':'')+'" data-rk="'+k+'" data-ri="'+i+'">'+(k==='bitki'&&v?v+' ':'')+ad+(al?'':'<small>🪙'+f+'</small>')+'</button>';});h+='</div></div>';}
  $('rSec').innerHTML=h;}

/* ── 8. evcil hayvan: garsonun peşinden gelir ── */
const PET=[['yok','Yok',0],['🐕','Köpek',30],['🐈','Kedi',30],['🐹','Hamster',40],['🦜','Papağan',50],['🐢','Kaplumbağa',50],['🦄','Tekboynuz',120]];
function petGuncelle(dt){const p=$('pet'),pe=S.gar&&S.gar.pet,e=pe&&pe!=='yok'?pe:'';if(!p)return;p.hidden=!e;if(!e)return;if(p.textContent!==e)p.textContent=e;
  const tx=G.gx+(G.gx>50?7:-7),ty=G.gy+6;G.px=(G.px===undefined?tx:G.px);G.py=(G.py===undefined?ty:G.py);const k=Math.min(1,dt*3);G.px+=(tx-G.px)*k;G.py+=(ty-G.py)*k;
  p.style.left=G.px+'%';p.style.top=G.py+'%';p.classList.toggle('yur',Math.abs(tx-G.px)+Math.abs(ty-G.py)>0.6);p.classList.toggle('sol',tx<G.px);}
function petSevin(){const p=$('pet');if(!p||p.hidden)return;p.classList.remove('sev');void p.offsetWidth;p.classList.add('sev');}

/* ── 9. günün vardiyası ── */
function bugun(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function gunNo(){const d=new Date();return Math.floor(new Date(d.getFullYear(),d.getMonth(),d.getDate())/864e5);}
function gunDurum(){if(!S.gun||typeof S.gun!=='object')S.gun={};return S.gun;}
function gunKart(){const g=gunDurum(),b=bugun(),bit=g[b];const dun=new Date(Date.now()-864e5),dk=dun.getFullYear()+'-'+(dun.getMonth()+1)+'-'+dun.getDate();
  const seri=bit?(S.gunSeri|0):(g[dk]?(S.gunSeri|0):0);
  return'<div class="gunK'+(bit?' bitti':'')+'"><div><b>📅 Günün vardiyası</b><span>'+(bit?'Bugünkü vardiyayı bitirdin '+'⭐'.repeat(bit)+' · yarın yenisi gelir':'Herkese aynı vardiya · +30 jeton ve günün çıkartması')+'</span>'+(seri?'<span>🔥 '+seri+' gün üst üste</span>':'')+'</div><button id="gunB"'+(bit?' class="gh"':'')+'>'+(bit?'Tekrar':'Oyna ▶')+'</button></div>';}
function gunBasla(){const r=OY.rng(gunNo()*7919);let n=Math.max(6,Math.min(70,(OY.hepsi?20:S.open|0)+Math.floor(r()*6)));if(n%5===0)n--;G=null;basla(n,{gunluk:true,ri:Math.floor(r()*6)});}
function gunBitir(st){const g=gunDurum(),b=bugun(),ilk=!g[b];g[b]=Math.max(g[b]|0,st);if(ilk){const dun=new Date(Date.now()-864e5),dk=dun.getFullYear()+'-'+(dun.getMonth()+1)+'-'+dun.getDate();S.gunSeri=g[dk]?(S.gunSeri|0)+1:1;S.para+=30;elmasKazan(buyuK().gun?2:1);}OY.save('garson',S);return ilk;}

/* ── 10. hafıza karnesi (ebeveyn için) ── */
function karneKaydet(kalem,temiz){if(!Array.isArray(S.karne))S.karne=[];const b=bugun();let k=S.karne.find(x=>x.d===b);if(!k){k={d:b,t:gunNo(),en:0,tur:0,temiz:0};S.karne.push(k);if(S.karne.length>90)S.karne.shift();}
  k.tur++;if(temiz){k.temiz++;k.en=Math.max(k.en,kalem);}}
function karneAc(){toastKapat();$('karneO').hidden=false;const K=Array.isArray(S.karne)?S.karne:[],g=gunNo(),bu=K.filter(x=>g-x.t<7),once=K.filter(x=>g-x.t>=7&&g-x.t<14),enB=Math.max(0,...bu.map(x=>x.en)),enO=Math.max(0,...once.map(x=>x.en)),
    tt=bu.reduce((a,x)=>a+x.tur,0),tm=bu.reduce((a,x)=>a+x.temiz,0);
  let h='<div class="kb"><div><b>'+enB+'</b><span>Bu hafta aynı anda aklında tuttuğu en çok şey'+(enO?' (geçen hafta '+enO+')':'')+'</span></div><div><b>'+(tt?Math.round(tm/tt*100):0)+'%</b><span>Hatasız biten tur oranı · bu hafta '+tt+' tur</span></div></div><div class="kg">';
  for(let i=6;i>=0;i--){const x=K.find(q=>q.t===g-i),d=new Date((g-i)*864e5+43200000);h+='<div><i style="height:'+((x?x.en:0)*9+4)+'px"></i><b>'+(x?x.en:'')+'</b><span>'+['Pz','Pt','Sa','Ça','Pe','Cu','Ct'][d.getDay()]+'</span></div>';}
  h+='</div><p>Çubuklar her gün hatasız bitirilen bir turda aynı anda akılda tutulan en çok sipariş kalemini gösterir. Oyun yardım kullanılan ve hatalı turları saymaz. Bu sayı kısa süreli hafızanın kabaca bir göstergesidir, bir test sonucu değildir.</p>';
  $('karneIc').innerHTML=h;}

/* ── kurulum: düğmeler ve ekranlar ── */
function ekKur(){const ust=$('lv').parentNode,gk=document.createElement('div');gk.id='gunYer';ust.insertBefore(gk,$('lv'));
  const bar=document.createElement('div');bar.className='mbar';bar.innerHTML='<button id="albumB" class="gh">📖 Albüm</button><button id="restB" class="gh">🏠 Restoranım</button><button id="karneB" class="gh">📊 Karne</button><button id="serB" class="gh">🧑‍🍳 Serbest mutfak</button><button id="magB" class="gh">🛒 Mağaza</button>';ust.insertBefore(bar,gk);
  $('albumB').onclick=()=>{OY.audio();albumAc();};$('restB').onclick=()=>{OY.audio();restAc();};$('karneB').onclick=()=>karneAc();$('serB').onclick=()=>{OY.audio();serbestAc(0);};$('magB').onclick=()=>{OY.audio();magazaAc('guc');};$('cantaB').onclick=()=>{OY.audio();cantaAc();};
  $('albumX').onclick=()=>$('albumO').hidden=true;$('karneX').onclick=()=>$('karneO').hidden=true;$('rGeri').onclick=()=>{$('rDolap').hidden=true;menuGuncel();restUygula();};
  $('rSec').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.rk,i=+b.dataset.ri,f=RS[k][i][2],key='r:'+k+':'+i;
    if(f&&!S.sahip[key]){if(S.para<f){OY.toast('Bunun için '+f+' jeton gerekiyor');OY.sfx.yok();return;}S.para-=f;S.sahip[key]=1;OY.sfx.iyi();}else OY.sfx.tik();rest()[k]=i;OY.save('garson',S);restCiz();};
  $('rAd').addEventListener('input',e=>{rest().ad=e.target.value.replace(/[<>]/g,'').slice(0,14);OY.save('garson',S);restUygula($('rOn'));});
  restUygula();}
function menuGuncel(){toastKapat();{const hb=$('hzB');if(hb&&window.hizliAc){hb.onclick=()=>{OY.audio();hizliAc();};const hf=$('hzF');if(hf)hf.onclick=hb.onclick;$('hzRekM').textContent=(S.hizliRekor|0);}const sb=$('sgBar');if(sb)sb.hidden=true;}const g=$('gunYer');if(g){g.innerHTML=gunKart();$('gunB').onclick=()=>{OY.audio();gunBasla();};}$('para').textContent=S.para;elmasGuncel();}
