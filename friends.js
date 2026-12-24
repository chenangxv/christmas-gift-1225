(() => {
  'use strict';
  const letters = [
  {
    "wish": "愿我们常常见面",
    "first": [
      "这一年，有些日子原本很普通，",
      "和你聊了几句，就开心了好久。"
    ],
    "second": [
      "今年的圣诞愿望，我先许一个。",
      "愿我们说过的每句「下次见」，",
      "都能早一点变成「明天见」。"
    ],
    "poster": "cards/01.jpg"
  },
  {
    "wish": "愿你睡到自然醒",
    "first": [
      "托圣诞老人办了件小事，",
      "请他经过你家时放轻脚步，",
      "顺便把你的闹钟带回北极。"
    ],
    "second": [
      "愿你有个不用赶时间的早晨，",
      "慢慢吃完一顿喜欢的早餐，",
      "再慢慢决定，今天去哪儿玩。"
    ],
    "poster": "cards/02.jpg"
  },
  {
    "wish": "愿好运总偏向你",
    "first": [
      "送你一张圣诞好运券。",
      "不限次数，也不过期。"
    ],
    "second": [
      "愿你赶车时刚好有座，",
      "排队时刚好轮到最后一份，",
      "连随手剥开的那颗橘子，",
      "也是整袋里最甜的那一颗。"
    ],
    "poster": "cards/03.jpg"
  },
  {
    "wish": "愿你的期待有回音",
    "first": [
      "树顶那颗星，留给你许愿。",
      "不用说出来，自己知道就好。"
    ],
    "second": [
      "愿你等了很久的好消息，",
      "在一个平常的下午悄悄抵达。",
      "到时候，给我发句「成了！」",
      "咱们就去吃顿好的。"
    ],
    "poster": "cards/04.jpg"
  },
  {
    "wish": "愿你三餐有味，四季有伴",
    "first": [
      "冬天最动听的一句话，",
      "大概是「锅开了，快来吃！」"
    ],
    "second": [
      "愿你回家时饭菜还热着，",
      "天冷时有人约你吃火锅，",
      "想念老朋友的时候，",
      "一张桌子就能把大家凑齐。"
    ],
    "poster": "cards/05.jpg"
  },
  {
    "wish": "愿你一直有颗童心",
    "first": [
      "小时候总想看看，",
      "圣诞老人怎么钻进烟囱。",
      "长大后，轮到我们藏礼物了。"
    ],
    "second": [
      "愿你也有一份猜不到的惊喜，",
      "拆开包装的那一刻，",
      "开心得像个小朋友。"
    ],
    "poster": "cards/06.jpg"
  },
  {
    "wish": "愿你有空做喜欢的事",
    "first": [
      "如果时间也能打包，",
      "我想在树下放一整个下午，",
      "系上蝴蝶结，写上你的名字。"
    ],
    "second": [
      "去看那部收藏了很久的电影，",
      "或是晒着太阳，什么也不做。",
      "这几个小时，归你自己。"
    ],
    "poster": "cards/07.jpg"
  },
  {
    "wish": "愿下一站是你向往的地方",
    "first": [
      "你心里有没有一座城市，",
      "光是念出名字，",
      "就已经想收拾行李了？"
    ],
    "second": [
      "愿新的一年，",
      "它从地图上的一颗小星星，",
      "变成一张写着你名字的车票。",
      "出发那天，祝你一路顺风！"
    ],
    "poster": "cards/08.jpg"
  },
  {
    "wish": "愿你笑到照片都拍糊",
    "first": [
      "我最喜欢那种没拍好的合照。",
      "快门一响，刚好有人讲笑话，",
      "大家笑得东倒西歪。"
    ],
    "second": [
      "愿你的相册里，",
      "多几张这样模糊的照片。",
      "过了好多年再翻出来，",
      "还是能听见当时的笑声。"
    ],
    "poster": "cards/09.jpg"
  },
  {
    "wish": "愿你和家人岁岁平安",
    "first": [
      "圣诞树上的灯一盏盏亮了，",
      "我想起了家里的那盏灯。"
    ],
    "second": [
      "愿你每次出门都一路平安，",
      "每次回家都能听见那句",
      "「回来啦？快洗手吃饭！」",
      "愿你牵挂的人都健健康康。"
    ],
    "poster": "cards/10.jpg"
  },
  {
    "wish": "愿你总有人惦记",
    "first": [
      "每次看到好笑的段子，",
      "我还没笑完，",
      "手指就已经点开了你的头像。"
    ],
    "second": [
      "今天换成了这棵圣诞树。",
      "愿你常常收到这样的消息，",
      "没有什么要紧事，",
      "就是刚好想到了你。"
    ],
    "poster": "cards/11.jpg"
  },
  {
    "wish": "愿你走得自在又笃定",
    "first": [
      "到了年末，大家都在盘点，",
      "今年又完成了多少件大事。",
      "我想起的却是那些小事。"
    ],
    "second": [
      "比如，明明已经想放弃了，",
      "你还是决定再试一次。",
      "愿你按自己的步子，",
      "慢慢走到想去的地方。"
    ],
    "poster": "cards/12.jpg"
  }
];
  const key = 'christmas-1225:friends:2026';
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
    $('wish-text').textContent = message.wish;
    lines('hello',message.first);
    lines('blessing',message.second);
    card.dataset.card = message.poster;
    card.download = '圣诞快乐-' + message.wish + '.jpg';
    $('print').alt = message.wish + '，长按图片保存圣诞贺卡';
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
