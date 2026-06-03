const form = document.querySelector("#worldForm");
const worldName = document.querySelector("#worldName");
const styleName = document.querySelector("#styleName");
const worldCanvas = document.querySelector("#worldCanvas");
const narration = document.querySelector("#narration");
const places = document.querySelector("#places");
const copyButton = document.querySelector("#copyButton");

const moodCopy = {
  clear: ["晴湾", "阳光", "清亮"],
  mist: ["雾港", "柔雾", "慢慢显影"],
  rain: ["雨屿", "细雨", "被洗过"],
  ember: ["火花城", "微光", "正在发热"],
  night: ["夜灯星", "月色", "安静发亮"],
};

const paceCopy = {
  steady: "轨道平稳，星球的自转刚好",
  busy: "轨道上有很多小卫星经过，但核心仍然亮着",
  slow: "时间像低速云层，慢慢绕过星球表面",
  messy: "地轴有一点倾斜，所以新的地貌露了出来",
};

const worldStyles = [
  {
    id: "forest",
    title: "森林星球",
    suffix: "林星",
    words: ["树", "森林", "散步", "公园", "植物", "绿色", "安静", "整理", "呼吸", "休息"],
    places: ["萤火灯塔", "苔藓桥", "风铃树屋", "种子港"],
  },
  {
    id: "ocean",
    title: "海洋星球",
    suffix: "潮星",
    words: ["海", "雨", "水", "船", "港口", "游泳", "旅行", "面", "汤", "洗", "蓝"],
    places: ["潮汐灯塔", "贝壳桥", "漂流集市", "月光港"],
  },
  {
    id: "city",
    title: "城市星球",
    suffix: "城星",
    words: ["地铁", "会议", "工作", "页面", "项目", "客户", "同事", "咖啡", "加班", "办公室", "消息"],
    places: ["窗边灯塔", "天桥", "夜市", "电车站"],
  },
  {
    id: "desert",
    title: "沙漠星球",
    suffix: "沙星",
    words: ["累", "干", "热", "等待", "迷路", "空", "远", "坚持", "晒", "慢"],
    places: ["砂岩灯塔", "风蚀桥", "帐篷集市", "绿洲港"],
  },
  {
    id: "snow",
    title: "雪夜星球",
    suffix: "雪星",
    words: ["冷", "雪", "冬", "夜", "安静", "孤独", "想家", "睡", "疲惫", "白"],
    places: ["雪光灯塔", "冰面桥", "炉火小屋", "静默港"],
  },
  {
    id: "neon",
    title: "霓虹星球",
    suffix: "霓星",
    words: ["开心", "兴奋", "游戏", "音乐", "朋友", "聚会", "灵感", "创意", "视频", "拍照", "火花"],
    places: ["像素灯塔", "电光桥", "午夜舞台", "信号港"],
  },
];

const placeTypes = [
  {
    key: "light",
    label: "亮点",
    pick: "win",
    fallback: "你仍然把今天往前推了一点。",
  },
  {
    key: "crossing",
    label: "跨越",
    pick: "event",
    fallback: "今天的小麻烦没有消失，但它变成了可以走过去的桥。",
  },
  {
    key: "exchange",
    label: "相遇",
    pick: "event",
    fallback: "一些人、消息和念头在这里短暂碰面。",
  },
  {
    key: "harbor",
    label: "未寄出",
    pick: "unsaid",
    fallback: "有些话先停在这里，等一个更合适的天气。",
  },
];

function splitThoughts(text) {
  return text
    .split(/[。！？!?；;\n,，]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function detectStyle(context) {
  const text = `${context.events} ${context.win} ${context.unsaid}`.toLowerCase();
  const scored = worldStyles.map((style) => ({
    ...style,
    score: style.words.reduce((total, word) => total + (text.includes(word.toLowerCase()) ? 1 : 0), 0),
  }));

  scored.sort((a, b) => b.score - a.score);

  if (scored[0].score > 0) {
    return scored[0];
  }

  const moodFallback = {
    clear: "forest",
    mist: "snow",
    rain: "ocean",
    ember: "neon",
    night: "snow",
  };

  return worldStyles.find((style) => style.id === moodFallback[context.mood]) || worldStyles[0];
}

function makeWorldName(events, mood, style) {
  const words = events.match(/[\u4e00-\u9fa5A-Za-z0-9]{2,}/g) || [];
  const styleWord = style.words.find((word) => events.toLowerCase().includes(word.toLowerCase()));
  if (styleWord) {
    return `${styleWord}${style.suffix}`;
  }

  const anchor = words.find((word) => word.length <= 6) || moodCopy[mood][0];
  return `${anchor}${style.suffix}`;
}

function placeText(type, context, index) {
  const thoughts = splitThoughts(context.events);
  const thought = thoughts[index % Math.max(thoughts.length, 1)];

  if (type.pick === "win" && context.win) {
    return `这里记录着你完成的事：“${context.win}”。它不一定巨大，但足够在星球表面点亮一个坐标。`;
  }

  if (type.pick === "unsaid" && context.unsaid) {
    return `这里停着一句还没寄出的消息：“${context.unsaid}”。它被好好收着，没有被催促。`;
  }

  if (thought) {
    return `这里由“${thought}”长出来。它说明今天不是空白的一页，而是一块有纹理的星球地貌。`;
  }

  return type.fallback;
}

function renderWorld(context) {
  const style = detectStyle(context);
  const name = makeWorldName(context.events, context.mood, style);
  const [weatherWord, lightWord] = moodCopy[context.mood].slice(1);

  worldName.textContent = name;
  styleName.textContent = style.title;
  worldCanvas.className = `world-canvas mood-${context.mood} pace-${context.pace} style-${style.id}`;

  document.querySelectorAll(".place").forEach((node, index) => {
    node.dataset.label = style.places[index];
  });

  const winLine = context.win
    ? `你把“${context.win}”放进星球的发光坐标，于是表面多了一小块会回应你的大陆。`
    : "星球上还留着一处空白高地，等你承认一个小小的完成。";

  const unsaidLine = context.unsaid
    ? `那句“${context.unsaid}”暂时停在轨道边缘，像一颗还没有发射的卫星。`
    : "轨道边缘很安静，没有催你把所有话都说完。";

  narration.textContent = `欢迎来到${name}。它是一颗${style.title}，天气是${weatherWord}，整颗星球${lightWord}；${paceCopy[context.pace]}。${winLine}${unsaidLine}`;

  places.innerHTML = placeTypes
    .map(
      (type, index) => `
        <article>
          <h3>${style.places[index]}</h3>
          <p>${placeText(type, context, index)}</p>
        </article>
      `,
    )
    .join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const context = {
    events: document.querySelector("#events").value.trim(),
    mood: document.querySelector("#mood").value,
    pace: document.querySelector("#pace").value,
    win: document.querySelector("#win").value.trim(),
    unsaid: document.querySelector("#unsaid").value.trim(),
  };

  renderWorld(context);
});

copyButton.addEventListener("click", async () => {
  const text = `${worldName.textContent}\n\n${narration.textContent}`;

  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "已复制";
    setTimeout(() => {
      copyButton.textContent = "复制总结";
    }, 1300);
  } catch {
    copyButton.textContent = "复制失败";
    setTimeout(() => {
      copyButton.textContent = "复制总结";
    }, 1300);
  }
});

renderWorld({
  events: "早上赶地铁有一点混乱，下午把重要页面往前推进了一步，晚上和朋友吃了一碗热汤面",
  mood: "clear",
  pace: "steady",
  win: "完成了一个更像小星球的雏形",
  unsaid: "其实我已经比昨天更靠近一点了",
});
