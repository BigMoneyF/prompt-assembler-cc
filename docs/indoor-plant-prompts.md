# 室內植物商品圖 Prompt 集（10 個場景｜v2 含 Relight 護欄）

> **v2 更新（2026-05-26）**：每條 prompt 已注入 4 段 Nano Banana relight 護欄，強制模型對植物主體重新打光、統一色溫，解決「植物保留原素材光影、像去背貼圖」的問題。詳見 `docs/nano-banana-relight-research.md`。
>
> 主體：`potted houseplant`（可替換為具體植物英文名，見文末對照表）
> 骨架沿用 `docs/prompt-writing-guide.md` 的 6 區塊固定語序：
> `{B 場景}, {A 用途}, {C 光影}, {Relight 護欄}, {D 收尾}`
> 適用於 Ohayo Bonsai 室內植物賣場商品圖（Nano Banana 2 / Gemini 3 Pro Image）

---

## v2 注入的 4 段 Relight 護欄（每條 prompt 都已套用）

| 位置 | 內容 | 作用 |
|---|---|---|
| C 段尾（接 `not flat lighting,` 之後） | `relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background,` | 觸發模型重新打光主體 |
| D 段開頭（接在風格詞之前） | `treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite,` | 觀念植入：這是一張照片不是合成 |
| D 段尾（接 `high detail,` 之後） | `re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting,` | 色彩重平衡，保留形狀但不保留光影 |
| 負向護欄（接在 D 結尾之前） | `do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light,` | 否定模型預設「保留原光影」行為 |

---

## 使用說明

1. **直接複製整段 prompt** 貼到 Nano Banana 2，搭配你的乾淨背景植物素材照。
2. **要換具體植物**：把 prompt 中所有的 `potted houseplant` / `potted plant` / `plant` 整段替換為文末「植物名稱對照表」中的對應英文名。
3. **要組合展示台**：在 `{B 場景}` 後面、`potted houseplant centered composition` 前面插入展示台 fragment + 把陰影句改為 contact shadow 句 + 結尾加 `aspect ratio 1:1`。
4. **每條 prompt 都是封面正面視角**（centered, eye-level）。需要 45 度角或手持版時，把 A 區塊整段替換即可。
5. **若 v2 仍無法 relight**：改用兩階段工作流，詳見 `docs/nano-banana-relight-research.md` §四．建議 B。

---

## 1. 北歐原木居家窗邊（Scandinavian Home）ok

**適合**：龜背芋 / 姬龜背芋 / 鵝掌藤 / 芹葉福祿桐
**氛圍**：乾淨、明亮、生活感、高接受度

```
minimal Scandinavian home interior, soft off-white wall, subtle plaster texture, light oak tabletop with natural grain, sheer white curtain by the window, clean and airy environment, Scandinavian natural aesthetic, product photography background, potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background, soft diffused window light from the side, bright airy natural brightness, visible soft shadow on the wooden surface, realistic lighting, fresh depth and atmosphere, not flat lighting, relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background, treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, clean product photography style, high detail, re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting, do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere, subtle changes only
```

---

## 2. MUJI 無印良品風（Minimal Warm Home）ok

**適合**：文竹 / 竹柏 / 斑葉圓葉椒草 / 大西瓜椒草
**氛圍**：乾淨、療癒、日常

```
minimal MUJI-style home interior, warm ivory wall, subtle plaster texture, light wooden tabletop with natural grain, soft linen cloth on the table, low wooden stool beside, clean and quiet environment, calm minimal aesthetic, product photography background, potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background, warm natural morning light from the side, soft gentle warmth, visible soft shadow on the wooden surface, realistic lighting, warm depth and atmosphere, not flat lighting, relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background, treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, refined product photography style, high detail, re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting, do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere, subtle changes only
```

---

## 3. Urban Jungle 公寓風（Modern Plant Lover）no

**適合**：龜背芋 / 鵝掌藤 / 火鶴
**氛圍**：現代、生活感、代入感強

```
modern apartment corner interior, soft greige wall, subtle plaster texture, light wooden floor with natural grain, blurred secondary greenery softly out of focus in the background, clean and airy environment, modern plant-lover aesthetic, product photography background, potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background, bright diffused daylight from the side, airy natural brightness, visible soft shadow on the wooden surface, realistic lighting, fresh depth and atmosphere, not flat lighting, relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background, treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, natural product photography style, high detail, re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting, do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere, subtle changes only
```

---

## 4. 奶油風選物店（Soft Cream Retail）no

**適合**：斑葉福祿桐 / 雪花福祿桐 / 長壽花
**氛圍**：高級、柔和、女性向

```
soft cream boutique interior, warm cream wall, subtle plaster texture, rounded cream display tabletop, soft light wooden frame beside, clean and refined environment, soft elegant aesthetic, product photography background, potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background, soft diffused window light from the side, warm soft brightness, visible soft shadow on the surface, realistic lighting, soft depth and atmosphere, not flat lighting, relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background, treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, elegant product photography style, high detail, re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting, do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere, subtle changes only
```

---

## 5. IKEA 北歐極簡桌面（Modern IKEA）

**適合**：虎尾蘭 / 文竹 / 竹柏
**氛圍**：平價、乾淨、有質感

```
clean Scandinavian study interior, soft off-white wall, subtle plain texture, white tabletop with light wooden frame, neatly placed closed book beside, clean and minimal environment, modern minimal aesthetic, product photography background, potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background, soft natural side light, even gentle daylight brightness, visible soft shadow on the surface, realistic lighting, gentle depth and atmosphere, not flat lighting, relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background, treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, clean product photography style, high detail, re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting, do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere, subtle changes only
```

---

## 6. 咖啡廳窗邊（Lifestyle Café）no

**適合**：火鶴 / 長壽花 / 大西瓜椒草
**氛圍**：生活感、IG/社群素材共用

```
cozy lifestyle café interior, warm beige wall, subtle plaster texture, wooden tabletop with natural grain, blurred ceramic coffee cup softly out of focus in the background, clean and warm environment, lifestyle café aesthetic, product photography background, potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background, warm natural morning light from the side, golden window daylight, visible soft shadow on the wooden surface, realistic lighting, warm depth and atmosphere, not flat lighting, relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background, treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, natural product photography style, high detail, re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting, do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere, subtle changes only
```

---

## 7. 韓國奶油居家風（Korean Clean Home）ok

**適合**：斑葉圓葉椒草 / 阿波羅 / 雪花福祿桐
**氛圍**：年輕女性向、韓系奶油

```
minimal Korean cream home interior, warm ivory wall, subtle plaster texture, light wooden tabletop with natural grain, soft rounded-edge low cabinet beside, clean and airy environment, Korean soft minimal aesthetic, product photography background, potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background, soft diffused window light from the side, airy natural brightness, visible soft shadow on the wooden surface, realistic lighting, soft depth and atmosphere, not flat lighting, relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background, treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, refined product photography style, high detail, re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting, do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere, subtle changes only
```

---

## 8. 書桌陪伴系（Desk Companion）ok

**適合**：文竹 / 小型椒草 / 長壽花
**氛圍**：辦公桌/居家桌面小植栽，轉換率高

```
minimal home desk interior, soft off-white wall, subtle plaster texture, wooden desktop with natural grain, blurred closed book and ceramic mug softly out of focus in the background, clean and quiet environment, calm desk companion aesthetic, product photography background, potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background, soft natural side light, gentle daylight brightness, visible soft shadow on the wooden surface, realistic lighting, calm depth and atmosphere, not flat lighting, relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background, treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, clean product photography style, high detail, re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting, do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere, subtle changes only
```

---

## 9. 輕奢石材展示（Modern Premium Display）great

**適合**：虎尾蘭 / 火鶴 / 龜背芋
**氛圍**：premium，適合單價較高商品

```
modern minimal interior, soft greige wall, subtle mineral texture, light stone tabletop with smooth matte surface, clean and refined environment, modern premium aesthetic, product photography background, potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background, soft diffused window light from the side, calm bright daylight, visible soft shadow on the stone surface, realistic lighting, gentle depth and atmosphere, not flat lighting, relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background, treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, premium product photography style, high detail, re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting, do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere, subtle changes only
```

---

## 10. 陽台生活感（Balcony Natural Living）no

**適合**：鵝掌藤 / 龜背芋 / 福祿桐類
**氛圍**：室內植物 = 半戶外生活聯想

```
bright indoor balcony interior, soft off-white wall, subtle plaster texture, light wooden floor with natural grain, blurred glass railing softly out of focus in the background, clean and airy environment, indoor-outdoor living aesthetic, product photography background, potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background, bright diffused daylight from the side, fresh outdoor brightness, visible soft shadow on the wooden surface, realistic lighting, fresh depth and atmosphere, not flat lighting, relight the potted plant to match the ambient lighting of the scene, unify color temperature between subject and background, consistent global illumination across foreground and background, treat the foreground subject and background as a single coherent photograph taken under the same light source, not a composite, natural product photography style, high detail, re-balance the white balance, exposure, and contrast on the plant to match the ambient color of the new background, preserve the plant's species shape and leaf detail but not its original lighting, do not keep the original lighting on the plant, do not paste the subject onto the background, no flat lighting on the subject while the scene has directional light, maintain original atmosphere, subtle changes only
```

---

## 統一 Negative Prompt（支援該欄位的模型才用）

```
text, watermark, logo, extra props, people, faces, multiple plants, frame, border, white background, blank space, blurry, low quality, distorted, flat lighting, oversaturated, unrealistic color grading, composition changes, distorted pot, floating subject, leaves changed, leaf shape changed, plant shape changed, replanted into different pot, original subject lighting preserved, pasted-on subject, lighting mismatch between subject and background
```

> 註：相較盆栽原版多了 `leaves changed / leaf shape changed / plant shape changed / replanted into different pot` 防葉形 AI 自行優化，**v2 再多了 `original subject lighting preserved / pasted-on subject / lighting mismatch between subject and background`** 強化 relight 護欄。

---

## 植物名稱對照表（替換 `potted houseplant` 用）

| 中文 | 英文（建議寫法） |
|---|---|
| 龜背芋 | `potted Monstera deliciosa` |
| 姬龜背芋 | `potted Monstera adansonii` |
| 鵝掌藤 | `potted Schefflera arboricola` |
| 芹葉福祿桐 | `potted Polyscias fruticosa` |
| 斑葉福祿桐 | `potted variegated Polyscias balfouriana` |
| 雪花福祿桐 | `potted snowflake Polyscias` |
| 文竹 | `potted Asparagus setaceus` |
| 竹柏 | `potted Nageia nagi` |
| 斑葉圓葉椒草 | `potted variegated Peperomia obtusifolia` |
| 大西瓜椒草 | `potted Peperomia argyreia (watermelon peperomia)` |
| 小型椒草 | `potted small Peperomia` |
| 阿波羅椒草 | `potted Peperomia Hope (Apollo)` |
| 火鶴 | `potted Anthurium` |
| 長壽花 | `potted Kalanchoe blossfeldiana` |
| 虎尾蘭 | `potted Sansevieria` |

**使用方式**：把每條 prompt 裡所有的 `potted houseplant` / `potted plant` / `the plant` 整段替換成對應英文名。

---

## v2 測試建議

1. **A/B 對照測試**：拿 v1（原版無 relight）與 v2 同場景、同素材各跑一張，比較植物本體光影與背景的融合度。
2. **優先測場景 1 / 3 / 6 / 10**：這四個場景光影方向感最強（窗光、咖啡廳暖光、陽台日光），最容易看出 relight 是否生效。
3. **失敗判斷**：如果 v2 仍出現植物明顯比背景偏暖/偏冷或缺接觸陰影 → 改用兩階段工作流（見 `docs/nano-banana-relight-research.md` §三．片段 5）。
4. **成功判斷**：植物的高光位置、陰影方向、整體色溫與背景一致 → 可以正式上架，並把 v2 護欄寫進 `app.js` 的 D 收尾片段。

---

## 寫法檢核表（每條 prompt 都已符合）

- [x] B 場景七元素：風格 / 牆色 / 牆質 / 桌面 / 空間 / 美學 / `product photography background`
- [x] 牆色限定米色/灰米色系（off-white / ivory / beige / greige / cream）
- [x] 桌面以木質為主，少數用 stone（場景 9）
- [x] A 段三件套：`centered composition` + `keep the potted plant as the main subject` + `integrate naturally into the background`
- [x] C 光影五段：光源 → 亮度 → 陰影 → `realistic lighting` → `{氛圍} depth and atmosphere` → `not flat lighting`
- [x] **v2 Relight 護欄 4 段已注入**
- [x] **v2 負向護欄 3 條已注入**
- [x] 光一律 `from the side` / `side light`
- [x] 陰影對應實際承載面（wooden / stone / surface）
- [x] D 收尾四段：`{風格} product photography style, high detail, maintain original atmosphere, subtle changes only`
- [x] 無戲劇化詞彙（dramatic / cinematic / hard shadow / harsh / vivid / saturated）
- [x] 無主體竄改詞彙（transform / reimagine / artistic interpretation）

---

## 衍生擴充建議

若這 10 個場景（v2）測試後表現穩定，可考慮：

1. 把 v2 的 4 段 relight 護欄整合進 `app.js` 的 `MODULES.tail`，作為新的 `D7 Relight 強化版`
2. bump LocalStorage `STORAGE_KEY` 到 `v3`（避免舊資料破壞新邏輯）
3. 把 B 段拆成模組存進 `app.js` 的 `MODULES.scene`
4. 在 `app.js:11-35` 的 A 區塊加 A4 室內植物視角：

```js
A4: {
  name: '室內植物正面',
  emoji: '🌿',
  label: 'A4 室內植物正面',
  fragment: 'potted houseplant centered composition, eye-level shot, balanced composition, keep the potted plant as the main subject, integrate naturally into the background',
}
```

如此就能透過 `index.html` 組裝器隨意切換場景 × 光影 × 收尾 × relight 強度。
