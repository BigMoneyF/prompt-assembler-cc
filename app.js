/* ====================================================================
   盆栽商品圖 Prompt 組裝器
   - 內嵌資料避開 file:// CORS，雙擊 index.html 即可使用
   - 5 模組單選：purpose(A) / scene(B) / stand(E) / lighting(C) / tail(D)
   - 組裝順序：{B}, {E?}, {A}, {C}, {D} (+ aspect 1:1 when stand)
   - 選展示台時：自動把光影陰影替換為 stand-aware contact shadow，
     並把展示台專屬負向詞插入 tail，輸出可 byte-exact 重現 展示台.txt
   ==================================================================== */

const MODULES = {
  subject: [
    {
      id: "T1",
      emoji: "🌳",
      title: "日式盆栽",
      desc: "Japanese bonsai 經典場景",
      word: "bonsai",
      head: "Japanese bonsai",
    },
    {
      id: "T2",
      emoji: "🪴",
      title: "室內植物",
      desc: "Potted plant 居家系",
      word: "potted plant",
      head: "potted houseplant",
    },
  ],

  purpose: [
    {
      id: "A1",
      emoji: "📐",
      title: "封面正面",
      desc: "商品正對鏡頭、置中構圖",
      fragmentTemplate:
        "{HEAD} centered composition, eye-level shot, balanced composition, keep the {SUBJECT} as the main subject, integrate naturally into the background",
    },
    {
      id: "A2",
      emoji: "🎯",
      title: "45 度角",
      desc: "三分之一斜角，保留原視角",
      fragmentTemplate:
        "original 45-degree {SUBJECT} product photo composition, natural angled view, eye-level shot, balanced composition, keep the {SUBJECT} as the main subject, keep the original camera angle and product perspective, integrate naturally into the background",
    },
    {
      id: "A3",
      emoji: "✋",
      title: "手持",
      desc: "保留手與植物，只換背景",
      fragmentTemplate:
        "hand-held {SUBJECT} product photography, natural size-reference view, eye-level hand-held shot, balanced composition, keep the {SUBJECT} as the main subject, preserve the original hand-held camera angle and natural product perspective, preserve the realistic relationship between the hand and the {SUBJECT}, integrate naturally into the background",
    },
  ],

  scene: [
    {
      id: "B1",
      emoji: "🤍",
      title: "明亮米白牆",
      desc: "米白牆 + 淺木桌，清新明亮",
      fragment:
        "minimal Japanese interior, soft off-white wall, subtle plaster texture, light wooden table, clean and airy environment, calm natural aesthetic, product photography background",
    },
    {
      id: "B2",
      emoji: "🪵",
      title: "侘寂木桌",
      desc: "米色牆 + 木紋桌，最常用",
      fragment:
        "minimal wabi-sabi interior, neutral beige wall, subtle texture, wooden table with natural grain, clean and minimal environment, Japanese aesthetic, product photography background",
    },
    {
      id: "B3",
      emoji: "🏠",
      title: "清透居家",
      desc: "象牙白牆 + 淺木，居家感",
      fragment:
        "clean Japanese home interior, soft ivory wall, subtle texture, light wood tabletop, bright and minimal environment, natural calm aesthetic, product photography background",
    },
    {
      id: "B4",
      emoji: "🍶",
      title: "奶油灰侘寂",
      desc: "暖灰牆 + 木紋桌，質感高",
      fragment:
        "modern wabi-sabi interior, warm greige wall, subtle mineral texture, wooden tabletop with natural grain, clean and refined environment, Japanese-inspired aesthetic, product photography background",
    },
    {
      id: "B5",
      emoji: "📚",
      title: "侘寂書房",
      desc: "安靜書房氛圍",
      fragment:
        "minimal wabi-sabi study interior, neutral beige wall, subtle plaster texture, wooden table with natural grain, clean and quiet environment, Japanese aesthetic, product photography background",
    },
    {
      id: "B6",
      emoji: "🌿",
      title: "北歐原木居家",
      desc: "米白牆 + 淺橡木桌 + 白窗紗",
      fragment:
        "minimal Scandinavian home interior, soft off-white wall, subtle plaster texture, light oak tabletop with natural grain, sheer white curtain by the window, clean and airy environment, Scandinavian natural aesthetic, product photography background",
    },
    {
      id: "B7",
      emoji: "🏡",
      title: "MUJI 無印良品",
      desc: "象牙白牆 + 木桌 + 亞麻布",
      fragment:
        "minimal MUJI-style home interior, warm ivory wall, subtle plaster texture, light wooden tabletop with natural grain, soft linen cloth on the table, low wooden stool beside, clean and quiet environment, calm minimal aesthetic, product photography background",
    },
    {
      id: "B8",
      emoji: "📖",
      title: "IKEA 北歐極簡",
      desc: "米白牆 + 白桌 + 一本書",
      fragment:
        "clean Scandinavian study interior, soft off-white wall, subtle plain texture, white tabletop with light wooden frame, neatly placed closed book beside, clean and minimal environment, modern minimal aesthetic, product photography background",
    },
    {
      id: "B9",
      emoji: "🇰🇷",
      title: "韓系奶油居家",
      desc: "奶油牆 + 圓角矮櫃",
      fragment:
        "minimal Korean cream home interior, warm ivory wall, subtle plaster texture, light wooden tabletop with natural grain, soft rounded-edge low cabinet beside, clean and airy environment, Korean soft minimal aesthetic, product photography background",
    },
    {
      id: "B10",
      emoji: "💻",
      title: "書桌陪伴系",
      desc: "書桌 + 模糊書與馬克杯",
      fragment:
        "minimal home desk interior, soft off-white wall, subtle plaster texture, wooden desktop with natural grain, blurred closed book and ceramic mug softly out of focus in the background, clean and quiet environment, calm desk companion aesthetic, product photography background",
    },
    {
      id: "B11",
      emoji: "🪨",
      title: "輕奢石材",
      desc: "暖灰牆 + 啞光石桌",
      fragment:
        "modern minimal interior, soft greige wall, subtle mineral texture, light stone tabletop with smooth matte surface, clean and refined environment, modern premium aesthetic, product photography background",
    },
  ],

  lighting: [
    {
      id: "C1",
      emoji: "🌅",
      title: "暖晨側光",
      desc: "溫暖晨光從側面打",
      fragment:
        "soft natural sunlight from the side, warm morning light, visible soft shadow on the surface, realistic lighting, depth and atmosphere, not flat lighting",
    },
    {
      id: "C2",
      emoji: "🌞",
      title: "明亮晨光",
      desc: "亮一點的米白晨光",
      fragment:
        "soft natural side light, bright morning light, visible soft shadow on the surface, realistic lighting, gentle depth and atmosphere, not flat lighting",
    },
    {
      id: "C3",
      emoji: "☀️",
      title: "清透高亮",
      desc: "高鍵值、像電商乾淨感",
      fragment:
        "bright diffused daylight from the side, airy natural brightness, light soft shadow on the surface, realistic lighting, fresh depth and atmosphere, clean high-key look, not flat lighting",
    },
    {
      id: "C4",
      emoji: "🪟",
      title: "柔和窗光",
      desc: "漫射柔光，低刺激",
      fragment:
        "soft diffused window light from the side, gentle natural brightness, subtle soft shadow on the surface, realistic lighting, soft depth and atmosphere, clean airy look, not flat lighting",
    },
    {
      id: "C5",
      emoji: "🍯",
      title: "溫暖晨光",
      desc: "暖色但不戲劇化",
      fragment:
        "warm natural morning light from the side, soft bright daylight, light soft shadow on the surface, realistic lighting, warm depth and atmosphere, clean luminous look, not flat lighting",
    },
    {
      id: "C6",
      emoji: "🌤️",
      title: "清新明亮",
      desc: "明亮乾淨、清新感",
      fragment:
        "soft natural sunlight from the side, bright morning light, visible soft shadow on the surface, realistic lighting, fresh depth and atmosphere, not flat lighting",
    },
    {
      id: "C7",
      emoji: "🧈",
      title: "奶油柔光",
      desc: "溫潤奶油色日光",
      fragment:
        "soft natural sunlight from the side, warm gentle daylight, visible soft shadow on the surface, realistic lighting, depth and atmosphere, not flat lighting",
    },
    {
      id: "C8",
      emoji: "📖",
      title: "書房安靜",
      desc: "安靜書房暖光",
      fragment:
        "soft natural side light, calm warm daylight, visible soft shadow on the surface, realistic lighting, depth and atmosphere, not flat lighting",
    },
    {
      id: "C9",
      emoji: "🪟",
      title: "展示台明亮",
      desc: "展示台專用、漫射日光",
      fragment:
        "soft natural side light, bright diffused daylight, visible soft shadow on the surface, realistic lighting, gentle depth and atmosphere, not flat lighting",
    },
  ],

  stand: [
    {
      id: "E0",
      emoji: "⬜",
      title: "無展示台",
      desc: "盆栽直接放在桌上",
      fragment: "",
      shadowTarget: null,
      inlineNeg: null,
    },
    {
      id: "E1",
      emoji: "🪵",
      title: "深色木製",
      desc: "深木小品盆栽展示架",
      fragment:
        "dark wooden shohin bonsai display stand, traditional Japanese bonsai exhibition style, refined small pedestal",
      shadowTarget: "display stand",
      inlineNeg:
        "no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, no unrealistic pedestal",
    },
    {
      id: "E2",
      emoji: "🟨",
      title: "榻榻米墊",
      desc: "編織草蓆墊",
      fragment:
        "small tatami-style display mat, woven straw texture, clean Japanese tabletop presentation",
      shadowTarget: "tatami mat",
      inlineNeg:
        "no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, no extra props",
    },
    {
      id: "E3",
      emoji: "🟫",
      title: "侘寂粗陶板",
      desc: "手作粗陶平板",
      fragment:
        "flat wabi-sabi ceramic display slab, handmade clay texture, matte earthy surface",
      shadowTarget: "ceramic slab",
      inlineNeg:
        "no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, no unrealistic pedestal",
    },
    {
      id: "E4",
      emoji: "🪨",
      title: "低矮石材",
      desc: "天然石質低台",
      fragment:
        "low stone display pedestal, subtle natural stone texture, clean modern wabi-sabi presentation",
      shadowTarget: "stone pedestal",
      inlineNeg:
        "no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, no unrealistic pedestal",
    },
    {
      id: "E5",
      emoji: "🟧",
      title: "圓角木邊台",
      desc: "圓角溫潤木平台",
      fragment:
        "low rounded wooden display platform, soft edges, warm natural wood, modern Japanese product display",
      shadowTarget: "wooden platform",
      inlineNeg:
        "no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, no unrealistic pedestal",
    },
    {
      id: "E6",
      emoji: "⬛",
      title: "黑色極簡",
      desc: "極簡黑木展示台",
      fragment:
        "minimal black wooden bonsai display stand, low profile, refined Japanese exhibition style",
      shadowTarget: "black display stand",
      inlineNeg:
        "no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, no unrealistic pedestal, keep the pot clearly separated from the stand",
    },
    {
      id: "E7",
      emoji: "🧺",
      title: "竹編墊",
      desc: "天然竹編平墊",
      fragment:
        "flat bamboo woven display mat, natural woven texture, clean Japanese tabletop styling",
      shadowTarget: "woven mat",
      inlineNeg:
        "no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, no extra props",
    },
  ],


  tail: [
    {
      id: "D1",
      emoji: "📷",
      title: "標準",
      desc: "通用商品攝影風格",
      fragment:
        "product photography style, high detail, maintain original atmosphere, subtle changes only",
    },
    {
      id: "D2",
      emoji: "🧼",
      title: "乾淨",
      desc: "電商乾淨感",
      fragment:
        "clean product photography style, high detail, maintain original atmosphere, subtle changes only",
    },
    {
      id: "D3",
      emoji: "💎",
      title: "精緻",
      desc: "精修商品圖",
      fragment:
        "refined product photography style, high detail, maintain original atmosphere, subtle changes only",
    },
    {
      id: "D4",
      emoji: "👑",
      title: "高級",
      desc: "高端質感",
      fragment:
        "premium product photography style, high detail, maintain original atmosphere, subtle changes only",
    },
    {
      id: "D5",
      emoji: "🕯️",
      title: "優雅",
      desc: "雅致氛圍",
      fragment:
        "elegant product photography style, high detail, maintain original atmosphere, subtle changes only",
    },
    {
      id: "D6",
      emoji: "🌿",
      title: "自然",
      desc: "生活自然感",
      fragment:
        "natural product photography style, high detail, maintain original atmosphere, subtle changes only",
    },
  ],
};

const PRESETS = [
  { id: "P001", label: "P001 明亮米白封面", combo: { subject: "T1", scene: "B1", stand: "E0", purpose: "A1", lighting: "C2", tail: "D2" } },
  { id: "P002", label: "P002 侘寂木桌封面", combo: { subject: "T1", scene: "B2", stand: "E0", purpose: "A1", lighting: "C1", tail: "D1" } },
  { id: "P003", label: "P003 清透明亮封面", combo: { subject: "T1", scene: "B3", stand: "E0", purpose: "A1", lighting: "C6", tail: "D2" } },
  { id: "P005", label: "P005 奶油灰封面", combo: { subject: "T1", scene: "B4", stand: "E0", purpose: "A1", lighting: "C7", tail: "D4" } },
  { id: "P009", label: "P009 侘寂書房封面", combo: { subject: "T1", scene: "B5", stand: "E0", purpose: "A1", lighting: "C8", tail: "D5" } },
  { id: "H1", label: "✋ 手持商品圖", combo: { subject: "T1", scene: "B2", stand: "E0", purpose: "A3", lighting: "C1", tail: "D3" } },
  { id: "H2", label: "✋ 手持柔光", combo: { subject: "T1", scene: "B2", stand: "E0", purpose: "A3", lighting: "C4", tail: "D3" } },
  { id: "S1", label: "🪵 展示台 深色木製", combo: { subject: "T1", scene: "B1", stand: "E1", purpose: "A1", lighting: "C9", tail: "D2" } },
  { id: "S2", label: "🟨 展示台 榻榻米", combo: { subject: "T1", scene: "B1", stand: "E2", purpose: "A1", lighting: "C9", tail: "D2" } },
  { id: "S3", label: "🟫 展示台 侘寂粗陶", combo: { subject: "T1", scene: "B1", stand: "E3", purpose: "A1", lighting: "C9", tail: "D2" } },
  { id: "S4", label: "🪨 展示台 低矮石材", combo: { subject: "T1", scene: "B1", stand: "E4", purpose: "A1", lighting: "C9", tail: "D2" } },
  { id: "S5", label: "🟧 展示台 圓角木", combo: { subject: "T1", scene: "B1", stand: "E5", purpose: "A1", lighting: "C9", tail: "D2" } },
  { id: "S6", label: "⬛ 展示台 黑色極簡", combo: { subject: "T1", scene: "B1", stand: "E6", purpose: "A1", lighting: "C9", tail: "D2" } },
  { id: "S7", label: "🧺 展示台 竹編", combo: { subject: "T1", scene: "B1", stand: "E7", purpose: "A1", lighting: "C9", tail: "D2" } },
];

const NEGATIVE_PROMPT =
  "text, watermark, logo, extra props, people, faces, multiple bonsai, frame, border, white background, blank space, blurry, low quality, distorted, flat lighting, oversaturated, unrealistic color grading, composition changes, cropping of hand or bonsai, floating subject, distorted pot, unrealistic pedestal, leaves changed, leaf shape changed, plant shape changed, replanted into different pot, original subject lighting preserved, pasted-on subject, lighting mismatch between subject and background";

const STORAGE_KEY = "bonsai-prompt-assembler-v4";

const MODULE_KEYS = ["subject", "purpose", "scene", "stand", "lighting", "tail"];
const REQUIRED_KEYS = ["subject", "purpose", "scene", "lighting", "tail"]; // stand 可選

/* ===== 狀態 ===== */
const state = { subject: "T1", purpose: null, scene: null, stand: "E0", lighting: null, tail: null, relight: false };

/* ===== 工具 ===== */
function findItem(moduleKey, id) {
  return MODULES[moduleKey].find((x) => x.id === id) || null;
}

function assemble() {
  const { subject, scene, stand, purpose, lighting, tail, relight } = state;
  if (REQUIRED_KEYS.some((k) => !state[k])) return "";

  const subjectItem = findItem("subject", subject);
  const applySubject = (s) =>
    s.replace(/\{HEAD\}/g, subjectItem.head).replace(/\{SUBJECT\}/g, subjectItem.word);

  const standItem = stand ? findItem("stand", stand) : null;
  const usingStand = standItem && standItem.shadowTarget;

  // purpose 走模板，先替換 subject placeholder
  const purposeFragment = applySubject(findItem("purpose", purpose).fragmentTemplate);
  let lightingFragment = findItem("lighting", lighting).fragment;
  let tailFragment = findItem("tail", tail).fragment;

  if (usingStand) {
    // 1) 把通用陰影替換為 stand-aware contact shadow
    lightingFragment = lightingFragment.replace(
      /visible (?:soft|light|subtle) shadow on the surface/,
      `visible soft contact shadow on the ${standItem.shadowTarget} and tabletop`
    );
    // 2) 把展示台專屬的內嵌負向詞插入 tail 的 high detail 與 maintain 之間
    tailFragment = tailFragment.replace(
      /high detail, maintain original atmosphere/,
      `high detail, ${standItem.inlineNeg}, maintain original atmosphere`
    );
  }

  if (relight) {
    // Relight 護欄：4 段純加法注入，與 stand 替換可共存；主題詞動態化
    const word = subjectItem.word;
    // 1) C 段尾：在 "not flat lighting" 之後串接 relight 指令
    lightingFragment = lightingFragment.replace(
      /not flat lighting/,
      `not flat lighting, relight the ${word} to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background`
    );
    // 2) D 段開頭：注入「整體渲染為單張照片」觀念句
    tailFragment =
      "treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, " +
      tailFragment;
    // 3) D 段中：在 "high detail," 後注入色彩重平衡（命中第一個 high detail,）
    tailFragment = tailFragment.replace(
      /high detail,/,
      `high detail, re-balance the white balance, exposure, and contrast on the ${word} to match the ambient color of the new background, preserve the ${word}'s species shape and leaf detail but not its original lighting,`
    );
    // 4) D 段尾：在 "maintain original atmosphere" 之前注入負向護欄
    tailFragment = tailFragment.replace(
      /maintain original atmosphere/,
      `do not keep the original lighting on the ${word}, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere`
    );
  }

  const parts = [findItem("scene", scene).fragment];
  if (usingStand) parts.push(standItem.fragment);
  parts.push(purposeFragment);
  parts.push(lightingFragment);
  parts.push(tailFragment);
  if (usingStand) parts.push("aspect ratio 1:1");

  return parts.join(", ");
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // localStorage 不可用時靜默忽略
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    MODULE_KEYS.forEach((k) => {
      if (saved[k] && findItem(k, saved[k])) state[k] = saved[k];
    });
    if (typeof saved.relight === "boolean") state.relight = saved.relight;
  } catch (e) {
    // 解析失敗忽略
  }
}

/* ===== 渲染 ===== */
function renderCards(moduleKey) {
  const grid = document.getElementById(`grid-${moduleKey}`);
  grid.innerHTML = "";
  MODULES[moduleKey].forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card" + (state[moduleKey] === item.id ? " selected" : "");
    card.dataset.id = item.id;
    card.setAttribute("aria-pressed", state[moduleKey] === item.id ? "true" : "false");
    card.title = item.fragment;
    card.innerHTML = `
      <span class="card-emoji">${item.emoji}</span>
      <span class="card-title">${item.title}</span>
      <span class="card-desc">${item.desc}</span>
    `;
    card.addEventListener("click", () => selectCard(moduleKey, item.id));
    grid.appendChild(card);
  });
}

function renderPresets() {
  const wrap = document.getElementById("preset-buttons");
  wrap.innerHTML = "";
  PRESETS.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "preset-btn";
    btn.textContent = p.label;
    btn.addEventListener("click", () => applyPreset(p));
    wrap.appendChild(btn);
  });
}

function renderOutput() {
  const prompt = assemble();
  const out = document.getElementById("prompt-output");
  out.value = prompt;
  document.getElementById("char-count").textContent = `字數：${prompt.length}`;
  document.getElementById("negative-output").value = NEGATIVE_PROMPT;
}

function renderAll() {
  MODULE_KEYS.forEach(renderCards);
  renderOutput();
}

/* ===== 互動 ===== */
function selectCard(moduleKey, id) {
  if (moduleKey === "stand") {
    // 展示台：再點一次回到「無展示台」E0，而不是 null
    state.stand = state.stand === id && id !== "E0" ? "E0" : id;
  } else if (moduleKey === "subject") {
    // 主題類型：強制必選，再點一次不取消
    state.subject = id;
  } else {
    state[moduleKey] = state[moduleKey] === id ? null : id; // 再點一次取消
  }
  saveState();
  renderCards(moduleKey);
  renderOutput();
}

function applyPreset(preset) {
  Object.assign(state, preset.combo);
  saveState();
  renderAll();
  showToast(`已套用 ${preset.label}`);
}

async function copyText(text, btn) {
  if (!text) {
    showToast("還沒組好 prompt 喔！");
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    // Fallback for non-secure contexts
    const tmp = document.createElement("textarea");
    tmp.value = text;
    document.body.appendChild(tmp);
    tmp.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(tmp);
  }
  btn.classList.add("copied");
  const original = btn.textContent;
  btn.textContent = "✓ 已複製！";
  setTimeout(() => {
    btn.classList.remove("copied");
    btn.textContent = original;
  }, 1500);
  showToast("已複製到剪貼簿");
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

/* ===== 啟動 ===== */
function init() {
  loadState();
  renderPresets();
  renderAll();

  const relightToggle = document.getElementById("toggle-relight");
  if (relightToggle) {
    relightToggle.checked = state.relight === true;
    relightToggle.addEventListener("change", (e) => {
      state.relight = e.target.checked;
      saveState();
      renderOutput();
    });
  }

  document.getElementById("copy-prompt").addEventListener("click", (e) => {
    copyText(document.getElementById("prompt-output").value, e.currentTarget);
  });
  document.getElementById("copy-negative").addEventListener("click", (e) => {
    copyText(NEGATIVE_PROMPT, e.currentTarget);
  });
}

document.addEventListener("DOMContentLoaded", init);
