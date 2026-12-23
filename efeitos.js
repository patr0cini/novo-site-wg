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
    const t=e.target.closest?e.target:document.body,campo=t.closest('.do')||t.closest('.med label')||!t.closest('.mnt')&&t.closest('input,textarea,select,video,label'),ver=t.closest('.c,.gal'),lig=t.closest('a,button,summary,.cam [data-c],.mnt label,.mv,.roda .aro');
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
  const v=n=>$('[name="ext-'+n+'"]:checked')?.value,n=m=>$('[data-m='+m+']').parentNode.hidden?0:Math.max(0,Math.round(+$('[data-m='+m+']').value||0));
  const B=[...document.querySelectorAll('.modo button')],S=[document.querySelector('.mnt:not(.ext)'),k];
  B.forEach((b,i)=>b.addEventListener('click',()=>{B.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));S.forEach((x,j)=>x.hidden=i!==j)}));
  const muda=()=>{
    const so=SO.includes(v('e')),on=new Set(['e:'+(v('e')||'moradia'),'w:'+(v('c')||'cuidado'),'i:'+v('i'),...['auto','mao'].filter(x=>$('[name=ext-g][value='+x+']').checked).map(x=>'g:'+x)]);
    med.forEach(x=>x.parentNode.hidden=(x.dataset.m==='area')!==so);textos(k,so);$('[data-k=i]').hidden=$('[data-k=v]').hidden=v('e')!=='vertical';$('[data-k=p]').hidden=v('e')!=='cobertura';if(so){on.delete('g:mao')}
    if(n('relvado'))on.add('r:'+(v('c')||'cuidado'));else on.delete('g:auto');if(n('canteiros'))on.add('canteiros');if(n('sebes'))on.add('h:'+(v('h')||'media'));
    for(let i=0;i<Math.min(5,n('arvores'));i++)on.add('a'+i+':'+(i&&v('a')==='alta'?'media':v('a')||'media'));
    k.querySelectorAll('[data-q]').forEach(g=>g.classList.toggle('on',cumpre(on,g)));
    $('[data-k=h]').hidden=!n('sebes');$('[data-k=a]').hidden=!n('arvores');
    const R=fs.filter(f=>!f.hidden&&!'mf'.includes(f.dataset.k)),MD=med.filter(x=>!x.parentNode.hidden),tot=R.length+MD.length+3,ja=R.filter(f=>f.querySelector(':checked')).length+MD.filter(x=>x.value!=='').length+Math.min(3,fotos.filter(x=>x.files.length).length);
    $('progress').max=tot;$('progress').value=ja;$('.tp').textContent=ja===tot?T.cheio:ja+' '+T.de+' '+tot+' '+T.meio;fim.textContent='';return[ja,tot]};
  multipla(k);k.addEventListener('change',muda);k.addEventListener('input',e=>{if(e.target.dataset.m)muda()});
  fotos.forEach(x=>x.addEventListener('change',()=>{const l=x.parentNode;l.querySelector('img')?.remove();const f=x.files[0];l.classList.toggle('tem',!!f);if(f){const i=new Image();i.alt='';i.src=URL.createObjectURL(f);i.onload=()=>URL.revokeObjectURL(i.src);l.prepend(i)}}));
  $('.bt').onclick=()=>{
    const L=[T.tit];
    for(const f of fs){if(f.hidden||f.dataset.k==='f')continue;
      if(f.dataset.k==='m'){for(const x of med)if(!x.parentNode.hidden)L.push('- '+x.parentNode.firstChild.textContent+': '+(x.value===''?T.falta:n(x.dataset.m)))}
      else L.push(rotulo(f)+([...f.querySelectorAll(':checked')].map(x=>x.nextElementSibling.textContent.toLowerCase()).join('; ')||T.falta))}
    const F=fotos.flatMap(x=>[...x.files]);L.push('- '+T.fotos+': '+F.length+' '+T.de+' '+fotos.length);
    anexa(F);
    if(v('n'))document.getElementById('servico').selectedIndex=$('[name=ext-n][value=renovar]').checked?2:0;
    juntar(L.join('\n'));fim.textContent=T.ok};
  muda();
}

/* 6. monte o seu jardim: as escolhas mudam o desenho, as peças arrastam-se e tudo segue no pedido */
let anexos=[];
function anexa(F){const c=document.getElementById('fotos');if(!c||!(F.length||anexos.length))return;const d=new DataTransfer();[...c.files].filter(x=>!anexos.includes(x)).concat(F).forEach(x=>d.items.add(x));c.files=d.files;anexos=F}
/* escolha múltipla: uma opção com data-so exclui as outras */
const SO=['cobertura','vertical'];
function textos(k,so){k.querySelectorAll('[data-alt]').forEach(x=>{x.dataset.base??=x.textContent;x.textContent=so?x.dataset.alt:x.dataset.base})}
/* data-q="a&!b": aparece com a e sem b */
const cumpre=(on,g)=>g.dataset.q.split('&').every(c=>c[0]==='!'?!on.has(c.slice(1)):on.has(c));
const rotulo=f=>{const t=f.querySelector('legend').textContent;return '- '+t+(t.endsWith('?')?' ':': ')};
function multipla(k){k.addEventListener('change',e=>{const x=e.target;if(x.type!=='checkbox'||!x.checked)return;k.querySelectorAll('[name="'+x.name+'"]').forEach(y=>{if(y!==x&&(x.hasAttribute('data-so')||y.hasAttribute('data-so')))y.checked=false})})}
function montar(){
  const k=document.querySelector('.novo');if(!k||k.dataset.pronto)return;k.dataset.pronto=1;
  const T=JSON.parse(k.dataset.t),$=s=>k.querySelector(s),$$=s=>[...k.querySelectorAll(s)],esc=n=>$$('[name="mnt-'+n+'"]:checked'),val=n=>esc(n)[0]?.value,svg=$('svg'),cx=$('.mvs'),M=$$('.mv'),fim=$('.fim'),m2=$('[type=number]');let area='';
  /* arrastar: u e v são as coordenadas do terreno (0 a 1); os edifícios ficam de fora */
  const RX=262,RY=131,CASA={moradia:[[0,0,.6,.35]],terraco:[[0,0,.47,.29]],condominio:[[0,0,.53,.28],[0,.28,.22,.93]]};
  const S=new Map(M.map(g=>{const u=+g.dataset.cu,v=+g.dataset.cv,[a,b]=g.dataset.f.split(',').map(Number);return[g,{u0:u,v0:v,u,v,a,b}]}));
  const livre=(p,u,v)=>u-p.a>=0&&u+p.a<=1&&v-p.b>=0&&v+p.b<=1&&!(CASA[val('e')]||[]).some(c=>u+p.a>c[0]&&u-p.a<c[2]&&v+p.b>c[1]&&v-p.b<c[3]);
  const poe=g=>{const p=S.get(g),x=p.u-p.u0,y=p.v-p.v0;g.setAttribute('transform','translate('+((x-y)*RX).toFixed(1)+' '+((x+y)*RY).toFixed(1)+')')};
  const ordena=()=>{const f=document.activeElement,o=[...S].sort((a,b)=>a[1].u+a[1].v-b[1].u-b[1].v).map(x=>x[0]);if(o.some((g,i)=>cx.children[i]!==g)){cx.append(...o);if(S.has(f))f.focus({preventScroll:true})}};
  const leva=(g,u,v)=>{const p=S.get(g);if(livre(p,u,v)){p.u=u;p.v=v}else if(livre(p,u,p.v))p.u=u;else if(livre(p,p.u,v))p.v=v;else return;poe(g);ordena()};
  const repoe=()=>{for(const[g,p]of S){p.u=p.u0;p.v=p.v0;poe(g)}ordena()};
  let pega=null;const onde=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()),x=q.x/RX,y=q.y/RY;return[(x+y)/2,(y-x)/2]};
  svg.addEventListener('pointerdown',e=>{const g=e.target.closest('.mv');if(!g||e.button)return;const[u,v]=onde(e),p=S.get(g);pega=[g,p.u-u,p.v-v];g.classList.add('pega');try{svg.setPointerCapture(e.pointerId)}catch{}e.preventDefault();g.focus({preventScroll:true})});
  svg.addEventListener('pointermove',e=>{if(pega){const[u,v]=onde(e);leva(pega[0],u+pega[1],v+pega[2])}});
  for(const f of['pointerup','pointercancel'])svg.addEventListener(f,()=>{pega?.[0].classList.remove('pega');pega=null});
  svg.addEventListener('keydown',e=>{const g=e.target.closest('.mv'),d={ArrowRight:[.02,-.02],ArrowLeft:[-.02,.02],ArrowUp:[-.02,-.02],ArrowDown:[.02,.02]}[e.key];if(g&&d){e.preventDefault();const p=S.get(g);leva(g,p.u+d[0],p.v+d[1])}});
  $('.rp').onclick=repoe;
  $('.nt').onclick=e=>{const n=k.classList.toggle('noite');e.target.textContent=n?T.dia:T.noite;e.target.setAttribute('aria-pressed',n)};
  /* passos */
  const B=$$('.pas button'),D=$$('.passo'),ha=()=>SO.includes(val('e'))?[0,3]:[0,1,2,3],passo=(n,rola)=>{B.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));D.forEach((d,i)=>d.hidden=i!==n);if(rola){const r=$('.op').getBoundingClientRect(),t=innerWidth<=760?$('.des').offsetHeight+8:12;if(r.top<0||r.top>innerHeight*.6)scrollBy({top:r.top-t,behavior:calmo?'auto':'smooth'})}};
  B.forEach((b,i)=>b.onclick=()=>passo(i));const segue=i=>ha().find(x=>x>i);$$('.sg').forEach((b,i)=>b.onclick=()=>{const n=segue(i);passo(n,true);B[n].focus({preventScroll:true})});
  const seg=$('.sg').textContent.split(':')[0];
  const muda=()=>{const so=SO.includes(val('e')),on=new Set((so?['e','y','i']:['e','l','s','t','q','u']).flatMap(n=>esc(n).map(x=>n+':'+x.value))),a=!so&&esc('u').length>0,n=so?0:+val('a');K=esc('k').map(x=>x.value).filter(x=>x!=='livre');
    for(let i=1;i<=n;i++){const t=K[(i-1)%K.length];on.add('a'+i);if(t==='fruto')on.add('f'+i);const g=$('.mv[data-q=a'+i+']'),c={oliveira:'#9aa886',caduca:'#8fb03a',fruto:'#4f7a35'}[t];c?g.style.setProperty('--arv',c):g.style.removeProperty('--arv')}
    k.dataset.s=val('s');
    $$('[data-q]').forEach(g=>{const s=cumpre(on,g);g.classList.toggle('on',s);if(S.has(g))g.setAttribute('tabindex',s?0:-1)});
    for(const[g,p]of S)if(!livre(p,p.u,p.v)){p.u=p.u0;p.v=p.v0;poe(g)}ordena();
    for(const x of $$('[data-para]'))x.hidden=!on.has('q:'+x.dataset.para);
    const V=so?'emstd'+(val('e')==='cobertura'?'yz':'ig'):'emoslaqutd'+(n?'k':'')+(on.has('q:vertical')||on.has('q:cobertura')?'w':'');$$('fieldset').forEach(f=>f.hidden=!V.includes(f.dataset.k));
    const h=ha();B.forEach((b,i)=>{b.hidden=!h.includes(i);b.querySelector('b').textContent=h.indexOf(i)+1});$$('.sg').forEach((b,i)=>b.textContent=seg+': '+B[segue(i)].lastChild.textContent.trim().toLowerCase());
    textos(k,so);k.classList.toggle('dentro',on.has('e:vertical')&&on.has('i:interior'));$('.rp').hidden=so;$('.pp').hidden=so;$('.es').hidden=so;
    $('.pl').textContent=esc('s')[0].dataset[a?'a':'p'];$('.es').textContent=esc('l')[0].dataset.p;$('.tp').textContent=esc('t')[0].dataset.p;$('.an').hidden=!a;fim.textContent=''};
  multipla(k);
  k.addEventListener('change',e=>{if(e.target.name==='mnt-k'){const n=esc('k').length;if(!n)$('[data-so]').checked=true;if(e.target.checked&&n>+val('a'))$('[name=mnt-a][value="'+Math.min(3,n)+'"]').checked=true}muda()});
  /* o desenho como imagem, para seguir com o pedido */
  const imagem=async()=>{
    const c=svg.cloneNode(true),O=[...svg.querySelectorAll('.cp,[class^=fl],.sl')],N=[...c.querySelectorAll('.cp,[class^=fl],.sl')];
    O.forEach((x,i)=>{const y=getComputedStyle(x);N[i].setAttribute('style','fill:'+y.fill+';opacity:'+y.opacity)});
    c.querySelectorAll('[data-q]:not(.on),.lz').forEach(x=>x.remove());c.setAttribute('width',1110);c.setAttribute('height',1140);
    const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c));await i.decode();
    const t=document.createElement('canvas');t.width=1110;t.height=1140;const g=t.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1110,1140);g.drawImage(i,0,0,1110,1140);
    const b=await new Promise(r=>t.toBlob(r,'image/png'));return new File([b],T.nome,{type:'image/png'})};
  $('.jt').onclick=async()=>{const L=[T.tit],n=Math.max(0,Math.round(+m2.value||0));
    for(const f of $$('fieldset')){if(f.hidden)continue;if(f.dataset.k==='w'){for(const x of f.querySelectorAll('label:not([hidden])')){const q=Math.max(0,Math.round(+x.querySelector('input').value||0));L.push('- '+x.querySelector('.nm').textContent+': '+(q?q+' m²':T.falta))}continue}const w=f.dataset.k==='m'?(n?[n+' m²']:[]):[...f.querySelectorAll(':checked')].map(x=>x.nextElementSibling.textContent.toLowerCase());if(w.length)L.push(rotulo(f)+w.join('; '))}
    let ok=true;try{anexa([await imagem()]);L.push('- '+T.anexo)}catch(e){ok=false;console.error(e)}
    const A=document.getElementById('area');if(n&&(!A.value||A.value===area))A.value=area=''+n;
    document.getElementById('servico').selectedIndex=1;juntar(L.join('\n'));fim.textContent=ok?T.ok:T.ok.replace(/, .*?\./,'.')};
  muda();
}

/* painel dos serviços */
function servicos(){
  const d=[...document.querySelectorAll('.srv details')],g=matchMedia('(min-width:861px)');
  d.forEach(x=>{x.firstElementChild.addEventListener('click',ev=>{if(x.open&&g.matches)ev.preventDefault()});
    x.addEventListener('toggle',()=>{if(x.open)d.forEach(y=>{if(y!==x)y.open=false})})});
  const c=()=>d.forEach(x=>x.querySelector('img').loading='eager');document.readyState==='complete'?c():addEventListener('load',c);
}
/* botão de orçamento que acompanha a página: só quando não há outro à vista */
let vigia;
function fixo(){
  if(vigia){removeEventListener('scroll',vigia);removeEventListener('resize',vigia)}
  const b=document.querySelector('.fx');if(!b)return vigia=null;
  const V=[...document.querySelectorAll('header .po,.conv,.pq .bt,.tr .bt,.k')];
  vigia=()=>b.classList.toggle('on',!V.some(x=>{const r=x.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}));
  addEventListener('scroll',vigia,{passive:true});addEventListener('resize',vigia);vigia();
}
/* os convites levam ao simulador já na opção certa */
let aberto='';
function abrir(){
  document.querySelectorAll('a[href]').forEach(a=>{if(a.matches('.bt'))a.addEventListener('click',()=>{aberto=a.dataset.abre||'';try{sessionStorage.setItem('abre',aberto)}catch{}})});
  const m=document.querySelectorAll('.modo button');if(!m.length)return;
  let q=aberto;try{q=q||sessionStorage.getItem('abre')||'';sessionStorage.removeItem('abre')}catch{}aberto='';
  const[t,e,md]=q.split(':');if(t==='ext')m[1].click();
  if(e)document.querySelector((t==='ext'?'[name=ext-e]':'[name=mnt-e]')+'[value='+e+']')?.click();
  if(md)for(const x of md.split(',')){const[c,n]=x.split('='),i=document.querySelector('.ext [data-m="'+c+'"]');if(i){i.value=n;i.dispatchEvent(new Event('input',{bubbles:true}))}}
}
/* quanto tempo leva o jardim: horas por ano e sábados ocupados */
function tempo(){
  const k=document.querySelector('.tmp');if(!k||k.dataset.pronto)return;k.dataset.pronto=1;
  const T=JSON.parse(k.dataset.t),C=Object.keys(T.t),de=c=>document.getElementById('tp-'+c),val=c=>c==='rega'?+de(c).checked:+de(c).value,li=c=>document.querySelector('.tc [data-k='+c+']'),F=[...k.querySelectorAll('.sab svg')];
  const lingua=document.documentElement.lang,num=(x,d=0)=>x.toLocaleString(lingua,{maximumFractionDigits:d});
  const muda=()=>{
    const H={};let tot=0;
    for(const c of C){const[f,u,n]=T.t[c],q=val(c);H[c]=q?(f+(c==='rega'?0:u*q))*n/60:0;tot+=H[c];if(c!=='rega'){const i=de(c);i.previousElementSibling.textContent=(num(q)+' '+i.dataset.un).trim();i.style.setProperty('--p',q/i.max*100+'%')}}
    const mx=Math.max(...Object.values(H),1);
    for(const c of C){const x=li(c);x.hidden=!H[c];x.querySelector('.h').textContent=num(H[c],1)+' h';x.querySelector('i').style.width=H[c]/mx*100+'%'}
    /* arredonda por defeito */
    const h=Math.floor(tot),d=Math.floor(tot/8);
    k.querySelector('.gr b').textContent=d||'';k.querySelector('.gr span').textContent=d?T.s:tot?T.pouco:T.zero;
    k.querySelector('.hh').textContent=tot?num(h)+' '+(h===1?T.h1:T.h):'';F.forEach((x,i)=>x.classList.toggle('on',i<d));
    k.querySelector('.bt').dataset.abre='ext::'+C.filter(c=>c!=='rega').map(c=>c+'='+val(c)).join();
  };
  k.addEventListener('input',muda);muda();
}
/* visão, missão e valores: a flor abre com o rato, com o toque ou com o teclado */
function flores(){
  const k=document.querySelector('.flores');if(!k||k.dataset.pronto)return;k.dataset.pronto=1;k.classList.add('js');
  const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,N=40,W=640,H=480,DUR=2300;
  for(const f of k.querySelectorAll('.flor')){
    const b=f.querySelector('button'),d=document.createElement('small'),c=document.createElement('canvas');let im,ja=0;
    d.textContent=rato?k.dataset.r:k.dataset.t;b.append(d);c.width=W;c.height=H;c.setAttribute('aria-hidden','true');f.append(c);b.setAttribute('aria-expanded',false);
    const carrega=()=>{if(im||calmo)return im;const u=f.dataset.u;im=new Image();im.src=typeof F==='object'&&F[u.replace(/^img\//,'')]||u;im.ok=im.decode().then(()=>1,()=>0);return im};
    const mostra=()=>{f.classList.remove('abre');f.classList.add('on');b.setAttribute('aria-expanded',true)};
    const abre=async()=>{
      if(ja)return;ja=1;if(calmo)return mostra();
      f.classList.add('abre');
      if(!await Promise.race([carrega().ok,new Promise(r=>setTimeout(r,3000))]))return mostra();
      const x=c.getContext('2d');let t0,q=-1;
      const passo=t=>{t0??=t;const n=Math.min(N-1,Math.floor((t-t0)/DUR*N));if(n!==q){q=n;x.clearRect(0,0,W,H);x.drawImage(im,n%8*W,Math.floor(n/8)*H,W,H,0,0,W,H)}
        if(t-t0<DUR+250)requestAnimationFrame(passo);else mostra()};
      f.classList.add('ve');requestAnimationFrame(passo);
    };
    f.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')abre()});
    f.addEventListener('click',abre);
    if('IntersectionObserver' in window){const o=new IntersectionObserver(v=>{if(v.some(e=>e.isIntersecting)){o.disconnect();carrega()}},{rootMargin:'700px'});o.observe(f)}
  }
}
function desenho(){
  for(const k of document.querySelectorAll('.do')){
    if(k.dataset.pronto)continue;k.dataset.pronto=1;k.classList.add('js');
    const i=k.querySelector('input');let q=0,mexeu=false,arr=false;
    const poe=v=>{v=Math.max(0,Math.min(100,v));k.style.setProperty('--x',v+'%');i.value=v};
    const fim=()=>{mexeu=true;cancelAnimationFrame(q);k.classList.add('visto')},vai=e=>{const r=k.getBoundingClientRect();poe((e.clientX-r.left)/r.width*100)};
    k.addEventListener('pointerdown',e=>{if(e.button)return;arr=true;fim();k.setPointerCapture(e.pointerId);vai(e)});
    k.addEventListener('pointermove',e=>{if(arr)vai(e)});
    for(const n of ['pointerup','pointercancel'])k.addEventListener(n,()=>{if(arr)i.focus({preventScroll:true});arr=false});
    k.addEventListener('dragstart',e=>e.preventDefault());
    i.addEventListener('input',()=>{fim();poe(+i.value)});
    if(calmo)continue;
    // começa toda em desenho; ao chegar ao ecrã, a obra aparece sozinha até perto do meio
    poe(0);
    const ve=()=>{if(!k.isConnected||mexeu)return tira();const r=k.getBoundingClientRect();if(r.top+r.height*.5<innerHeight&&r.bottom>0){tira();let t0;
      const p=t=>{t0??=t;const z=Math.min(1,Math.max(0,(t-t0-700)/2200));poe(46*(z<.5?4*z*z*z:1-(-2*z+2)**3/2));if(z<1&&!mexeu)q=requestAnimationFrame(p)};q=requestAnimationFrame(p)}},tira=()=>removeEventListener('scroll',ve);
    addEventListener('scroll',ve,{passive:true});ve();
  }
}
function efeitos(){for(const f of[flores,desenho,tempo,servicos,cursor,ramo,varrer,camadas,ano,montar,existente,fixo,abrir])try{f()}catch(e){console.error(e)}}
