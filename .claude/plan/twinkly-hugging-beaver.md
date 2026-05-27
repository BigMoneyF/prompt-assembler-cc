# 用途之前新增「主題類型」+ purpose 模板化共用日式盆栽/室內植物

## Context

剛完成的 v3 改版加入了 A4 室內植物用途（單一「正面構圖」）與 B6-B11 6 個室內場景。實測效果良好，但 A4 卡死在「正面」一種用途，無法享用既有 A2「45 度」、A3「手持」這套已驗證好用的提示詞模板。

使用者要求：在「用途」之前新增「主題類型」單選（日式盆栽 vs 室內植物），讓兩種主題都能複用 A1/A2/A3 三個用途。

關鍵術語決策（依使用者指示與 `docs/indoor-plant-prompts.md`、`prompts/*.txt` 既有句型）：
- 日式盆栽：主名詞 `bonsai`，A1 開頭形容詞短語 `Japanese bonsai`
- 室內植物：主名詞 `potted plant`，A1 開頭形容詞短語 `potted houseplant`

設計約束（保留不變）：
- 零依賴、雙擊 index.html 即用、無 build step
- T1 + P001-P009 / S1-S7 / H1-H2 byte-exact 與 prompts/*.txt 對應行一致
- UI 適合 12 歲家人，繼續用卡片式呈現

---

## 範圍

| 項目 | 本次包含 | 備註 |
|---|---|---|
| 新增 `MODULES.subject`（T1/T2） | ✅ | 預設 T1（向後相容） |
| `MODULES.purpose` A1/A2/A3 改模板（fragmentTemplate） | ✅ | 用 `{HEAD}` 與 `{SUBJECT}` placeholder |
| 移除 A4（被 T2 + A1 取代） | ✅ | 室內植物正面構圖改走 T2+A1 |
| 既有 14 個 PRESETS 全部加 `subject: 'T1'` | ✅ | 維持 byte-exact |
| STORAGE_KEY v3 → v4 | ✅ | state shape 變動 |
| `state` 預設 `subject: 'T1'` | ✅ | |
| `assemble()` 加 subject placeholder 替換 | ✅ | 在 stand / relight 之前 |
| Relight 中 hard-coded `potted plant` 改為 subject 動態詞 | ✅ | 文法更精準 |
| UI 新增 ⓪ 主題類型 section（在 ① 用途之前） | ✅ | |
| 主題切換時 UI 不取消選取（再點一次不變 null） | ✅ | 像 stand E0 一樣強制必選 |
| stand 模板化（E1/E6 含 bonsai 字眼） | ❌ 延後 | 室內植物模式建議選 E0；下輪再處理 |
| scene 依主題過濾顯示 | ❌ 延後 | 全卡片顯示，使用者自選 |
| `multiple bonsai` 等 negative 主題化 | ❌ 延後 | 影響微小，先不動 |
| 室內植物專用 PRESETS | ❌ 延後 | 與 v3 計畫一致 |

---

## 變更明細

### 變更 1：`app.js`

#### 1-A. 新增 `MODULES.subject`（放在 MODULES 物件最前面，purpose 之前）

```js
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
```

- `word`：句中名詞，用於 `keep the {SUBJECT} as the main subject` 等中段
- `head`：A1 開頭形容詞短語，用於 `{HEAD} centered composition`

#### 1-B. `MODULES.purpose` 改成 `fragmentTemplate`（A1/A2/A3 三張卡，刪除 A4）

```js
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
```

**byte-exact 還原推演（T1 模式）**：
- A1: `{HEAD}` → `Japanese bonsai`, `{SUBJECT}` → `bonsai` ⇒ 與原 A1 fragment 字字相符
- A2: `{SUBJECT}` → `bonsai` ⇒ 與原 A2 fragment 字字相符（注意 A2 開頭不含 Japanese 形容詞，與 prompts/45度.txt 一致）
- A3: `{SUBJECT}` → `bonsai` ⇒ 與原 A3 fragment 字字相符

**T2 模式產出**（舉例）：
- A1: `potted houseplant centered composition, ..., keep the potted plant as the main subject, ...`（與 v3 的 A4 fragment 字字相符）
- A3: `hand-held potted plant product photography, ..., keep the potted plant as the main subject, ..., preserve the realistic relationship between the hand and the potted plant, ...`

#### 1-C. `STORAGE_KEY` v3 → v4

```js
const STORAGE_KEY = "bonsai-prompt-assembler-v4";
```

舊 v3 資料自動忽略；新 v4 自動寫入。

#### 1-D. `MODULE_KEYS` / `REQUIRED_KEYS` 加入 subject

```js
const MODULE_KEYS = ["subject", "purpose", "scene", "stand", "lighting", "tail"];
const REQUIRED_KEYS = ["subject", "purpose", "scene", "lighting", "tail"]; // stand 可選
```

#### 1-E. `state` 加 `subject: 'T1'` 預設

```js
const state = { subject: "T1", purpose: null, scene: null, stand: "E0", lighting: null, tail: null, relight: false };
```

#### 1-F. `assemble()` 改寫（核心變更）

placeholder 替換**必須在 stand smart replacement 與 relight 注入之前**——這些後續 regex 寫死英文字，placeholder 必須先換掉。

```js
function assemble() {
  const { subject, scene, stand, purpose, lighting, tail, relight } = state;
  if (REQUIRED_KEYS.some((k) => !state[k])) return "";

  const subjectItem = findItem("subject", subject);
  const applySubject = (s) =>
    s.replace(/\{HEAD\}/g, subjectItem.head).replace(/\{SUBJECT\}/g, subjectItem.word);

  const standItem = stand ? findItem("stand", stand) : null;
  const usingStand = standItem && standItem.shadowTarget;

  // purpose 走模板，scene/stand/lighting/tail 維持原字串（未來如需主題化再加）
  const purposeFragment = applySubject(findItem("purpose", purpose).fragmentTemplate);
  let lightingFragment = findItem("lighting", lighting).fragment;
  let tailFragment = findItem("tail", tail).fragment;

  if (usingStand) {
    // 既有 stand smart replacement（regex 不變）
    lightingFragment = lightingFragment.replace(
      /visible (?:soft|light|subtle) shadow on the surface/,
      `visible soft contact shadow on the ${standItem.shadowTarget} and tabletop`
    );
    tailFragment = tailFragment.replace(
      /high detail, maintain original atmosphere/,
      `high detail, ${standItem.inlineNeg}, maintain original atmosphere`
    );
  }

  if (relight) {
    // Relight 護欄：4 段 regex 注入，使用 subjectItem.word 動態化主題詞
    const word = subjectItem.word;
    lightingFragment = lightingFragment.replace(
      /not flat lighting/,
      `not flat lighting, relight the ${word} to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background`
    );
    tailFragment =
      "treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, " +
      tailFragment;
    tailFragment = tailFragment.replace(
      /high detail,/,
      `high detail, re-balance the white balance, exposure, and contrast on the ${word} to match the ambient color of the new background, preserve the ${word}'s species shape and leaf detail but not its original lighting,`
    );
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
```

#### 1-G. PRESETS 全部 14 個 combo 加 `subject: "T1"`

```js
const PRESETS = [
  { id: "P001", label: "P001 明亮米白封面", combo: { subject: "T1", scene: "B1", stand: "E0", purpose: "A1", lighting: "C2", tail: "D2" } },
  // ... 其他 13 個同樣加 subject: "T1"
];
```

#### 1-H. `selectCard()` 主題不取消選取

```js
function selectCard(moduleKey, id) {
  if (moduleKey === "stand") {
    state.stand = state.stand === id && id !== "E0" ? "E0" : id;
  } else if (moduleKey === "subject") {
    state.subject = id; // 強制必選，再點一次不取消
  } else {
    state[moduleKey] = state[moduleKey] === id ? null : id;
  }
  saveState();
  renderCards(moduleKey);
  renderOutput();
}
```

#### 1-I. `loadState()` 自動相容

`MODULE_KEYS` 已含 `subject`，`loadState()` 既有迴圈會自動讀取 `saved.subject` 並驗證。不用額外改 — 但要確認 `loadState` 在找不到 saved subject 時保留預設 T1（既有邏輯：`if (saved[k] && findItem(k, saved[k])) state[k] = saved[k];` 已滿足）。

### 變更 2：`index.html`

在現有 ① 用途 section 之前插入：

```html
<!-- ⓪ 主題類型 -->
<section class="module" data-module="subject">
  <h2><span class="num">⓪</span> 主題類型 — 日式盆栽 還是 室內植物？</h2>
  <div class="card-grid" id="grid-subject"></div>
</section>
```

順序：預設組合 → **⓪ 主題類型** → ① 用途 → ② 場景 → ③ 展示台 → ④ 光影 → ⑤ 質感 → ✨ 增強選項 → 結果區。

### 變更 3：`style.css`

不需修改。`.module` / `.card-grid` / `.card` 樣式複用。

可選 polish（本輪不做）：為 ⓪ 數字加不同顏色暗示「先選這個」，但目前 2 個卡片 + emoji 區別已經夠明顯。

---

## 關鍵檔案路徑

| 檔案 | 變更類型 | 行號（v3 後狀態） |
|---|---|---|
| `D:\Projects\組裝器cc\app.js` | 新增 `MODULES.subject` | L10 後（MODULES 物件開頭） |
| `D:\Projects\組裝器cc\app.js` | `MODULES.purpose` A1-A3 改 fragmentTemplate，刪 A4 | L11-44 |
| `D:\Projects\組裝器cc\app.js` | PRESETS 全部加 `subject: "T1"` | L354-369 |
| `D:\Projects\組裝器cc\app.js` | STORAGE_KEY v4 | L374 |
| `D:\Projects\組裝器cc\app.js` | MODULE_KEYS / REQUIRED_KEYS 加 subject | L376-377 |
| `D:\Projects\組裝器cc\app.js` | state.subject 預設 T1 | L380 |
| `D:\Projects\組裝器cc\app.js` | assemble() applySubject + relight 動態詞 | L387-441 |
| `D:\Projects\組裝器cc\app.js` | selectCard subject 必選分支 | L490 後 |
| `D:\Projects\組裝器cc\index.html` | 加入 ⓪ 主題類型 section | L22 前（在 ① 用途 section 之前） |

---

## 復用的既有 Pattern

- **placeholder 替換**：用 `String.prototype.replace` 配 `/\{HEAD\}/g` 等，沿用既有 stand smart replacement 的 regex 寫法
- **stand 必選回 E0 的單選邏輯**：subject 套用類似 idea（再點一次不取消）
- **PRESETS combo 結構**：純加一個 key，loadState / applyPreset 無需改寫
- **STORAGE_KEY 版本化**：CLAUDE.md 已明示，state shape 變動就 bump

---

## 驗證計畫

### 1. T1 byte-exact 回歸（最關鍵）

寫一個臨時 Node 腳本（用 `vm.runInContext` 載入 app.js，仿造 v3 驗證流程），對下列預設 byte-exact 比對 `prompts/*.txt`：

| PRESET | 對比檔 |
|---|---|
| P001 / P002 / P003 / P005 / P009 | `prompts/封面.txt` |
| S1 / S2 / S3 / S4 / S5 / S6 / S7 | `prompts/展示台.txt` 對應編號 |
| H1 / H2 | `prompts/手持.txt`（功能等價，與 v3 一致接受） |

**通過標準**：全部 byte-exact 通過 = T1 模板替換正確還原。

### 2. T2 模板驗證

手動或腳本檢查以下組合：

- **T2 + A1 + B6 + C2 + D2**：應產生 `potted houseplant centered composition, ..., keep the potted plant as the main subject, ...`
- **T2 + A2 + B7 + C2 + D2**：應產生 `original 45-degree potted plant product photo composition, ..., keep the potted plant as the main subject, ...`
- **T2 + A3 + B8 + C4 + D3**：應產生 `hand-held potted plant product photography, ..., preserve the realistic relationship between the hand and the potted plant, ...`
- 全部不應出現 `bonsai` 字眼（除了 NEGATIVE_PROMPT 中保留的 `multiple bonsai`，這是 negative，不影響）

### 3. Relight 主題化驗證

- **T1 + A1 + B1 + C2 + D2 + relight=ON**：4 段 relight 護欄全部使用 `bonsai`（例：`relight the bonsai to match...`）
- **T2 + A1 + B6 + C2 + D2 + relight=ON**：4 段 relight 護欄全部使用 `potted plant`（例：`relight the potted plant to match...`）

### 4. Stand + Subject + Relight 三者共存

- **T1 + S1**：與 v3 byte-exact 一致（stand E1 含 `dark wooden shohin bonsai display stand` 不變）
- **T2 + A1 + E1**（不推薦組合，但確認不會 crash）：輸出含 `dark wooden shohin bonsai display stand` + `potted houseplant centered composition`，文字混搭但邏輯正確（風險：UI 可加註提示，下輪再做）

### 5. UI / 持久化

- 雙擊 `index.html`：⓪ 主題類型 卡片顯示在 ① 用途之前，預設 T1 已勾選
- 切換 T1 ↔ T2 後 output 即時更新
- 再點目前選中的 subject 不取消選取
- 重新整理頁面後 subject 狀態保留
- 套用 PRESETS（任一個）會把 subject 設為 T1（因 combo 含 `subject: "T1"`）

### 6. 視覺驗證（拿到 Nano Banana）

- T2 + A1 + B6 + C2 + D2 與 T2 + A3 + B7 + C4 + D3，OFF vs ON 對比生成圖
- 主觀判斷：室內植物的手持與 45 度視角能否如盆栽版那樣穩定產出

---

## 風險與緩解

| 風險 | 緩解 |
|---|---|
| 模板替換結果 byte-exact 失效 | 驗證步驟 1 強制比對 prompts/*.txt |
| stand E1/E6 含 `bonsai display stand`，T2 模式下文字混搭 | 本輪延後處理；UI hint 或文檔說明「室內植物模式建議選 E0」。如使用者強選不會 crash，只是 prompt 語義較弱 |
| PRESET 套用後 subject 被改為 T1，使用者切到 T2 後再點 PRESETS 會回到 T1 | 預期行為（PRESETS 是「日式盆栽驗證組合」）。如有困擾，下輪可加室內植物 PRESETS |
| Relight 中 `bonsai's species shape` 在 T1 模式產生輕微文法非標準（bonsai's species 可指 bonsai 的樹種） | 可接受；既有 v3 中 hard-coded 為 `the plant's species shape` 也是同樣寬鬆寫法 |
| localStorage 從 v3 升級流失 toggle / 用途選擇 | STORAGE_KEY bump 是 CLAUDE.md 明定規則；使用者重新選一次即可 |

---

## 不在本輪範圍（明確排除）

- stand 模板化（E1/E6 仍含 bonsai 字眼）
- scene 依 subject 過濾顯示（B1-B5 vs B6-B11）
- NEGATIVE_PROMPT 中 `multiple bonsai` / `cropping of hand or bonsai` 主題化
- 室內植物專用 PRESETS（IH1-IH6）
- 4 個 indoor-plant no 場景補救
- UI 提示「T2 模式下建議選 E0 無展示台」
