/* Efeitos do site WeGarden: folha no rato, ramo na margem, folhas para varrer, camadas da cobertura verde. */
const FOLHA='M-0.0 -91.5L5.2 -95.8L8.1 -97.2L9.3 -97.3L10.6 -96.3L11.2 -94.9L11.4 -93.2L11.2 -91.6L10.1 -89.2L4.2 -81.3L2.1 -77.5L1.7 -76.1L1.9 -74.9L3.3 -73.4L5.8 -72.7L9.4 -72.7L13.6 -73.5L19.1 -75.1L22.0 -75.4L23.2 -75.1L24.5 -74.2L24.9 -73.4L24.9 -71.9L23.8 -69.5L20.0 -64.4L15.3 -59.3L9.0 -53.3L7.7 -51.6L7.8 -50.4L8.4 -49.4L10.8 -48.4L13.0 -48.1L17.7 -48.5L20.3 -49.3L22.7 -50.4L26.0 -52.7L28.5 -55.1L30.7 -58.1L30.5 -52.7L30.1 -50.6L28.9 -47.4L26.8 -44.6L25.1 -43.2L18.2 -39.2L14.7 -36.6L13.0 -34.5L11.9 -31.3L11.9 -30.3L13.1 -30.8L24.2 -35.7L32.2 -39.7L32.7 -38.9L32.9 -36.0L32.4 -33.9L31.4 -31.7L29.1 -28.2L25.9 -24.9L20.2 -20.1L12.7 -13.2L5.8 -5.4L2.5 -0.6L-0.1 -37.0L-1.9 -68.4L-1.6 -75.6ZM-27.5 -87.7L-23.9 -84.1L-20.2 -81.1L-16.2 -79.1L-15.0 -78.9L-13.8 -79.0L-13.0 -79.4L-11.7 -81.2L-11.4 -83.2L-12.0 -86.8L-15.2 -93.0L-15.5 -95.0L-15.3 -96.2L-13.7 -98.3L-11.7 -99.7L-10.9 -100.0L-9.4 -99.8L-6.8 -97.9L-5.2 -96.0L-3.0 -92.6L-1.3 -91.5L-3.6 -76.9L-3.7 -55.1L-2.9 -31.1L0.1 -0.4L0.0 0.0L-0.4 -0.3L-8.3 -7.7L-20.7 -19.4L-22.1 -21.4L-23.2 -23.6L-24.8 -29.1L-25.0 -30.1L-20.8 -27.5L-16.7 -26.2L-12.2 -26.3L-8.0 -26.8L-15.4 -32.7L-18.2 -35.5L-21.4 -39.2L-23.5 -42.4L-25.4 -46.3L-25.9 -48.0L-26.3 -51.5L-19.7 -48.2L-13.7 -45.9L-11.4 -45.6L-9.1 -45.9L-7.9 -46.6L-7.3 -47.8L-7.5 -49.3L-8.3 -50.7L-21.2 -64.7L-24.5 -68.9L-26.4 -72.4L-28.0 -76.9L-28.6 -80.8L-28.4 -84.3Z';
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,rato=matchMedia('(hover:hover) and (pointer:fine)').matches;
const pt=()=>document.documentElement.lang!=='en',svgn=(t,a)=>{const x=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)x.setAttribute(k,a[k]);return x};

/* 1. a folha do logótipo no lugar do cursor */
function cursor(){
  if(!rato||document.querySelector('.fcur'))return;
  const c=document.createElement('div');c.className='fcur';c.setAttribute('aria-hidden','true');
  c.innerHTML=`<svg viewBox="-60 -104 120 112"><path d="${FOLHA}"/></svg><b></b>`;document.body.append(c);
  const s=c.firstChild,b=c.lastChild,H=document.documentElement;let x=0,y=0,a=0,alvo=0,viva=false,q=0;
  const pinta=()=>{q=0;a+=(alvo-a)*.18;alvo*=.9;s.style.rotate=(-38+a)+'deg';if(Math.abs(a)+Math.abs(alvo)>.3)q=requestAnimationFrame(pinta)};
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    const t=e.target.closest?e.target:document.body,campo=t.closest('.med label')||!t.closest('.mnt')&&t.closest('input,textarea,select,video,label'),ver=t.closest('.c,.gal'),lig=t.closest('a,button,summary,.cam [data-c],.mnt label,.roda .aro');
    if(!viva){viva=true;H.classList.add('fo')}
    c.classList.toggle('fora',!!campo);c.classList.toggle('lig',!!lig&&!ver);c.classList.toggle('ver',!!t.closest('.c'));b.textContent=pt()?'Ver':'View';
    if(!calmo){alvo=Math.max(-46,Math.min(46,alvo+(e.clientX-x)*.7));if(!q)q=requestAnimationFrame(pinta)}
    x=e.clientX;y=e.clientY;c.style.translate=x+'px '+y+'px';
  },{passive:true});
  H.addEventListener('mouseleave',()=>{viva=false;H.classList.remove('fo')});
}

/* 2. o ramo que cresce na margem com o avanço da página */
let ramoFim=null;
function ramo(){
  ramoFim?.();document.querySelector('.ramo')?.remove();
  const s=svgn('svg',{class:'ramo','aria-hidden':'true'});document.body.append(s);
  let p,f,L,h;
  const faz=()=>{
    const w=s.clientWidth;h=s.clientHeight;s.replaceChildren();if(!w)return;
    let d=`M${w*.62} 0`,m=w*.1,n=Math.max(4,Math.round(h/150)),v=h*.96/n;
    for(let i=0;i<n;i++){const k=i%2?-m:m;d+=`c${k} ${v*.35} ${k} ${v*.65} 0 ${v}`}
    p=svgn('path',{d,fill:'none',stroke:'#7f9d35','stroke-width':1.8,'stroke-linecap':'round'});s.append(p);L=p.getTotalLength();p.style.strokeDasharray=L;
    f=[];const N=Math.round(h/62);
    for(let i=0;i<N;i++){const t=.13+.86*(i+.5)/N,o=p.getPointAtLength(t*L),g=svgn('g',{transform:`translate(${o.x} ${o.y}) rotate(${i%2?138:-138}) scale(${w*.0052*(.8+.35*((i*7)%5)/5)})`}),l=svgn('path',{d:FOLHA});g.append(l);s.append(g);f.push([t,l])}
    corre()};
  const corre=()=>{if(!p)return;const D=document.documentElement,m=D.scrollHeight-innerHeight,t=m>40?Math.min(1,.07+.93*scrollY/m):1;p.style.strokeDashoffset=L*(1-t);for(const[k,l]of f)l.classList.toggle('sim',k<=t)};
  const r=new ResizeObserver(faz);r.observe(s);r.observe(document.body);addEventListener('scroll',corre,{passive:true});
  ramoFim=()=>{r.disconnect();removeEventListener('scroll',corre)};
}

/* 3. folhas caídas sobre o contacto: varrem-se com o rato ou com o dedo */
function varrer(){
  const k=document.querySelector('.k'),x=k?.querySelector('.x');if(!x||k.querySelector('canvas'))return;
  const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');k.prepend(c);
  const m=document.createElement('p');m.className='limpo';m.setAttribute('aria-live','polite');const t=x.querySelector('h2'),dv=document.createElement('div');t.replaceWith(dv);dv.append(t,m);
  const g=c.getContext('2d'),P=new Path2D(FOLHA),COR=['#90b03e','#6f8c2c','#c9a24a','#b5692f','#d9c27a','#a8c25a'];
  let W,H,F=[],q=0,ax=null,ay=null,vis=false,feito=false;
  const dica=()=>{m.textContent=pt()?(rato?'Passe o rato para varrer as folhas.':'Passe o dedo para varrer as folhas.'):(rato?'Move the mouse to sweep the leaves.':'Swipe to sweep the leaves.')};
  const mede=()=>{const r=k.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0)};
  const espalha=()=>{
    mede();feito=false;dica();F=[];const K=k.getBoundingClientRect(),T=[...k.querySelectorAll('h2,.n a,.bt,footer>span,.limpo')].map(e=>e.getBoundingClientRect()).map(r=>[r.left-K.left-26,r.top-K.top-26,r.right-K.left+26,r.bottom-K.top+26]);
    const n=Math.round(Math.max(18,Math.min(52,W*H/17000)));
    for(let i=0,t=0;i<n&&t<n*30;t++){const X=20+Math.random()*(W-40),Y=30+Math.random()*(H-60);if(T.some(r=>X>r[0]&&X<r[2]&&Y>r[1]&&Y<r[3]))continue;i++;
      F.push({x:X,y:Y,ox:X,oy:Y,q:calmo?0:-(60+Math.random()*H*.9),a:Math.random()*6.3,w:0,vx:0,vy:0,s:(W<700?.26:.34)+Math.random()*.3,c:COR[i%COR.length],o:1})}
    corre()};
  let ult=0,falta=0;
  const anda=agora=>{
    q=0;let vivo=false;falta+=Math.min(100,ult?agora-ult:17);ult=agora;
    for(;falta>=16;falta-=16)for(const f of F){ // passos de 16 ms: igual em ecrãs de 60 e de 120 Hz
      if(f.q<0)f.q=Math.min(0,f.q+Math.max(1.2,-f.q*.035));
      f.x+=f.vx;f.y+=f.vy;f.a+=f.w;f.vx*=.955;f.vy*=.955;f.w*=.95;
      if(Math.hypot(f.x-f.ox,f.y-f.oy)>150)f.o-=.022}
    g.clearRect(0,0,W,H);
    for(const f of F){
      if(f.q<0||Math.abs(f.vx)+Math.abs(f.vy)>.05||(f.o<1&&f.o>0))vivo=true;
      if(f.o<=0)continue;
      g.save();g.globalAlpha=f.o;g.translate(f.x+Math.sin(f.q*.02)*26,f.y+f.q);g.rotate(f.a+f.q*.006);g.scale(f.s,f.s);g.translate(0,50);g.fillStyle=f.c;g.fill(P);g.restore()}
    F=F.filter(f=>f.o>0&&f.x>-80&&f.x<W+80&&f.y>-80&&f.y<H+80);
    if(!feito&&F.length<3){feito=true;for(const f of F){f.ox=-999;f.vx=9;f.w=.1}vivo=true;
      m.innerHTML=pt()?'Pronto. Nós tratamos do jardim. <button>Espalhar outra vez</button>':'Done. We take care of the garden. <button>Scatter again</button>';m.querySelector('button').onclick=espalha}
    if(vivo&&vis)corre();else ult=0};
  const corre=()=>{if(!q)q=requestAnimationFrame(anda)};
  const sopra=(X,Y)=>{const r=k.getBoundingClientRect();X-=r.left;Y-=r.top;if(ax!==null){const dx=X-ax,dy=Y-ay,v=Math.min(60,Math.hypot(dx,dy)),R=W<700?64:84;
      if(v>1)for(const f of F){if(f.q<-30)continue;const u=f.x-X,z=f.y-Y,d=Math.hypot(u,z);if(d<R){const p=(1-d/R)*v*.2+.5;f.vx+=dx*.075+u/(d||1)*p;f.vy+=dy*.075+z/(d||1)*p;f.w+=(Math.random()-.5)*.16}}
      corre()}ax=X;ay=Y};
  k.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')sopra(e.clientX,e.clientY)},{passive:true});
  k.addEventListener('pointerleave',()=>ax=null);
  k.addEventListener('touchstart',()=>ax=null,{passive:true});k.addEventListener('touchmove',e=>sopra(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
  let largura=0;new ResizeObserver(()=>{if(F.length||largura){if(Math.abs(k.clientWidth-largura)>4){largura=k.clientWidth;espalha()}}}).observe(k);
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){if(!largura){largura=k.clientWidth;espalha()}else corre()}},{threshold:.25}).observe(k);
  dica();
}

/* 4. camadas da cobertura verde */
function camadas(){
  const k=document.querySelector('.cam');if(!k||k.dataset.ok)return;k.dataset.ok=1;
  const d=[...k.querySelectorAll('details')],g=[...k.querySelectorAll('[data-c]')],b=k.querySelector('.junta');
  const marca=()=>{const i=d.findIndex(x=>x.open);k.classList.toggle('esc',i>=0);g.forEach(x=>x.classList.toggle('sim',+x.dataset.c===i))};
  const abre=v=>{k.classList.toggle('aberta',v);b.textContent=v?b.dataset.j:b.dataset.s;b.setAttribute('aria-pressed',v)};
  b.onclick=()=>{const v=!k.classList.contains('aberta');abre(v);if(!v)d.forEach(x=>x.open=false)};
  d.forEach(x=>x.addEventListener('toggle',()=>{if(x.open){d.forEach(y=>{if(y!==x)y.open=false});abre(true)}marca()}));
  g.forEach(x=>x.addEventListener('click',()=>{const y=d[+x.dataset.c];if(y)y.open=!y.open}));
  abre(false);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>abre(true),350)}},{threshold:.35}).observe(k.querySelector('svg'));
}

/* 5. o jardim ao longo do ano: a folha roda pelos meses */
function ano(){
  const k=document.querySelector('.ano');if(!k||k.dataset.ok)return;k.dataset.ok=1;
  const r=k.querySelector('.roda'),b=[...r.querySelectorAll('button')],t=[...k.querySelectorAll('.mes')];let m=-1,g=0;
  k.querySelector('.meses').classList.add('ok');
  const vai=i=>{if(i===m)return;const d=((i*30-g)%360+540)%360-180;g+=d;m=i;r.style.cssText=b[i].dataset.s+';--ang:'+g+'deg';b.forEach((x,j)=>x.setAttribute('aria-pressed',j===i));t.forEach((x,j)=>x.classList.toggle('sim',j===i))};
  const onde=e=>{const q=r.getBoundingClientRect(),x=e.clientX-q.left-q.width/2,y=e.clientY-q.top-q.height/2;return[Math.hypot(x,y)/q.width*2,(Math.round(Math.atan2(x,-y)/Math.PI*6)+12)%12]};
  let puxa=false;
  r.addEventListener('pointerdown',e=>{const[d,i]=onde(e);if(e.button||d<.76||d>1.06)return;puxa=true;vai(i);try{r.setPointerCapture(e.pointerId)}catch{}});
  r.addEventListener('pointermove',e=>{if(puxa)vai(onde(e)[1])});
  for(const f of['pointerup','pointercancel'])r.addEventListener(f,()=>puxa=false);
  b.forEach((x,i)=>{x.addEventListener('click',()=>vai(i));x.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();const n=(i+d+12)%12;b[n].focus();vai(n)}})});
  vai(new Date().getMonth());
}

/* põe o resumo no pedido, sem apagar o que o cliente escreveu; um resumo novo substitui o anterior */
let posto='';
function juntar(v){
  const c=document.getElementById('info');
  c.value=posto&&c.value.includes(posto)?c.value.replace(posto,()=>v):(c.value.trim()?c.value.trimEnd()+'\n\n':'')+v;posto=v;c.rows=Math.max(4,c.value.split('\n').length+1);
  document.getElementById('orc').scrollIntoView({behavior:calmo?'auto':'smooth',block:'start'});
}
/* 7. já tenho jardim: recolhe medidas, estado, acessos e fotografias */
function existente(){
  const k=document.querySelector('.ext');if(!k||k.dataset.pronto)return;k.dataset.pronto=1;
  const T=JSON.parse(k.dataset.t),$=s=>k.querySelector(s),fs=[...k.querySelectorAll('fieldset')],fim=$('.fim'),fotos=[...k.querySelectorAll('[type=file]')],med=[...k.querySelectorAll('[data-m]')];
  const v=n=>$('[name="ext-'+n+'"]:checked')?.value,n=m=>Math.max(0,Math.round(+$('[data-m='+m+']').value||0));
  const B=[...document.querySelectorAll('.modo button')],S=[document.querySelector('.mnt:not(.ext)'),k];
  B.forEach((b,i)=>b.addEventListener('click',()=>{B.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));S.forEach((x,j)=>x.hidden=i!==j)}));
  const muda=()=>{
    const on=new Set(['e:'+(v('e')||'moradia'),'g:'+v('g')]);
    if(n('relvado'))on.add('r:'+(v('c')||'cuidado'));else on.delete('g:auto');if(n('canteiros'))on.add('canteiros');if(n('sebes'))on.add('h:'+(v('h')||'media'));
    for(let i=0;i<Math.min(5,n('arvores'));i++)on.add('a'+i+':'+(i&&v('a')==='alta'?'media':v('a')||'media'));
    k.querySelectorAll('[data-q]').forEach(g=>g.classList.toggle('on',on.has(g.dataset.q)));
    $('[data-k=h]').hidden=!n('sebes');$('[data-k=a]').hidden=!n('arvores');
    const R=fs.filter(f=>!f.hidden&&!'mf'.includes(f.dataset.k)),tot=R.length+med.length+3,ja=R.filter(f=>f.querySelector(':checked')).length+med.filter(x=>x.value!=='').length+Math.min(3,fotos.filter(x=>x.files.length).length);
    $('progress').max=tot;$('progress').value=ja;$('.tp').textContent=ja===tot?T.cheio:ja+' '+T.de+' '+tot+' '+T.meio;fim.textContent='';return[ja,tot]};
  k.addEventListener('change',muda);k.addEventListener('input',e=>{if(e.target.dataset.m)muda()});
  fotos.forEach(x=>x.addEventListener('change',()=>{const l=x.parentNode;l.querySelector('img')?.remove();const f=x.files[0];l.classList.toggle('tem',!!f);if(f){const i=new Image();i.alt='';i.src=URL.createObjectURL(f);i.onload=()=>URL.revokeObjectURL(i.src);l.prepend(i)}}));
  let minhas=[];
  $('.bt').onclick=()=>{
    const L=[T.tit];
    for(const f of fs){if(f.hidden||f.dataset.k==='f')continue;
      if(f.dataset.k==='m')for(const x of med)L.push('- '+x.parentNode.firstChild.textContent+': '+(x.value===''?T.falta:n(x.dataset.m)));
      else L.push('- '+f.querySelector('legend').textContent+': '+(f.querySelector(':checked')?.nextElementSibling.textContent.toLowerCase()||T.falta))}
    const F=fotos.flatMap(x=>[...x.files]);L.push('- '+T.fotos+': '+F.length+' '+T.de+' '+fotos.length);
    const alvo=document.getElementById('fotos');if(alvo&&(F.length||minhas.length)){const d=new DataTransfer();[...alvo.files].filter(x=>!minhas.includes(x)).concat(F).forEach(x=>d.items.add(x));alvo.files=d.files;minhas=F}
    if(v('n'))document.getElementById('servico').selectedIndex=v('n')==='renovar'?2:0;
    juntar(L.join('\n'));fim.textContent=T.ok};
  muda();
}

/* 6. monte o seu jardim: as escolhas mudam o desenho e seguem no pedido */
function montar(){
  const k=document.querySelector('.mnt');if(!k||k.dataset.pronto)return;k.dataset.pronto=1;
  const esc=n=>[...k.querySelectorAll('[name="mnt-'+n+'"]:checked')],fim=k.querySelector('.fim'),m2=k.querySelector('[type=number]');let area='';
  const muda=()=>{const on=new Set(['e','l','s','t','q','u'].flatMap(n=>esc(n).map(x=>n+':'+x.value))),a=esc('u').length>0;if(!on.has('q:relvado'))on.delete('t:nenhum');k.dataset.s=esc('s')[0].value;
    k.querySelectorAll('[data-q]').forEach(g=>g.classList.toggle('on',on.has(g.dataset.q)));
    k.querySelector('.pl').textContent=esc('s')[0].dataset[a?'a':'p'];k.querySelector('.es').textContent=esc('l')[0].dataset.p;k.querySelector('.tp').textContent=esc('t')[0].dataset.p;k.querySelector('.an').hidden=!a;fim.textContent=''};
  k.addEventListener('change',muda);
  k.querySelector('.bt').onclick=()=>{const L=[k.dataset.tit],n=Math.max(0,Math.round(+m2.value||0));
    for(const f of k.querySelectorAll('fieldset')){const w=f.dataset.k==='m'?(n?[n+' m²']:[]):[...f.querySelectorAll(':checked')].map(x=>x.nextElementSibling.textContent.toLowerCase());if(w.length)L.push('- '+f.querySelector('legend').textContent+': '+w.join('; '))}
    const A=document.getElementById('area');if(n&&(!A.value||A.value===area))A.value=area=''+n;
    document.getElementById('servico').selectedIndex=1;juntar(L.join('\n'));fim.textContent=k.dataset.ok};
  muda();
}

/* painel dos serviços */
function servicos(){
  const d=[...document.querySelectorAll('.srv details')],g=matchMedia('(min-width:861px)');
  d.forEach(x=>{x.firstElementChild.addEventListener('click',ev=>{if(x.open&&g.matches)ev.preventDefault()});
    x.addEventListener('toggle',()=>{if(x.open)d.forEach(y=>{if(y!==x)y.open=false})})});
  const c=()=>d.forEach(x=>x.querySelector('img').loading='eager');document.readyState==='complete'?c():addEventListener('load',c);
}
function efeitos(){for(const f of[servicos,cursor,ramo,varrer,camadas,ano,montar,existente])try{f()}catch(e){console.error(e)}}
