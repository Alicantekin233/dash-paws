/* Üç oyunun ortak parçaları: kayıt, ses, bölüm listesi, bitiş penceresi. */
const OY={
  $:id=>document.getElementById(id),
  load(k,d){try{return Object.assign(d,JSON.parse(localStorage.getItem('oyun_'+k)||'{}'));}catch(e){return d;}},
  save(k,o){try{localStorage.setItem('oyun_'+k,JSON.stringify(o));}catch(e){}},
  get kucuk(){try{return localStorage.getItem('oyun_kucuk')==='1';}catch(e){return false;}},
  set kucuk(v){try{localStorage.setItem('oyun_kucuk',v?'1':'0');}catch(e){}},
  rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};},
  shuf(a,r){for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;},
  ac:null,get ses(){try{return localStorage.getItem('oyun_ses')!=='0';}catch(e){return true;}},set ses(v){try{localStorage.setItem('oyun_ses',v?'1':'0');}catch(e){}},
  audio(){if(!OY.ac){try{OY.ac=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(OY.ac&&OY.ac.state==='suspended')OY.ac.resume();return OY.ac;},
  tone(f,d,type,vol,when){const ac=OY.audio();if(!ac||!OY.ses)return;const t=(when||ac.currentTime),o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.15,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+0.02);},
  sfx:{tik(){OY.tone(660,0.07,'triangle',0.12);},hop(){OY.tone(440,0.09,'sine',0.14);OY.tone(660,0.09,'sine',0.1,OY.ac&&OY.ac.currentTime+0.06);},
    ding(){OY.tone(1175,0.35,'sine',0.14);OY.tone(1568,0.4,'sine',0.1,OY.ac&&OY.ac.currentTime+0.09);},
    yok(){OY.tone(180,0.18,'square',0.07);},
    iyi(){[523,659,784].forEach((f,i)=>OY.tone(f,0.16,'triangle',0.13,OY.ac&&OY.ac.currentTime+i*0.07));},
    kazan(){[523,659,784,1047,1319].forEach((f,i)=>OY.tone(f,0.28,'triangle',0.14,OY.ac&&OY.ac.currentTime+i*0.1));}},
  toast(m,ms){const t=OY.$('toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),ms||2200);},
  /* etiket: her 5. bölüm zor, her 10. çok zor */
  zor(n){return n%10===0?2:n%5===0?1:0;},
  grid(el,o){let h='';for(let n=1;n<=o.count;n++){const s=o.stars[n]|0,z=OY.zor(n),open=n<=o.open;
      h+='<button data-n="'+n+'" class="'+(z===2?'zz':z===1?'z':'')+(n===o.open?' cur':'')+'"'+(open?'':' disabled')+'>'+(z?'<i>'+(z===2?o.zz||'ÇOK ZOR':o.z||'ZOR')+'</i>':'')+n+'<small>'+(s?'★'.repeat(s):'')+'</small></button>';}
    el.innerHTML=h;el.onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled){OY.audio();o.pick(+b.dataset.n);}};},
  dlg(o){const d=OY.$('dlg');let h='<div class="dc">';if(o.stars!==undefined)h+='<div class="st">'+'⭐'.repeat(o.stars)+'<span>'+'⭐'.repeat(3-o.stars)+'</span></div>';
    h+='<h2>'+o.title+'</h2>'+(o.lines||[]).map(l=>'<p>'+l+'</p>').join('')+'<div class="bs">'+o.btns.map((b,i)=>'<button data-i="'+i+'"'+(i?' class="gh"':'')+'>'+b[0]+'</button>').join('')+'</div></div>';
    d.innerHTML=h;d.hidden=false;d.onclick=e=>{const b=e.target.closest('button');if(!b)return;d.hidden=true;o.btns[+b.dataset.i][1]();};},
  /* ilerleme: {open, stars:{n:s}, para} */
  bitir(key,S,n,stars,count){S.stars[n]=Math.max(S.stars[n]|0,stars);if(n>=S.open&&n<count)S.open=n+1;OY.save(key,S);}
};
if(location.search.includes('hepsi'))OY.hepsi=true;
