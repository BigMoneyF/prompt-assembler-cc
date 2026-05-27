# Prompt 組裝器 — 實作計畫

## Context

**為什麼做這個工具**
使用者在 `prompts/*.txt` 累積了 5 份經實測有效的 AI 圖像生成 prompts（用於替換盆栽商品圖背景，最終貼到蝦皮電商）。每份 prompt 都是完整長句，重複度高、難以快速組合。目前痛點：

- 需要某個場景搭某個光影時，得手動剪貼+改字，容易出錯
- 想嘗試新組合（例：B4 奶油灰 + C3 高亮）要重打整段
- 12 歲家人也想用，但下拉選單與英文片段太抽象

**預期成果**
一個雙擊 `index.html` 就能用的單頁卡片式組裝器：

- 4 個模組（用途 / 場景 / 光影 / 質感收尾），每模組顯示為一排卡片
- 點卡片即時組裝、即時預覽 prompt + negative prompt
- 「一鍵套用驗證組合」按鈕（P001/P002/P003/P005/P009）讓新手秒上手
- 零依賴、零後端、純 vanilla JS

---

## 模組拆解（最終版）

### A. 用途（單選，3 張卡）

| ID | 中文卡名 | 一句白話 | 英文片段（fragment） |
|----|---------|---------|---------------------|
| A1 | 封面正面 | 商品正對鏡頭、置中構圖 | `Japanese bonsai centered composition, eye-level shot, balanced composition, keep the bonsai as the main subject, integrate naturally into the background` |
| A2 | 45 度角 | 三分之一斜角，保留原視角 | `original 45-degree bonsai product photo composition, natural angled view, eye-level shot, balanced composition, keep the bonsai as the main subject, keep the original camera angle and product perspective, integrate naturally into the background` |
| A3 | 手持 | 保留手與盆栽，只換背景 | `hand-held bonsai product photography, natural size-reference view, eye-level hand-held shot, balanced composition, keep the bonsai as the main subject, preserve the original hand-held camera angle and natural product perspective, preserve the realistic relationship between the hand and the bonsai, integrate naturally into the background` |

**A3 設計依據**：合併原 A3（商品比例）與 A3'（生活感）為單一片段，重點放在「保留手部 + 原視角」護欄詞：
- `preserve the original hand-held camera angle`
- `preserve the realistic relationship between the hand and the bonsai`
- `natural size-reference view`

### B. 場景（單選，5 張卡）

| ID | 中文卡名 | 一句白話 | 英文片段 |
|----|---------|---------|---------|
| B1 | 明亮米白牆 | 米白牆 + 淺木桌，清新明亮 | `minimal Japanese interior, soft off-white wall, subtle plaster texture, light wooden table, clean and airy environment, calm natural aesthetic, product photography background` |
| B2 | 侘寂木桌 | 米色牆 + 木紋桌，最常用 | `minimal wabi-sabi interior, neutral beige wall, subtle texture, wooden table with natural grain, clean and minimal environment, Japanese aesthetic, product photography background` |
| B3 | 清透居家 | 象牙白牆 + 淺木，居家感 | `clean Japanese home interior, soft ivory wall, subtle texture, light wood tabletop, bright and minimal environment, natural calm aesthetic, product photography background` |
| B4 | 奶油灰侘寂 | 暖灰牆 + 木紋桌，質感高 | `modern wabi-sabi interior, warm greige wall, subtle mineral texture, wooden tabletop with natural grain, clean and refined environment, Japanese-inspired aesthetic, product photography background` |
| B5 | 侘寂書房 | 安靜書房氛圍 | `minimal wabi-sabi study interior, neutral beige wall, subtle plaster texture, wooden table with natural grain, clean and quiet environment, Japanese aesthetic, product photography background` |

### C. 光影（單選，5 張卡）

| ID | 中文卡名 | 一句白話 | 英文片段 |
|----|---------|---------|---------|
| C1 | 暖晨側光 | 溫暖晨光從側面打 | `soft natural sunlight from the side, warm morning light, visible soft shadow on the surface, realistic lighting, depth and atmosphere, not flat lighting` |
| C2 | 明亮晨光 | 亮一點的米白晨光 | `soft natural side light, bright morning light, visible soft shadow on the surface, realistic lighting, gentle depth and atmosphere, not flat lighting` |
| C3 | 清透高亮 | 高鍵值、像電商乾淨感 | `bright diffused daylight from the side, airy natural brightness, light soft shadow on the surface, realistic lighting, fresh depth and atmosphere, clean high-key look, not flat lighting` |
| C4 | 柔和窗光 | 漫射柔光，低刺激 | `soft diffused window light from the side, gentle natural brightness, subtle soft shadow on the surface, realistic lighting, soft depth and atmosphere, clean airy look, not flat lighting` |
| C5 | 溫暖晨光 | 暖色但不戲劇化 | `warm natural morning light from the side, soft bright daylight, light soft shadow on the surface, realistic lighting, warm depth and atmosphere, clean luminous look, not flat lighting` |

### D. 質感收尾（單選，6 張卡）

| ID | 中文卡名 | 英文片段 |
|----|---------|---------|
| D1 | 標準 | `product photography style, high detail, maintain original atmosphere, subtle changes only` |
| D2 | 乾淨 | `clean product photography style, high detail, maintain original atmosphere, subtle changes only` |
| D3 | 精緻 | `refined product photography style, high detail, maintain original atmosphere, subtle changes only` |
| D4 | 高級 | `premium product photography style, high detail, maintain original atmosphere, subtle changes only` |
| D5 | 優雅 | `elegant product photography style, high detail, maintain original atmosphere, subtle changes only` |
| D6 | 自然 | `natural product photography style, high detail, maintain original atmosphere, subtle changes only` |

### 統一 Negative Prompt（自動帶入，可複製）

```
text, watermark, logo, extra props, people, faces, multiple bonsai,
frame, border, white background, blank space, blurry, low quality,
distorted, flat lighting, oversaturated, unrealistic color grading,
composition changes, cropping of hand or bonsai
```

### 組裝公式

```
{B.fragment}, {A.fragment}, {C.fragment}, {D.fragment}
```

固定以 `, ` 串接，順序為 場景 → 用途 → 光影 → 收尾（沿用原 prompts 的語序）。

### 歷史驗證組合（快速套用）

| 預設 ID | 對應卡片 |
|---------|---------|
| P001 明亮米白封面 | B1 + A1 + C2 + D2 |
| P002 侘寂木桌封面 | B2 + A1 + C1 + D1 |
| P003 清透明亮封面 | B3 + A1 + C2 + D2 |
| P005 奶油灰封面 | B4 + A1 + C1 + D4 |
| P009 侘寂書房封面 | B5 + A1 + C1 + D5 |
| H手持商品圖 | B2 + A3 + C1 + D3 |
| H手持柔光 | B2 + A3 + C4 + D3 |

---

## 檔案結構

```
組裝器cc/
├── index.html          ← 雙擊開啟
├── app.js              ← 狀態管理 + 組裝 + 複製
├── style.css           ← 卡片式 UI（12 歲友善）
├── data/
│   └── modules.json    ← 4 模組卡片定義 + 預設組合 + negative
└── prompts/            ← 既有原始檔，保留作參考
```

**為何拆檔**：分離資料（JSON）與邏輯（JS）與外觀（CSS），未來新增模組只改 `modules.json` 就好。

**為何不用框架**：12 歲使用者要雙擊執行；React/Vue 都需要 build step。Vanilla JS 足夠應付這個規模。

---

## UI 佈局（線框）

```
┌────────────────────────────────────────────┐
│ 🌿 盆栽商品圖 Prompt 組裝器                  │
│ 選 4 張卡片，下方自動產生 prompt              │
├────────────────────────────────────────────┤
│ ⚡ 一鍵套用驗證組合                           │
│ [P001][P002][P003][P005][P009][手持商品]    │
├────────────────────────────────────────────┤
│ ① 用途 — 這張圖要拍什麼？                     │
│ [📐封面正面] [🎯45度角] [✋手持]              │
├────────────────────────────────────────────┤
│ ② 場景 — 背景與桌面長怎樣？                   │
│ [B1][B2][B3][B4][B5]                       │
├────────────────────────────────────────────┤
│ ③ 光影 — 光怎麼打？                          │
│ [C1][C2][C3][C4][C5]                       │
├────────────────────────────────────────────┤
│ ④ 質感 — 風格收尾                            │
│ [D1][D2][D3][D4][D5][D6]                   │
├────────────────────────────────────────────┤
│ ✨ 組好的 Prompt                             │
│ ┌────────────────────────────────────────┐ │
│ │ minimal wabi-sabi interior, ...        │ │
│ └────────────────────────────────────────┘ │
│ [📋 一鍵複製]   字數: 156                    │
│                                             │
│ 🚫 Negative Prompt（避免出錯）               │
│ ┌────────────────────────────────────────┐ │
│ │ text, watermark, logo, ...             │ │
│ └────────────────────────────────────────┘ │
│ [📋 複製]                                    │
└────────────────────────────────────────────┘
```

**12 歲友善設計重點**：
- 卡片大、emoji 突出、中文名粗黑、白話一句
- 英文片段預設隱藏，hover/tooltip 才顯示（避免視覺壓力）
- 選中卡片：邊框變粗 3px、背景變淡藍、出現 ✓
- 字體 16px+、配色高對比（背景 #FAFAFA、選中 #2196F3）
- 響應式：手機 2 欄、桌面自然排列

---

## 技術細節

### 狀態管理（vanilla JS）

```js
const state = { A: null, B: null, C: null, D: null };
// 點卡片 → 更新 state → 重渲染選中態 + 重組 prompt
```

### 組裝邏輯

```js
function assemble(state, data) {
  if (!state.A || !state.B || !state.C || !state.D) return '';
  return [
    data.scene[state.B].fragment,
    data.purpose[state.A].fragment,
    data.lighting[state.C].fragment,
    data.tail[state.D].fragment,
  ].join(', ');
}
```

### LocalStorage

只存「最後一次選的 4 個 ID」，刷新後自動恢復。不存 prompt 歷史。

### 複製到剪貼簿

`navigator.clipboard.writeText()`，舊瀏覽器 fallback 用 `execCommand('copy')`。

---

## 要修改/新增的檔案

| 路徑 | 動作 | 說明 |
|------|------|------|
| `index.html` | **新增** | UI 骨架，引入 css/js |
| `style.css` | **新增** | 卡片樣式 + 12 歲友善設計 |
| `app.js` | **新增** | 載入 JSON、狀態管理、組裝、複製、LocalStorage |
| `data/modules.json` | **新增** | 4 模組片段庫 + 預設組合 + negative |
| `prompts/*.txt` | **不動** | 保留原始素材 |

---

## 驗證方式

1. **雙擊 `index.html`** 在瀏覽器開啟（Chrome/Edge）
   - 注意：因要 fetch `data/modules.json`，若直接 file:// 被 CORS 擋，需改用內嵌 JSON 或啟動本地伺服器
   - **保險做法**：直接把 modules 資料寫成 JS 物件嵌進 `app.js`，避開 file:// CORS 限制（雙擊就能跑）
2. **手動測試矩陣**：
   - [ ] 套用 P002 一鍵組合，prompt 應與 `封面.txt` 中 P002 等價
   - [ ] 套用 P005，prompt 應與 P005 等價
   - [ ] 手動選 B2 + A3 + C4 + D3，比對 `光影(手持).txt` 中柔和漫射版
   - [ ] 任何 4 張卡組合都能即時更新預覽
   - [ ] 一鍵複製成功（貼到記事本驗證）
   - [ ] 刷新頁面後上次選擇仍在
3. **實際驗收**：把組好的 prompt 丟進你慣用的 AI 圖像工具（Gemini / Sora / Midjourney），確認出圖品質與原本手刻 prompt 一致

---

## 已決定的設計取捨

| 議題 | 決定 | 理由 |
|------|------|------|
| 用途模組數 | 3 張（封面/45度/手持） | 手持合併，按使用者澄清 |
| 比例模組 | **不做** | 使用者明確說不加 |
| 框架 | Vanilla JS | 雙擊執行、12 歲使用者無門檻 |
| 資料來源 | 內嵌 JS 物件（非 fetch JSON） | 避開 file:// CORS，雙擊即用 |
| LocalStorage | 只存選擇 ID | 簡單夠用，不存歷史 |
| Negative prompt | 固定一段，不可選 | 降低複雜度，蝦皮通用 |
| 多選 | **不允許** | 每模組單選，避免衝突 |

---

## 後續可擴充（本次不做）

- 自訂組合存到 LocalStorage（命名我的最愛）
- 中英對照模式（顯示完整英文片段）
- 匯出/匯入 modules.json
- 深色模式
- 多語言 UI
