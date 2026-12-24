(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const page = $('page'), veil = $('veil'), audio = $('carol'), music = $('music');
  const shareURL = document.querySelector('meta[property="og:url"]').content;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = window.matchMedia('(max-aspect-ratio: 7/10)');
  const square = window.matchMedia('(max-aspect-ratio: 13/10)');
  const snow = $('snow'), ctx = snow.getContext('2d');
  const painting = document.querySelector('.painting');
  const lights = document.querySelector('.starlight');
  let width, height, flakes=[], tick, last=0, timer;
  function notify(message) {
    clearTimeout(timer);
    $('toast').textContent = message;
    $('toast').classList.add('show');
    timer = setTimeout(()=>$('toast').classList.remove('show'),2300);
  }
  function songState() {
    const on = !audio.paused;
    music.setAttribute('aria-pressed', String(on));
    music.title = on ? '暂停音乐' : '播放音乐';
    music.setAttribute('aria-label', music.title);
  }
  music.addEventListener('click', async ()=>{
    if (!audio.paused) { audio.pause(); return; }
    try { await audio.play(); } catch { notify('音乐暂时无法播放，请稍后再试'); songState(); }
  });
  audio.addEventListener('play', songState);
  audio.addEventListener('pause', songState);
  window.addEventListener('pagehide',()=>audio.pause());
  function refresh() {
    const r = page.getBoundingClientRect();
    width=r.width; height=r.height;
    const density = Math.min(devicePixelRatio||1, 2);
    snow.width=width*density; snow.height=height*density;
    if (ctx) ctx.setTransform(density,0,0,density,0,0);
    flakes = Array.from({length:Math.min(155,Math.ceil(width*height/8100)+20)},()=>{
      const t = Math.random()**2;
      return {x:Math.random()*width, y:Math.random()*height, phase:Math.random()*Math.PI*2,
        radius:.5+2.1*t, v:11+24*t, opacity:.26+.52*Math.random()};
    });
    const spots = portrait.matches ?
      [[90,50.5,1.8],[88.5,55],[82,58.4],[94,60],[83.7,65.3],[77.5,68.2],[88.1,69.7],[97,68.8],[83,75.5],[76,77],[93,78.2],[43.6,68.7],[60.1,68.1]] :
      square.matches ?
      [[87.5,40.4,1.9],[85.8,48.5],[91.1,51.1],[83.1,55],[94,58],[79.3,64.3],[84.5,63.2],[94.7,69.8],[82.5,74.6],[60.8,73.8],[46.9,76.6]] :
      [[89.4,17.3,2.2],[89.4,29.1],[86,34.4],[92.9,36.2],[85.6,40.8],[95,45],[83.7,45.7],[81,49.5],[94.3,56.3],[91.2,61],[83.5,60.5],[78.1,63.6],[80,69.8],[92.4,73.4],[76.2,78],[47.4,79.9],[64.6,77.5]];
    lights.replaceChildren();
    const bounds = painting.getBoundingClientRect();
    spots.forEach(([x,y,s=1],i)=>{
      const dot = document.createElement('b');
      dot.style.cssText = 'left:'+(bounds.left+x*bounds.width/100)+'px;top:'+(bounds.top+y*bounds.height/100)+'px;--d:'+(Math.max(18,Math.min(60,width*.041))*s)+'px;--dur:'+(1.28+.25*(i%5))+'s;--delay:'+(-.69*i)+'s';
      lights.appendChild(dot);
    });
    run();
  }
  function fall(t) {
    tick = requestAnimationFrame(fall);
    if(t-last<32) return;
    const d = Math.min(.08,(t-last)/1000); last=t;
    ctx.clearRect(0,0,width,height);
    ctx.fillStyle='#fff';
    for(const f of flakes){
      f.y+=f.v*d;
      f.x+=(4+9*Math.sin(t*.00068+f.phase))*d;
      if(f.y>height+4){f.y=-4; f.x=Math.random()*width;}
      if(f.x>width+4) f.x=-3;
      const middle = Math.abs(f.x-width/2)<width*(portrait.matches ? .38 : .22) && f.y<.54*height;
      ctx.globalAlpha=f.opacity*(middle ? .37 : 1);
      ctx.beginPath(); ctx.arc(f.x,f.y,f.radius,0,Math.PI*2); ctx.fill();
    }
  }
  function run(){
    cancelAnimationFrame(tick);
    if(page.classList.contains("tree-mode")||!ctx||calm.matches||!veil.hidden||document.hidden) return;
    last=performance.now(); tick=requestAnimationFrame(fall);
  }
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(refresh);
    observer.observe(page);
    observer.observe(painting);
  } else window.addEventListener('resize',refresh);
  window.addEventListener('load',refresh,{once:true});
  document.addEventListener('visibilitychange',run);
  window.addEventListener('winterview',run);
  if(calm.addEventListener) calm.addEventListener('change',run);
  refresh();

  const letter = document.querySelector('.letter-view'), poster = document.querySelector('.poster-view');
  const scroll = document.querySelector('.scroll');
  const onPhone = matchMedia('(pointer: coarse)').matches || /MicroMessenger|Android|iPhone|iPad/i.test(navigator.userAgent);
  if(onPhone) $('image-link').removeAttribute('href');
  else $('save-hint').textContent='点击图片，保存带二维码的贺卡';
  function setView(showPoster){
    letter.hidden=showPoster; poster.hidden=!showPoster; $('fallback').hidden=true;
    $('dialog').setAttribute('aria-labelledby',showPoster?'save-title':'friend');
    $('close').setAttribute('aria-label',showPoster?'关闭贺卡':'收起信件');
    if(showPoster && !$('print').hasAttribute('src')) $('print').src=$('image-link').getAttribute('data-src')||'wish.jpg?v=25';
    scroll.scrollTop=0;
  }
  function open(){
    setView(false); veil.hidden=false;
    page.setAttribute('inert','');
    $('close').focus({preventScroll:true});
    scroll.scrollTop=0;
    run();
  }
  function close(){
    veil.hidden=true; page.removeAttribute('inert');
    $('unwrap').focus({preventScroll:true});
    run();
  }
  $('parcel').addEventListener('click',open);
  $('unwrap').addEventListener('click',open);
  $('close').addEventListener('click',close);
  scroll.addEventListener('click',e=>{if(e.target===scroll)close()});
  $('poster').addEventListener('click',()=>{setView(true);$('back').focus({preventScroll:true})});
  $('back').addEventListener('click',()=>{setView(false);$('poster').focus({preventScroll:true})});
  document.addEventListener('keydown',e=>{
    if(veil.hidden) return;
    if(e.key==='Escape'){if(poster.hidden) close(); else $('back').click();return;}
    if(e.key!=='Tab') return;
    const items=[...$('dialog').querySelectorAll('button,a[href],input')].filter(node=>node.getClientRects().length);
    const first=items[0], end=items[items.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();end.focus()}
    if(!e.shiftKey&&document.activeElement===end){e.preventDefault();first.focus()}
  });
  async function copy(){
    let ok=false;
    try { await navigator.clipboard.writeText(shareURL); ok=true; } catch {
      const field=document.createElement('textarea'); field.value=shareURL;
      field.style.cssText='position:fixed;left:0;top:0;opacity:0;font-size:16px';
      field.readOnly=true;
      $('dialog').appendChild(field); field.focus(); field.select();field.setSelectionRange(0,shareURL.length);
      try { ok=document.execCommand('copy'); } catch {}
      field.remove();
    }
    $('fallback').hidden=ok;
    if(ok){notify('链接已复制，去微信发给朋友吧');return;}
    $('url').value=shareURL;$('url').focus();$('url').select();$('url').scrollIntoView({block:'nearest'});
  }
  document.querySelectorAll('.copy').forEach(button=>button.addEventListener('click',copy));
  $('url').addEventListener('click',()=>$('url').select());
})();
