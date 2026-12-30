const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const spokoj=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* menu */
const burger=$('.burger'),menu=$('#menu');
const zamknij=()=>{menu.classList.remove('jest');burger.setAttribute('aria-expanded','false')};
burger.onclick=()=>burger.setAttribute('aria-expanded',menu.classList.toggle('jest'));
menu.onclick=zamknij;addEventListener('keydown',e=>{if(e.key==='Escape')zamknij()});

/* papierek: jeden rysunek dla krowy, stosu i pliku do pobrania */
const obraz=src=>new Promise((ok,zle)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=zle;i.src=src});
const stan={nazwa:'',kolor:'#FF5A36',wzor:'kropki',logo:null};
const plotno=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function jasny(hex){const n=parseInt(hex.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))>185}
function wiersze(t){if(t.length<9||!t.includes(' '))return[t];const s=t.split(' ');let n=[t],m=1e9;for(let i=1;i<s.length;i++){const a=s.slice(0,i).join(' '),b=s.slice(i).join(' '),d=Math.max(a.length,b.length);if(d<m){m=d;n=[a,b]}}return n}
function papierek(c,baza,maska,p){ // p: środek i rozmiar przodu papierka
  const{width:W,height:H}=c,x=c.getContext('2d'),l=plotno(W,H),g=l.getContext('2d'),{cx,cy,w,h}=p,jas=jasny(stan.kolor);
  g.fillStyle=stan.kolor;g.fillRect(0,0,W,H);g.fillStyle=g.strokeStyle=jas?'#15120F':'#fff';
  if(stan.wzor==='kropki'){const d=h*.24;for(let i=-20;i<21;i++)for(let j=-6;j<7;j++){g.beginPath();g.arc(cx+(i+(j&1)/2)*d,cy+j*d*.86,d*.17,0,7);g.fill()}}
  if(stan.wzor==='paski'){g.lineWidth=h*.1;for(let i=-24;i<25;i++){g.beginPath();g.moveTo(cx+i*h*.27-h,cy+h);g.lineTo(cx+i*h*.27+h,cy-h);g.stroke()}}
  if(stan.wzor==='laty')[[-1.02,-.3,.3,.24],[-.7,.42,.2,.17],[.98,.32,.3,.22],[.68,-.44,.24,.15],[-1.95,.1,.3,.24],[1.95,-.12,.28,.26],[-1.5,-.28,.16,.12],[1.48,.26,.17,.13]].forEach(([a,b,r,s],k)=>{g.beginPath();for(let t=0;t<=40;t++){const q=t/40*Math.PI*2,f=1+.2*Math.sin(3*q+k*2)+.1*Math.sin(5*q+k);g.lineTo(cx+(a+Math.cos(q)*r*f)*h,cy+(b+Math.sin(q)*s*f)*h)}g.fill()});
  const t=stan.nazwa.trim()||'Twoja firma',wr=wiersze(t);let fs=h*(wr.length>1?.35:.46);
  const font=()=>g.font=`800 ${fs}px Figtree, sans-serif`;font();
  const sz=()=>Math.max(...wr.map(v=>g.measureText(v).width));while(sz()>w*.8&&fs>8){fs*=.95;font()}
  let lw=sz(),lh=fs*1.02*wr.length,L=stan.logo;
  if(L){const s=Math.min(w*.72/L.width,h*.62/L.height);lw=L.width*s;lh=L.height*s}
  const etyk=stan.wzor!=='gladki'||L;
  if(etyk){const ew=Math.min(w,lw+h*.34),eh=Math.min(h*.92,lh+h*.2);g.fillStyle='#fff';g.beginPath();g.roundRect(cx-ew/2,cy-eh/2,ew,eh,Math.min(eh/2,h*.26));g.fill()}
  if(L)g.drawImage(L,cx-lw/2,cy-lh/2,lw,lh);
  else{g.fillStyle=etyk?(jas?'#15120F':stan.kolor):(jas?'#15120F':'#fff');g.textAlign='center';g.textBaseline='alphabetic';wr.forEach((v,i)=>g.fillText(v,cx,cy+(i-(wr.length-1)/2)*fs*1.02+fs*.34))}
  g.globalCompositeOperation='destination-in';g.drawImage(maska,0,0,W,H);
  x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.drawImage(baza,0,0,W,H);
  x.globalCompositeOperation='multiply';x.drawImage(l,0,0);x.globalCompositeOperation='source-over';
}
let krowaI,maskaI,krowkaI,sprite=plotno(1438,415);
const KROWA={cx:680,cy:948,w:570,h:225},KROWKA={cx:730,cy:220,w:610,h:332};
function rysuj(){papierek($('#krowa'),krowaI,maskaI,KROWA);papierek(sprite,krowkaI,krowkaI,KROWKA);przygotuj();const m=$('#k-krowka'),g=m.getContext('2d');g.imageSmoothingQuality='high';g.clearRect(0,0,900,260);g.drawImage(sprite,0,0,900,260)}
Promise.all([obraz('img/krowa.webp'),obraz('img/maska.webp'),obraz('img/krowka.webp'),document.fonts.load('800 40px Figtree','Łóżko')]).then(([a,b,c])=>{krowaI=a;maskaI=b;krowkaI=c;rysuj();$('#krowa-img').hidden=true;$('#krowa').hidden=false});
let czeka;function zmien(){if(!krowaI)return;cancelAnimationFrame(czeka);czeka=requestAnimationFrame(rysuj)}
$('#kreator').onsubmit=e=>e.preventDefault();
$('#nazwa').oninput=e=>{stan.nazwa=e.target.value;if(stan.logo)bezLogo();zmien()};
$$('[name=kolor]').forEach(r=>r.onchange=()=>{stan.kolor=r.value==='wlasny'?$('#kolor-w').value:r.value;zmien()});
$('#kolor-w').onclick=()=>$('#kw').checked=true;
$('#kolor-w').oninput=e=>{$('#kw').checked=true;stan.kolor=e.target.value.toUpperCase();zmien()};
$$('[name=wzor]').forEach(r=>r.onchange=()=>{stan.wzor=r.value;zmien()});
const bezLogo=()=>{stan.logo=null;$('#plik-t').textContent='Wgraj logo';$('#plik').value=''};
$('#plik').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const i=await obraz(URL.createObjectURL(f));if(!i.width)throw 0;stan.logo=i;$('#plik-t').textContent='Zmień logo';$('#info').textContent='Logo jest na papierku. Plik nie opuścił Twojego urządzenia.';zmien()}catch{bezLogo();$('#info').textContent='Nie udało się otworzyć tego pliku. Wgraj logo jako PNG, JPG lub SVG.'}};
$('#pobierz').onclick=()=>{if(!krowaI)return;const c=plotno(1360,1360),x=c.getContext('2d');x.fillStyle='#FFD139';x.fillRect(0,0,1360,1360);x.drawImage($('#krowa'),0,0);c.toBlob(b=>{const a=Object.assign(document.createElement('a'),{href:URL.createObjectURL(b),download:'moja-krowka.png'});a.click();$('#info').textContent='Podgląd zapisany. Dołącz go do zapytania o wycenę.'})};

/* cena */
const PROGI=[[101,51,'od 101 zł'],[51,52,null],[21,53,null],[11,54,'20 zł'],[5,55,'20 zł']],suwak=$('#suwak'),N='\u00a0';
const zl=n=>String(n).replace(/\B(?=(\d{3})+$)/g,N);
function licz(){const k=+suwak.value,i=PROGI.findIndex(p=>k>=p[0]),[,c,d]=PROGI[i];
  $('#kg').textContent=k+N+'kg';$('#szt').textContent=zl(k*80)+N+'krówek';$('#suma').textContent=zl(k*c)+N+'zł'+N+'brutto';$('#zakg').textContent=c+N+'zł';
  $('#zaszt').textContent='ok.'+N+(c/80).toFixed(2).replace('.',',')+N+'zł';$('#dost').textContent=(d||(k>50?'51–100 zł':'21–50 zł')).replace(/ /g,N);
  suwak.style.setProperty('--p',(k-5)/115*100+'%');suwak.setAttribute('aria-valuetext',k+' kg, '+k*c+' zł brutto');
  $$('#tab tr').forEach((t,j)=>t.classList.toggle('ten',j===4-i));ustaw(k)}
suwak.oninput=licz;$('#mniej').onclick=()=>{suwak.value--;licz()};$('#wiecej').onclick=()=>{suwak.value++;licz()};

/* stos krówek: stałe miejsca w kopcu, każda sztuka ląduje na swoim i już się nie rusza */
const st=$('#stos'),sx=st.getContext('2d');let sw=0,sh=0,kw=0,cel=30,lezy=[],klatka=0,widac=false,maly,cien;
let ziarno=11;const los=()=>(ziarno=ziarno*16807%2147483647)/2147483647;
const MIEJSCA=[];for(let r=0;r<24;r++){const co=[2.05,1.45][r]||1.12;for(let c=-6;c<=6;c++){const x=(c+(r%2?.5:0))*co+(los()-.5)*.3*!!r;if(Math.abs(x)>4.9)continue;
  MIEJSCA.push({x,y:r+(r?(los()-.5)*.35:0),k:(los()-.5)*(r?1:.16),waga:r+Math.pow(Math.abs(x)/4.9,1.5)*(r?12:4)+los()*.6})}}
MIEJSCA.sort((a,b)=>a.waga-b.waga);
function przygotuj(){ // krówka i jej cień w dokładnym rozmiarze, bez poszarpanych krawędzi
  const r=st.getBoundingClientRect();if(!r.width||!krowkaI)return;const d=Math.min(devicePixelRatio||1,2);sw=r.width;sh=r.height;
  st.width=Math.round(sw*d);st.height=Math.round(sh*d);sx.setTransform(d,0,0,d,0,0);kw=sw*.19;
  let z=sprite;const W=Math.round(kw*d);while(z.width>W*2){const p=plotno(Math.round(z.width/2),Math.round(z.height/2)),g=p.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(z,0,0,p.width,p.height);z=p}
  maly=plotno(W,Math.round(W*.2886));const g=maly.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(z,0,0,maly.width,maly.height);
  const m=Math.round(W*.12);cien=plotno(W+2*m,maly.height+2*m);const q=cien.getContext('2d');q.shadowColor='rgba(40,25,5,.55)';q.shadowBlur=W*.055;q.shadowOffsetX=5000;q.drawImage(maly,m-5000,m);cien.m=m/d;
  maluj(performance.now())}
function maluj(t){if(!kw)return false;let rusza=false;sx.clearRect(0,0,sw,sh);const krok=sw*.081,pietro=kw*.19,dol=sh-kw*.24;
  const rys=lezy.map(b=>{const p=spokoj?1:Math.min(1,Math.max(0,(t-b.t)/480));if(p<1)rusza=true;return{b,p}});
  for(const{b,p}of rys){if(p<=0)continue;const e=p*p,h=(1-e)*sh*.55,al=Math.min(1,p*4),w=maly.width/(st.width/sw),wy=w*.2886,m=cien.m;
    sx.save();sx.globalAlpha=al;sx.translate(sw/2+b.m.x*krok,dol-b.m.y*pietro-h);
    sx.save();sx.translate(0,kw*.022);sx.rotate(b.m.k*(.4+.6*e));sx.globalAlpha=al*e*.8;sx.drawImage(cien,-w/2-m,-wy/2-m,w+2*m,wy+2*m);sx.restore();
    sx.rotate(b.m.k*(.4+.6*e));sx.drawImage(maly,-w/2,-wy/2,w,wy);sx.restore()}
  return rusza}
function graj(){if(!klatka)klatka=requestAnimationFrame(function f(t){klatka=maluj(t)?requestAnimationFrame(f):0})}
function ustaw(k){cel=k;if(!widac)return;const t=performance.now();lezy.length=Math.min(lezy.length,k);
  const n=k-lezy.length,co=Math.min(30,900/Math.max(1,n));for(let i=0;i<n;i++)lezy.push({m:MIEJSCA[lezy.length],t:t+i*co});graj()}
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!widac){widac=true;przygotuj();ustaw(cel)}},{threshold:.35}).observe(st);
let szer=innerWidth;addEventListener('resize',()=>{if(innerWidth!==szer){szer=innerWidth;przygotuj()}});
licz();

/* okazje */
const zk=$$('[role=tab]');zk.forEach((b,i)=>{b.onclick=()=>zk.forEach((z,j)=>{z.setAttribute('aria-selected',i===j);z.tabIndex=i===j?0:-1;$('#'+z.getAttribute('aria-controls')).hidden=i!==j});b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=zk[(i+d+zk.length)%zk.length];n.click();n.focus()}}});
/* wybór smaku */
function smak(){const r=$('[name=smak]:checked'),k=r.parentNode,m=r.value==='mleczna',kg=m?5:43,c=m?55:65,n=k.querySelector('b').textContent,src=`img/d-${r.value}.webp`;
  $('.wybor').style.setProperty('--t',k.style.getPropertyValue('--t'));$('#k-img').src=$('#p-img').src=src;$('#k-n').textContent=$('#p-n').textContent=n;
  $('#k-o').textContent=k.dataset.o;$('#k-s').textContent=k.dataset.s;$('#k-c').textContent=c+N+'zł brutto';$('#k-m').textContent=kg+N+'kg, ok.'+N+zl(kg*80)+N+'krówek';$('#k-r').textContent=zl(kg*c)+N+'zł brutto';$('#p-c').textContent=`od${N}${kg}${N}kg, ${c}${N}zł za${N}kg`}
$('#grupy').onchange=()=>{smak();const s=$('#k-scena');s.classList.remove('nowy');void s.offsetWidth;s.classList.add('nowy')};
$('#grupy').onsubmit=e=>e.preventDefault();smak();
/* pasek z wybranym smakiem na telefonie: widać go przy kaflach, znika przy karcie */
const wid={},io=new IntersectionObserver(l=>{l.forEach(e=>wid[e.target.id]=e.isIntersecting);$('.pasek').classList.toggle('jest',wid.grupy&&!wid.karta)},{rootMargin:'-25% 0px -25% 0px'});io.observe($('#grupy'));io.observe($('#karta'));
