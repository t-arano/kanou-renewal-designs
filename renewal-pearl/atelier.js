(() => {
  'use strict';
  const root=document.documentElement, opening=document.querySelector('.opening'), held=document.querySelector('.held');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'), mobile=matchMedia('(max-width: 760px)');
  const frames=[...document.querySelectorAll('[data-drift]')];
  const menu=document.querySelector('#menu'), toggle=document.querySelector('.menu-toggle');
  toggle.addEventListener('click',()=>{menu.showModal();toggle.setAttribute('aria-expanded','true');menu.querySelector('.menu-close').focus()});
  menu.querySelector('.menu-close').addEventListener('click',()=>menu.close());
  menu.addEventListener('close',()=>toggle.setAttribute('aria-expanded','false'));
  menu.addEventListener('click',event=>{
    if(event.target.closest('a'))menu.close();
    else if(event.target===menu){const b=menu.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right)menu.close()}
  });
  if(!opening)return;
  if(!reduce.matches && window.scrollY<10)root.classList.add('arriving');
  if('IntersectionObserver' in window){
    root.classList.add('observed');
    const watch=new IntersectionObserver(items=>{for(const {target,isIntersecting} of items)if(isIntersecting){target.classList.add('seen');watch.unobserve(target)}},{threshold:.04});
    document.querySelectorAll('[data-enter],.keepsake').forEach(e=>watch.observe(e));
  }
  let queued=false,offsets=[];
  function draw(){
    queued=false;
    const y=window.scrollY, vh=window.innerHeight;
    if(y>opening.offsetHeight+vh)return;
    const rest=opening.offsetHeight-y-vh;
    opening.classList.toggle('is-leaving',!mobile.matches&&!reduce.matches&&rest<vh*.35);
    held.style.setProperty('--fade',String(Math.min(1,Math.max(0,rest/(vh*.35)))));
    frames.forEach((el,i)=>{
      const value=reduce.matches?0:Math.max(-45,Math.min(50,(y-offsets[i]+vh*.68)*Number(el.dataset.drift)));
      el.style.setProperty('--drift',value.toFixed(2)+'px');
    });
  }
  function request(){if(!queued){queued=true;requestAnimationFrame(draw)}}
  function measure(){const baseline=frames[0].offsetParent.getBoundingClientRect().top+scrollY;offsets=frames.map(e=>baseline+e.offsetTop);draw()}
  window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',measure);window.addEventListener('pageshow',measure);reduce.addEventListener('change',measure);measure();
})();
