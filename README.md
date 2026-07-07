# 婚禮開場影片

Hellen & Henry 婚禮開場提醒影片。這個專案是一個純前端、可直接在瀏覽器播放的 16:9 動態影片頁面，包含 Logo 開場、主標題、交往時間軌跡，以及婚禮現場提醒事項。

## 專案內容

主要播放頁面在 `celestial-wedding/index.html`，不需要安裝套件或啟動伺服器。

```text
.
├── LOGO.jpg                         # 開場與右下角 Logo
├── 參考影片1.mp4                    # 參考影片素材
├── 婚禮 / 入座 / 靜音等提醒圖示       # 提醒頁使用的圖片素材
├── font/                            # 本地字型
└── celestial-wedding/
    ├── index.html                   # 正式播放頁
    ├── main.js                      # 分鏡內容、播放順序、鍵盤控制、動畫邏輯
    ├── style.css                    # 視覺樣式、字型、排版與動畫
    ├── storyboard-grid.html         # 分鏡總覽頁
    └── preview-effects.html         # 文字特效預覽頁
```

## 快速預覽

1. 用 Chrome 或 Edge 開啟 `celestial-wedding/index.html`。
2. 建議使用 16:9 螢幕或瀏覽器視窗，例如 1920 x 1080。
3. 按 `F` 或雙擊畫面進入全螢幕。
4. 播放時滑鼠閒置後會自動隱藏游標。

也可以開啟這兩個輔助頁面：

- `celestial-wedding/storyboard-grid.html`：查看所有分鏡的靜態縮圖。
- `celestial-wedding/preview-effects.html`：查看文字進場效果範例。

## 播放控制

| 操作 | 功能 |
| --- | --- |
| `Space` | 暫停 / 繼續播放 |
| `←` | 回到上一個分鏡 |
| `→` | 前往下一個分鏡 |
| `F` | 切換全螢幕 |
| 雙擊畫面 | 切換全螢幕 |

## 分鏡節奏

目前正式播放頁共有 18 個段落，總長約 69.5 秒。

- 開場 Logo：4.0 秒
- 主標題：5.5 秒
- 交往時間軌跡與英文短句：每段 4.0 秒
- 婚禮提醒事項：每段 3.5 秒

時間設定在 `celestial-wedding/main.js` 的 `goToMessage(index)` 裡調整。

## 修改內容

### 修改文字與分鏡順序

主要內容都在 `celestial-wedding/main.js` 的 `messagesData` 陣列中。

- 新增分鏡：在 `messagesData` 新增一筆資料。
- 修改標題、副標題：修改該筆資料的 `text` 或 `html`。
- 修改圖片：修改該筆資料的 `img` 路徑。
- 修改播放時間：調整 `goToMessage(index)` 裡的 `displayTime`。

### 修改樣式

視覺效果集中在 `celestial-wedding/style.css`。

常改的位置：

- 字型：檔案上方的 `@font-face`
- 主標題大小：`.message strong`
- 副標大小：`.message .subtitle`
- Logo：`#logo`
- 分鏡進場動畫：`@keyframes cinematicIn`、`customMessageIn`
- 軌跡動畫：`.distance-layout`、`.distance-graphic`、`.earth-dot`

### 更換圖片素材

圖片大多放在專案根目錄，並由 `main.js` 使用相對路徑引用，例如：

```js
img: "../婚禮2.jpg"
```

如果圖片檔名不變，只要替換根目錄中的圖片即可。如果檔名有改，記得同步更新 `main.js` 與 `storyboard-grid.html`。

## 輸出影片建議

這個專案本身是網頁播放版。要輸出成影片時，建議使用螢幕錄影或 OBS：

1. 將瀏覽器設為 16:9，全螢幕播放 `index.html`。
2. OBS 畫布設定為 1920 x 1080。
3. 幀率使用 30 或 60 fps。
4. 從第一個分鏡開始錄製，完整播放約 70 秒後停止。

## 注意事項

- 檔案請保持 UTF-8 編碼，避免中文文字或檔名顯示錯誤。
- `index.html`、`main.js`、`style.css` 使用查詢字串做快取刷新，例如 `style.css?v=18years_trial`。修改 CSS 或 JS 後，如果瀏覽器沒有更新，可以調整版本字串或強制重新整理。
- 字型與圖片都用相對路徑引用，搬移檔案時要一起保留資料夾結構。
- 正式播放前建議先看一次 `storyboard-grid.html`，確認分鏡文字與圖片都正確。
