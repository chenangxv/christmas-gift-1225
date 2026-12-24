(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const page = $('page'), veil = $('veil'), audio = $('carol'), music = $('music');
  const shareURL = document.querySelector('meta[property="og:url"]').content;
  let timer;
  function notify(message) {
    clearTimeout(timer);
    $('toast').textContent = message;
    $('toast').classList.add('show');
    timer = setTimeout(()=>$('toast').classList.remove('show'),2300);
  }
  const cue = $('listen');
  let waiting = true, manualPause = false, backgroundPause = false;
  let attempt = 0;
  function songState() {
    const audible = !audio.paused && !audio.muted;
    music.setAttribute('aria-pressed', String(audible));
    music.title = audible ? '暂停音乐' : '播放音乐';
    music.setAttribute('aria-label', music.title);
    if (audible || manualPause) cue.hidden = true;
  }
  function startMusic(byButton = false) {
    if (document.hidden || manualPause || !audio.paused) return;
    const current = ++attempt;
    function denied(err) {
      if (current !== attempt || !audio.paused || manualPause || document.hidden) return;
      songState();
      if (err && err.name === 'AbortError') return;
      cue.hidden = false;
      if (byButton) notify('音乐暂时无法播放，请稍后再试');
    }
    try {
      if (byButton && audio.error) audio.load();
      const play = audio.play();
      if (play && typeof play.catch === 'function') play.catch(denied);
    } catch (error) { denied(error); }
  }
  // Some mobile browsers require play() in a user gesture.
  function firstTouch(e) {
    if (waiting && !music.contains(e.target)) startMusic();
  }
  function requestOnLoad() {
    if (waiting) startMusic();
  }
  for (const event of ['pointerdown','touchend','click','keydown']) {
    document.addEventListener(event,firstTouch,{capture:true,passive:true});
  }
  document.addEventListener('WeixinJSBridgeReady',requestOnLoad,{once:true});
  audio.addEventListener('play',songState);
  audio.addEventListener('playing',()=>{
    waiting = false;
    audio.autoplay = false;
    songState();
  });
  audio.addEventListener('pause',songState);
  music.addEventListener('click',()=>{
    if (!audio.paused) {
      manualPause = true;
      waiting = false;
      audio.autoplay = false;
      attempt++;
      audio.pause();
      songState();
    } else {
      manualPause = false;
      waiting = true;
      startMusic(true);
    }
  });
  function hide() {
    backgroundPause = backgroundPause || !audio.paused;
    attempt++;
    audio.pause();
  }
  function show() {
    if (document.hidden) return;
    if (backgroundPause && !manualPause) waiting = true;
    backgroundPause = false;
    requestOnLoad();
  }
  document.addEventListener('visibilitychange',()=>document.hidden ? hide() : show());
  window.addEventListener('pagehide',hide);
  window.addEventListener('pageshow',e=>{ if (e.persisted) show(); });
  if (!audio.paused && audio.readyState >= 3) {
    waiting = false;
    audio.autoplay = false;
  }
  songState();
  requestOnLoad();
  setTimeout(()=>{if(waiting && audio.paused && !manualPause) cue.hidden=false},1100);


  const letter = document.querySelector('.letter-view'), poster = document.querySelector('.poster-view');
  const scroll = document.querySelector('.scroll');
  const onPhone = matchMedia('(pointer: coarse)').matches || /MicroMessenger|Android|iPhone|iPad/i.test(navigator.userAgent);
  const posterURL = $('image-link').getAttribute('href');
  if(onPhone) $('image-link').removeAttribute('href');
  else $('save-hint').textContent='点击图片，保存带二维码的贺卡';
  function setView(showPoster){
    letter.hidden=showPoster; poster.hidden=!showPoster; $('fallback').hidden=true;
    $('dialog').setAttribute('aria-labelledby',showPoster?'save-title':'friend');
    $('close').setAttribute('aria-label',showPoster?'关闭贺卡':'收起信件');
    if (showPoster) {
      const source = $('image-link').dataset.card || posterURL;
      if ($('print').getAttribute('src') !== source) $('print').src = source;
      if (!onPhone) $('image-link').setAttribute('href',source);
    }
    scroll.scrollTop=0;
  }
  function open(){
    setView(false); veil.hidden=false;
    page.setAttribute('inert','');
    $('close').focus({preventScroll:true});
    scroll.scrollTop=0;
  }
  function close(){
    veil.hidden=true; page.removeAttribute('inert');
    $('unwrap').focus({preventScroll:true});
  }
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
    if(ok){notify($('toast').dataset.copied || '链接已复制，去微信发给朋友吧');return;}
    $('url').value=shareURL;$('url').focus();$('url').select();$('url').scrollIntoView({block:'nearest'});
  }
  document.querySelectorAll('.copy').forEach(button=>button.addEventListener('click',copy));
  $('url').addEventListener('click',()=>$('url').select());
})();
