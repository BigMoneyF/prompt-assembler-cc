# Nano Banana 2 主體光影融合 — 研究與對策報告

> **問題**：使用 Nano Banana 2 換背景時，植物主體保留原素材光影色調，導致看起來像「去背貼圖」，與新場景光影不一致。
> **研究方法**：上網搜尋 Google 官方文件、社群實測、第三方對比評測
> **適用**：Ohayo Bonsai 蝦皮商品圖工作流

---

## 一、問題確認：這是 Nano Banana 的已知行為

**結論：是的，這是 Nano Banana / Nano Banana 2 廣為人知的「身分保留優先於光影重渲染」傾向，不是 prompt 寫錯。**

### 證據

1. **Google 官方文件直接寫明**：Gemini 2.5 Flash Image（Nano Banana）的官方 prompt 指南在 Inpainting 段落明寫：
   > "Keep everything else in the image exactly the same, **preserving the original style, lighting, and composition**"

   即模型預設行為就是「鎖住主體原本的光影」，只有在 prompt 明確要求時才會重打光。
   出處：[Google Developers Blog](https://developers.googleblog.com/en/how-to-prompt-gemini-2-5-flash-image-generation-for-the-best-results/)

2. **第三方實測證實主體光影不會自動匹配**：AItoolGuideHub 2025 實測報告明確指出 Nano Banana 換背景的最大破綻：
   - **Lighting temperature mismatch**：場景陰天，但插入主體偏暖偏對比
   - **Specular mismatch**：高光沒繼承新環境的柔光特性
   - **Missing contact shadows**：缺接觸陰影
   出處：[AItoolGuideHub](https://aitoolguidehub.com/nano-banana-ai-review/)

3. **PPL Studio 對比表**：點出 Nano Banana 是「best-in-class identity preservation」，但代價就是**不會主動對主體做大範圍光影重算**。
   出處：[ppl.studio](https://ppl.studio/blog/gemini-nano-banana-product-photo-prompts-guide)

4. **架構解釋**：Hacker News 討論揭露 Nano Banana Pro 是「Gemini scaffold uses Imagen to generate an initial image, then Gemini 3 Pro writes prompts to edit」—— 是「先生成、再編輯」的代理式架構。當你給定主體照片，scaffold 傾向把主體當「不可變參考」處理，背景才是被生成的目標，主體跨域 relight 對它而言是反直覺操作。
   出處：[HN #46957835](https://news.ycombinator.com/item?id=46957835)

### 根本機制（推論）

Nano Banana 在 background-swap 場景下走「主體保留 + 背景重建 + 邊界融合」流程，而不是「全圖重新走一次光照模擬」。主體像素被當保留區，新背景的光照不會 propagate 進來。「貼上去」感是這個架構的副作用。

---

## 二、社群實測解法（按效果/成本排序）

### 解法 1（首選，最低成本）：明確的「relight subject to match scene」指令

社群最廣泛驗證的方法。重點：
- 用動詞 `relight / re-render / re-light`，而不是名詞
- 具體寫光向、色溫、陰影
- 加負向護欄否定模型的預設保留行為

**PixelDojo 範例**（換背景任務）：
> "Replace the current background with a quiet, misty Japanese bamboo forest at dawn. **Match the lighting and color temperature on the subject to the new, soft, diffuse light in the forest.** Add a very slight haze and adjust the subject's shadows to feel grounded in this new space."

出處：[PixelDojo](https://pixeldojo.ai/industry-news/mastering-ai-photo-editing-top-6-gemini-prompts-for-stunning-images-in-2026)

**Nano2Image 官方 LIGHTING MATCH 段落**：
> "LIGHTING MATCH: Ensure the subject lighting matches the [scene] (same sun direction, color temperature, and shadow strength). Add a subtle natural ground shadow consistent with the [surface]. DEPTH: Match depth-of-field so subject and background feel like the same photo (consistent blur and perspective)."

出處：[Nano2Image](https://nano2image.com/nano-banana/image-to-image)

**NanoBanana.guide 補丁句**：
> "Match color temperature and direction to environment; add subtle contact shadows."

出處：[NanoBanana Guide](https://nanobanana.guide/how-to-use-nano-banana-to-edit-images-like-a-pro)

---

### 解法 2（複雜場景備案）：兩階段工作流 — Chain Simple Edits

PhotoWorkout 2026 年 Gemini 圖像編輯指南：
> "**Chain simple edits instead of complex all-in-one prompts**. Rather than asking Gemini to relight, change the background, and add objects in a single prompt, break it into steps. **Do the relighting first**, download the result, re-upload it, then make the next change."

出處：[PhotoWorkout](https://www.photoworkout.com/gemini-ai-photo-editing/)

NanoBannana.org：「Change one variable at a time. If you want a new background and new lighting, do those in separate edits.」
出處：[nanobannana.org](https://nanobannana.org/nano-bannana-image-editor)

兩種順序皆可：
- **A. 先換背景，再 relight 主體**（最常見）：第二次 pass 上傳第一次結果
- **B. 先 relight 素材，再換背景**：先把素材打成中性柔光再換背景

---

### 解法 3（viral hack）：綠幕中介法（Martin LeBlanc）

設計師 Martin LeBlanc 在 X 上爆紅的兩步法：

1. 把素材原背景換成純綠幕：`make the background green screen`
2. 把綠幕版丟回 Nano Banana，要求換到目標場景

報導指出此流程「smoother subject-background integration, sharper details around edges, and **more natural lighting**」。

機制猜測：綠幕中介迫使模型把整張圖視為「需要重新打光的場景」，而不是「保留主體 + 替換背景」。

出處：[BizzBuzz](https://www.bizzbuzz.news/technology/nano-banana-hack-how-to-perfectly-blend-subject-and-background-in-photos-1371814) / [Lilys AI](https://lilys.ai/en/notes/nano-banana-20251112/nano-banana-veo-3-ai-video)

---

### 解法 4（後製補救）：接觸陰影 + 全域色調 micro-pass

AItoolGuideHub 微修建議（單一 prompt 跑完後做第二次微調）：
- **Prompt constraints**: "match overcast lighting, softer contrast, slight green ambient bounce from water."
- **Micro-shadow**: 第二輪明確要求 "low-opacity shadow under [base of pot] and along the [tabletop edge]"
- **Global tone pass**: 第二輪加 "apply a slight cool shift and reduce contrast on the inserted subject for ambient consistency"

出處：[AItoolGuideHub](https://aitoolguidehub.com/nano-banana-ai-review/)

---

### 解法 5（最大殺器，需離開 Nano Banana）：專用 relight 模型

如果以上都不夠，社群公認的「真 relight」模型：

- **IC-Light（lllyasviel）**：開源、專為「imposing consistent light」訓練，有 background-conditioned 模型 —— 直接用新背景圖作光照條件
  出處：[GitHub: IC-Light](https://github.com/lllyasviel/IC-Light)
- **Qwen Image Edit + Relighting LoRA**：在 ComfyUI 組裝，社群實測能保留紋理同時換光
  出處：[MyAIForce](https://myaiforce.com/qwen-edit-relighting/)
- **Flux Kontext / Redux**：PiAPI 點名「excels in background replacement, relighting and blending」
  出處：[PiAPI](https://piapi.ai/blogs/nano-banana-api-vs-flux-kontext-api-2025)

**對比注意**：Nano Banana 在「光影一致性」題目上被多數對比評測認為**比 Flux Kontext 表現更好**（AIEase、PicLumen），因 Flux 的 relight 雖主動但常破壞主體紋理。解法 5 僅在 Nano Banana 怎麼調都不行時才考慮。
出處：[AIEase](https://www.aiease.ai/blog/flux-kontext-vs-nano-banana/) / [PicLumen](https://www.piclumen.com/blog/flux-kontext-vs-nano-banana/)

---

## 三、可立即套用的 prompt 修正片段（針對 5 模組骨架）

骨架 `{B 場景}, {A 用途}, {C 光影}, {D 收尾}` 對應插入位置：

### 片段 1：插在 C 光影段尾（最關鍵）

```
relight the potted plant to match the ambient lighting of the scene,
unify color temperature between subject and background,
consistent global illumination across foreground and background,
```

依據：PixelDojo 「match lighting and color temperature」+ Nano2Image「LIGHTING MATCH」

### 片段 2：插在 D 收尾段開頭（觀念植入句）

```
treat the foreground subject and background as a single coherent photograph
taken under the same light source, not a composite,
```

依據：PhotoWorkout「make it feel like the same photo」+ Futurepedia 工作流

### 片段 3：陰影同步（可疊加在 contact shadow 之後）

```
shadows on the subject and on the surface must follow the same light direction
and the same softness as the scene lighting,
```

依據：NanoBanana.guide「Match color temperature and direction to environment」

### 片段 4：色彩重平衡（D 段尾，靠近 `maintain original atmosphere` 之前）

```
re-balance the white balance, exposure, and contrast on the plant
to match the ambient color of the new background,
preserve the plant's species shape and leaf detail but not its original lighting,
```

依據：BananaThumbnail「Correct white balance / Brighten subject / Sharpen features」+ Skywork.ai「coherent color temperature」

### 負向護欄（決定性開關）

```
do not keep the original lighting on the plant,
do not paste the subject onto the background,
no flat lighting on the subject while the scene has directional light,
```

**理由**：Nano Banana 預設「保留原光影」，必須**明確否定**這個預設行為。這通常是模型願不願意 relight 的決定性開關。

### 片段 5（兩階段用）：第二 pass 專用 prompt

```
This is a composite image. Re-render the entire scene as if photographed under one
light source. Relight the potted plant in the foreground to match the {scene 描述例如
"soft morning window light from camera left"} that illuminates the background. Adjust
the plant's highlights, shadows, color temperature, and contrast so it visually
belongs to this environment. Preserve the plant's shape, species, leaf count and pot
identity exactly. Add a natural contact shadow under the pot. Do not change the
composition or background.
```

依據：PhotoWorkout「chain simple edits」+ PixelDojo「seamless integration」+ Nano2Image「LIGHTING MATCH」整合

---

## 四、工作流建議

### 建議 A（首選，最低成本）：升級單一 prompt

1. 在 `assemble()` 的 D 收尾片段永久植入**片段 1+2+3+4** 核心句
2. 把負向護欄放進 `inlineNeg` 機制
3. 用 `prompts/*.txt` 場景跑測試組，對照融合度

**風險**：P001~P009 / S1~S7 / H1~H2 原本是 byte-exact 驗證的「黃金 prompt」。加 relight 句會破壞 byte-exact，但換來更好的視覺融合。建議用 feature flag 保留兩種輸出能力。

### 建議 B（複雜場景備案）：兩階段工作流

針對「展示台 + 複雜光影」這類最易看出貼圖感的組合：
1. 第一階段用現有 prompt 生成
2. 第二階段把結果重新上傳，跑「片段 5」整圖 relight
3. UI 加「進階：二次 relight」按鈕，輸出第二段 prompt

### 建議 C（極端救援）：綠幕中介法

「素材原光影特別糟」（打光太硬、色溫偏移）的素材：
1. 跑 `replace the background with pure chroma key green (#00FF00), keep the plant exactly the same`
2. 拿綠幕版跑正常組裝 prompt

UI 可提供「綠幕中介模式」開關。

---

## 五、優先嘗試順序

1. **第一步（5 分鐘）**：在任一 PRESET 尾端手動加**片段 1**，跑一張對比原版。改善明顯 → 進 step 2；沒改善或更糟 → 跳 step 4。
2. **第二步**：再疊**片段 4**（white balance / exposure 重平衡）+ **負向護欄**。這通常是 Nano Banana 願不願意 relight 的決定性開關。
3. **第三步**：穩定後把片段整合進 `app.js` 的 D 收尾 fragment，bump LocalStorage version 到 v3。
4. **第四步**：若 1-3 不夠，改用兩階段工作流，第二 pass 用「片段 5」整圖 relight。UI 加按鈕讓使用者一鍵複製第二階段 prompt。
5. **第五步**：綠幕中介法。只在第一階段就明顯失敗時用。
6. **第六步（核選項）**：跳離 Nano Banana，改用 IC-Light（background-conditioned）或 Qwen Image Edit + Relighting LoRA。但需技術成本，且對「12 歲家人也能用」的設計約束不友善。

---

## 六、剩餘風險與不確定點

- **relight 強度 vs 主體 identity 漂移是 trade-off**：社群一致觀察 relight 愈強，主體 identity 漂移風險愈高。建議用「unify color temperature」這種偏色調的詞，比「completely re-light」溫和。
- **無植物專屬實證資料**：搜尋過程中**沒找到專門針對「日式盆栽 / 植物素材 + Nano Banana 2 換背景」的中文社群討論**。所有植物相關 relight 證據都是從通用 product / portrait 案例外推。第一次跑時建議先用一張植物素材小規模驗證。
- **Nano Banana 2 vs Pro 差異**：Pro 有 thinking mode，對 relight 等複雜推理任務更穩。若使用 Banana 2 失敗，建議升級 Pro 試一次再決定是否動 prompt 結構。
  出處：[VidMuse](https://vidmuse.ai/blog/nano-banana-prompts)

---

## 完整來源清單

### 官方文件
- [Google Developers Blog — How to prompt Gemini 2.5 Flash Image Generation](https://developers.googleblog.com/en/how-to-prompt-gemini-2-5-flash-image-generation-for-the-best-results/)

### Prompt 寫法指南
- [Nano2Image — Image-to-Image Workflows (LIGHTING MATCH 範本)](https://nano2image.com/nano-banana/image-to-image)
- [NanoBanana.guide — Edit Images like a Pro](https://nanobanana.guide/how-to-use-nano-banana-to-edit-images-like-a-pro)
- [PixelDojo — Top 6 Gemini Prompts for Stunning Images 2026](https://pixeldojo.ai/industry-news/mastering-ai-photo-editing-top-6-gemini-prompts-for-stunning-images-in-2026)
- [PhotoWorkout — How to Edit Photos With AI Using Google Gemini](https://www.photoworkout.com/gemini-ai-photo-editing/)
- [BananaThumbnail — 5 Gemini Photo Editing Prompts](https://blog.bananathumbnail.com/gemini-photo-editing-prompts/)
- [PPL Studio — Gemini & Nano Banana Prompts for Product Photos](https://ppl.studio/blog/gemini-nano-banana-product-photo-prompts-guide)
- [Skywork.ai — How to Replace Backgrounds in Nano Banana](https://skywork.ai/blog/how-to-replace-background-nano-banana-guide/)
- [Skywork.ai — Lifestyle Composites with Nano Banana](https://skywork.ai/blog/how-to-create-lifestyle-composites-nano-banana-2025-guide/)
- [Futurepedia — Make Realistic Composite Images with Nano Banana](https://newsletter.futurepedia.io/p/make-realistic-composite-images-with-nano-banana-12-30-2025)
- [VidMuse — Nano Banana Prompts Complete Guide 2026](https://vidmuse.ai/blog/nano-banana-prompts)
- [Morphed — Nano Banana Prompts for Product Photography 2026](https://morphed.app/blog/nano-banana-prompts-for-product-photography)
- [StratBoost — Nano Banana 2 Prompt Guide for Product Images](https://www.stratboost.ai/blogs/nano-banana-2-prompt-guide-for-product-images/)

### 實測與評測
- [AItoolGuideHub — Nano Banana AI Review 2025](https://aitoolguidehub.com/nano-banana-ai-review/)
- [Hacker News — Nano Banana Pro architecture discussion](https://news.ycombinator.com/item?id=46957835)
- [AIEase — Flux Kontext vs Nano Banana](https://www.aiease.ai/blog/flux-kontext-vs-nano-banana/)
- [PicLumen — FLUX Kontext vs Nano Banana 對比](https://www.piclumen.com/blog/flux-kontext-vs-nano-banana/)
- [PiAPI — Nano Banana API vs Flux Kontext API](https://piapi.ai/blogs/nano-banana-api-vs-flux-kontext-api-2025)
- [Photoshop Roadmap — Nano Banana vs Flux Kontext Pro Test](https://www.photoshoproadmap.com/photoshop-ai-comparison-nano-banana-vs-flux-kontext-pro-performance-test/)
- [BizzBuzz — Nano Banana Hack: Green Screen Technique](https://www.bizzbuzz.news/technology/nano-banana-hack-how-to-perfectly-blend-subject-and-background-in-photos-1371814)
- [Lilys AI — Nano Banana + Veo 3 workflow](https://lilys.ai/en/notes/nano-banana-20251112/nano-banana-veo-3-ai-video)

### 替代模型
- [GitHub lllyasviel/IC-Light — Background-Conditioned Relighting](https://github.com/lllyasviel/IC-Light)
- [MyAIForce — Qwen Image Edit Relighting in ComfyUI](https://myaiforce.com/qwen-edit-relighting/)
- [Segmind — Qwen Image Edit Plus Relight API](https://www.segmind.com/models/qwen-image-edit-plus-relight)
- [Freepik Docs — Relight tool](https://cn.freepik.com/ai/docs/relight)
- [arxiv — LightLab: Controlling Light Sources in Images with Diffusion Models](https://arxiv.org/html/2505.09608)
- [Nano-banana2.com — Multi-Image Composition Advanced Techniques](https://nano-banana2.com/blog/nano-banana-2-multi-image-composition)
