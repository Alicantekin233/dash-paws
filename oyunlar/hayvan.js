/* Sipariş Var! karakterleri: kodla çizilen hayvan müşteriler ve garson.
   hayvan(tur, ruh) → SVG yazısı. ruh: 0 bekliyor, 1 sabırsız, 2 sinirli, 3 mutlu. */
const HAYVAN_AD={koyun:'Nazlı Koyun',penguen:'Kaptan Penguen',kopek:'Rüzgâr',tavsan:'Ada ile Eda',baykus:'Bay Tik Tak',kurbaga:'Minik Vırak',kedi:'Kararsız Tekir',kaz:'Bayan Titiz',domuz:'Gezgin Pembiş'};
const HAYVAN=(()=>{const K='stroke="#3a2a22" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"',
  c=(x,y,r,f,e)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(e===0?'':K)+'/>',
  el=(x,y,rx,ry,f,e,t)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" '+(e===0?'':K)+(t?' transform="'+t+'"':'')+'/>',
  p=(d,f,e)=>'<path d="'+d+'" fill="'+(f||'none')+'" '+(e===0?'':K)+'/>';
  const T={
   koyun:{govde:'#8e5bd0',ey:52,my:66,arka:()=>el(20,56,8,12,'#e9d3b4',1,'rotate(25 20 56)')+el(80,56,8,12,'#e9d3b4',1,'rotate(-25 80 56)')+[[34,30],[50,24],[66,30],[26,42],[74,42]].map(q=>c(q[0],q[1],13,'#fff')).join(''),
     kafa:()=>el(50,56,24,26,'#f6e7d0')+[[36,34],[50,30],[64,34]].map(q=>c(q[0],q[1],10,'#fff',0)).join(''),
     burun:()=>p('M46 60 L54 60 L50 64Z','#d98f8f'),on:()=>c(39,52,8.5,'none')+c(61,52,8.5,'none')+p('M47.5 52 L52.5 52')+p('M22 92 Q50 80 78 92','none')},
   penguen:{govde:'#27356b',ey:53,my:70,arka:()=>'',kafa:()=>c(50,54,28,'#27356b')+p('M50 40 Q30 36 28 58 Q30 80 50 80 Q70 80 72 58 Q70 36 50 40Z','#fff'),
     burun:()=>p('M43 61 L57 61 L50 69Z','#f59b23'),on:()=>p('M24 34 Q50 18 76 34 L76 38 Q50 30 24 38Z','#fff')+p('M22 38 Q50 30 78 38 L80 43 Q50 35 20 43Z','#27356b')+c(50,27,4,'#f2c230')},
   kopek:{govde:'#2aa7a1',ey:52,my:68,arka:()=>'',kafa:()=>c(50,54,27,'#b9834f')+el(50,64,14,11,'#e2c29a'),
     burun:()=>el(50,59,5,3.6,'#3a2a22',0),on:()=>el(22,58,9,17,'#7a5230',1,'rotate(12 22 58)')+el(78,58,9,17,'#7a5230',1,'rotate(-12 78 58)')+p('M22 46 Q50 12 78 46','none')+'<path d="M22 46 Q50 12 78 46" fill="none" stroke="#2ad0c8" stroke-width="5" stroke-linecap="round"/>'+el(20,50,7,10,'#2ad0c8')+el(80,50,7,10,'#2ad0c8')},
   tavsan:{govde:'#f6c61e',ey:54,my:68,arka:()=>el(38,20,8,20,'#f1f1f1',1,'rotate(-8 38 20)')+el(62,20,8,20,'#f1f1f1',1,'rotate(8 62 20)')+el(38,22,3.5,13,'#f7b6c8',0,'rotate(-8 38 22)')+el(62,22,3.5,13,'#f7b6c8',0,'rotate(8 62 22)'),
     kafa:()=>c(50,56,25,'#f1f1f1'),burun:()=>p('M47 61 L53 61 L50 64.5Z','#f08aa6'),on:()=>p('M30 40 Q50 28 70 40 L74 45 Q50 36 26 45Z','#f6c61e')+p('M49 70 L49 75 M51 70 L51 75','none')},
   baykus:{govde:'#4b5563',ey:52,my:70,arka:()=>p('M26 36 L24 16 L42 30Z','#7c8794')+p('M74 36 L76 16 L58 30Z','#7c8794'),kafa:()=>c(50,54,27,'#8d99a6')+c(38,52,12,'#e8edf2')+c(62,52,12,'#e8edf2'),
     burun:()=>p('M46 58 L54 58 L50 66Z','#f2b233'),on:()=>p('M46 84 L54 84 L57 98 L50 104 L43 98Z','#c0392b')+c(82,90,7,'#f2c230')+p('M82 86 L82 90 L85 91','none')},
   kurbaga:{govde:'#f08a2b',ey:38,my:66,olcek:0.86,arka:()=>c(35,36,12,'#6cc04a')+c(65,36,12,'#6cc04a'),kafa:()=>el(50,58,29,23,'#6cc04a')+c(35,37,8,'#fff')+c(65,37,8,'#fff'),
     burun:()=>c(46,56,1.2,'#3a2a22',0)+c(54,56,1.2,'#3a2a22',0),on:()=>el(30,66,5,3,'#f7a8a8',0)+el(70,66,5,3,'#f7a8a8',0),ex:15,goz:3.4},
   kedi:{govde:'#3f8f5a',ey:53,my:67,arka:()=>p('M26 40 L24 14 L46 30Z','#f39a3d')+p('M74 40 L76 14 L54 30Z','#f39a3d')+p('M29 33 L28 21 L39 29Z','#f7c9a0',0)+p('M71 33 L72 21 L61 29Z','#f7c9a0',0),
     kafa:()=>c(50,55,26,'#f39a3d')+p('M44 31 L46 40 M50 30 L50 40 M56 31 L54 40','none'),burun:()=>p('M47 60 L53 60 L50 63.5Z','#e2687a'),
     on:()=>p('M30 62 L16 59 M30 66 L16 68 M70 62 L84 59 M70 66 L84 68','none')+'<rect x="60" y="80" width="26" height="18" rx="3" fill="#fff" '+K+' transform="rotate(-12 73 89)"/>'+p('M66 86 L80 83 M67 91 L81 88','none')},
   kaz:{govde:'#e8eef3',ey:44,my:60,arka:()=>p('M40 62 Q38 86 34 96 L66 96 Q62 86 60 62Z','#fff'),kafa:()=>el(50,46,22,21,'#fff'),
     burun:()=>p('M42 51 Q50 47 58 51 Q54 60 50 60 Q46 60 42 51Z','#f59b23'),on:()=>p('M28 40 L46 40 L46 48 L34 48Z','rgba(255,255,255,.35)')+p('M54 40 L72 40 L66 48 L54 48Z','rgba(255,255,255,.35)')+'<path d="M28 40 L46 40 L46 48 L34 48Z M54 40 L72 40 L66 48 L54 48Z M46 43 L54 43" fill="none" stroke="#d62839" stroke-width="3" stroke-linejoin="round"/>'+[40,46,52,58].map(x=>c(x+1,84+Math.abs(x-49)*0.15,2.6,'#fdf6e3')).join(''),ex:11,goz:3.2,musY:1},
   domuz:{govde:'#8a5a3c',ey:50,my:73,arka:()=>p('M28 38 L24 20 L44 30Z','#f08fb0')+p('M72 38 L76 20 L56 30Z','#f08fb0'),kafa:()=>c(50,55,27,'#f7a8c0')+el(50,63,12,9,'#f58fb0'),
     burun:()=>el(46,63,2,3,'#b8456b',0)+el(54,63,2,3,'#b8456b',0),on:()=>p('M30 84 L34 100 M70 84 L66 100','none')+'<path d="M30 84 L34 100 M70 84 L66 100" stroke="#5d3b22" stroke-width="6" stroke-linecap="round"/>'}};
  function ciz(tur,ruh){const t=T[tur]||T.koyun,ex=t.ex||11,ey=t.ey,g=t.goz||4,my=t.my;let s='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><g'+(t.olcek?' transform="translate('+(50*(1-t.olcek))+' '+(100*(1-t.olcek))+') scale('+t.olcek+')"':'')+'>';
    s+=el(50,104,34,24,t.govde)+t.arka()+t.kafa();
    if(ruh===2)s+=el(50-ex-9,ey+9,5,3.2,'#ff6b6b',0)+el(50+ex+9,ey+9,5,3.2,'#ff6b6b',0);
    // gözler
    if(ruh===3)s+=p('M'+(50-ex-5)+' '+(ey+1)+' Q'+(50-ex)+' '+(ey-6)+' '+(50-ex+5)+' '+(ey+1))+p('M'+(50+ex-5)+' '+(ey+1)+' Q'+(50+ex)+' '+(ey-6)+' '+(50+ex+5)+' '+(ey+1));
    else{s+=c(50-ex,ey,g,'#2b1d17',0)+c(50+ex,ey,g,'#2b1d17',0)+c(50-ex+1.3,ey-1.4,1.3,'#fff',0)+c(50+ex+1.3,ey-1.4,1.3,'#fff',0);
      if(ruh===1)s+=p('M'+(50-ex-6)+' '+(ey-6)+' L'+(50-ex+6)+' '+(ey-5))+p('M'+(50+ex-6)+' '+(ey-5)+' L'+(50+ex+6)+' '+(ey-6));
      if(ruh===2)s+='<path d="M'+(50-ex-7)+' '+(ey-10)+' L'+(50-ex+6)+' '+(ey-4)+' M'+(50+ex+7)+' '+(ey-10)+' L'+(50+ex-6)+' '+(ey-4)+'" fill="none" stroke="#3a2a22" stroke-width="3.6" stroke-linecap="round"/>';}
    s+=t.burun();
    // ağız
    if(!t.musY){if(ruh===0)s+=p('M43 '+my+' Q50 '+(my+6)+' 57 '+my);else if(ruh===1)s+=p('M44 '+(my+2)+' L56 '+(my+2));else if(ruh===2)s+=p('M43 '+(my+5)+' Q50 '+(my-2)+' 57 '+(my+5));else s+=p('M41 '+(my-1)+' Q50 '+(my+12)+' 59 '+(my-1)+'Z','#7a2e2e');}
    else if(ruh===3)s+=p('M45 62 Q50 67 55 62','#7a2e2e');
    return s+t.on()+'</g></svg>';}
  const garson='<svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">'+el(38,122,9,6,'#3a2a22',0)+el(62,122,9,6,'#3a2a22',0)+p('M28 74 Q50 62 72 74 L74 114 Q50 122 26 114Z','#fff')+p('M34 84 L66 84 L68 116 Q50 121 32 116Z','#27356b')+
    c(27,22,10,'#a9713f')+c(73,22,10,'#a9713f')+c(27,22,5,'#d9a877',0)+c(73,22,5,'#d9a877',0)+c(50,42,30,'#a9713f')+el(50,52,13,10,'#e6c69c')+el(50,47,5,3.6,'#3a2a22',0)+c(39,38,4,'#2b1d17',0)+c(61,38,4,'#2b1d17',0)+c(40.3,36.6,1.3,'#fff',0)+c(62.3,36.6,1.3,'#fff',0)+p('M44 55 Q50 60 56 55')+
    p('M50 74 L38 68 L38 80Z','#f08a2b')+p('M50 74 L62 68 L62 80Z','#f08a2b')+c(50,74,3.4,'#f08a2b')+'</svg>';
  return{ciz,garson,turler:Object.keys(T)};})();
