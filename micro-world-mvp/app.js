import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js";

const form = document.querySelector("#worldForm");
const app = document.querySelector("#app");
const worldName = document.querySelector("#worldName");
const styleName = document.querySelector("#styleName");
const worldCanvas = document.querySelector("#worldCanvas");
const buildingLayer = document.querySelector("#buildingLayer");
const planetStage = document.querySelector("#planetStage");
const planetCanvas = document.querySelector("#planet3d");
const planetLabels = document.querySelector("#planetLabels");
const narration = document.querySelector("#narration");
const places = document.querySelector("#places");
const copyButton = document.querySelector("#copyButton");
const backButton = document.querySelector("#backButton");
const journeyOverlay = document.querySelector("#journeyOverlay");
const journeyText = document.querySelector("#journeyText");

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
    places: ["萤火灯塔", "苔藓桥", "风铃树屋", "修枝站"],
  },
  {
    id: "ocean",
    title: "海洋星球",
    suffix: "潮星",
    words: ["海", "雨", "水", "船", "港口", "游泳", "旅行", "面", "汤", "洗", "蓝"],
    places: ["潮汐灯塔", "贝壳桥", "漂流集市", "补帆港"],
  },
  {
    id: "city",
    title: "城市星球",
    suffix: "城星",
    words: ["地铁", "会议", "工作", "页面", "项目", "客户", "同事", "咖啡", "加班", "办公室", "消息"],
    places: ["窗边灯塔", "天桥", "夜市", "修复站"],
  },
  {
    id: "desert",
    title: "沙漠星球",
    suffix: "沙星",
    words: ["累", "干", "热", "等待", "迷路", "空", "远", "坚持", "晒", "慢"],
    places: ["砂岩灯塔", "风蚀桥", "帐篷集市", "绿洲修补站"],
  },
  {
    id: "snow",
    title: "雪夜星球",
    suffix: "雪星",
    words: ["冷", "雪", "冬", "夜", "安静", "孤独", "想家", "睡", "疲惫", "白"],
    places: ["雪光灯塔", "冰面桥", "炉火小屋", "暖炉修复站"],
  },
  {
    id: "neon",
    title: "霓虹星球",
    suffix: "霓星",
    words: ["开心", "兴奋", "游戏", "音乐", "朋友", "聚会", "灵感", "创意", "视频", "拍照", "火花"],
    places: ["像素灯塔", "电光桥", "午夜舞台", "重启站"],
  },
];

const buildings = [
  { name: "萤火灯塔", kind: "tower", tone: "green" },
  { name: "苔藓桥", kind: "bridge", tone: "green" },
  { name: "风铃树屋", kind: "hut", tone: "green" },
  { name: "修枝站", kind: "workshop", tone: "green" },
  { name: "潮汐灯塔", kind: "tower", tone: "blue" },
  { name: "贝壳桥", kind: "bridge", tone: "blue" },
  { name: "漂流集市", kind: "market", tone: "blue" },
  { name: "补帆港", kind: "harbor", tone: "blue" },
  { name: "窗边灯塔", kind: "tower", tone: "gray" },
  { name: "天桥", kind: "bridge", tone: "gray" },
  { name: "夜市", kind: "market", tone: "red" },
  { name: "修复站", kind: "workshop", tone: "violet" },
  { name: "砂岩灯塔", kind: "tower", tone: "sand" },
  { name: "风蚀桥", kind: "bridge", tone: "sand" },
  { name: "帐篷集市", kind: "tent", tone: "sand" },
  { name: "绿洲修补站", kind: "workshop", tone: "green" },
  { name: "雪光灯塔", kind: "tower", tone: "ice" },
  { name: "冰面桥", kind: "bridge", tone: "ice" },
  { name: "炉火小屋", kind: "hut", tone: "red" },
  { name: "暖炉修复站", kind: "workshop", tone: "ice" },
  { name: "像素灯塔", kind: "tower", tone: "neon" },
  { name: "电光桥", kind: "bridge", tone: "neon" },
  { name: "午夜舞台", kind: "stage", tone: "neon" },
  { name: "重启站", kind: "workshop", tone: "neon" },
  { name: "月面图书馆", kind: "library", tone: "violet" },
  { name: "回声钟楼", kind: "clock", tone: "gray" },
  { name: "云端温室", kind: "dome", tone: "green" },
  { name: "记忆剧场", kind: "stage", tone: "red" },
  { name: "星尘邮局", kind: "post", tone: "sand" },
  { name: "小睡舱", kind: "dome", tone: "ice" },
];

const toneColors = {
  green: ["#2f7d64", "#8ccf8f", "#f3e7a3"],
  blue: ["#27779b", "#72c6dc", "#fff6d6"],
  gray: ["#536174", "#a8aeba", "#f3b34c"],
  red: ["#cc6b68", "#ffb0a5", "#fff0cf"],
  violet: ["#6b6ea8", "#b7b8e6", "#ffe37a"],
  sand: ["#bd7651", "#f2c16c", "#fff0b9"],
  ice: ["#7a99b6", "#d9edf6", "#ffffff"],
  neon: ["#1f2348", "#58dfc2", "#ff8e7e"],
};

const buildingSlots = [
  [
    { x: 24, y: 30, scale: 0.78, depth: 3 },
    { x: 34, y: 34, scale: 0.84, depth: 4 },
    { x: 25, y: 43, scale: 0.86, depth: 5 },
  ],
  [
    { x: 64, y: 31, scale: 0.8, depth: 3 },
    { x: 75, y: 42, scale: 0.86, depth: 4 },
    { x: 68, y: 52, scale: 0.9, depth: 5 },
  ],
  [
    { x: 52, y: 73, scale: 0.96, depth: 8 },
    { x: 62, y: 78, scale: 1, depth: 9 },
    { x: 46, y: 80, scale: 0.98, depth: 9 },
  ],
  [
    { x: 28, y: 59, scale: 0.9, depth: 6 },
    { x: 20, y: 66, scale: 0.94, depth: 7 },
    { x: 33, y: 68, scale: 0.96, depth: 7 },
  ],
];

const citySlots = [
  { x: 25, y: 28, scale: 0.42, depth: 2 },
  { x: 32, y: 27, scale: 0.4, depth: 2 },
  { x: 39, y: 31, scale: 0.44, depth: 3 },
  { x: 21, y: 37, scale: 0.5, depth: 3 },
  { x: 30, y: 39, scale: 0.52, depth: 4 },
  { x: 40, y: 42, scale: 0.54, depth: 4 },
  { x: 23, y: 47, scale: 0.58, depth: 5 },
  { x: 34, y: 50, scale: 0.62, depth: 5 },
  { x: 47, y: 55, scale: 0.62, depth: 5 },
  { x: 26, y: 61, scale: 0.68, depth: 6 },
  { x: 36, y: 65, scale: 0.72, depth: 7 },
  { x: 28, y: 70, scale: 0.76, depth: 7 },
  { x: 58, y: 30, scale: 0.42, depth: 2 },
  { x: 67, y: 34, scale: 0.48, depth: 3 },
  { x: 75, y: 40, scale: 0.54, depth: 4 },
  { x: 62, y: 45, scale: 0.58, depth: 4 },
  { x: 72, y: 52, scale: 0.64, depth: 5 },
  { x: 63, y: 58, scale: 0.68, depth: 6 },
  { x: 53, y: 67, scale: 0.74, depth: 7 },
  { x: 61, y: 72, scale: 0.78, depth: 8 },
  { x: 45, y: 74, scale: 0.78, depth: 8 },
  { x: 52, y: 79, scale: 0.84, depth: 9 },
  { x: 58, y: 84, scale: 0.86, depth: 10 },
  { x: 42, y: 82, scale: 0.82, depth: 9 },
  { x: 70, y: 62, scale: 0.7, depth: 6 },
  { x: 78, y: 57, scale: 0.62, depth: 6 },
  { x: 18, y: 53, scale: 0.58, depth: 5 },
  { x: 48, y: 37, scale: 0.48, depth: 3 },
  { x: 56, y: 51, scale: 0.58, depth: 5 },
  { x: 32, y: 76, scale: 0.8, depth: 8 },
];

const planetPalettes = {
  forest: { ocean: "#2d9fbd", deep: "#145a84", land: "#6fb772", land2: "#d7c872", cloud: "#ffffff" },
  ocean: { ocean: "#238db7", deep: "#0d4e78", land: "#e1c979", land2: "#78c3a7", cloud: "#ffffff" },
  city: { ocean: "#4f97b4", deep: "#294f73", land: "#c5b49a", land2: "#d79072", cloud: "#ffffff" },
  desert: { ocean: "#2a92b6", deep: "#10577d", land: "#e7c46f", land2: "#d89158", cloud: "#fff7e2" },
  snow: { ocean: "#72b8d2", deep: "#426f9a", land: "#eef7fb", land2: "#b9d7e3", cloud: "#ffffff" },
  neon: { ocean: "#283f91", deep: "#121d4a", land: "#48d8bb", land2: "#ff8e7e", cloud: "#dffcff" },
};

const sphereBuildingSlots = [
  { lat: 26, lon: -36, scale: 0.76 },
  { lat: 16, lon: -18, scale: 0.82 },
  { lat: 2, lon: -46, scale: 0.8 },
  { lat: -18, lon: -22, scale: 0.86 },
  { lat: 34, lon: 42, scale: 0.78 },
  { lat: 18, lon: 70, scale: 0.84 },
  { lat: -6, lon: 52, scale: 0.86 },
  { lat: -24, lon: 84, scale: 0.88 },
  { lat: 42, lon: -112, scale: 0.64 },
  { lat: 24, lon: -136, scale: 0.66 },
  { lat: 2, lon: -118, scale: 0.7 },
  { lat: -22, lon: -146, scale: 0.72 },
  { lat: 48, lon: 132, scale: 0.62 },
  { lat: 27, lon: 154, scale: 0.68 },
  { lat: 6, lon: 126, scale: 0.72 },
  { lat: -19, lon: 150, scale: 0.74 },
  { lat: -42, lon: -72, scale: 0.68 },
  { lat: -54, lon: -35, scale: 0.7 },
  { lat: -48, lon: 18, scale: 0.72 },
  { lat: -38, lon: 118, scale: 0.7 },
  { lat: 58, lon: -6, scale: 0.58 },
  { lat: 54, lon: 66, scale: 0.58 },
  { lat: 58, lon: -78, scale: 0.58 },
  { lat: 10, lon: 12, scale: 0.78 },
  { lat: -8, lon: 4, scale: 0.8 },
  { lat: -30, lon: 34, scale: 0.78 },
  { lat: 38, lon: -58, scale: 0.66 },
  { lat: 36, lon: 96, scale: 0.66 },
  { lat: -12, lon: -84, scale: 0.74 },
  { lat: 0, lon: 170, scale: 0.7 },
];

const featuredSphereSlots = [
  { lat: 18, lon: -28, scale: 1.32 },
  { lat: 10, lon: 48, scale: 1.26 },
  { lat: -25, lon: 18, scale: 1.34 },
  { lat: -12, lon: -92, scale: 1.24 },
];

let planetScene;
let planetCamera;
let planetRenderer;
let planetGroup;
let labelItems = [];
let planetAnimationStarted = false;
let planetIsDragging = false;
let planetDragStart = { x: 0, y: 0, rx: 0, ry: 0 };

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
    label: "待修复",
    pick: "missed",
    fallback: "没做好的部分先放在这里，它不需要被立刻审判。",
  },
];

const comfortRules = [
  {
    words: ["累", "疲惫", "困", "崩溃", "压力", "加班", "很忙", "忙", "烦", "焦虑"],
    text:
      "今天已经消耗了你不少能量，所以先不用急着把自己修理成完美状态。能走到这里，本身就是一种很实在的坚持。",
  },
  {
    words: ["失败", "没做好", "搞砸", "迟到", "吵架", "难过", "委屈", "哭", "失落"],
    text:
      "如果今天有些地方不顺，它们也不等于你这个人不行。星球上会有阴影，但阴影只是光照过后的另一面。",
  },
  {
    words: ["完成", "做好", "交付", "推进", "解决", "整理", "学会", "做完", "成功"],
    text:
      "请把这份完成感好好收下。哪怕它只是小小一块大陆，也证明你今天确实改变了些什么。",
  },
  {
    words: ["朋友", "家人", "同事", "聊天", "吃饭", "聚会", "见面", "陪", "电话"],
    text:
      "今天和别人发生过连接，这很珍贵。不是每一次相遇都要轰轰烈烈，有些温度轻轻落下就已经够了。",
  },
  {
    words: ["等待", "迷茫", "不知道", "犹豫", "空", "慢", "停下"],
    text:
      "慢一点也没关系。不是所有轨道都需要立刻抵达，有时候停顿是在给新的方向留位置。",
  },
];

const journeyDuration = 2400;
const journeyFadeDuration = 420;
let journeyTimer;
let journeyFadeTimer;

function playJourney(mode, onComplete) {
  window.clearTimeout(journeyTimer);
  window.clearTimeout(journeyFadeTimer);
  app.classList.toggle("is-travelling", mode === "landing");
  app.classList.toggle("is-returning", mode === "leaving");
  journeyText.textContent =
    mode === "landing" ? "飞船正在慢慢降落到你的今日星球" : "飞船正在带你轻轻离开这颗星球";
  journeyOverlay.className = `journey-overlay is-active is-${mode}`;
  void journeyOverlay.offsetWidth;

  journeyTimer = window.setTimeout(() => {
    app.classList.remove("is-travelling");
    app.classList.remove("is-returning");
    onComplete();
    journeyOverlay.classList.add("is-fading");
    window.scrollTo({ top: 0, behavior: "smooth" });
    journeyFadeTimer = window.setTimeout(() => {
      journeyOverlay.className = "journey-overlay";
    }, journeyFadeDuration);
  }, journeyDuration);
}

function splitThoughts(text) {
  return text
    .split(/[。！？!?；;\n,，]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function makeComfortLine(context) {
  const text = `${context.events} ${context.win} ${context.missed}`;
  const matchedRule = comfortRules.find((rule) => rule.words.some((word) => text.includes(word)));

  if (matchedRule) {
    return matchedRule.text;
  }

  const moodFallback = {
    clear: "愿你把今天清亮的部分带走，也允许那些没有答案的部分先留在原地。",
    mist: "有雾的时候，不必马上看清所有路。你只需要先照顾好眼前这一小步。",
    rain: "今天像被雨洗过一样，也许有点潮湿，但很多东西会因此慢慢变轻。",
    ember: "你身上还有火花，不用一直燃烧成盛大的样子，小小亮着也很好。",
    night: "夜色不是结束，它只是让你终于可以放低一点声音，听见自己还在这里。",
  };

  return moodFallback[context.mood];
}

function detectStyle(context) {
  const text = `${context.events} ${context.win} ${context.missed}`.toLowerCase();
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

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

function chooseBuildings(style) {
  const styleNames = new Set(style.places);
  const styleBuildings = buildings.filter((building) => styleNames.has(building.name));
  const otherBuildings = shuffle(buildings.filter((building) => !styleNames.has(building.name)));
  return shuffle([...styleBuildings, ...otherBuildings].slice(0, 12)).slice(0, 4);
}

function chooseBuildingSlots() {
  return buildingSlots.map((zone) => shuffle(zone)[0]);
}

function toSurface(lat, lon, radius = 2) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 90);
  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function getToneSet(tone) {
  return toneColors[tone] || toneColors.green;
}

function disposeObject(object) {
  object.traverse((child) => {
    if (child.geometry) {
      child.geometry.dispose();
    }
    if (child.material) {
      if (Array.isArray(child.material)) {
        child.material.forEach((material) => material.dispose());
      } else {
        child.material.dispose();
      }
    }
  });
}

function makeMaterial(color, roughness = 0.74, metalness = 0.02) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
  });
}

function initPlanetScene() {
  if (planetRenderer) {
    return;
  }

  planetScene = new THREE.Scene();
  planetCamera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  planetCamera.position.set(0, 0.25, 7.2);

  planetRenderer = new THREE.WebGLRenderer({
    canvas: planetCanvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  planetRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  planetRenderer.outputColorSpace = THREE.SRGBColorSpace;

  planetScene.add(new THREE.HemisphereLight(0xffffff, 0x4c6a78, 2.1));

  const keyLight = new THREE.DirectionalLight(0xffffff, 3.1);
  keyLight.position.set(3.2, 4.5, 5);
  planetScene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xb7f4ff, 1.1);
  rimLight.position.set(-4, 1, -3);
  planetScene.add(rimLight);

  planetGroup = new THREE.Group();
  planetGroup.rotation.x = -0.14;
  planetGroup.rotation.y = -0.32;
  planetScene.add(planetGroup);
  window.__planetDebug = () => ({
    rotationX: Number(planetGroup.rotation.x.toFixed(4)),
    rotationY: Number(planetGroup.rotation.y.toFixed(4)),
    labels: labelItems.length,
  });

  planetStage.addEventListener("pointerdown", (event) => {
    planetIsDragging = true;
    planetStage.setPointerCapture(event.pointerId);
    planetDragStart = {
      x: event.clientX,
      y: event.clientY,
      rx: planetGroup.rotation.x,
      ry: planetGroup.rotation.y,
    };
  });

  planetStage.addEventListener("pointermove", (event) => {
    if (!planetIsDragging) {
      return;
    }
    const dx = event.clientX - planetDragStart.x;
    const dy = event.clientY - planetDragStart.y;
    planetGroup.rotation.y = planetDragStart.ry + dx * 0.006;
    planetGroup.rotation.x = THREE.MathUtils.clamp(planetDragStart.rx + dy * 0.004, -0.82, 0.82);
  });

  const stopDragging = () => {
    planetIsDragging = false;
  };
  planetStage.addEventListener("pointerup", stopDragging);
  planetStage.addEventListener("pointercancel", stopDragging);
  window.addEventListener("resize", resizePlanetScene);

  resizePlanetScene();
  startPlanetAnimation();
}

function resizePlanetScene() {
  if (!planetRenderer) {
    return;
  }
  const width = Math.max(worldCanvas.clientWidth || 640, 320);
  const height = Math.max(worldCanvas.clientHeight || 470, 320);
  planetRenderer.setSize(width, height, false);
  planetCamera.aspect = width / height;
  planetCamera.updateProjectionMatrix();
}

function startPlanetAnimation() {
  if (planetAnimationStarted) {
    return;
  }
  planetAnimationStarted = true;

  const animate = () => {
    requestAnimationFrame(animate);
    if (planetGroup && !planetIsDragging && app.classList.contains("is-generated")) {
      planetGroup.rotation.y += 0.0015;
    }
    if (planetRenderer) {
      updatePlanetLabels();
      planetRenderer.render(planetScene, planetCamera);
    }
  };

  animate();
}

function addSurfacePatch(parent, lat, lon, radius, color, width, height, rotation = 0) {
  const normal = toSurface(lat, lon, 1).normalize();
  const patch = new THREE.Mesh(
    new THREE.CircleGeometry(1, 44),
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.92,
      metalness: 0,
      side: THREE.DoubleSide,
    }),
  );
  patch.position.copy(normal.clone().multiplyScalar(radius + 0.012));
  patch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
  patch.rotateZ(rotation);
  patch.scale.set(width, height, 1);
  parent.add(patch);
  return patch;
}

function addPlanetBase(style) {
  const palette = planetPalettes[style.id] || planetPalettes.forest;
  const oceanMaterial = new THREE.MeshStandardMaterial({
    color: palette.ocean,
    roughness: 0.62,
    metalness: 0,
  });
  const ocean = new THREE.Mesh(new THREE.SphereGeometry(2, 96, 64), oceanMaterial);
  planetGroup.add(ocean);

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(2.05, 96, 64),
    new THREE.MeshBasicMaterial({
      color: "#c8f7ff",
      transparent: true,
      opacity: 0.16,
      side: THREE.BackSide,
    }),
  );
  planetGroup.add(atmosphere);

  [
    [22, -28, palette.land, 0.72, 0.44, -0.2],
    [-8, -26, palette.land2, 0.58, 0.36, 0.45],
    [20, 54, palette.land, 0.58, 0.5, 0.2],
    [-22, 68, palette.land2, 0.5, 0.34, -0.35],
    [34, -124, palette.land, 0.52, 0.32, -0.1],
    [-12, -126, palette.land2, 0.54, 0.34, 0.24],
    [26, 140, palette.land, 0.58, 0.36, 0.34],
    [-42, -30, palette.land2, 0.52, 0.3, -0.24],
    [-40, 108, palette.land, 0.48, 0.28, 0.15],
  ].forEach(([lat, lon, color, width, height, rotation]) => {
    addSurfacePatch(planetGroup, lat, lon, 2, color, width, height, rotation);
  });

  [
    [18, -10, 0.56, 0.08, -0.15],
    [36, 72, 0.45, 0.06, 0.3],
    [-18, -88, 0.5, 0.07, 0.12],
    [-34, 40, 0.44, 0.06, -0.35],
  ].forEach(([lat, lon, width, height, rotation]) => {
    addSurfacePatch(planetGroup, lat, lon, 2.035, palette.cloud, width, height, rotation).material.opacity = 0.58;
    planetGroup.children[planetGroup.children.length - 1].material.transparent = true;
  });
}

function createBuildingModel(building, featured = false) {
  const [dark, mid, light] = getToneSet(building.tone);
  const root = new THREE.Group();
  const scale = featured ? 1.18 : 0.66;
  const body = makeMaterial(mid);
  const roof = makeMaterial(dark);
  const accent = makeMaterial(light, 0.52);

  const add = (mesh, y = 0) => {
    mesh.position.y += y;
    root.add(mesh);
    return mesh;
  };

  const box = (w, h, d, material, y) => add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material), y);
  const cyl = (r, h, material, y, segments = 18) =>
    add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, segments), material), y);

  switch (building.kind) {
    case "tower":
      cyl(0.09, 0.52, body, 0.26);
      add(new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.2, 5), roof), 0.62);
      cyl(0.035, 0.08, accent, 0.42, 12);
      break;
    case "bridge":
      box(0.48, 0.07, 0.12, roof, 0.16);
      box(0.08, 0.18, 0.1, body, 0.08).position.x = -0.19;
      box(0.08, 0.18, 0.1, body, 0.08).position.x = 0.19;
      add(new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.025, 8, 24, Math.PI), accent), 0.22).rotation.z = Math.PI;
      break;
    case "hut":
      box(0.28, 0.24, 0.26, body, 0.12);
      add(new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.2, 4), roof), 0.34).rotation.y = Math.PI / 4;
      break;
    case "market":
      box(0.38, 0.22, 0.26, body, 0.11);
      box(0.44, 0.08, 0.3, roof, 0.27);
      box(0.1, 0.09, 0.32, accent, 0.31).position.x = -0.12;
      box(0.1, 0.09, 0.32, accent, 0.31).position.x = 0.12;
      break;
    case "harbor":
      cyl(0.09, 0.36, body, 0.18);
      add(new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.16, 16), roof), 0.45);
      box(0.34, 0.08, 0.12, accent, 0.07).position.z = 0.18;
      break;
    case "tent":
      add(new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.38, 4), body), 0.19).rotation.y = Math.PI / 4;
      box(0.1, 0.18, 0.22, accent, 0.09);
      break;
    case "stage":
      box(0.45, 0.1, 0.32, roof, 0.05);
      cyl(0.06, 0.24, body, 0.22, 12).position.x = -0.15;
      cyl(0.06, 0.24, body, 0.22, 12).position.x = 0.15;
      break;
    case "library":
      box(0.42, 0.24, 0.26, body, 0.12);
      add(new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.16, 3), roof), 0.32).rotation.y = Math.PI / 3;
      [-0.14, 0, 0.14].forEach((x) => {
        const column = cyl(0.025, 0.22, accent, 0.16, 10);
        column.position.x = x;
        column.position.z = 0.14;
      });
      break;
    case "clock":
      box(0.24, 0.48, 0.22, body, 0.24);
      cyl(0.08, 0.035, accent, 0.38, 18).rotation.x = Math.PI / 2;
      add(new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.14, 4), roof), 0.56).rotation.y = Math.PI / 4;
      break;
    case "dome":
      add(new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), body), 0.11);
      box(0.42, 0.08, 0.34, roof, 0.04);
      break;
    case "post":
      box(0.34, 0.28, 0.24, body, 0.14);
      box(0.24, 0.06, 0.18, accent, 0.17).position.z = 0.14;
      cyl(0.025, 0.34, roof, 0.28, 8).position.x = 0.22;
      box(0.14, 0.08, 0.02, accent, 0.43).position.x = 0.28;
      break;
    default:
      box(0.32, 0.26, 0.28, body, 0.13);
      box(0.38, 0.14, 0.32, roof, 0.33);
      break;
  }

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(featured ? 0.34 : 0.22, featured ? 0.018 : 0.01, 8, 36),
    new THREE.MeshBasicMaterial({
      color: featured ? "#fff4a8" : "#ffffff",
      transparent: true,
      opacity: featured ? 0.72 : 0.2,
    }),
  );
  ring.rotation.x = Math.PI / 2;
  root.add(ring);

  if (featured) {
    const beacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.58, 10),
      new THREE.MeshBasicMaterial({
        color: "#fff4a8",
        transparent: true,
        opacity: 0.58,
      }),
    );
    beacon.position.y = 0.5;
    root.add(beacon);

    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 16, 12),
      new THREE.MeshBasicMaterial({ color: "#fff4a8" }),
    );
    cap.position.y = 0.81;
    root.add(cap);
  }

  root.scale.setScalar(scale);
  return root;
}

function placeOnPlanet(object, slot, radius = 2.06) {
  const normal = toSurface(slot.lat, slot.lon, 1).normalize();
  object.position.copy(normal.clone().multiplyScalar(radius));
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
  object.rotateY(THREE.MathUtils.degToRad(slot.lon * 0.4));
  return normal;
}

function renderPlanet3D(style, selectedBuildings) {
  initPlanetScene();
  labelItems = [];
  planetLabels.innerHTML = "";

  while (planetGroup.children.length) {
    const child = planetGroup.children.pop();
    disposeObject(child);
  }

  addPlanetBase(style);

  const featuredNames = new Set(selectedBuildings.map((building) => building.name));
  const featuredByName = new Map(selectedBuildings.map((building, index) => [building.name, index]));
  const minorSlots = shuffle(sphereBuildingSlots);

  buildings.forEach((building, index) => {
    const isFeatured = featuredNames.has(building.name);
    const featuredIndex = featuredByName.get(building.name);
    const slot = isFeatured ? featuredSphereSlots[featuredIndex] : minorSlots[index % minorSlots.length];
    const model = createBuildingModel(building, isFeatured);
    const normal = placeOnPlanet(model, slot, isFeatured ? 2.12 : 2.07);
    model.userData.normal = normal;
    model.userData.isFeatured = isFeatured;
    planetGroup.add(model);

    if (isFeatured) {
      const label = document.createElement("span");
      label.className = "planet-label";
      label.textContent = building.name;
      planetLabels.appendChild(label);
      labelItems.push({ label, object: model });
    }
  });

  planetGroup.rotation.x = -0.12;
  planetGroup.rotation.y = -0.28;
  resizePlanetScene();
}

function updatePlanetLabels() {
  if (!planetCamera || !planetRenderer || !labelItems.length) {
    return;
  }

  const width = worldCanvas.clientWidth || 1;
  const height = worldCanvas.clientHeight || 1;
  const worldPosition = new THREE.Vector3();

  labelItems.forEach((item) => {
    item.object.getWorldPosition(worldPosition);
    const projected = worldPosition.clone().project(planetCamera);
    const x = (projected.x * 0.5 + 0.5) * width;
    const y = (-projected.y * 0.5 + 0.5) * height;
    const visible = projected.z < 1 && projected.x > -1.15 && projected.x < 1.15 && projected.y > -1.15 && projected.y < 1.15;

    item.label.style.left = `${x}px`;
    item.label.style.top = `${y}px`;
    item.label.classList.toggle("is-hidden", !visible);
  });
}

function buildingSvg(building) {
  const [dark, mid, light] = toneColors[building.tone] || toneColors.green;
  const parts = {
    tower: `
      <path d="M25 58h22l-4-32H29Z" fill="${mid}"/>
      <path d="M23 25h26l-13-13Z" fill="${dark}"/>
      <rect x="32" y="34" width="8" height="9" rx="3" fill="${light}"/>
      <circle cx="36" cy="20" r="4" fill="${light}"/>
    `,
    bridge: `
      <path d="M12 47c9-18 39-18 48 0v7H12Z" fill="${mid}"/>
      <path d="M20 47c6-9 22-9 28 0" fill="none" stroke="${light}" stroke-width="5" stroke-linecap="round"/>
      <rect x="12" y="38" width="48" height="6" rx="3" fill="${dark}"/>
    `,
    hut: `
      <path d="M16 30 36 14l20 16v26H16Z" fill="${mid}"/>
      <path d="M12 31 36 10l24 21-5 6-19-16-19 16Z" fill="${dark}"/>
      <rect x="31" y="42" width="10" height="14" rx="4" fill="${light}"/>
    `,
    workshop: `
      <path d="M16 25h40v31H16Z" fill="${mid}"/>
      <path d="M16 25 28 15h28v10Z" fill="${dark}"/>
      <rect x="24" y="37" width="10" height="12" rx="2" fill="${light}"/>
      <rect x="39" y="35" width="10" height="14" rx="2" fill="${light}"/>
    `,
    market: `
      <path d="M14 30h50l-5-12H19Z" fill="${dark}"/>
      <path d="M17 30c3 7 9 7 12 0 3 7 9 7 12 0 3 7 9 7 12 0 3 7 8 7 11 0v25H17Z" fill="${mid}"/>
      <rect x="29" y="41" width="18" height="14" rx="4" fill="${light}"/>
    `,
    harbor: `
      <path d="M36 12 48 34h-9v18h18l-7 9H22l-7-9h18V34h-9Z" fill="${mid}"/>
      <path d="M24 52h48" stroke="${dark}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="36" cy="29" r="4" fill="${light}"/>
    `,
    tent: `
      <path d="M36 12 61 58H11Z" fill="${mid}"/>
      <path d="M36 12v46H11Z" fill="${dark}" opacity=".72"/>
      <path d="M36 34 47 58H25Z" fill="${light}"/>
    `,
    stage: `
      <path d="M14 20h50l-8 30H22Z" fill="${mid}"/>
      <path d="M10 50h58v10H10Z" fill="${dark}"/>
      <circle cx="28" cy="35" r="5" fill="${light}"/>
      <circle cx="46" cy="35" r="5" fill="${light}"/>
    `,
    library: `
      <path d="M36 10 62 25H10Z" fill="${dark}"/>
      <rect x="15" y="25" width="42" height="33" rx="3" fill="${mid}"/>
      <rect x="22" y="33" width="6" height="20" fill="${light}"/>
      <rect x="33" y="33" width="6" height="20" fill="${light}"/>
      <rect x="44" y="33" width="6" height="20" fill="${light}"/>
    `,
    clock: `
      <path d="M27 18h18l5 14v26H22V32Z" fill="${mid}"/>
      <path d="M30 10h12v11H30Z" fill="${dark}"/>
      <circle cx="36" cy="36" r="9" fill="${light}"/>
      <path d="M36 30v7l5 3" stroke="${dark}" stroke-width="2.5" stroke-linecap="round"/>
    `,
    dome: `
      <path d="M14 55c1-18 12-34 22-34s21 16 22 34Z" fill="${mid}"/>
      <path d="M20 55c1-10 7-18 16-18s15 8 16 18Z" fill="${light}" opacity=".82"/>
      <path d="M36 20v35" stroke="${dark}" stroke-width="3" opacity=".42"/>
    `,
    post: `
      <rect x="17" y="22" width="42" height="34" rx="5" fill="${mid}"/>
      <path d="m20 25 18 16 18-16" fill="none" stroke="${light}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M48 13v16" stroke="${dark}" stroke-width="5" stroke-linecap="round"/>
      <path d="M49 13h13l-4 6 4 6H49Z" fill="${light}"/>
    `,
  };

  return `
    <svg class="building-picture" viewBox="0 0 72 72" aria-hidden="true" focusable="false">
      <ellipse cx="36" cy="61" rx="22" ry="5" fill="rgba(32,35,42,.14)"/>
      ${parts[building.kind] || parts.hut}
      <circle cx="53" cy="16" r="5" fill="${light}" opacity=".9"/>
    </svg>
  `;
}

function renderAllBuildings(selectedBuildings) {
  const featuredNames = new Set(selectedBuildings.map((building) => building.name));
  const slots = shuffle(citySlots);

  buildingLayer.innerHTML = buildings
    .map((building, index) => {
      const slot = slots[index % slots.length];
      const isFeatured = featuredNames.has(building.name);
      const scale = isFeatured ? slot.scale * 1.22 : slot.scale;
      const classes = [
        "mini-building",
        "has-picture",
        `building-${building.kind}`,
        `tone-${building.tone}`,
        isFeatured ? "is-featured" : "",
      ]
        .filter(Boolean)
        .join(" ");

      return `
        <span
          class="${classes}"
          title="${building.name}"
          style="left:${slot.x}%; top:${slot.y}%; z-index:${slot.depth}; --place-scale:${scale};"
        >${buildingSvg(building)}</span>
      `;
    })
    .join("");
}

function placeText(type, context, building, index) {
  const thoughts = splitThoughts(context.events);
  const thought = thoughts[index % Math.max(thoughts.length, 1)];

  if (type.pick === "win" && context.win) {
    return `${building.name}记录着你完成的事：“${context.win}”。它不一定巨大，但足够在星球表面点亮一个坐标。`;
  }

  if (type.pick === "missed" && context.missed) {
    return `${building.name}放着今天没做好的事：“${context.missed}”。它不是判决书，只是一张可以明天再处理的维修单。`;
  }

  if (thought) {
    return `${building.name}由“${thought}”长出来。它说明今天不是空白的一页，而是一块有纹理的星球地貌。`;
  }

  return type.fallback;
}

function renderWorld(context) {
  const style = detectStyle(context);
  const selectedBuildings = chooseBuildings(style);
  const selectedSlots = chooseBuildingSlots();
  const name = makeWorldName(context.events, context.mood, style);
  const [weatherWord, lightWord] = moodCopy[context.mood].slice(1);

  worldName.textContent = name;
  styleName.textContent = style.title;
  worldCanvas.className = `world-canvas mood-${context.mood} pace-${context.pace} style-${style.id}`;
  renderAllBuildings(selectedBuildings);
  renderPlanet3D(style, selectedBuildings);

  document.querySelectorAll(".place").forEach((node, index) => {
    const building = selectedBuildings[index];
    const slot = selectedSlots[index];
    node.dataset.label = building.name;
    node.className = `place place-${index + 1} has-picture building-${building.kind} tone-${building.tone}`;
    node.innerHTML = buildingSvg(building);
    node.style.left = `${slot.x}%`;
    node.style.top = `${slot.y}%`;
    node.style.zIndex = `${slot.depth + 20}`;
    node.style.setProperty("--place-scale", slot.scale);
  });

  const winLine = context.win
    ? `你把“${context.win}”放进星球的发光坐标，于是表面多了一小块会回应你的大陆。`
    : "星球上还留着一处空白高地，等你承认一个小小的完成。";

  const missedLine = context.missed
    ? `“${context.missed}”被放进星球的修复站，先不用急着责怪自己，明天仍然可以重新调整。`
    : "修复站今天很安静，没有额外的遗憾需要被搬进去。";

  const comfortLine = makeComfortLine(context);

  narration.textContent = `欢迎来到${name}。它是一颗${style.title}，天气是${weatherWord}，整颗星球${lightWord}；${paceCopy[context.pace]}。${winLine}${missedLine}${comfortLine}`;

  places.innerHTML = placeTypes
    .map(
      (type, index) => `
        <article>
          <h3>${selectedBuildings[index].name}</h3>
          <p>${placeText(type, context, selectedBuildings[index], index)}</p>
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
    missed: document.querySelector("#missed").value.trim(),
  };

  renderWorld(context);
  window.scrollTo({ top: 0, behavior: "smooth" });
  playJourney("landing", () => {
    app.classList.add("is-generated");
    requestAnimationFrame(resizePlanetScene);
  });
});

backButton.addEventListener("click", () => {
  playJourney("leaving", () => {
    app.classList.remove("is-generated");
  });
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
