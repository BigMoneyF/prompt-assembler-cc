# 盆栽商品圖 AI Prompt 寫法剖析報告

> 研究來源：`prompts/*.txt` 黃金原檔 + `app.js` 模組片段庫 + `.claude/plan/sorted-pondering-naur.md`
> 目的：歸納穩定 prompt 的寫法模式，作為擴充新場景 / 新光影 / 新展示台的寫作 SOP

---

## 0. 研究範圍與資料來源

本報告分析以下檔案：

- `prompts\封面.txt`（5 個封面預設：P001/P002/P003/P005/P009）
- `prompts\45度.txt`（3 個 45 度角變體：P001/P003/P004）
- `prompts\手持.txt`（兩個手持變體）
- `prompts\光影(封面).txt`（3 種光影 × 同場景）
- `prompts\光影(手持).txt`（光影 × 手持視角）
- `prompts\展示台.txt`（7 種展示台）
- `app.js`（拆解後的 5 模組片段）
- `.claude\plan\sorted-pondering-naur.md`（設計脈絡）

---

## 1. 整體結構骨架：6 區塊固定語序

所有「黃金原檔」prompt 都遵守同一個逐節串接的語序，由 `,` 分隔，**全篇單句、無句號**。對照 `app.js` 的 `assemble()` 函式可確認這就是組裝公式：

```
{B 場景}, {E 展示台?}, {A 用途/構圖}, {C 光影}, {D 質感收尾} [, aspect ratio 1:1]
```

實證：以 `封面.txt:7`（P002）為例，逐節對齊：

| 區塊 | 內容片段（節錄） |
|---|---|
| B 場景 | `minimal wabi-sabi interior, neutral beige wall, subtle texture, wooden table with natural grain, clean and minimal environment, Japanese aesthetic, product photography background` |
| A 用途 | `Japanese bonsai centered composition, eye-level shot, balanced composition, keep the bonsai as the main subject, integrate naturally into the background` |
| C 光影 | `soft natural sunlight from the side, warm morning light, visible soft shadow on the surface, realistic lighting, depth and atmosphere, not flat lighting` |
| D 收尾 | `product photography style, high detail, maintain original atmosphere, subtle changes only` |

### 為什麼是這個順序？（語義工程的設計依據）

1. **先「世界」再「主體」再「光」再「風格」**：先讓 AI 在腦中建立「房間/桌面」這個 stage，再放入展示台道具，再描述主體的視角、再決定光的方向，最後給整體質感收斂。這順序與真實攝影師「打場景 → 擺道具 → 擺商品 → 打光 → 後製」的工作流一致，AI 比較不會誤把光影特性誤套到場景元素上。
2. **展示台緊跟場景之後**：因為展示台是「環境的延伸」（桌上多一塊墊子），而非「主體的一部分」。E 區塊放在 B 之後、A 之前，可以避免 AI 把展示台跟盆栽混為一個物件去變形。
3. **A 用途夾在 BE 與 C 之間**：A 區塊一律包含 `keep the bonsai as the main subject` 與 `integrate naturally into the background`，作為「主體保護＋融合命令」的鉸鏈，把場景與光影黏合起來。

### 「指令式語氣」 vs 「描述式語氣」的使用時機

兩種語氣交錯出現，分工明確：

- **描述式（名詞片語、無動詞）**：用來「畫」場景、光、質感。例：
  - `neutral beige wall, subtle texture`（封面.txt:7）
  - `warm morning light`（封面.txt:7）
  - `bright diffused daylight from the side, airy natural brightness`（光影封面.txt:19）
- **指令式（祈使句、`keep / preserve / integrate / maintain` 開頭）**：用來「鎖住」主體與氛圍。例：
  - `keep the bonsai as the main subject`（全檔出現）
  - `keep the original camera angle and product perspective`（45度.txt:2,12）
  - `preserve the original hand-held camera angle and natural product perspective`（手持.txt:9）
  - `integrate naturally into the background`（全檔出現）
  - `maintain original atmosphere, subtle changes only`（全檔出現）

**規則**：描述式負責「生成什麼」，指令式負責「不要動什麼」。兩者一定要成對出現，缺一不可，否則 AI 不是亂改主體就是背景太空泛。

---

## 2. B 場景描述的寫法

### 2.1 場景模板句式（強制 7 元素）

對比 5 個場景片段（`app.js:38-79`），歸納出**「場景七段式」**，幾乎是固定填空：

```
[整體風格] interior, [牆面顏色] wall, [牆面質感] texture,
[桌面材質] table[top], [空間氛圍] environment,
[美學定位], product photography background
```

逐個套出證據：

| 場景 | 整體風格 | 牆面顏色 | 牆面質感 | 桌面 | 空間氛圍 | 美學定位 |
|---|---|---|---|---|---|---|
| B1 | minimal Japanese interior | soft off-white wall | subtle plaster texture | light wooden table | clean and airy environment | calm natural aesthetic |
| B2 | minimal wabi-sabi interior | neutral beige wall | subtle texture | wooden table with natural grain | clean and minimal environment | Japanese aesthetic |
| B3 | clean Japanese home interior | soft ivory wall | subtle texture | light wood tabletop | bright and minimal environment | natural calm aesthetic |
| B4 | modern wabi-sabi interior | warm greige wall | subtle mineral texture | wooden tabletop with natural grain | clean and refined environment | Japanese-inspired aesthetic |
| B5 | minimal wabi-sabi study interior | neutral beige wall | subtle plaster texture | wooden table with natural grain | clean and quiet environment | Japanese aesthetic |

證據檔案：`app.js:38-79`。

**最後一段一律以 `product photography background` 結束**，這是給 AI 的「身分標籤」，把整段話標記為「拍商品用」，而不是「拍藝術照」或「拍生活照」，避免 AI 自由發揮加入人物、寵物。

### 2.2 形容詞密度與感官詞彙

- **形容詞通常 1-2 個一組**：`soft off-white`、`neutral beige`、`warm greige`、`light wooden`。**不堆三個以上**，避免互相矛盾。
- **質感詞用「subtle + 材質感名詞」**：`subtle plaster texture`、`subtle mineral texture`、`subtle texture`。`subtle` 是關鍵護欄詞，告訴 AI「有質感但不要搶戲」。
- **氛圍詞固定搭配**：`clean and airy`、`clean and minimal`、`bright and minimal`、`clean and refined`、`clean and quiet`。**前綴永遠是 `clean and ___`**，後面那個詞才是個性化的形容詞。

### 2.3 顏色字典（重要）

從 5 個場景歸納出「安全色卡」，使用者擴充新場景時應從這個顏色字典挑選：

- 牆面：`off-white`、`ivory`、`beige`、`greige`（米色/灰米色為主，**絕不出現飽和色**）
- 桌面：永遠是「木」：`light wood`、`wooden table with natural grain`
- 風格定錨詞：`Japanese`、`wabi-sabi`、`Japanese-inspired`、`Japanese aesthetic`

---

## 3. C 光影描述的寫法（最關鍵區塊）

### 3.1 光影五段式

對比 `app.js:81-153` 與 `光影(封面).txt:19,29,39`，**光影一定是「5 段固定槽位 + 1 個尾巴禁令」**：

```
[光源方向/類型], [亮度氣質], [陰影], realistic lighting,
[深度氛圍] depth and atmosphere, [整體質感 look(可選)], not flat lighting
```

實證（`光影(封面).txt:19` 高亮版）：

```
bright diffused daylight from the side    ← 光源
airy natural brightness                    ← 亮度氣質
light soft shadow on the surface           ← 陰影
realistic lighting                         ← 固定詞
fresh depth and atmosphere                 ← 深度氛圍
clean high-key look                        ← 整體質感
not flat lighting                          ← 結尾禁令
```

### 3.2 光源方向句式（4 種變體）

從 9 個 C 片段歸納，光源描述只用以下 4 種句型，**從不出現** "from above"、"top-down"、"backlight"、"hard light" 等戲劇化用詞：

| 句型 | 出處 | 適用 |
|---|---|---|
| `soft natural sunlight from the side` | app.js:88, 128, 136 | 預設安全選擇 |
| `soft natural side light` | app.js:96, 144, 152 | 略冷一點的同義替換 |
| `bright diffused daylight from the side` | app.js:104 | 高亮高鍵值 |
| `soft diffused window light from the side` | app.js:112 | 漫射柔光 |
| `warm natural morning light from the side` | app.js:120 | 暖色強調 |

**所有光源都是「from the side」（側光）**。這是經實測穩定的方向：側光能讓主體有立體感又不會把陰影打死。**不要嘗試正面光或頂光**，那會破壞融合感。

### 3.3 陰影描述（融合感的命脈）

陰影是「去背貼上感」與「真實感」的分水嶺，是這批 prompt 最精細的部分。

#### 桌面版（無展示台）通用句式：

```
visible {soft|light|subtle} shadow on the surface
```

- `封面.txt:2,7,12,17,22` 全部都是 `visible soft shadow on the surface`
- `光影(封面).txt:19` 用 `light soft shadow on the surface`（高鍵值時陰影較淡）
- `光影(封面).txt:29` 用 `subtle soft shadow on the surface`（柔和漫射時陰影更淡）

**規則**：陰影強度 = 光源強度的反向呈現。光越漫射、陰影越 subtle；光越方向性、陰影越 visible。

#### 展示台版（contact shadow 規則）：

當有展示台時，陰影描述必須升級為「接觸陰影」，且指明落在哪兩個面上：

```
visible soft contact shadow on the {shadowTarget} and tabletop
```

實證：`展示台.txt:5`（深色木製展示架）：

```
visible soft contact shadow on the display stand and tabletop
```

對應 `app.js:343-346` 的 regex 替換邏輯，自動把通用陰影改寫為展示台陰影。`shadowTarget` 必須是展示台的「自然物名稱」（display stand / tatami mat / ceramic slab / stone pedestal / wooden platform / black display stand / woven mat），這樣 AI 才知道光要從哪邊照到展示台、陰影要落在哪兩個堆疊面之間。

**這是讓「主體不浮空」的關鍵設計**：明確告訴 AI 陰影是「contact」（接觸的），暗示主體與承載面有實體接觸。

### 3.4 「氛圍 depth」三段式

`{形容詞} depth and atmosphere` 出現在每個光影 fragment：

- `depth and atmosphere`（中性）
- `gentle depth and atmosphere`（C2, C9）
- `fresh depth and atmosphere`（C3, C6）
- `soft depth and atmosphere`（C4）
- `warm depth and atmosphere`（C5）

前綴形容詞就是這段光影的「個性」，與光源亮度/色溫對齊。

### 3.5 「not flat lighting」結尾禁令

**所有光影片段都以 `not flat lighting` 結尾**。這是「負向護欄詞」，防止 AI 在內建「平面化」傾向下把光打死。任何新光影必須保留這個結尾。

---

## 4. A 用途/構圖的寫法（主體保護）

### 4.1 三種視角對照（封面 / 45 度 / 手持）

| 視角 | 主構圖宣告 | 視角鎖定詞 | 主體保護 |
|---|---|---|---|
| 封面正面 A1 | `Japanese bonsai centered composition, eye-level shot` | （無，靠 `eye-level shot` 暗示） | `keep the bonsai as the main subject` |
| 45 度角 A2 | `original 45-degree bonsai product photo composition, natural angled view, eye-level shot` | `keep the original camera angle and product perspective` | `keep the bonsai as the main subject` |
| 手持 A3 | `hand-held bonsai product photography, natural size-reference view, eye-level hand-held shot` | `preserve the original hand-held camera angle and natural product perspective` | `keep the bonsai as the main subject` + `preserve the realistic relationship between the hand and the bonsai` |

證據：`app.js:11-35`。

### 4.2 視角鎖定的進階寫法（45 度.txt 提供的「強化版」）

`45度.txt:2-8` 揭示一個重要的擴充模式 —— 當 AI 經常把 45 度角拉回正面時，要層層加碼護欄詞：

```
same 45-degree angle as the uploaded photo
not front-facing
preserve the natural viewing angle and direction of the original photo
```

這三句是「**防回正三件套**」。寫新視角時，如果發現 AI 會偏離原視角，應該套用同類「同義反覆 + 負向陳述」的雙層保護。

### 4.3 手持類的「手」特別保護

`手持.txt:27` 與 `app.js:34` 揭示手持版多了關鍵句：

```
preserve the realistic relationship between the hand and the bonsai
```

加上 `natural size-reference view`，告訴 AI「手是用來呈現尺寸參考」，不是主體。這兩句搭配可以避免 AI 把手畫變形、把手放大、或把手與盆栽分離。

**手部護欄詞還會被 negative prompt 強化**（`app.js:316`）：

```
cropping of hand or bonsai
```

### 4.4 「integrate naturally into the background」—— 萬用融合鉸鏈

每個 A 片段都以這句結束。它是「主體 ↔ 場景」的銜接命令，告訴 AI「我前面講的主體要跟後面要講的光影/場景自然融合」。**這句不能省**。

---

## 5. E 展示台的寫法

### 5.1 展示台描述的三段式（與 app.js shadowTarget 對應）

對比 `展示台.txt` 7 個變體與 `app.js:156-243`，展示台 fragment 永遠是三段式：

```
[展示台主體 + 材質], [紋理/質感細節], [風格定位]
```

實證：

| 展示台 | 主體+材質 | 紋理 | 風格定位 |
|---|---|---|---|
| E1 深木 | `dark wooden shohin bonsai display stand` | `traditional Japanese bonsai exhibition style` | `refined small pedestal` |
| E2 榻榻米 | `small tatami-style display mat` | `woven straw texture` | `clean Japanese tabletop presentation` |
| E3 粗陶 | `flat wabi-sabi ceramic display slab` | `handmade clay texture, matte earthy surface` | （隱含） |
| E4 石材 | `low stone display pedestal` | `subtle natural stone texture` | `clean modern wabi-sabi presentation` |
| E5 圓木 | `low rounded wooden display platform` | `soft edges, warm natural wood` | `modern Japanese product display` |
| E6 黑木 | `minimal black wooden bonsai display stand` | `low profile` | `refined Japanese exhibition style` |
| E7 竹編 | `flat bamboo woven display mat` | `natural woven texture` | `clean Japanese tabletop styling` |

### 5.2 `shadowTarget` 的設計邏輯

`shadowTarget`（`app.js:163,173,184...`）是展示台主體的「核心名詞」，回填到陰影句裡。規則是：**取展示台 fragment 第一個詞組的核心名詞，去掉形容詞**。

- E1 `dark wooden shohin bonsai display stand` → `display stand`
- E2 `small tatami-style display mat` → `tatami mat`
- E3 `flat wabi-sabi ceramic display slab` → `ceramic slab`

新增展示台時，**必須讓核心名詞自然嵌進 `visible soft contact shadow on the {X} and tabletop` 而不顯得拗口**。

### 5.3 `inlineNeg` 的設計邏輯

`inlineNeg` 是展示台專屬的負向詞，插在 tail 的 `high detail` 和 `maintain original atmosphere` 之間。實證 `展示台.txt:5`：

```
... high detail, no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, no unrealistic pedestal, maintain original atmosphere ...
```

歸納所有 `inlineNeg`（`app.js:174-241`），共同骨架：

```
no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, {專屬最後一項}
```

最後一項依展示台類型切換：
- 硬質台面（display stand/pedestal/slab/platform）→ `no unrealistic pedestal`
- 軟質墊面（tatami mat/woven mat）→ `no extra props`
- 黑色台特例（E6）→ 額外加 `keep the pot clearly separated from the stand`（黑色易與盆器融成一團）

**設計邏輯**：負向詞要對應展示台容易出錯的失敗模式。墊類容易長出多餘小道具，台類容易畫成奇怪的支架，黑色容易與盆器糊在一起。新增展示台時，要先想「這個材質最可能怎麼出錯」，把對應禁令補進去。

### 5.4 展示台預設的 aspect ratio

`app.js:359` 顯示展示台版本一律追加 `aspect ratio 1:1`，這是因為展示台呈現的「擺件感」需要正方構圖。封面、手持版則不加這個尾巴。

---

## 6. D 質感收尾的寫法

### 6.1 收尾四段式

所有 D 片段都是四段固定模板：

```
{風格形容詞} product photography style, high detail, maintain original atmosphere, subtle changes only
```

風格形容詞詞庫（`app.js:246-295`）：

- `product` / `clean` / `refined` / `premium` / `elegant` / `natural`

只有第一個形容詞變動，後三段**完全固定不變**。

### 6.2 「maintain original atmosphere, subtle changes only」是最後護欄

這兩句是整條 prompt 最後的「最高指令」，告訴 AI：你前面寫的所有變化都要「subtle」，並且要保留原素材的氛圍。**這對應使用者的核心需求 —— 只換背景、不要動植物本體**。

任何新 tail 都必須保留這兩句結尾，不可省略，否則 AI 可能會「重新詮釋」整張圖。

---

## 7. 負向詞（Negative Prompt）的整體佈局

### 7.1 三層防禦

| 層級 | 位置 | 內容 | 證據 |
|---|---|---|---|
| L1 正向中夾 「not」 | C 光影結尾 | `not flat lighting` | 全 C 片段 |
| L2 展示台內嵌 | D 收尾中段 | `no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, no {pedestal/props}` | 展示台.txt 全檔 |
| L3 統一 Negative Prompt | 獨立欄位 | `text, watermark, logo, extra props, people, faces, multiple bonsai, frame, border, white background, blank space, blurry, low quality, distorted, flat lighting, oversaturated, unrealistic color grading, composition changes, cropping of hand or bonsai, floating subject, distorted pot, unrealistic pedestal` | app.js:316 |

L1 與 L2 是寫進正向 prompt 裡的「就地否定」，因為部分模型對外掛 Negative Prompt 不敏感（如 Gemini / GPT image），把禁令寫進主體 prompt 才有效。L3 是給支援 Negative Prompt 欄位的模型（如 SDXL / Midjourney 加 `--no`）。

### 7.2 負向詞的語法形式

- 正向 prompt 內：`not + 形容詞` 或 `no + 名詞`（如 `not flat lighting`、`no distorted pot`）
- 獨立 Negative：純名詞片語逗號串接，**不加 not/no 前綴**

### 7.3 正向 vs 負向比例

以一條完整封面 prompt 為例（`封面.txt:7` 約 60 個逗號分段），純負向詞（`not flat lighting`）只占 1 段。當加上展示台 inlineNeg 才會出現 7 段負向詞。**負向詞遠少於正向詞**，因為「描述要什麼」比「禁止什麼」更有效。

---

## 8. 可重用模板（填空骨架）

### 模板 A：標準封面骨架（B + A1 + C + D，無展示台）

```
{B 場景七段式}, Japanese bonsai centered composition, eye-level shot, balanced composition, keep the bonsai as the main subject, integrate naturally into the background, {C 光源句}, {C 亮度氣質}, visible {soft|light|subtle} shadow on the surface, realistic lighting, {C 氛圍} depth and atmosphere, not flat lighting, {D 風格} product photography style, high detail, maintain original atmosphere, subtle changes only
```

填空對照：

| Slot | 範例值 | 規則 |
|---|---|---|
| `{B 場景七段式}` | `minimal Japanese interior, soft off-white wall, subtle plaster texture, light wooden table, clean and airy environment, calm natural aesthetic, product photography background` | 嚴格 7 元素，顏色字典限定 |
| `{C 光源句}` | `soft natural sunlight from the side` | 限 4 種句型 |
| `{C 亮度氣質}` | `warm morning light` | 名詞片語，1-2 形容詞 |
| `{soft\|light\|subtle}` | `soft` | 對應光強度反向 |
| `{C 氛圍}` | `gentle` / `fresh` / `warm` / `soft` | 與光源氣質對齊 |
| `{D 風格}` | `clean` / `refined` / `premium` / `elegant` | 6 字選一 |

### 模板 B：手持版骨架

把 A1 段替換為 A3 段：

```
... product photography background, hand-held bonsai product photography, natural size-reference view, eye-level hand-held shot, balanced composition, keep the bonsai as the main subject, preserve the original hand-held camera angle and natural product perspective, preserve the realistic relationship between the hand and the bonsai, integrate naturally into the background, {C ...}, {D ...}
```

關鍵：陰影建議從 `on the surface` 改寫為 `on the wooden surface`（見 `光影(手持).txt:2`），讓 AI 更明確知道陰影落點，避免被手遮擋。

### 模板 C：展示台版骨架

```
{B 場景七段式}, {E 展示台三段式}, Japanese bonsai centered composition, eye-level shot, balanced composition, keep the bonsai as the main subject, integrate naturally into the background, {C 光源句}, {C 亮度氣質}, visible soft contact shadow on the {E.shadowTarget} and tabletop, realistic lighting, {C 氛圍} depth and atmosphere, not flat lighting, {D 風格} product photography style, high detail, {E.inlineNeg}, maintain original atmosphere, subtle changes only, aspect ratio 1:1
```

關鍵差異：

1. E 緊跟 B 之後
2. 陰影句改 `contact shadow on the {shadowTarget} and tabletop`
3. D 中段插入 `inlineNeg`
4. 結尾追加 `aspect ratio 1:1`

---

## 9. 對比分析：三大「軸線」的寫法規則

### 9.1 視角軸（封面 / 45度 / 手持）

| 軸點 | 主構圖宣告位置 | 必加護欄 | 陰影落點 |
|---|---|---|---|
| 封面 A1 | `centered composition` | 無額外 | `surface` |
| 45 度 A2 | `original 45-degree ... composition, natural angled view` | `keep the original camera angle and product perspective` | `surface` |
| 手持 A3 | `hand-held ... photography, natural size-reference view, eye-level hand-held shot` | `preserve the original hand-held camera angle ...` + `preserve the realistic relationship between the hand and the bonsai` | `wooden surface`（明確化） |

**規則**：視角越「非正面」，需要越多「鎖視角」護欄詞。

### 9.2 光影 × 視角軸

對比 `光影(封面).txt` 和 `光影(手持).txt` 同樣是「清透明亮高亮度版」：

- 封面版（`光影(封面).txt:19`）：`light soft shadow on the surface`
- 手持版（`光影(手持).txt:2`）：`light soft shadow on the wooden surface`

**規則**：手持版的陰影描述會多加材質名詞（`wooden`），降低 AI 把手部陰影誤認為主陰影的機率。新增「光影 × 視角」組合時，建議把陰影描述也對應視角調整。

### 9.3 展示台軸（E1-E7 共同骨架）

7 個展示台 fragment 共同遵守三段式（主體+材質 / 紋理 / 風格定位），且每個都對應 `shadowTarget` 與 `inlineNeg` 三件套。**這個三件套是擴充展示台的最小單元，缺一不可**（見 `CLAUDE.md`「新增展示台時必須同時提供 fragment / shadowTarget / inlineNeg 三個欄位」）。

---

## 10. 擴充新 Prompt 的 SOP

### 10.1 新增「場景」SOP

**目標**：例如新增「日式枯山水內景」、「現代極簡客廳」。

**步驟**：

1. **選 7 元素填空**：套用場景七段式，**每個槽位都填**，不要省略。
2. **顏色字典遵守**：牆面只能在 `off-white / ivory / beige / greige` 系列裡選，**禁止飽和色**（例如不要寫 `green wall`、`blue wall`）。如果新場景概念上是綠色（如室內植物牆），應改寫為 `soft sage tone wall` 並搭配 `subtle texture` 降低飽和。
3. **桌面一律木質**：保留 `wooden table` 或 `wood tabletop`。除非新場景真的需要石面/陶面，否則不要改。
4. **氛圍詞用 `clean and ___`**：把後半個詞做個性化（如 `clean and serene` for 枯山水）。
5. **結尾必接 `product photography background`**：這是身分標籤，不能省。

**陷阱**：

- 不要在場景段寫光（如 `sunny room` 不要寫）—— 光應該由 C 區塊負責，否則會跟 C 衝突。
- 不要在場景段寫主體（如不要寫 `with a bonsai on the table`）—— 主體由 A 區塊負責。

### 10.2 新增「光影」SOP

**目標**：例如新增「黃昏暖光」、「陰天柔光」。

**步驟**：

1. **嚴守五段式 + 結尾禁令**：`{光源句}, {亮度氣質}, {陰影}, realistic lighting, {氛圍} depth and atmosphere, not flat lighting`。
2. **光源句限四模板**：建議仿造現有四種（`soft natural sunlight` / `soft natural side light` / `bright diffused daylight` / `soft diffused window light` / `warm natural morning light`），**保持 `from the side`**。如果真的要黃昏方向感，可以寫 `warm low-angle natural light from the side`，但避免 `from above` / `backlight`。
3. **陰影與光源對齊**：高亮用 `light soft shadow`，柔光用 `subtle soft shadow`，標準用 `visible soft shadow`。
4. **氛圍詞與光源氣質一致**：暖光配 `warm depth and atmosphere`，清新配 `fresh`，柔光配 `soft`，書房配 `calm`（隱含於 C8 的 `calm warm daylight`）。
5. **必加 `realistic lighting` 與 `not flat lighting`**：兩段都不能省。

**陷阱**：

- 不要寫 `dramatic lighting`、`cinematic lighting`、`hard shadow`、`harsh light` —— 都會破壞「subtle changes only」的整體基調。
- 不要寫具體色溫值（如 `5500K`）—— 模型對自然語言形容詞反應更穩。

### 10.3 新增「展示台」SOP

**目標**：例如新增「黃銅托盤」、「青瓷展示板」。

**步驟**：

1. **寫三段式 fragment**：`{主體+材質}, {紋理/質感}, {風格定位}`。範例：
   ```
   slim brass display tray, brushed metallic surface, modern Japanese tabletop presentation
   ```
2. **設定 `shadowTarget`**：取核心名詞，能自然嵌進 `contact shadow on the X and tabletop`。例：`brass tray`。
3. **設定 `inlineNeg`**：套骨架 `no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, {專屬禁令}`。
   - 金屬類易出現高光反射怪異 → 補 `no harsh reflection`
   - 透明/玻璃類易把盆器糊掉 → 補 `keep the pot clearly separated from the {台面}`
4. **驗證組裝**：用組裝器選新展示台 + B1 + A1 + C9 + D2，輸出應符合 `展示台.txt` 的模板（換掉對應材質詞），byte-exact 結構一致。

**陷阱**：

- shadowTarget 名詞不能太長（如不要寫 `intricate hand-carved wooden display platform with engravings`），否則陰影句會變得拗口而失效。
- inlineNeg 一定要對應「這個材質實際容易出錯什麼」，不是套個通用列表了事。

### 10.4 新增「視角」SOP（罕用，但同理）

例如新增「俯拍」：

```
top-down bonsai product photography, flat lay composition, balanced composition, keep the bonsai as the main subject, preserve the original top-down camera angle, integrate naturally into the background
```

關鍵：仍要套 `keep the bonsai as the main subject` + `preserve the original ... camera angle` + `integrate naturally into the background` 三件套。

---

## 11. 終極檢查清單（Prompt Writing Checklist）

寫完任何新 prompt 後，逐項核對：

- [ ] **語序**：B 場景 → (E 展示台) → A 用途 → C 光影 → D 收尾，逗號串接
- [ ] **場景七元素都齊**：風格 / 牆色 / 牆質 / 桌面 / 空間 / 美學 / `product photography background`
- [ ] **顏色字典**：牆是米色/灰米色系，桌是木質
- [ ] **主體保護三件套**：`keep the bonsai as the main subject` + `integrate naturally into the background` + 視角專屬鎖定句
- [ ] **手持要鎖手**：`preserve the realistic relationship between the hand and the bonsai`
- [ ] **光影五段齊**：光源 / 亮度 / 陰影 / `realistic lighting` / 氛圍 depth / `not flat lighting`
- [ ] **光從側面**：含 `from the side` 或 `side light`
- [ ] **陰影對應承載面**：無展示台 `on the surface`；有展示台 `contact shadow on the {X} and tabletop`
- [ ] **收尾四段**：風格 product photography style / `high detail` / `maintain original atmosphere` / `subtle changes only`
- [ ] **展示台三件套**：fragment / shadowTarget / inlineNeg 都有
- [ ] **展示台版加 `aspect ratio 1:1`**
- [ ] **沒有戲劇化詞彙**：無 dramatic / cinematic / hard shadow / harsh / vivid / saturated
- [ ] **沒有改變主體的詞**：無 transform / reimagine / artistic interpretation / different angle

---

## 12. 三個直接可用的填空模板

### 模板 1：封面變體（替換場景 + 光影）

```
{場景七段式}, Japanese bonsai centered composition, eye-level shot, balanced composition, keep the bonsai as the main subject, integrate naturally into the background, {光源句}, {亮度氣質}, visible soft shadow on the surface, realistic lighting, {氛圍} depth and atmosphere, not flat lighting, clean product photography style, high detail, maintain original atmosphere, subtle changes only
```

### 模板 2：手持變體（保留手 + 換場景光影）

```
{場景七段式}, hand-held bonsai product photography, natural size-reference view, eye-level hand-held shot, balanced composition, keep the bonsai as the main subject, preserve the original hand-held camera angle and natural product perspective, preserve the realistic relationship between the hand and the bonsai, integrate naturally into the background, {光源句}, {亮度氣質}, visible soft shadow on the wooden surface, realistic lighting, {氛圍} depth and atmosphere, not flat lighting, refined product photography style, high detail, maintain original atmosphere, subtle changes only
```

### 模板 3：展示台變體（最完整骨架）

```
{場景七段式}, {展示台三段式}, Japanese bonsai centered composition, eye-level shot, balanced composition, keep the bonsai as the main subject, integrate naturally into the background, soft natural side light, bright diffused daylight, visible soft contact shadow on the {shadowTarget} and tabletop, realistic lighting, gentle depth and atmosphere, not flat lighting, clean product photography style, high detail, no text, no watermark, no logo, no extra plants, no distorted pot, no floating subject, {專屬禁令}, maintain original atmosphere, subtle changes only, aspect ratio 1:1
```

---

## 13. 核心洞察總結（給使用者的 3 個關鍵心法）

1. **「描述要什麼」遠重於「禁止什麼」**：整條 prompt 約 95% 是正向描述，5% 才是 `not flat lighting` / `no distorted pot`。新增 prompt 時優先想「我希望畫面長怎樣」，最後才補一兩個對應失敗模式的禁令。

2. **融合感的關鍵是「陰影 + integrate + maintain」三軸鎖死**：
   - 陰影必須描述（visible soft shadow on the surface / contact shadow on X and tabletop）
   - `integrate naturally into the background` 是主體與場景的鉸鏈
   - `maintain original atmosphere, subtle changes only` 是最後一道防線

   缺任何一項都會出現「去背貼上」假感。

3. **穩定性靠「模板化的反覆」，不靠「華麗的形容詞」**：黃金原檔之所以穩定，是因為它們的結構幾乎一模一樣，只在固定槽位替換少數變量。**抗拒寫「更美的形容詞」的誘惑**，遵守現有模板才是擴充的安全路徑。

---

## 附錄：相關檔案路徑

- 原檔（Single Source of Truth）：
  - `prompts/封面.txt`
  - `prompts/45度.txt`
  - `prompts/手持.txt`
  - `prompts/光影(封面).txt`
  - `prompts/光影(手持).txt`
  - `prompts/展示台.txt`
- 拆解後的模組片段庫：`app.js`（第 10-296 行 MODULES、298-313 行 PRESETS、315-316 行 NEGATIVE_PROMPT、331-362 行 assemble 邏輯）
- 設計脈絡：`.claude/plan/sorted-pondering-naur.md`
- 專案說明：`CLAUDE.md`
