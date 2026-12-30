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
  const font=()=>g.font=`${fs}px Paytone, sans-serif`;font();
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
let krowaI,maskaI,krowkaI,sprite=plotno(450,130);
const KROWA={cx:680,cy:948,w:570,h:225},KROWKA={cx:228,cy:69,w:190,h:104};
function rysuj(){papierek($('#krowa'),krowaI,maskaI,KROWA);papierek(sprite,krowkaI,krowkaI,KROWKA);maluj()}
Promise.all([obraz('img/krowa.webp'),obraz('img/maska.webp'),obraz('img/krowka.webp'),document.fonts.load('40px Paytone','Łóżko')]).then(([a,b,c])=>{krowaI=a;maskaI=b;krowkaI=c;rysuj();$('#krowa-img').hidden=true;$('#krowa').hidden=false});
let czeka;function zmien(hop){if(!krowaI)return;cancelAnimationFrame(czeka);czeka=requestAnimationFrame(rysuj);if(hop){const k=$('#krowa');k.classList.remove('hop');void k.offsetWidth;k.classList.add('hop')}}
$('#kreator').onsubmit=e=>e.preventDefault();
$('#nazwa').oninput=e=>{stan.nazwa=e.target.value;if(stan.logo)bezLogo();zmien()};
$$('[name=kolor]').forEach(r=>r.onchange=()=>{stan.kolor=r.value==='wlasny'?$('#kolor-w').value:r.value;zmien(1)});
$('#kolor-w').onclick=()=>$('#kw').checked=true;
$('#kolor-w').oninput=e=>{$('#kw').checked=true;stan.kolor=e.target.value.toUpperCase();zmien()};
$$('[name=wzor]').forEach(r=>r.onchange=()=>{stan.wzor=r.value;zmien(1)});
const bezLogo=()=>{stan.logo=null;$('#plik-t').textContent='Wgraj logo';$('#plik').value=''};
$('#plik').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const i=await obraz(URL.createObjectURL(f));if(!i.width)throw 0;stan.logo=i;$('#plik-t').textContent='Zmień logo';$('#info').textContent='Logo jest na papierku. Plik nie opuścił Twojego urządzenia.';zmien(1)}catch{bezLogo();$('#info').textContent='Nie udało się otworzyć tego pliku. Wgraj logo jako PNG, JPG lub SVG.'}};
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

/* stos krówek */
const st=$('#stos'),sx=st.getContext('2d');let M,sil,ciala=[],sciany=[],cel=30,sw,sh,kw,petla,widac=false;
function wymiar(){const r=st.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;sw=r.width;sh=r.height;st.width=sw*d;st.height=sh*d;sx.setTransform(d,0,0,d,0,0);
  kw=Math.sqrt(sw*sh*.5*3.6/120);const{Bodies:B,Composite:C}=M;C.clear(sil.world);ciala=[];
  C.add(sil.world,[B.rectangle(sw/2,sh+40,sw*3,80,{isStatic:true}),B.rectangle(-40,0,80,sh*8,{isStatic:true}),B.rectangle(sw+40,0,80,sh*8,{isStatic:true})]);ustaw(cel,true)}
function ustaw(k,naraz){cel=k;if(!sil)return;const{Bodies:B,Composite:C}=M;
  while(ciala.length>cel)C.remove(sil.world,ciala.pop());let i=0;
  while(ciala.length<cel){const b=B.rectangle(kw+Math.random()*(sw-2*kw),-30-(i++)*kw*.3,kw*.94,kw*.26,{angle:Math.random()*3,restitution:.15,friction:.5,chamfer:{radius:kw*.06}});ciala.push(b);C.add(sil.world,b)}
  if(spokoj||naraz&&!widac){for(let j=0;j<500;j++)M.Engine.update(sil,16);maluj()}else graj()}
function maluj(){if(!sil||!kw)return;sx.clearRect(0,0,sw,sh);for(const b of ciala){sx.save();sx.translate(b.position.x,b.position.y);sx.rotate(b.angle);sx.drawImage(sprite,-kw/2,-kw*.145,kw,kw*.289);sx.restore()}}
let ost=0,pop=0;function graj(){ost=performance.now()+7000;if(!petla&&widac)pop=performance.now(),petla=requestAnimationFrame(krok)}
function krok(t){let n=Math.min(70,Math.round((t-pop)/16.7));if(n>0){pop=t;while(n--)M.Engine.update(sil,16.7);maluj()};petla=widac&&t<ost?requestAnimationFrame(krok):0}
new IntersectionObserver(([e])=>{widac=e.isIntersecting;if(widac)M?graj():start()},{rootMargin:'300px'}).observe(st);
function start(){if(start.ok)return;start.ok=1;const s=document.createElement('script');s.src='biblioteki/matter.min.js';s.onload=()=>{M=Matter;sil=M.Engine.create();wymiar();let sz=sw;addEventListener('resize',()=>{if(Math.abs(st.clientWidth-sz)>4){sz=st.clientWidth;wymiar()}})};document.head.append(s)}
st.onpointerdown=e=>{if(!sil||spokoj)return;const r=st.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;for(const b of ciala){const dx=b.position.x-x,dy=b.position.y-y,d=Math.hypot(dx,dy);if(d<kw*2.2)M.Body.setVelocity(b,{x:dx/(d+9)*7,y:-9-Math.random()*6})}graj()};
licz();

/* okazje */
const zk=$$('[role=tab]');zk.forEach((b,i)=>{b.onclick=()=>zk.forEach((z,j)=>{z.setAttribute('aria-selected',i===j);z.tabIndex=i===j?0:-1;$('#'+z.getAttribute('aria-controls')).hidden=i!==j});b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=zk[(i+d+zk.length)%zk.length];n.click();n.focus()}}});
/* smaki */
$$('.lista button').forEach((b,i)=>b.onclick=()=>{$$('.lista button').forEach(q=>q.setAttribute('aria-pressed',q===b));$('#s-img').src=`img/s-${b.dataset.f}.webp`;$('#s-n').textContent=b.textContent;$('#s-o').textContent=b.dataset.o;$('#s-m').textContent='od'+N+(i?43:5)+N+'kg'});
