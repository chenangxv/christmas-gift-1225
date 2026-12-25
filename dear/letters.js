(() => {
  'use strict';
  const letters = [
  {
    "spark": "这棵圣诞树，是特意为你点亮的。",
    "first": [
      "你的名字里，藏着两幅画。",
      "一幅是开满花的田野，",
      "一幅是迎风展翅的凤凰。"
    ],
    "second": [
      "我觉得这两幅画都很像你。",
      "你心思细腻，能把日子过得漂亮，",
      "也很有主见，知道要往哪儿飞。",
      "愿你一路都有花开，",
      "想飞的时候，刚好顺风。"
    ],
    "note": [
      "愿你一路都有花开，",
      "想飞的时候，刚好顺风。"
    ]
  },
  {
    "spark": "你一笑，树上的灯都得加把劲。",
    "first": [
      "本来想把树上最亮的那颗星，",
      "送给今天最好看的姑娘。",
      "可一想到你笑起来的样子，",
      "我忽然有点替星星紧张。"
    ],
    "second": [
      "毕竟它得努力闪上好半天，",
      "你只要弯一弯眼睛就赢了。",
      "愿你新的一年，笑得比今年还多！"
    ],
    "note": [
      "星星得努力闪上好半天，",
      "你只要弯一弯眼睛就赢了。"
    ]
  },
  {
    "spark": "我很佩服你往前走的那股勇气。",
    "first": [
      "你知道自己什么时候特别酷吗？",
      "就是心里还有一点点紧张，",
      "却已经往前迈了一步的时候。"
    ],
    "second": [
      "你看，勇敢这件事，",
      "被你做得又漂亮又可爱。",
      "愿你去到每一个想去的地方，",
      "推开门，刚好是你喜欢的风景。"
    ],
    "note": [
      "愿你去到每一个想去的地方，",
      "推开门，刚好是你喜欢的风景。"
    ]
  },
  {
    "spark": "和你聊天，连小事都变得有趣。",
    "first": [
      "有些事明明两句话就能讲完，",
      "偏偏想听你从头讲一遍。",
      "你有一种很可爱的幽默感，",
      "连铺垫都让人忍不住想笑。"
    ],
    "second": [
      "能认识你，真是件幸事。",
      "愿你有说不完的趣事，",
      "也总有人笑着问你「然后呢？」"
    ],
    "note": [
      "愿你有说不完的趣事，",
      "也总有人笑着问你「然后呢？」"
    ]
  },
  {
    "spark": "你有一种让人放松下来的温柔。",
    "first": [
      "我很欣赏你身上的那份体贴。",
      "你能察觉到别人小小的为难，",
      "又能很自然地替人解围，",
      "让人连尴尬的工夫都没有。"
    ],
    "second": [
      "这么会照顾别人心情的姑娘，",
      "也值得被人细细地放在心上。",
      "愿你的小心愿，有人偷偷记得。"
    ],
    "note": [
      "这么会照顾别人心情的姑娘，",
      "也值得被人细细地放在心上。"
    ]
  },
  {
    "spark": "你有主见的样子，特别好看。",
    "first": [
      "漂亮、温柔，这些词都很像你。",
      "可我还想多夸你一句，",
      "你很有自己的想法。"
    ],
    "second": [
      "尤其是说起你想做的事时，",
      "你眼睛里那股亮晶晶的劲儿，",
      "比树顶的星星还要动人。",
      "愿你喜欢的事，都能尽兴去做。"
    ],
    "note": [
      "愿你喜欢的事，都能尽兴去做。",
      "愿你去的地方，都是自己挑的。"
    ]
  },
  {
    "spark": "你认真起来，真的很有魅力。",
    "first": [
      "你有没有发现，",
      "自己专心做一件事的时候，",
      "有一种特别好看的神情？",
      "安安静静的，却很吸引人。"
    ],
    "second": [
      "我佩服你肯花心思的那股劲儿。",
      "愿那些你一个人下过的功夫，",
      "都在明年，开出漂亮的花。"
    ],
    "note": [
      "愿那些你一个人下过的功夫，",
      "都在明年，开出漂亮的花。"
    ]
  },
  {
    "spark": "漂亮只是开头，越认识你越惊喜。",
    "first": [
      "要是只夸你漂亮，",
      "那可太低估你了。",
      "你脑袋里那些奇妙的小点子，",
      "随便挑一个都够我乐半天。"
    ],
    "second": [
      "怎么会有个姑娘，",
      "这么有灵气，还这么可爱？",
      "愿你总能发现好玩的事，",
      "也总有人陪你一起玩。"
    ],
    "note": [
      "漂亮只是开头。",
      "越认识你，越觉得你有趣又可爱。"
    ]
  },
  {
    "spark": "今天这封信，请你大大方方收下。",
    "first": [
      "如果你看到这里正想说",
      "「哪有你夸得那么好呀」，",
      "那我得赶紧补上一句，",
      "当然有啦，我还没夸完呢！"
    ],
    "second": [
      "你的聪明、善良，还有那点俏皮，",
      "每一样都值得单独写一封信。",
      "愿你看自己的时候，",
      "也能看见这么多可爱的地方。"
    ],
    "note": [
      "愿你看自己的时候，",
      "也能看见这么多可爱的地方。"
    ]
  }
];
  const meta = document.querySelector('meta[property="og:url"]');
  const token = new URLSearchParams(location.search).get('to') || '';
  function readRecipient(value) {
    if (!/^[A-Za-z0-9_-]{12}$/.test(value)) return '';
    try {
      const raw = atob(value.replace(/-/g,'+').replace(/_/g,'/'));
      const name = new TextDecoder().decode(Uint8Array.from(raw,c=>c.charCodeAt(0)));
      return /^[\u3400-\u9fff]{3}$/.test(name) ? name : '';
    } catch { return ''; }
  }
  const person = readRecipient(token);
  const dedication = '写给' + (person || '特别的你');
  const share = meta.content + (person ? '?to=' + token : '');
  meta.content=share;
  document.title=dedication+'的圣诞来信 🎄';
  document.querySelector('meta[property="og:title"]').content=document.title;
  if (!person || person[1]!=='田' || person[2]!=='凤') letters.shift();
  const key = 'christmas-1225:dear:' + letters.length;
  const $ = id => document.getElementById(id);
  const more = $('another');
  const card = $('image-link');
  $('wish-text').textContent = dedication;
  $('friend').textContent = dedication;
  // Render the keepsake locally so the address and QR always match the letter.
  function paintKeepsake(message,index) {
    const W=1080,H=2340;
    const page=document.createElement('canvas');
    page.width=W;page.height=H;
    const c=page.getContext('2d',{alpha:false});
    const scene=document.createElement('canvas');
    const world=new WinterTree(scene);
    world.resize(W,1992,1,true);
    world.draw(6.3+index*.27,.42+index*.36);
    c.drawImage(scene,0,0);
    c.save();
    c.translate(W/2,243);
    c.rotate(-.069);
    c.textBaseline='middle';c.textAlign='center';
    c.font='145px Christmas, cursive';
    const gold=c.createLinearGradient(0,-92,0,78);
    gold.addColorStop(0,'#ffcd6c');gold.addColorStop(.34,'#fff8d3');
    gold.addColorStop(.68,'#ffe292');gold.addColorStop(1,'#ffbf60');
    c.shadowColor='#ffb43d77';c.shadowBlur=24;c.shadowOffsetY=3;
    c.fillStyle=gold;c.fillText('Merry  Christmas',0,9,950);
    c.restore();
    function line(y,size,str,color,maxW=990){
      c.fillStyle=color;c.textBaseline='middle';c.textAlign='center';
      c.font=size+'px StarLetter, KaiTi, serif';
      c.fillText(str,540,y,maxW);
    }
    const heading=person ? person+'，圣诞快乐！' : '圣诞快乐，闪闪发光的你';
    line(1634,65,heading,'#fff2c8');
    const space=c.measureText(heading).width/2+37;
    for(const sign of [-1,1]){
      c.save();c.translate(540,1634);c.scale(sign,1);c.translate(space,0);
      const shimmer=c.createLinearGradient(0,0,101,0);
      shimmer.addColorStop(0,'#ffe6a5');shimmer.addColorStop(1,'#ffde8800');
      c.fillStyle=shimmer;c.fillRect(0,0,101,2);c.rotate(Math.PI/4);
      c.fillStyle='#ffdf97';c.fillRect(-6,-6,12,12);c.restore();
    }
    line(1766,47,message.note[0],'#fff4df');
    line(1849,47,message.note[1],'#fff4df');
    c.fillStyle='#fff9ec';c.fillRect(0,1984,W,356);
    c.save();c.beginPath();c.rect(0,1984,W,18);c.clip();
    c.translate(0,1984);c.transform(1,0,-.78,1,0,0);
    for(let x=-10;x<W+50;x+=114){
      c.fillStyle='#ab302a';c.fillRect(x,0,36,18);
      c.fillStyle='#2b6354';c.fillRect(x+57,0,36,18);
    }
    c.restore();
    c.textAlign='left';
    c.fillStyle='#a42126';c.font='62px StarLetter, KaiTi, serif';
    c.fillText(dedication,72,2129,649);
    c.fillStyle='#143459';c.font='42px StarLetter, KaiTi, serif';
    c.fillText('长按识别二维码，拆开圣诞来信',72,2241,642);
    const qr=qrcode(0,'Q');
    qr.addData(share);qr.make();
    const n=qr.getModuleCount(),step=Math.floor(302/(n+8));
    const side=(n+8)*step,x0=Math.round(880-side/2),y0=Math.round(2170-side/2);
    c.fillStyle='white';c.fillRect(x0,y0,side,side);
    c.fillStyle='#04101d';
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))
      c.fillRect(x0+(x+4)*step,y0+(y+4)*step,step,step);
    return page.toDataURL('image/jpeg',.958);
  }

  let active=-1, ready=false;
  const faces = document.fonts && document.fonts.load
    ? Promise.all([document.fonts.load('65px StarLetter'),document.fonts.load('145px Christmas')])
    : Promise.resolve();
  faces.catch(()=>{}).then(()=>{ready=true});
  $('poster').addEventListener('click',e=>{
    if (card.dataset.card) return;
    if (!ready) {
      e.stopImmediatePropagation();
      const requested=active;
      faces.catch(()=>{}).then(()=>{
        if (active===requested&&!$('veil').hidden) $('poster').click();
      });
      return;
    }
    try {
      card.dataset.card=paintKeepsake(letters[active],active);
    } catch(error) {
      e.stopImmediatePropagation();
      $('fallback').hidden=false;
      $('url').value=share;
    }
  });

  let state = {left: [], last: -1};
  let firstOpen = true;

  // Draw without replacement. Keep only the unused indices and last draw on this device.
  function choose() {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      const valid = i => Number.isInteger(i) && i >= 0 && i < letters.length;
      if (saved && valid(saved.last) && Array.isArray(saved.left) &&
          saved.left.every(valid) && !saved.left.includes(saved.last) &&
          new Set(saved.left).size === saved.left.length) state = saved;
    } catch {}
    if (!state.left.length) state.left = letters.map((_,i) => i);
    const options = state.left.filter(i => i !== state.last);
    // The personal introduction is the first letter on the first visit.
    state.last = state.last === -1 && letters.length===9 ? 0 : options[Math.floor(Math.random() * options.length)];
    state.left.splice(state.left.indexOf(state.last),1);
    try { localStorage.setItem(key,JSON.stringify(state)); } catch {}
    return state.last;
  }

  function lines(id, content) {
    const paragraph = $(id);
    paragraph.textContent = '';
    content.forEach((text, i) => {
      if (i) paragraph.appendChild(document.createElement('br'));
      paragraph.appendChild(document.createTextNode(text));
    });
  }

  function draw(animate = false) {
    const index = choose();
    const message = letters[index];
    active = index;
    $('spark').textContent = message.spark;
    lines('hello',message.first);
    lines('blessing',message.second);
    delete card.dataset.card;
    card.download = dedication + '-圣诞贺卡' + (index+1) + '.jpg';
    $('print').alt = dedication + '的圣诞贺卡，长按图片保存';
    $('fallback').hidden = true;
    if (animate) {
      const paper = document.querySelector('.paper');
      document.querySelector('.scroll').scrollTop = 0;
      if (paper.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        paper.animate([{opacity:.34,transform:'translateY(10px) rotate(-1.2deg)'},
          {opacity:1,transform:'none'}], {duration:310,easing:'ease-out'});
      }
    }
  }

  draw();
  more.hidden = false;
  more.addEventListener('click', () => draw(true));
  $('unwrap').addEventListener('click', () => {
    if (!firstOpen) draw();
    firstOpen = false;
  });
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    if (!$('veil').hidden) $('close').click();
    firstOpen = true;
    draw();
  });
})();
