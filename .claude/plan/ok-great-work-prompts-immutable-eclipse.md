# 組裝器整合 v2 Relight 護欄 + 室內植物 6 場景

## Context

使用者測試 `docs/indoor-plant-prompts.md` v2 版本（含 4 段 Nano Banana relight 護欄）後，確認「植物保留原素材光影、像去背貼圖」的問題有顯著改善。現在要把這套經驗整合進組裝器 `app.js`，讓 UI 可以：

1. **一鍵切換 Relight 強化版**：透過 toggle 動態注入 4 段 relight 護欄 + 3 段負向護欄
2. **支援室內植物場景**：新增 A4 室內植物用途 + 6 個 ok 場景（B6-B11）

研究與決策依據：
- `docs/nano-banana-relight-research.md`（問題確認 + 解法）
- `docs/indoor-plant-prompts.md`（v2 測試結果：6 ok / 4 no）
- `CLAUDE.md`（5 模組骨架、STORAGE_KEY 版本化規則、設計約束）
- `.claude/plan/sorted-pondering-naur.md`（既有設計脈絡）

**設計約束（保留不變）**：
- 零依賴、雙擊 index.html 即用、無 build step
- 既有 P001-P009 / S1-S7 / H1-H2 PRESETS 維持 byte-exact（relight toggle 預設 OFF）
- UI 適合 12 歲家人使用，繼續用卡片式呈現

---

## 範圍

| 項目 | 本次包含 | 備註 |
|---|---|---|
| Relight toggle UI 與邏輯 | ✅ | 預設 OFF，使用者主動勾選才生效 |
| A4 室內植物正面用途 | ✅ | 新增到 `MODULES.purpose` |
| B6-B11 6 個室內植物場景 | ✅ | 對應 indoor-plant-prompts.md 標記為 ok 的 1/2/5/7/8/9 |
| NEGATIVE_PROMPT 擴充 | ✅ | 補強室內植物與 relight 相關禁令（無條件，純加法） |
| STORAGE_KEY bump v2→v3 | ✅ | state shape 變動（多了 `relight` 欄位） |
| 新增 PRESETS（室內植物用） | ❌ 延後 | 使用者可手動 mix-and-match。下一輪驗證後再加 |
| 場景分類標籤（盆栽/室內） | ❌ 延後 | UI 卡片數量還可接受，先不加分類 |
| 4 個 no 場景（3/4/6/10） | ❌ 不加 | 測試未通過，不污染 UI |

---

## 變更明細

### 變更 1：`app.js`

#### 1-A. `MODULES.purpose` 新增 A4（在 L33 `A3` 物件之後）

```js
A4: {
  id: 'A4',
  emoji: '🪴',
  title: 'A4 室內植物正面',
  desc: '室內植物正面構圖，潔淨展示用',
  fragment: 'potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background',
},
```

#### 1-B. `MODULES.scene` 新增 B6-B11（在 L78 `B5` 物件之後）

6 個場景對應 `docs/indoor-plant-prompts.md` 標記 ok 的編號：

- **B6 北歐原木居家**（場景 1）：`minimal Scandinavian home interior, soft off-white wall, subtle plaster texture, light oak tabletop with natural grain, sheer white curtain by the window, clean and airy environment, Scandinavian natural aesthetic, product photography background`
- **B7 MUJI 無印良品**（場景 2）：`minimal MUJI-style home interior, warm ivory wall, subtle plaster texture, light wooden tabletop with natural grain, soft linen cloth on the table, low wooden stool beside, clean and quiet environment, calm minimal aesthetic, product photography background`
- **B8 IKEA 北歐極簡**（場景 5）：`clean Scandinavian study interior, soft off-white wall, subtle plain texture, white tabletop with light wooden frame, neatly placed closed book beside, clean and minimal environment, modern minimal aesthetic, product photography background`
- **B9 韓系奶油居家**（場景 7）：`minimal Korean cream home interior, warm ivory wall, subtle plaster texture, light wooden tabletop with natural grain, soft rounded-edge low cabinet beside, clean and airy environment, Korean soft minimal aesthetic, product photography background`
- **B10 書桌陪伴系**（場景 8）：`minimal home desk interior, soft off-white wall, subtle plaster texture, wooden desktop with natural grain, blurred closed book and ceramic mug softly out of focus in the background, clean and quiet environment, calm desk companion aesthetic, product photography background`
- **B11 輕奢石材**（場景 9）：`modern minimal interior, soft greige wall, subtle mineral texture, light stone tabletop with smooth matte surface, clean and refined environment, modern premium aesthetic, product photography background`

每個 emoji 用 🌿 / 🏠 / 📚 / 🇰🇷 / 💻 / 🪨 等，title/desc 用中文白話。

#### 1-C. `NEGATIVE_PROMPT` 擴充（L315-316）

原字串末尾追加（純加法，不刪原內容）：

```
, leaves changed, leaf shape changed, plant shape changed, replanted into different pot, original subject lighting preserved, pasted-on subject, lighting mismatch between subject and background
```

理由：四個植物形狀禁令保護室內植物複雜葉形；三個 relight 禁令在 toggle 關閉時也是 belt-and-suspenders 保護。

#### 1-D. `STORAGE_KEY` 升版（L318）

```js
const STORAGE_KEY = 'bonsai-prompt-assembler-v3';
```

#### 1-E. `state` 新增 `relight` 欄位（L324）

```js
const state = { purpose: null, scene: null, stand: 'E0', lighting: null, tail: null, relight: false };
```

#### 1-F. `assemble()` 注入 Relight 邏輯（L331-362 改寫）

**核心原則**：複用既有 stand smart replacement 的 regex pattern。先跑 stand，再跑 relight，兩者可共存。

```js
function assemble() {
  const { scene, stand, purpose, lighting, tail, relight } = state;
  if (REQUIRED_KEYS.some((k) => !state[k])) return '';

  const standItem = stand ? findItem('stand', stand) : null;
  const usingStand = standItem && standItem.shadowTarget;

  let lightingFragment = findItem('lighting', lighting).fragment;
  let tailFragment = findItem('tail', tail).fragment;

  // 既有：展示台 smart replacement
  if (usingStand) {
    lightingFragment = lightingFragment.replace(
      /visible (?:soft|light|subtle) shadow on the surface/,
      `visible soft contact shadow on the ${standItem.shadowTarget} and tabletop`
    );
    tailFragment = tailFragment.replace(
      /high detail, maintain original atmosphere/,
      `high detail, ${standItem.inlineNeg}, maintain original atmosphere`
    );
  }

  // 新增：Relight 護欄注入（4 段，全部走 regex 替換，可與 stand 共存）
  if (relight) {
    // 1. C 段尾：接在 "not flat lighting," 之後
    lightingFragment = lightingFragment.replace(
      /not flat lighting/,
      'not flat lighting, relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background'
    );
    // 2. D 段開頭：注入「整體渲染」觀念句
    tailFragment = 'treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, ' + tailFragment;
    // 3. D 段尾：在 "high detail," 後注入色彩重平衡
    tailFragment = tailFragment.replace(
      /high detail,/,
      "high detail, re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting,"
    );
    // 4. 負向護欄：在 "maintain original atmosphere" 之前注入
    tailFragment = tailFragment.replace(
      /maintain original atmosphere/,
      'do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere'
    );
  }

  // 既有：組裝順序
  const parts = [findItem('scene', scene).fragment];
  if (usingStand) parts.push(standItem.fragment);
  parts.push(findItem('purpose', purpose).fragment);
  parts.push(lightingFragment);
  parts.push(tailFragment);
  if (usingStand) parts.push('aspect ratio 1:1');

  return parts.join(', ');
}
```

**共存驗證（regex 不會互卡）**：
- Stand 修改 `high detail, maintain original atmosphere` → `high detail, {inlineNeg}, maintain original atmosphere`
- Relight 接著修改 `high detail,` → `high detail, re-balance...,`（命中第一個 `high detail,`，stand 的 inlineNeg 推後）
- Relight 接著修改 `maintain original atmosphere` → `do not keep..., maintain original atmosphere`（命中無歧義）
- 最終順序：`... high detail, re-balance..., {inlineNeg}, do not keep..., maintain original atmosphere, ...`

#### 1-G. saveState / loadState 自動相容

既有 `saveState()` / `loadState()` 不用改 — STORAGE_KEY 換新 key 後，舊 v2 資料自動忽略，新 v3 序列化會自動包含 `relight` 欄位。

### 變更 2：`index.html`

#### 2-A. 新增「增強選項」section（L51 `</section>` 後、結果區 L52 前）

```html
<!-- 增強選項 -->
<section class="module enhance-options" data-module="enhance">
  <h2><span class="num">✨</span> 增強選項 — 可選</h2>
  <p class="hint">勾選後會強制 AI 重新打光植物，融合度更好（推薦開啟）</p>
  <label class="toggle-card">
    <input type="checkbox" id="toggle-relight" />
    <span class="toggle-label">套用 Relight 強化版（解決「貼圖感」問題）</span>
  </label>
</section>
```

#### 2-B. `init()` 加入 toggle 事件監聽（既有 init 函式內，~L495）

```js
const relightToggle = document.getElementById('toggle-relight');
relightToggle.checked = state.relight === true;
relightToggle.addEventListener('change', (e) => {
  state.relight = e.target.checked;
  saveState();
  renderOutput();
});
```

### 變更 3：`style.css`

#### 3-A. 新增 toggle 樣式（footer 區之前）

```css
/* ===== Enhance options ===== */
.enhance-options {
  background: #F0F8F5;
}

.enhance-options .hint {
  color: var(--text-soft);
  font-size: 0.9rem;
  margin: 4px 0 12px;
}

.toggle-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: var(--surface);
  border: 2px solid var(--primary-border);
  border-radius: var(--radius);
  cursor: pointer;
  transition: all 0.15s ease;
}

.toggle-card:hover {
  background: var(--primary-soft);
}

.toggle-card input[type="checkbox"] {
  width: 20px;
  height: 20px;
  cursor: pointer;
  accent-color: var(--primary);
  flex-shrink: 0;
}

.toggle-card input:checked + .toggle-label {
  font-weight: 600;
  color: var(--primary);
}

.toggle-label {
  font-size: 0.95rem;
  color: var(--text);
}
```

---

## 關鍵檔案路徑

| 檔案 | 變更類型 | 行號 |
|---|---|---|
| `D:\Projects\組裝器cc\app.js` | MODULES.purpose 新增 A4 | ~L33 後 |
| `D:\Projects\組裝器cc\app.js` | MODULES.scene 新增 B6-B11 | ~L78 後 |
| `D:\Projects\組裝器cc\app.js` | NEGATIVE_PROMPT 擴充 | L315-316 |
| `D:\Projects\組裝器cc\app.js` | STORAGE_KEY bump v3 | L318 |
| `D:\Projects\組裝器cc\app.js` | state.relight 新增 | L324 |
| `D:\Projects\組裝器cc\app.js` | assemble() 注入 relight | L331-362 |
| `D:\Projects\組裝器cc\app.js` | init() toggle 事件 | ~L495 |
| `D:\Projects\組裝器cc\index.html` | 新增 enhance-options section | L51 後 |
| `D:\Projects\組裝器cc\style.css` | 新增 .toggle-card 樣式 | footer 前 |

---

## 復用的既有 Pattern

- **Smart Replacement via Regex**（既有 stand 邏輯）：relight 用同樣 `.replace()` 模式，不重新發明
- **條件式片段拼組**（既有 `parts.push()`）：toggle 開時走 enhanced fragments，關時走原始 fragments
- **State Persistence**（既有 `saveState()` / `loadState()`）：新欄位自動序列化，僅 bump key

---

## 驗證計畫（手動，無測試框架）

### 1. byte-exact 回歸測試（Relight OFF）

開啟 `index.html`，逐一點以下 PRESET，把輸出與原檔 byte-exact 對比：

| PRESET | 對比檔 |
|---|---|
| P001 / P002 / P003 / P005 / P009 | `prompts/封面.txt` 對應行 |
| S1-S7 | `prompts/展示台.txt` 對應行 |
| H1 / H2 | `prompts/手持.txt` 對應行（H2 應為功能等價，見 CLAUDE.md） |

**通過標準**：所有原 PRESETS 在 relight OFF 時與 v1 完全一致。

### 2. Relight 注入驗證（Relight ON）

勾選 toggle 後選任一 PRESET，輸出應包含全部 4 段 relight 護欄：

- C 段尾 `, relight the potted plant to match...`
- D 段頭 `treat the foreground subject and background as a single coherent...`
- D 段中 `high detail, re-balance the white balance...`
- D 段尾 `..., do not keep the original lighting on the plant, ..., maintain original atmosphere`

### 3. Stand + Relight 共存驗證

選 S1 + 勾 relight：輸出應同時包含 stand 的 `contact shadow on the display stand and tabletop` + `inlineNeg` + 全 4 段 relight 護欄。檢查順序為 `high detail, re-balance..., {inlineNeg}, do not keep..., maintain...`。

### 4. 室內植物模組驗證

選 A4 + B6 + C2 + D2，輸出 prompt 應：
- 主體為 `potted houseplant centered composition`
- 場景為 `minimal Scandinavian home interior, ...`
- 不含 `Japanese bonsai` 字眼

### 5. LocalStorage 升版驗證

開啟舊版（v2）使用後再開新版（v3）：應自動初始化空狀態，不會 crash。再次選擇後，新 v3 key 寫入 `localStorage`。

### 6. UI 驗證

- toggle 開關後 output 即時更新
- 重新整理頁面後 toggle 狀態保持
- 點 reset 按鈕（若有）應清除 relight 狀態

### 7. 視覺驗證（拿到 Nano Banana 2 測試）

- 選 A4 + B6 + C2 + D2，OFF vs ON 對比生成圖
- 選 A4 + B7 + E2（榻榻米）+ C9 + D5，驗證展示台 + relight 共存生成效果
- 主觀判斷：植物光影是否與背景融合（不再有去背貼圖感）

---

## 風險與緩解

| 風險 | 緩解 |
|---|---|
| Regex 在 stand + relight 共存時順序錯亂 | 已在 1-F「共存驗證」段落手動推演順序，並寫進驗證步驟 3 |
| 既有 PRESETS byte-exact 失效 | toggle 預設 OFF，OFF 時程式碼路徑與 v1 完全相同；驗證步驟 1 強制檢查 |
| 新 B6-B11 場景缺對應 PRESETS，使用者不知道怎麼組合 | 本輪不加 PRESETS，但 README 或 hint 可加註「A4 + B6-B11 任選 + 任一 C/D」。實作時觀察是否需補 UI hint |
| 4 個 no 場景未來想補救 | 不在本輪範圍。可在 `docs/indoor-plant-prompts.md` 標記、下輪改寫場景描述後再加 |
| 視覺驗證主觀 | 接受。沒有自動化測試 UI 生成圖的可能 |

---

## 不在本輪範圍（明確排除）

- 新增室內植物專用 PRESETS（IH1-IH6）
- 場景分類標籤 / 篩選器
- 4 個 no 場景的補救（3 公寓 / 4 奶油 / 6 咖啡廳 / 10 陽台）
- 兩階段工作流的 UI 支援（「複製第二階段 relight prompt」按鈕）
- 綠幕中介模式
- 把 v2 護欄寫成獨立 `MODULES.tail` 項目 D7（採 toggle 而非新卡片是設計決策，見 Explore 報告）
