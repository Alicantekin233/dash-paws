/* Sipariş Var! karakterleri: kodla çizilen, kıpırdayan hayvanlar.
   HV.musteri(id, ruh)  → masadaki müşteri (belden yukarı). ruh: 0 bekliyor, 1 sabırsız, 2 sinirli, 3 mutlu.
   HV.garson(ayar, ruh, tepsi) → tam boy garson; ayar = dolaptan seçilen her şey (tür, renk, kıyafet...).
   Canlılık CSS ile: göz kırpma, nefes, kulak oynatma, pati tıklatma, konuşma; bakış --px/--py değişkeniyle garsonu izler. */
const HV=(()=>{
const K='stroke="#3a2a22" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"',KOYU='#3a2a22',
  c=(x,y,r,f,e)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(e===0?'':K)+'/>',
  el=(x,y,rx,ry,f,e,t)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" '+(e===0?'':K)+(t?' transform="'+t+'"':'')+'/>',
  p=(d,f,e)=>'<path d="'+d+'" fill="'+(f||'none')+'" '+(e===0?'':K)+'/>',
  ln=(d,col,w)=>'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>',
  g=(cls,s,ek)=>'<g class="'+cls+'"'+(ek||'')+'>'+s+'</g>';
function ton(hex,k){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));return'#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('');}
/* ── türler: f = ana renk, f2 = açık ton. Dönen: a arka (kulak vb.), k kafa, n burun, u üst süs; ey/ex göz yeri, my ağız yeri ── */
const T={
 ayi:(f,f2)=>({a:c(27,31,10,f)+c(73,31,10,f)+c(27,31,5,f2,0)+c(73,31,5,f2,0),k:c(50,55,27,f)+el(50,64,13,10,f2),n:el(50,59,5,3.6,KOYU,0),ey:50,my:66}),
 panda:(f,f2)=>({a:c(26,31,10,'#2f2f36')+c(74,31,10,'#2f2f36'),k:c(50,55,27,'#fff')+el(38,50,9,10.5,'#2f2f36',0,'rotate(-14 38 50)')+el(62,50,9,10.5,'#2f2f36',0,'rotate(14 62 50)'),n:el(50,60,4.6,3.2,KOYU,0),ey:50,my:66}),
 koala:(f,f2)=>({a:c(21,40,15,f)+c(79,40,15,f)+c(21,40,8,f2,0)+c(79,40,8,f2,0),k:c(50,56,26,f),n:el(50,59,6.5,8.5,'#3a2a22',0),ey:50,ex:13,my:71}),
 fare:(f,f2)=>({a:c(26,30,15,f)+c(74,30,15,f)+c(26,30,9,'#f7b6c8',0)+c(74,30,9,'#f7b6c8',0),k:c(50,57,24,f)+el(50,64,11,8,f2),n:c(50,60,3.4,'#f08aa6',0)+ln('M34 62 L20 59 M34 66 L20 69 M66 62 L80 59 M66 66 L80 69',KOYU,1.6),ey:52,my:66,dis:1}),
 kedi:(f,f2,o)=>({a:p('M26 40 L24 14 L46 30Z',f)+p('M74 40 L76 14 L54 30Z',f)+p('M29 33 L28 21 L39 29Z',f2,0)+p('M71 33 L72 21 L61 29Z',f2,0),k:c(50,55,26,f)+(o.cizgi?ln('M44 31 L46 40 M50 30 L50 40 M56 31 L54 40',ton(f,-0.35),2.4):''),
   n:p('M47 60 L53 60 L50 63.5Z','#e2687a')+ln('M30 62 L16 59 M30 66 L16 68 M70 62 L84 59 M70 66 L84 68',KOYU,1.6),ey:52,my:66}),
 tilki:(f,f2)=>({a:p('M25 42 L20 10 L46 30Z',f)+p('M75 42 L80 10 L54 30Z',f)+p('M28 33 L25 18 L38 29Z','#3a2a22',0)+p('M72 33 L75 18 L62 29Z','#3a2a22',0),k:c(50,55,26,f)+p('M24 58 Q36 60 50 72 Q64 60 76 58 Q72 80 50 81 Q28 80 24 58Z','#fff',0),n:el(50,65,4.2,3,KOYU,0),ey:50,my:71}),
 kaplan:(f,f2)=>({a:c(28,31,9,f)+c(72,31,9,f),k:c(50,55,27,f)+el(50,65,13,9,'#fff')+ln('M50 29 L50 39 M41 31 L43 39 M59 31 L57 39 M24 50 L32 52 M24 58 L32 58 M76 50 L68 52 M76 58 L68 58',KOYU,2.6),n:p('M46 60 L54 60 L50 64Z','#e2687a'),ey:49,my:67}),
 aslan:(f,f2,o)=>({a:[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>c(50+34*Math.cos(i*0.5236),55+34*Math.sin(i*0.5236),11,o.yele||'#b5651d')).join('')+c(50,55,34,o.yele||'#b5651d',0)+c(30,30,8,f)+c(70,30,8,f),k:c(50,56,24,f)+el(50,65,12,9,f2),n:p('M45 60 L55 60 L50 65Z','#8a4b2a'),ey:51,my:68}),
 kopek:(f,f2,o)=>({a:'',k:c(50,54,27,f)+(o.benek?c(62,44,8,o.benek,0)+c(36,66,4,o.benek,0)+c(70,62,3.5,o.benek,0):'')+el(50,64,14,11,f2),n:el(50,59,5,3.6,KOYU,0),u:el(22,58,9,17,o.kulak||ton(f,-0.35),1,'rotate(12 22 58)')+el(78,58,9,17,o.kulak||ton(f,-0.35),1,'rotate(-12 78 58)'),ey:50,my:67}),
 tavsan:(f,f2)=>({a:el(38,20,8,20,f,1,'rotate(-8 38 20)')+el(62,20,8,20,f,1,'rotate(8 62 20)')+el(38,22,3.5,13,'#f7b6c8',0,'rotate(-8 38 22)')+el(62,22,3.5,13,'#f7b6c8',0,'rotate(8 62 22)'),k:c(50,56,25,f),n:p('M47 61 L53 61 L50 64.5Z','#f08aa6'),ey:52,my:66,dis:1}),
 koyun:(f,f2)=>({a:el(20,56,8,12,ton(f,-0.12),1,'rotate(25 20 56)')+el(80,56,8,12,ton(f,-0.12),1,'rotate(-25 80 56)')+[[34,30],[50,24],[66,30],[26,42],[74,42]].map(q=>c(q[0],q[1],13,'#fff')).join(''),k:el(50,56,24,26,f)+[[36,34],[50,30],[64,34]].map(q=>c(q[0],q[1],10,'#fff',0)).join(''),n:p('M46 61 L54 61 L50 65Z','#d98f8f'),ey:52,my:67}),
 inek:(f,f2,o)=>({a:p('M30 30 Q22 22 26 14 Q32 20 38 26Z','#f3e6c8')+p('M70 30 Q78 22 74 14 Q68 20 62 26Z','#f3e6c8')+el(20,44,10,6,f,1,'rotate(-20 20 44)')+el(80,44,10,6,f,1,'rotate(20 80 44)'),k:el(50,54,25,27,f)+(o.benek?p('M30 36 Q40 30 46 40 Q44 50 34 48 Q26 44 30 36Z',o.benek,0)+c(66,42,6,o.benek,0):'')+el(50,69,17,11,'#f7b6c8'),n:el(44,69,2.2,3.2,'#b8456b',0)+el(56,69,2.2,3.2,'#b8456b',0),ey:50,my:76,agizYok:1}),
 domuz:(f,f2)=>({a:p('M28 38 L24 20 L44 30Z',ton(f,-0.1))+p('M72 38 L76 20 L56 30Z',ton(f,-0.1)),k:c(50,55,27,f)+el(50,63,12,9,ton(f,-0.08)),n:el(46,63,2,3,'#b8456b',0)+el(54,63,2,3,'#b8456b',0),ey:49,my:73}),
 fil:(f,f2)=>({a:el(17,52,17,22,f)+el(83,52,17,22,f)+el(17,52,10,15,f2,0)+el(83,52,10,15,f2,0),k:c(50,52,25,f),n:ln('M50 58 Q50 80 61 82',KOYU,12)+ln('M50 58 Q50 80 61 82',f,7)+p('M40 68 Q38 76 42 78','#fff')+p('M60 66 Q63 70 62 72','#fff'),ey:48,ex:12,my:99,agizYok:1}),
 zurafa:(f,f2)=>({a:ln('M40 30 L37 12 M60 30 L63 12',KOYU,7)+ln('M40 30 L37 12 M60 30 L63 12',f,3)+c(37,11,4.5,'#8a5a2b')+c(63,11,4.5,'#8a5a2b')+el(22,36,9,5,f,1,'rotate(-25 22 36)')+el(78,36,9,5,f,1,'rotate(25 78 36)'),
   k:el(50,54,22,27,f)+c(36,40,4,'#c8862e',0)+c(64,38,3.5,'#c8862e',0)+c(31,56,3,'#c8862e',0)+c(69,54,3.5,'#c8862e',0)+el(50,70,14,10,f2),n:c(45,68,1.6,KOYU,0)+c(55,68,1.6,KOYU,0),ey:50,ex:10,my:73}),
 maymun:(f,f2)=>({a:c(22,54,10,f)+c(78,54,10,f)+c(22,54,5.5,f2,0)+c(78,54,5.5,f2,0),k:c(50,54,26,f)+p('M50 42 Q34 32 30 50 Q28 62 38 66 Q36 80 50 80 Q64 80 62 66 Q72 62 70 50 Q66 32 50 42Z',f2,0),n:c(47,61,1.4,KOYU,0)+c(53,61,1.4,KOYU,0),ey:51,ex:10,my:68}),
 rakun:(f,f2)=>({a:p('M24 40 L24 16 L44 30Z',f)+p('M76 40 L76 16 L56 30Z',f)+p('M28 33 L28 23 L37 29Z','#2f2f36',0)+p('M72 33 L72 23 L63 29Z','#2f2f36',0),k:c(50,55,26,f)+p('M25 46 Q38 40 50 50 Q62 40 75 46 Q76 58 62 60 Q50 54 38 60 Q24 58 25 46Z','#2f2f36',0)+el(50,66,12,9,'#fff'),n:el(50,62,4.2,3,KOYU,0),ey:51,my:68}),
 kirpi:(f,f2)=>({a:p('M14 60 L10 44 L20 46 L16 30 L28 34 L28 18 L40 26 L46 12 L54 26 L62 14 L68 28 L80 20 L78 36 L90 34 L84 48 L92 54 L84 62Z','#7a5230'),k:el(50,58,25,23,f),n:c(50,62,3.6,KOYU,0),ey:53,my:68}),
 penguen:(f,f2)=>({a:'',k:c(50,54,28,f)+p('M50 40 Q30 36 28 58 Q30 80 50 80 Q70 80 72 58 Q70 36 50 40Z','#fff'),n:p('M43 61 L57 61 L50 69Z','#f59b23'),ey:52,my:70,agizYok:1}),
 baykus:(f,f2)=>({a:p('M26 36 L24 16 L42 30Z',ton(f,-0.15))+p('M74 36 L76 16 L58 30Z',ton(f,-0.15)),k:c(50,54,27,f)+c(38,52,12,f2)+c(62,52,12,f2),n:p('M46 58 L54 58 L50 66Z','#f2b233'),ey:52,ex:12,my:70,agizYok:1}),
 kurbaga:(f,f2)=>({a:c(35,36,12,f)+c(65,36,12,f),k:el(50,58,29,23,f)+el(30,66,5,3,'#f7a8a8',0)+el(70,66,5,3,'#f7a8a8',0),n:c(46,56,1.2,KOYU,0)+c(54,56,1.2,KOYU,0),ey:37,ex:15,my:65}),
 kaz:(f,f2)=>({a:p('M40 62 Q38 86 34 98 L66 98 Q62 86 60 62Z',f),k:el(50,46,22,21,f),n:p('M42 51 Q50 47 58 51 Q54 60 50 60 Q46 60 42 51Z','#f59b23'),ey:43,my:60,agizYok:1}),
 ordek:(f,f2)=>({a:p('M46 30 Q50 16 58 24','none'),k:c(50,54,25,f),n:el(50,63,13,6,'#f59b23')+ln('M38 63 Q50 67 62 63',KOYU,1.6),ey:50,my:70,agizYok:1}),
 tavuk:(f,f2)=>({a:p('M40 32 Q38 18 46 24 Q48 12 54 22 Q62 16 60 32Z','#e53935'),k:c(50,55,25,f)+p('M46 68 Q44 80 50 80 Q56 80 54 68Z','#e53935'),n:p('M44 59 L56 59 L50 68Z','#f2b233'),ey:51,my:70,agizYok:1}),
 civciv:(f,f2)=>({a:ln('M50 30 L46 20 M50 30 L52 18 M50 30 L57 22',KOYU,2.6),k:c(50,56,25,f)+el(31,64,5,3,'#f7a8a8',0)+el(69,64,5,3,'#f7a8a8',0),n:p('M44 60 L56 60 L50 67Z','#f59b23'),ey:52,my:70,agizYok:1}),
 geyik:(f,f2)=>({a:ln('M36 30 L30 8 M33 20 L22 14 M34 14 L40 6 M64 30 L70 8 M67 20 L78 14 M66 14 L60 6','#7a5230',4.5)+el(22,40,9,5.5,f,1,'rotate(-25 22 40)')+el(78,40,9,5.5,f,1,'rotate(25 78 40)'),k:el(50,55,23,26,f)+el(50,68,12,9,f2)+c(38,40,2,'#fff',0)+c(62,40,2,'#fff',0)+c(44,36,1.6,'#fff',0),n:el(50,64,5,3.6,KOYU,0),ey:51,ex:10,my:71}),
 insan:(f,f2,o)=>{const s=o.sacRenk||'#5d3b22',t=o.sac||'kisa';return{a:(t==='uzun'?p('M22 50 Q18 20 50 20 Q82 20 78 50 L80 90 L62 90 L62 60 L38 60 L38 90 L20 90Z',s):t==='atkuyrugu'?p('M70 34 Q92 36 86 66 Q84 76 76 70 Q82 54 70 46Z',s):t==='topuz'?c(50,20,10,s):''),
   k:c(24,57,5.5,f)+c(76,57,5.5,f)+c(50,55,26,f),n:ln('M50 58 Q52 62 49 63',ton(f,-0.35),2),
   u:t==='kel'?'':t==='kivircik'?[[30,36],[40,28],[52,26],[63,29],[72,37],[26,46],[75,46]].map(q=>c(q[0],q[1],9.5,s)).join(''):p('M23 52 Q20 26 50 26 Q80 26 77 52 Q70 38 56 36 Q46 44 30 40 Q26 44 23 52Z',s),ey:52,my:67};}};
/* ── aksesuarlar (kafa üstü). q = {ex, ey} göz yeri ── */
const AKS={
 gozluk_y:(r,q)=>c(50-q.ex,q.ey,8.5,'rgba(255,255,255,.25)')+c(50+q.ex,q.ey,8.5,'rgba(255,255,255,.25)')+ln('M'+(50-q.ex+8.5)+' '+q.ey+' L'+(50+q.ex-8.5)+' '+q.ey,KOYU,2.6),
 gozluk_s:(r,q)=>{const a=50-q.ex,b=50+q.ex,y=q.ey;return ln('M'+(a-10)+' '+(y-6)+' L'+(a+7)+' '+(y-5)+' L'+(a+7)+' '+(y+5)+' L'+(a-5)+' '+(y+5)+'Z M'+(b+10)+' '+(y-6)+' L'+(b-7)+' '+(y-5)+' L'+(b-7)+' '+(y+5)+' L'+(b+5)+' '+(y+5)+'Z M'+(a+7)+' '+(y-2)+' L'+(b-7)+' '+(y-2),r||'#d62839',3);},
 gozluk_g:(r,q)=>'<rect x="'+(50-q.ex-9)+'" y="'+(q.ey-6)+'" width="18" height="12" rx="5" fill="#22232b" '+K+'/><rect x="'+(50+q.ex-9)+'" y="'+(q.ey-6)+'" width="18" height="12" rx="5" fill="#22232b" '+K+'/>'+ln('M'+(50-q.ex+9)+' '+(q.ey-2)+' L'+(50+q.ex-9)+' '+(q.ey-2),KOYU,2.6)+ln('M'+(50-q.ex-5)+' '+(q.ey-2)+' l4 -2 M'+(50+q.ex-5)+' '+(q.ey-2)+' l4 -2','#fff',1.6),
 kaptan:()=>p('M24 34 Q50 18 76 34 L76 38 Q50 30 24 38Z','#fff')+p('M22 38 Q50 30 78 38 L80 43 Q50 35 20 43Z','#27356b')+c(50,27,4,'#f2c230'),
 bere:r=>p('M25 40 Q24 14 50 14 Q76 14 75 40 Q50 32 25 40Z',r||'#e53935')+p('M24 40 Q50 31 76 40 L76 45 Q50 36 24 45Z',ton(r||'#e53935',-0.25))+c(50,12,6,'#fff'),
 hasir:r=>el(50,36,36,8,'#e9c46a')+p('M30 36 Q30 16 50 16 Q70 16 70 36 Q50 30 30 36Z','#e9c46a')+ln('M31 33 Q50 27 69 33',r||'#e76f51',4),
 silindir:r=>'<rect x="33" y="6" width="34" height="26" rx="3" fill="'+(r||'#2f2f36')+'" '+K+'/>'+el(50,33,27,5.5,r||'#2f2f36')+ln('M34 27 L66 27','#e53935',4),
 kep:r=>p('M27 38 Q26 16 50 16 Q74 16 73 38 Q50 32 27 38Z',r||'#e53935')+p('M50 33 Q78 30 88 40 Q72 42 52 39Z',ton(r||'#e53935',-0.25))+c(50,17,3,'#fff'),
 parti:r=>p('M36 32 L52 2 L64 30 Q50 26 36 32Z',r||'#ff5fa2')+ln('M41 22 L58 19 M45 13 L55 11','#fff',3)+c(52,3,4.5,'#ffd54a'),
 tac:()=>p('M30 34 L28 14 L40 24 L50 10 L60 24 L72 14 L70 34 Q50 28 30 34Z','#f2c230')+c(50,22,3,'#e53935',0)+c(38,27,2,'#3b7dd8',0)+c(62,27,2,'#3b7dd8',0),
 kurdele:r=>p('M62 26 L50 18 L50 34Z',r||'#ff5fa2')+p('M62 26 L74 18 L74 34Z',r||'#ff5fa2')+c(62,26,4,ton(r||'#ff5fa2',-0.2)),
 cicek:r=>[0,1,2,3,4].map(i=>c(72+6*Math.cos(i*1.2566),30+6*Math.sin(i*1.2566),4.6,r||'#ff8fab')).join('')+c(72,30,3.6,'#ffd54a'),
 kulaklik:r=>ln('M22 46 Q50 10 78 46',KOYU,8)+ln('M22 46 Q50 10 78 46',r||'#2ad0c8',4)+el(20,50,7,10,r||'#2ad0c8')+el(80,50,7,10,r||'#2ad0c8'),
 garsonkep:r=>p('M32 30 L34 16 Q50 11 66 16 L68 30 Q50 24 32 30Z',r||'#27356b')+ln('M34 26 Q50 20 66 26','#f2c230',3),
 sef:()=>p('M33 32 L33 20 Q24 16 28 8 Q34 0 42 6 Q50 -2 58 6 Q66 0 72 8 Q76 16 67 20 L67 32 Q50 26 33 32Z','#fff'),
 yaprak:()=>p('M66 26 Q78 12 88 20 Q82 34 66 26Z','#4caf50')+ln('M68 25 L84 20',KOYU,1.6)};
/* ── yüz: gözler (bakış ve kırpma), kaş, yanak, ağız ── */
function yuz(t,ruh,o){const ex=t.ex||11,ey=t.ey,my=t.my,gr=o.goz||'#2b1d17',gec=(Math.random()*4).toFixed(2);let s='';
  if(ruh===2||o.yanak==='pembe')s+=el(50-ex-9,ey+10,5,3.2,ruh===2?'#ff6b6b':'#ffb3c1',0)+el(50+ex+9,ey+10,5,3.2,ruh===2?'#ff6b6b':'#ffb3c1',0);
  if(o.yanak==='cil')s+=[[-12,9],[-8,11],[-10,13],[12,9],[8,11],[10,13]].map(q=>c(50+q[0]+(q[0]<0?-ex+9:ex-9),ey+q[1],0.9,'#b5651d',0)).join('');
  if(ruh===3)s+=ln('M'+(50-ex-6)+' '+(ey+2)+' Q'+(50-ex)+' '+(ey-7)+' '+(50-ex+6)+' '+(ey+2)+' M'+(50+ex-6)+' '+(ey+2)+' Q'+(50+ex)+' '+(ey-7)+' '+(50+ex+6)+' '+(ey+2),KOYU,3);
  else{let e='';for(const sx of[-1,1]){const x=50+sx*ex;e+=el(x,ey,5.4,6.2,'#fff')+g('pp',c(x,ey+0.6,3.5,gr,0)+(gr!=='#2b1d17'?c(x,ey+0.6,1.8,'#17100c',0):'')+c(x+1.2,ey-1,1.2,'#fff',0));
      if(ruh===1)e+=p('M'+(x-6.4)+' '+(ey-1.5)+' Q'+x+' '+(ey-9)+' '+(x+6.4)+' '+(ey-1.5)+'Z',ton(o._f||'#cccccc',-0.12));
      if(ruh===2)e+=p('M'+(x-6.6)+' '+(ey-7)+' L'+(x+6.6)+' '+(ey-7)+' L'+(x+6.6*sx*-1)+' '+(ey-0.5)+'Z'.replace('NaN',''),ton(o._f||'#cccccc',-0.12));}
    s+=g('gk',e,' style="animation-delay:-'+gec+'s"');
    if(ruh===1)s+=ln('M'+(50-ex-6)+' '+(ey-10)+' L'+(50-ex+6)+' '+(ey-9)+' M'+(50+ex-6)+' '+(ey-9)+' L'+(50+ex+6)+' '+(ey-10),KOYU,2.6);
    if(ruh===2)s+=ln('M'+(50-ex-8)+' '+(ey-13)+' L'+(50-ex+6)+' '+(ey-7)+' M'+(50+ex+8)+' '+(ey-13)+' L'+(50+ex-6)+' '+(ey-7),KOYU,3.8);
    if(ruh===0&&o.kas!==0)s+=ln('M'+(50-ex-5)+' '+(ey-11)+' Q'+(50-ex)+' '+(ey-13)+' '+(50-ex+5)+' '+(ey-11)+' M'+(50+ex-5)+' '+(ey-11)+' Q'+(50+ex)+' '+(ey-13)+' '+(50+ex+5)+' '+(ey-11),KOYU,1.8);}
  s+=t.n;
  if(!t.agizYok){let a;if(ruh===0)a=ln('M43 '+my+' Q50 '+(my+6)+' 57 '+my,KOYU,2.6);else if(ruh===1)a=ln('M44 '+(my+2)+' Q50 '+(my+0.5)+' 56 '+(my+2.5),KOYU,2.6);else if(ruh===2)a=ln('M43 '+(my+5)+' Q50 '+(my-2)+' 57 '+(my+5),KOYU,2.8);else a=p('M41 '+(my-1)+' Q50 '+(my+12)+' 59 '+(my-1)+'Z','#7a2e2e')+el(50,my+5.5,4,2.4,'#f08aa6',0);
    if(t.dis&&ruh!==2)a+='<rect x="47" y="'+(my+(ruh===3?-1:2.4))+'" width="6" height="5" rx="1.2" fill="#fff" stroke="#3a2a22" stroke-width="1.6"/>';s+=g('ag',a);}
  else if(ruh===3)s+=ln('M'+(50-ex-2)+' '+(my+8)+' Q50 '+(my+13)+' '+(50+ex+2)+' '+(my+8),KOYU,2.2);
  return s;}
function kafa(o,ruh){const f=o.renk,f2=o.renk2||ton(f,0.45),t=(T[o.tur]||T.ayi)(f,f2,o);o._f=o.tur==='panda'?'#2f2f36':o.tur==='baykus'?f2:o.tur==='penguen'||o.tur==='rakun'?'#888888':f;
  let s=g('kl',t.a)+t.k+yuz(t,ruh,o)+(t.u||'');for(const a of o.aks||[]){const[ad,r]=a.split(':');if(AKS[ad])s+=AKS[ad](r,{ex:t.ex||11,ey:t.ey});}
  if(ruh===2)s+=g('bh',c(20,22,4,'#fff',0)+c(82,20,3.4,'#fff',0)+c(14,14,2.6,'#fff',0));
  if(ruh===3)s+=g('yl',p('M12 30 l2.5 5 5 2.5 -5 2.5 -2.5 5 -2.5 -5 -5 -2.5 5 -2.5Z','#ffd54a',0)+p('M88 22 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2Z','#ffd54a',0));
  return s;}
/* ── gövde (müşteri, belden yukarı) ── */
function govde(o){const[tip,r,r2]=(o.giy||'tisort:#3b7dd8').split(':');let s=el(50,106,35,25,r);
  if(tip==='yaka')s+=p('M40 84 L50 94 L60 84 L64 90 L50 100 L36 90Z','#fff');
  if(tip==='kazak')s+=ln('M20 96 Q50 84 80 96 M17 104 Q50 92 83 104',r2||'#fff',4);
  if(tip==='sal')s+=p('M22 92 Q50 76 78 92 Q64 98 50 92 Q36 98 22 92Z',ton(r,0.25));
  if(tip==='takim')s+=p('M42 84 L50 96 L58 84Z','#fff')+p('M47 86 L53 86 L55 100 L50 105 L45 100Z',r2||'#c0392b');
  if(tip==='yagmurluk')s+=p('M40 84 Q50 92 60 84 L62 88 Q50 97 38 88Z',ton(r,-0.15))+c(50,98,2,KOYU,0)+c(50,106,2,KOYU,0);
  if(tip==='askili')s+=ln('M33 84 L37 108 M67 84 L63 108',r2||'#5d3b22',6);
  if(tip==='puantiye')s+=[[30,96],[42,92],[56,92],[70,96],[36,104],[50,101],[64,104]].map(q=>c(q[0],q[1],2.4,r2||'#fff',0)).join('');
  if(tip==='denizci')s+=p('M36 86 L50 100 L64 86 L70 92 L50 108 L30 92Z','#fff')+ln('M37 90 L50 103 L63 90','#27356b',2);
  for(const a of o.ek||[]){if(a==='inci')s+=[38,44,50,56,62].map(x=>c(x,86+Math.abs(x-50)*0.18,2.7,'#fdf6e3')).join('');
    if(a==='can')s+=ln('M38 84 Q50 90 62 84','#c0392b',3)+p('M46 88 L54 88 L56 96 L44 96Z','#f2c230');
    if(a==='saat')s+=c(82,92,7,'#f2c230')+ln('M82 88 L82 92 L85 93',KOYU,1.8);
    if(a==='menu')s+='<rect x="60" y="82" width="26" height="18" rx="3" fill="#fff" '+K+' transform="rotate(-12 73 91)"/>'+ln('M66 88 L80 85 M67 93 L81 90',KOYU,1.6);
    if(a.startsWith('atki')){const ar=a.split(':')[1]||'#4caf50';s+=p('M30 84 Q50 94 70 84 L72 91 Q50 102 28 91Z',ar)+p('M60 92 L66 108 L58 108Z',ar);}
    if(a.startsWith('papyon')){const ar=a.split(':')[1]||'#e53935';s+=p('M50 88 L40 82 L40 94Z',ar)+p('M50 88 L60 82 L60 94Z',ar)+c(50,88,2.8,ar);}
    if(a==='ay')s+=ln('M40 84 Q50 92 60 84','#888',1.6)+p('M50 91 a5 5 0 1 0 4 8 a4 4 0 1 1 -4 -8Z','#f2c230');}
  return s;}
/* ── 30 müşteri ── */
const M={
 koyun:{ad:'Nazlı Koyun',tur:'koyun',renk:'#f6e7d0',giy:'sal:#8e5bd0',aks:['gozluk_y']},
 penguen:{ad:'Kaptan Penguen',tur:'penguen',renk:'#27356b',giy:'denizci:#27356b',aks:['kaptan']},
 kopek:{ad:'Rüzgâr',tur:'kopek',renk:'#b9834f',giy:'tisort:#2aa7a1',aks:['kulaklik:#2ad0c8']},
 tavsan:{ad:'Ada ile Eda',tur:'tavsan',renk:'#f1f1f1',giy:'yagmurluk:#f6c61e',aks:['hasir:#f08a2b']},
 baykus:{ad:'Bay Tik Tak',tur:'baykus',renk:'#8d99a6',renk2:'#e8edf2',giy:'takim:#4b5563:#c0392b',ek:['saat']},
 kurbaga:{ad:'Minik Vırak',tur:'kurbaga',renk:'#6cc04a',giy:'tisort:#f08a2b',olcek:0.86,aks:['kep:#3b7dd8']},
 kedi:{ad:'Kararsız Tekir',tur:'kedi',renk:'#f39a3d',renk2:'#f7c9a0',cizgi:1,giy:'kazak:#3f8f5a:#bfe3c9',ek:['menu']},
 kaz:{ad:'Bayan Titiz',tur:'kaz',renk:'#ffffff',giy:'yaka:#e8eef3',aks:['gozluk_s:#d62839'],ek:['inci']},
 domuz:{ad:'Gezgin Pembiş',tur:'domuz',renk:'#f7a8c0',giy:'askili:#7fb8e6:#5d3b22',aks:['hasir:#e76f51']},
 ayi:{ad:'Bal Dayı',tur:'ayi',renk:'#a9713f',renk2:'#e6c69c',giy:'kazak:#c0392b:#f6e7d0',aks:['bere:#2e7d32']},
 panda:{ad:'Bambu',tur:'panda',renk:'#ffffff',giy:'tisort:#4caf50',aks:['yaprak']},
 koala:{ad:'Uykucu Koko',tur:'koala',renk:'#9aa3ad',renk2:'#f1f1f1',giy:'yaka:#7e57c2',aks:['bere:#5c6bc0']},
 fare:{ad:'Çıtır',tur:'fare',renk:'#b0b7bf',renk2:'#f1f1f1',giy:'tisort:#f6c61e',olcek:0.84,aks:['kep:#e53935']},
 tilki:{ad:'Kurnaz Kızıl',tur:'tilki',renk:'#e8742c',giy:'takim:#27356b:#f2c230',aks:['gozluk_g']},
 kaplan:{ad:'Pars Abla',tur:'kaplan',renk:'#f6a531',giy:'puantiye:#7e57c2:#ffffff',aks:['cicek:#ff8fab']},
 aslan:{ad:'Kral Yele',tur:'aslan',renk:'#f2c66d',renk2:'#fbe9c3',yele:'#b5651d',giy:'sal:#c0392b',aks:['tac']},
 benekli:{ad:'Benekli Fıstık',tur:'kopek',renk:'#ffffff',renk2:'#f5f5f5',benek:'#2f2f36',kulak:'#2f2f36',giy:'tisort:#ff5fa2',aks:['kurdele:#e53935'],ek:['can']},
 inek:{ad:'Sütlaç',tur:'inek',renk:'#ffffff',benek:'#2f2f36',giy:'askili:#f6e7d0:#3b7dd8',ek:['can']},
 fil:{ad:'Hortum Amca',tur:'fil',renk:'#9db4c8',renk2:'#f4c7d3',giy:'yaka:#f2c230',aks:['silindir:#5d3b22']},
 zurafa:{ad:'Uzun Selin',tur:'zurafa',renk:'#f6cf5a',renk2:'#fbe9c3',giy:'kazak:#ff8fab:#ffffff',aks:['kurdele:#7e57c2']},
 maymun:{ad:'Muzcu Miço',tur:'maymun',renk:'#8a5a3c',renk2:'#f0c9a0',giy:'tisort:#f6c61e',aks:['kep:#2e7d32']},
 rakun:{ad:'Maskeli Rıfkı',tur:'rakun',renk:'#9a9aa3',giy:'kazak:#2f2f36:#ffffff',aks:['bere:#e53935']},
 kirpi:{ad:'Dikenli Dido',tur:'kirpi',renk:'#f0d4ae',giy:'tisort:#8d6e63',aks:['gozluk_y'],ek:['atki:#4caf50']},
 ordek:{ad:'Vak Vak Vedat',tur:'ordek',renk:'#ffd84a',giy:'denizci:#3b7dd8',aks:['hasir:#3b7dd8']},
 tavuk:{ad:'Gıdak Hanım',tur:'tavuk',renk:'#ffffff',giy:'puantiye:#e53935:#ffffff',ek:['inci']},
 civciv:{ad:'Cik Cik',tur:'civciv',renk:'#ffe066',giy:'tisort:#4fc3f7',olcek:0.8,aks:['parti:#ff5fa2']},
 geyik:{ad:'Boynuz Bey',tur:'geyik',renk:'#c68e5b',renk2:'#f0dcc0',giy:'takim:#2e7d32:#f2c230',ek:['atki:#c0392b']},
 gece:{ad:'Gece',tur:'kedi',renk:'#3d3d46',renk2:'#6b6b78',goz:'#f2c230',giy:'tisort:#7e57c2',ek:['ay']},
 kutup:{ad:'Kutup',tur:'ayi',renk:'#f4f7fa',renk2:'#ffffff',giy:'kazak:#4fc3f7:#ffffff',aks:['bere:#e53935'],ek:['atki:#27356b']},
 unlu:{ad:'Yıldız Pars (ünlü)',tur:'kaplan',renk:'#f6a531',giy:'sal:#ff5fa2',aks:['gozluk_g','cicek:#ffd54a'],ek:['inci']},
 sef:{ad:'Şef Biber',tur:'ayi',renk:'#c68e5b',renk2:'#f0dcc0',giy:'yaka:#ffffff',aks:['sef'],ek:['atki:#e53935'],yanak:'pembe'},
 havuc:{ad:'Havuç',tur:'tavsan',renk:'#b9834f',giy:'tisort:#f08a2b',aks:['gozluk_y']}};
const KOSU=['koyun','penguen','kopek','domuz','kurbaga','ayi','panda','fare','ordek','maymun','koala','tilki','benekli','inek','civciv','kirpi','fil','zurafa','kaplan','rakun','tavuk','geyik','aslan','gece','kutup','havuc'];
function musteri(id,ruh){const o=M[id]||M.koyun,k=o.olcek;return'<svg class="hv r'+ruh+'" viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg"><g'+(k?' transform="translate('+(50*(1-k))+' '+(112*(1-k))+') scale('+k+')"':'')+'>'+govde(o)+g('kf',kafa(o,ruh))+
  g('pt',el(34,106,7,5,o.tur==='penguen'?'#27356b':o.renk)+el(66,106,7,5,o.tur==='penguen'?'#27356b':o.renk))+'</g></svg>';}
/* ── garson (tam boy, dolaptan özelleşir) ── */
const VARS={tur:'ayi',renk:'#a9713f',goz:'#2b1d17',yanak:'yok',sac:'kisa',sacRenk:'#5d3b22',boyun:'papyon',boyunRenk:'#f08a2b',gomlek:'#ffffff',onluk:'#27356b',desen:'duz',pantolon:'#3d3d46',ayakkabi:'#3a2a22',sapka:'yok',gozluk:'yok'};
function garson(a,ruh,tepsi){a=Object.assign({},VARS,a);const kol=a.tur==='insan'||a.tur==='penguen'?a.renk:a.renk,o={tur:a.tur,renk:a.renk,goz:a.goz,yanak:a.yanak,sac:a.sac,sacRenk:a.sacRenk,cizgi:a.tur==='kedi',aks:[]};
  if(a.sapka!=='yok')o.aks.push(a.sapka+(a.sapka==='garsonkep'||a.sapka==='bere'||a.sapka==='kurdele'||a.sapka==='cicek'||a.sapka==='kulaklik'||a.sapka==='parti'||a.sapka==='kep'?':'+a.boyunRenk:''));if(a.gozluk!=='yok')o.aks.push(a.gozluk);
  let s='<svg class="gr r'+(ruh||0)+(tepsi?' tp':'')+'" viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg">'+el(50,146,24,4,'rgba(0,0,0,.18)',0);
  s+=g('bcL','<rect x="37" y="106" width="11" height="30" rx="5" fill="'+a.pantolon+'" '+K+'/>'+el(41,138,9,5.5,a.ayakkabi))+g('bcR','<rect x="52" y="106" width="11" height="30" rx="5" fill="'+a.pantolon+'" '+K+'/>'+el(59,138,9,5.5,a.ayakkabi));
  s+=g('klL','<rect x="20" y="72" width="11" height="32" rx="5.5" fill="'+a.gomlek+'" '+K+'/>'+c(25.5,104,6,kol));
  let gv=p('M29 72 Q50 62 71 72 L72 112 Q50 119 28 112Z',a.gomlek)+p('M35 84 L65 84 L67 114 Q50 120 33 114Z',a.onluk)+ln('M36 84 L40 72 M64 84 L60 72',a.onluk,3.4);
  if(a.desen==='cizgili')gv+=ln('M41 85 L40 116 M50 85 L50 118 M59 85 L60 116',ton(a.onluk,0.5),2.6);
  if(a.desen==='puantiye')gv+=[[41,92],[52,90],[60,96],[44,104],[56,106],[49,98]].map(q=>c(q[0],q[1],2.2,ton(a.onluk,0.6),0)).join('');
  if(a.desen==='cep')gv+='<rect x="42" y="98" width="16" height="11" rx="3" fill="'+ton(a.onluk,0.18)+'" '+K+'/>';
  const br=a.boyunRenk;if(a.boyun==='papyon')gv+=p('M50 73 L39 67 L39 79Z',br)+p('M50 73 L61 67 L61 79Z',br)+c(50,73,3.2,br);
  if(a.boyun==='kravat')gv+=p('M46 70 L54 70 L56 88 L50 94 L44 88Z',br);
  if(a.boyun==='fular')gv+=p('M34 68 Q50 78 66 68 L67 75 Q50 86 33 75Z',br)+p('M58 76 L64 90 L56 90Z',br);
  if(a.boyun==='kolye')gv+=[40,45,50,55,60].map(x=>c(x,72+Math.abs(x-50)*0.2,2.4,br)).join('');
  s+=g('gv',gv)+g('bs','<g transform="translate(10 -6) scale(0.8)">'+kafa(o,ruh||0)+'</g>'+(ruh===1?p('M76 26 q4 7 0 10 q-4 -3 0 -10Z','#7fd3ff'):''));
  s+=g('klR','<rect x="69" y="72" width="11" height="32" rx="5.5" fill="'+a.gomlek+'" '+K+'/>'+c(74.5,104,6,kol))+g('ts',el(84,50,17,5,'#cfd8dc')+el(79,45,6,4,'#fff')+el(90,45,5,3.5,'#ffd54a'));
  return s+'</svg>';}
const css=`.hv,.gr{overflow:visible;display:block;width:100%}
.hv .kf{transform-origin:50px 86px;animation:hvNefes 3.4s ease-in-out infinite}.hv .gk,.gr .gk{transform-box:fill-box;transform-origin:center;animation:hvKirp 4.2s infinite}
.hv .kl{transform-origin:50px 40px;animation:hvKulak 5.5s ease-in-out infinite}.hv .pp,.gr .pp{transform:translate(var(--px,0px),var(--py,0px));transition:transform .25s}
.hv .ag{transform-box:fill-box;transform-origin:center}.kon .hv .ag{animation:hvKon .22s infinite alternate}
.hv.r1 .kf{animation:hvSab 1.1s ease-in-out infinite}.hv.r1 .pt{animation:hvTik .32s infinite alternate}
.hv.r2 .kf{animation:hvKiz .16s infinite alternate}.hv.r2 .pt{animation:hvTik .16s infinite alternate}.hv .bh{animation:hvBuhar 1s infinite}
.hv.r3 .kf{animation:hvMut .42s ease-in-out infinite alternate}.hv .yl{animation:hvYil .7s infinite alternate;transform-origin:50px 30px}
@keyframes hvNefes{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg) translateY(-1px)}}
@keyframes hvKirp{0%,91%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
@keyframes hvKulak{0%,84%,100%{transform:rotate(0)}88%{transform:rotate(-5deg)}93%{transform:rotate(5deg)}}
@keyframes hvKon{from{transform:scaleY(.5)}to{transform:scaleY(1.7)}}
@keyframes hvSab{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}@keyframes hvTik{from{transform:translateY(0)}to{transform:translateY(-3px)}}
@keyframes hvKiz{from{transform:translateX(-1.6px)}to{transform:translateX(1.6px)}}@keyframes hvBuhar{from{transform:translateY(4px);opacity:1}to{transform:translateY(-10px);opacity:0}}
@keyframes hvMut{from{transform:translateY(0) rotate(-4deg)}to{transform:translateY(-5px) rotate(4deg)}}@keyframes hvYil{from{transform:scale(.6)}to{transform:scale(1.15)}}
.gr .bs{transform-origin:50px 70px;animation:grBas 2.8s ease-in-out infinite}.gr .gv{transform-origin:50px 112px;animation:grNefes 2.8s ease-in-out infinite}
.gr .bcL{transform-origin:42px 108px}.gr .bcR{transform-origin:58px 108px}.gr .klL{transform-origin:26px 75px}.gr .klR{transform-origin:74px 75px}.gr .ts{display:none}
.gr.tp .klR{transform:rotate(-150deg)}.gr.tp .ts{display:block}
.yur .gr .bcL{animation:grAdim .34s linear infinite alternate}.yur .gr .bcR{animation:grAdim .34s linear infinite alternate-reverse}
.yur .gr .klL{animation:grKol .34s linear infinite alternate-reverse}.yur .gr:not(.tp) .klR{animation:grKol .34s linear infinite alternate}
.yur .gr{animation:grZip .34s ease-in-out infinite alternate}.yur.kos .gr{transform:rotate(7deg)}
.yur.kos .gr .bcL,.yur.kos .gr .bcR,.yur.kos .gr .klL,.yur.kos .gr:not(.tp) .klR{animation-duration:.19s}.yur.kos .gr{animation-duration:.19s}
.gr.r3{animation:grSev .3s ease-in-out infinite alternate}.gr.r3 .klL{transform:rotate(150deg)}.gr.r2 .bs{animation:hvKiz .2s infinite alternate}
@keyframes grBas{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}@keyframes grNefes{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.025)}}
@keyframes grAdim{from{transform:rotate(-26deg)}to{transform:rotate(26deg)}}@keyframes grKol{from{transform:rotate(-30deg)}to{transform:rotate(30deg)}}
@keyframes grZip{from{translate:0 0}to{translate:0 -3px}}@keyframes grSev{from{translate:0 0}to{translate:0 -9px}}`;
if(typeof document!=='undefined'){const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}
return{musteri,garson,M,KOSU,VARS,AKS,T,ton};})();
