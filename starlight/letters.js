(() => {
  'use strict';
  const letters = [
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
    "to": "给爱笑的你，",
    "poster": "cards/01.jpg"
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
    "to": "给勇敢的你，",
    "poster": "cards/02.jpg"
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
    "to": "给有趣的你，",
    "poster": "cards/03.jpg"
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
    "to": "给温柔的你，",
    "poster": "cards/04.jpg"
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
    "to": "给自信的你，",
    "poster": "cards/05.jpg"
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
    "to": "给认真的你，",
    "poster": "cards/06.jpg"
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
    "to": "给灵动的你，",
    "poster": "cards/07.jpg"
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
    "to": "给特别的你，",
    "poster": "cards/08.jpg"
  }
];
  const key = 'christmas-1225:starlight:2026';
  const $ = id => document.getElementById(id);
  const more = $('another');
  const card = $('image-link');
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
    state.last = options[Math.floor(Math.random() * options.length)];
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
    $('spark').textContent = message.spark;
    $('friend').textContent = message.to;
    lines('hello',message.first);
    lines('blessing',message.second);
    card.dataset.card = message.poster;
    card.download = '圣诞快乐-' + message.to.slice(0,-1) + '.jpg';
    $('print').alt = message.to + '长按图片保存圣诞贺卡';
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
