(() => {
  const root=document.getElementById('page'), card=document.getElementById('veil');
  const canvas=document.getElementById('tree'), swap=document.getElementById('swap');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const tree=new WinterTree(canvas);
  let t=motion.matches?4.3:0, last=0, raf, drag=false, startX=0, initial=0, rotation=0, desired=0, fired=-90;
  let active=true, move=0;
  function draw(now){
    if(!active||document.hidden||!card.hidden)return;
    if(now-last>=31||last===0){
      const delta=last?Math.min(.09,(now-last)/1000):0;last=now;
      if(!motion.matches) t+=delta;
      rotation+=motion.matches?(desired-rotation):(desired-rotation)*Math.min(1,.3+delta*5);
      tree.draw(t,rotation,t-fired);
    }
    if(!motion.matches)raf=requestAnimationFrame(draw);
  }
  function resume(){
    cancelAnimationFrame(raf);last=0;
    if(active&&!document.hidden&&card.hidden) draw(performance.now());
  }
  function fit(){
    const box=root.getBoundingClientRect();
    tree.resize(box.width,box.height,Math.min(window.devicePixelRatio||1,2.4,1650/Math.max(box.width,box.height)));
    resume();
  }
  function toggle(){
    active=!active;
    if(active)t=motion.matches?4.3:0;
    root.classList.toggle('tree-mode',active);
    swap.querySelector('span').textContent=active?'雪夜小镇':'圣诞树';
    swap.setAttribute('aria-label',active?'切换到雪夜小镇':'切换到圣诞树');
    window.dispatchEvent(new Event('winterview'));
    fired=-90;resume();
  }
  function release(){
    if(!drag)return;drag=false;
    if(move<8){fired=t; desired+=.75}
    resume();
  }
  function start(x){if(!active)return;drag=true;startX=x;move=0;initial=desired}
  function slide(x){if(!drag)return;move=Math.max(move,Math.abs(x-startX));desired=initial+6*(x-startX)/canvas.clientWidth;if(motion.matches)resume()}
  if('PointerEvent' in window){
    canvas.addEventListener('pointerdown',e=>{start(e.clientX);canvas.setPointerCapture(e.pointerId)});
    canvas.addEventListener('pointermove',e=>slide(e.clientX));
    canvas.addEventListener('pointerup',release);
    canvas.addEventListener('pointercancel',()=>{drag=false});
  }else{
    canvas.addEventListener('touchstart',e=>start(e.touches[0].clientX),{passive:true});
    canvas.addEventListener('touchmove',e=>slide(e.touches[0].clientX),{passive:true});
    canvas.addEventListener('touchend',release);
  }
  canvas.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){desired+=e.key==='ArrowLeft'?-.65:.65;resume()}
    if(e.key===' '||e.key==='Enter'){e.preventDefault();fired=t;desired+=.75;resume()}
  });
  swap.addEventListener('click',toggle);
  document.addEventListener('visibilitychange',resume);
  new MutationObserver(resume).observe(card,{attributes:true,attributeFilter:['hidden']});
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(root);
  else window.addEventListener('resize',fit);
  if(motion.addEventListener)motion.addEventListener('change',()=>{t=4.3;resume()});
  root.classList.add('tree-mode');
  root.classList.add('animated'); fit();
  window.dispatchEvent(new Event('winterview'));
})();
