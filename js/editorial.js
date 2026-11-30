/* Interações experimentais; os dados vêm dos cartões HTML existentes. */
(() => {
  const hero=document.querySelector('.hero'), cover=document.querySelector('.editorial-cover');
  if(!hero||!cover)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const cards=[...document.querySelectorAll('#projetos .project-card')];
  let index=0,paused=false,visible=true,hovered=false,typed=0,letter=0,hold=0;
  const messages=['Autenticidade, honestidade e justiça.','Somos definidos pelos princípios e valores que carregamos.','Criar soluções que agregam valor.'];
  const message=hero.querySelector('.editorial-message'), pause=hero.querySelector('.editorial-pause');
  const show=()=>{if(!cards.length)return;const c=cards[index];cover.setAttribute('aria-expanded','false');cover.setAttribute('aria-label','Abrir projeto '+c.querySelector('h3').textContent);hero.querySelector('.editorial-book-image').src=c.querySelector('img').src;hero.querySelector('.editorial-book-title').textContent=c.querySelector('h3').textContent;hero.querySelector('.editorial-book-heading').textContent=c.querySelector('h3').textContent;hero.querySelector('.editorial-book-text').textContent=c.querySelector('.project-body > p:not(.project-category)').textContent;const link=hero.querySelector('.editorial-book-link'), original=c.querySelector('a');link.href=original.getAttribute('href')||'#projetos';link.textContent=original.textContent.trim();if(original.hasAttribute('download'))link.setAttribute('download',original.getAttribute('download'));else link.removeAttribute('download');};
  const next=(delta)=>{index=(index+delta+cards.length)%cards.length;show();};
  show();
  cover.addEventListener('click',()=>{const open=cover.getAttribute('aria-expanded')==='true';cover.setAttribute('aria-expanded',String(!open));cover.setAttribute('aria-label',(open?'Abrir projeto ':'Fechar projeto ')+hero.querySelector('.editorial-book-title').textContent);});
  cover.addEventListener('keydown',e=>{if(e.key==='Escape'){cover.setAttribute('aria-expanded','false');}});
  hero.querySelectorAll('[data-book]').forEach(b=>b.addEventListener('click',()=>next(Number(b.dataset.book))));
  const book=hero.querySelector('.editorial-book');book.addEventListener('pointerenter',()=>hovered=true);book.addEventListener('pointerleave',()=>hovered=false);
  if('IntersectionObserver'in window)new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(hero);
  pause.addEventListener('click',()=>{paused=!paused;pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'Retomar animações':'Pausar animações';});
  const active=()=>!paused&&!reduce.matches&&visible&&!document.hidden;
  setInterval(()=>{if(active()&&!hovered&&!book.contains(document.activeElement)&&cover.getAttribute('aria-expanded')==='false'&&cards.length>1)next(1);},5500);
  message.textContent=reduce.matches?messages[0]:'';
  setInterval(()=>{if(reduce.matches){message.textContent=messages[letter];return;}if(!active())return;if(typed<messages[letter].length){typed++;message.textContent=messages[letter].slice(0,typed);}else if(++hold>48){hold=0;typed=0;letter=(letter+1)%messages.length;}},65);
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){const spot=document.createElement('div');spot.className='editorial-spot';spot.setAttribute('aria-hidden','true');hero.append(spot);hero.addEventListener('pointermove',e=>{if(reduce.matches||paused)return;const r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;hero.style.setProperty('--spot-x',x+'px');hero.style.setProperty('--spot-y',y+'px');hero.style.setProperty('--ed-x',((x/r.width-.5)*15)+'px');hero.style.setProperty('--ed-y',((y/r.height-.5)*10)+'px');});hero.addEventListener('pointerleave',()=>{for(const [k,v] of [['--spot-x','-200px'],['--spot-y','-200px'],['--ed-x','0px'],['--ed-y','0px']])hero.style.setProperty(k,v);});}
  if(!reduce.matches){const splash=document.createElement('div');splash.className='editorial-splash';splash.innerHTML='<strong>LOGAN<br>LUCKY</strong><button type="button">Pular introdução</button>';document.body.append(splash);let closed=false;const close=()=>{if(closed)return;closed=true;splash.classList.add('is-done');splash.inert=true;setTimeout(()=>splash.remove(),750);};splash.querySelector('button').addEventListener('click',close);window.addEventListener('keydown',close,{once:true});setTimeout(close,1800);}
})();