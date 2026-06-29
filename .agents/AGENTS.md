# Celestial Wedding 專案規則與指南

本指南定義了本「星際旅程」婚禮開場影片網頁專案的設計美學、動畫邏輯、排版規範與開發注意事項，任何後續接手的 AI 協作代理人（Agents）皆必須嚴格遵守以下規則。

## 1. 離線播放規範 (Critical)
* **100% 離線運作**：所有字體（Cormorant Infant、Noto Serif TC 等）、圖片（LOGO、提示圖標）與腳本必須儲存在本地專案目錄中，禁止使用任何外部 CDN 連結。確保在會場完全無網路的環境下，雙擊 `index.html` 即可完美播放。

## 2. 文字與排版規範
* **禁止使用句號**：專案中所有的主標題、副標題、結尾 captions 皆**不可包含結尾句點（`.`）**。
* **開場首頁 (Pre-intro BD Monogram)**：
  - 必須使用實體標誌圖檔 `../LOGO.jpg` 並套用 `filter: invert(1); mix-blend-mode: screen; opacity: 0.9` 濾鏡。
  - 左右兩側英文短句（`Bonded in Devotion` 與 `Here and Henceforth`）與中央的 LOGO 必須透過 Flexbox 對齊，維持完美的水平與垂直置中及對稱。
* **字型使用**：
  - 英文主標題與一般英文字體使用 `Cormorant Infant` 標準字重（`CormorantInfant-Regular.ttf`），而非 Light 版本，以確保在投影幕上的字體清晰度與質感。

## 3. 動態與動畫邏輯
* **取消主標題縮放**：所有主標題動畫**禁止包含縮放（Scale）效果**，必須維持字體大小靜態，僅保留打字機或淡入模糊效果。
* **瞬間換頁（Cut to Black）**：切換頁面時，前一頁的字幕與畫面必須**瞬間消失（直接移除 `.active`）**，接續純黑畫面，禁止使用任何慢速淡出（Fade-out）轉場。
* **羽化漸進顯影 (Overlapping Bloom)**：
  - 針對時間頁面（18 years 等短句），為避免逐字打字造成視覺卡頓，必須使用覆蓋重疊的漸進羽化動畫（`.message.active .distance-layout .tw-char`），使字母如水彩般平滑暈染浮現（包含 `filter: blur(10px) -> blur(0)` 與 `opacity: 0 -> 1`）。
* **軌跡光暈與時間同步**：
  - 星球光暈軌跡與文字打字動畫必須**起始與結束時間完全一致**。
  - 光暈（地球）在出發前（前 0.2s 延遲期間）必須維持 `opacity: 0` 隱形，在打字開始時瞬間點亮（`scale(0) -> scale(1)`），滑行至最右端後原地收縮消失（`scale(1) -> scale(0)`）。
  - 軌跡寬度固定為畫面的 4/5（`80vw`），光暈移動距離固定為 `75.9vw`，確保軌跡終點圓點（`dots-container` 的最後一個子元素）在視覺上不被任何月球物件重疊或遮擋（光暈 `z-index` 設為最高 `10`）。

## 4. 播放節奏與時長
* 開場 BD 頁面：`4000ms`
* 介紹頁面 (BONDED IN DEVOTION)：`4500ms`
* 星球軌跡頁面（共 5 頁，MORE THAN HALF...、18 years、72 seasons...）：`4000ms` (配合 2.8s 動畫與 1.2s 靜止閱讀時間)
* 其餘後續提示頁面（中文主標題與英文短句）：`2500ms` 快速流暢節奏。
