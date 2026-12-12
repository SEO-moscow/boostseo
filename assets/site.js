(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('navigation');
  const narrow = matchMedia('(max-width: 800px)');
  function toggleMenu(open) { nav.classList.toggle('open',open); menu.setAttribute('aria-expanded',String(open)); }
  function syncMenu() { menu.hidden=!narrow.matches; toggleMenu(false); }
  syncMenu(); narrow.addEventListener('change',syncMenu);
  menu.addEventListener('click',()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true'));
  nav.addEventListener('click',e=>{if(e.target.closest('a') && narrow.matches) toggleMenu(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){toggleMenu(false);menu.focus();}});
  const photo=document.querySelector('.portrait-photo');
  // The actual photo is shown only after a successful decode. The local brand artwork stays visible if both sources fail.
  const candidates=[photo.dataset.local,photo.dataset.remote];
  function tryPhoto(i){if(i>=candidates.length)return; const test=new Image();test.onload=()=>{photo.src=test.src;photo.alt=photo.dataset.alt;photo.hidden=false;};test.onerror=()=>tryPhoto(i+1);test.src=candidates[i];}
  // Allow the owner to supply a local portrait explicitly. Otherwise try the original remote photo.
  if(photo.dataset.localEnabled==='true')tryPhoto(0);else tryPhoto(1);
  photo.addEventListener('error',()=>{photo.hidden=true;});
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){if(!motion.matches)entry.target.classList.add('reveal-active');observer.unobserve(entry.target);}}},{threshold:.13});
    document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
  }
  const progress=document.querySelector('.reading-progress span');
  let pending=false;
  function updateProgress(){const max=root.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0)+'%';pending=false;}
  addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(updateProgress);}},{passive:true});addEventListener('resize',updateProgress,{passive:true});updateProgress();
  const copy=document.querySelector('.copy-email');
  const status=document.querySelector('.copy-status');
  if(navigator.clipboard && window.isSecureContext){copy.hidden=false;copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(copy.dataset.copy);status.textContent='Email скопирован.';}catch{status.textContent='Не удалось скопировать. Выделите адрес вручную.';}});}
})();
