# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 專案性質

零依賴的單頁 HTML 工具，用來「組裝」AI 圖像生成 prompt，最終用途是替換盆栽商品圖背景（蝦皮電商）。沒有 build step、沒有後端、沒有 package.json — **使用方式就是雙擊 `index.html`**。

## 執行 / 開發

| 動作 | 怎麼做 |
|------|--------|
| 執行 | 直接雙擊 `index.html`（file:// 開啟即可，所有資料都內嵌在 `app.js` 故無 CORS 問題） |
| 改模組或預設 | 編輯 `app.js` 開頭的 `MODULES` / `PRESETS` / `NEGATIVE_PROMPT` 物件 |
| 改版面 | 編輯 `index.html`（5 個 `<section data-module>` 加 output 區）與 `style.css` |
| 驗證 | 開啟瀏覽器，點預設按鈕，貼到記事本，與 `prompts/*.txt` 對應行 byte-exact 比對 |

無測試框架、無 lint 設定，依靠手動比對 `prompts/*.txt`。

## 架構核心：5 模組組裝模型

組裝公式（固定順序，這是逐字復現原檔的關鍵）：

```
{B 場景}, {E 展示台?}, {A 用途}, {C 光影}, {D 質感收尾} [, aspect ratio 1:1 if E]
```

- 5 模組：`purpose` (A) / `scene` (B) / `stand` (E) / `lighting` (C) / `tail` (D)
- 全部單選；`stand` 預設 `E0`「無展示台」，是合法狀態之一（不是 null）
- 其他 4 模組未選時 `assemble()` 回傳空字串

### 智慧替換邏輯（位於 `assemble()` in `app.js`）

當 `stand` ≠ `E0` 時自動執行兩個 regex 替換，這是讓展示台預設能 byte-exact 重現 `prompts/展示台.txt` 的關鍵機制：

1. **陰影替換**：把 lighting fragment 裡的 `visible (?:soft|light|subtle) shadow on the surface` 改成 `visible soft contact shadow on the {stand.shadowTarget} and tabletop`
2. **負向詞內嵌**：把 `stand.inlineNeg` 插進 tail fragment 的 `high detail,` 和 `maintain original atmosphere` 之間
3. 結尾自動附加 `aspect ratio 1:1`

新增展示台時必須同時提供 `fragment` / `shadowTarget` / `inlineNeg` 三個欄位，否則組裝邏輯會壞掉。

## Prompts 的 Single Source of Truth

`prompts/*.txt` 是使用者實測過、生成穩定的「黃金原檔」。檔案分類：

- `封面.txt` / `45度.txt` / `手持.txt` — 用途變體
- `光影(封面).txt` / `光影(手持).txt` — 光影變體
- `展示台.txt` — 7 種展示台（編號 2,3,4,5,7,8,9）

**任何模組變更必須驗證：對應 PRESET 組裝結果與原檔 byte-exact 一致。** 不要修改 `prompts/*.txt`。

當前驗證狀態（見 `.claude/plan/sorted-pondering-naur.md`）：
- 封面預設 P001 / P002 / P003 / P005 / P009：byte-exact ✓
- 展示台預設 S1-S7：byte-exact ✓
- 手持預設 H1 / H2：功能等價（A3 多了 `preserve the realistic relationship between the hand and the bonsai` 強化護欄詞）

## 設計約束

- **目標使用者包含 12 歲家人** — UI 用卡片式（不要下拉）、emoji 突出、中文白話、英文片段藏在 hover title 裡
- **零安裝** — 不要引入 framework、build tool、npm；資料保持內嵌在 `app.js` 而非外部 JSON（雙擊 file:// 時 fetch 會被 CORS 擋）
- **LocalStorage key 版本化**：state shape 變動時 bump `STORAGE_KEY`（目前 `v2`），避免舊資料破壞新邏輯

## 規劃文件

複雜變更的決策脈絡放在 `.claude/plan/`（如 `sorted-pondering-naur.md`），包含模組設計依據與已決定的取捨。對既有設計疑惑時先讀這裡。
