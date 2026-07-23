# 阮梓睿｜個人作品集網站

VS Code 編輯器風格的個人作品集——把「開發者怎麼寫自己的資料」變成整個網站的敘事：
檔案總管是導覽列、自我介紹是一份開著的 `about.json`、其餘內容以「預覽面板」呈現。

> 純 HTML＋SCSS＋原生 JavaScript，零框架、零執行期依賴。

## 專案結構

```
Project/
├── index.html          # 主頁（編輯器視窗殼）
├── works/              # 作品 Case Study 頁（每個作品一頁）
│   └── work-01.html
├── notes/              # 學習筆記列表頁
│   └── index.html
├── css/
│   └── styles.css      # ← 編譯產物，勿手改（改 scss/ 再編譯）
├── scss/               # SCSS 源碼
│   ├── main.scss       # 入口（@use 各 partial）
│   ├── _variables.scss # 色彩／字型／間距 tokens
│   ├── _base.scss      # 全站基礎與通用元件
│   ├── _vscode.scss    # 編輯器殼（titlebar/explorer/tabs/statusbar…）
│   ├── _layout.scss    # 子頁版型
│   └── _components.scss# 卡片、時間軸、pill、表單等
├── js/
│   ├── main.js         # Scrollspy 四處同步、手機抽屜、檔案總管開關
│   ├── features.js     # 命令面板、終端機、Zen Mode、亮暗主題
│   ├── extras.js       # 打字動畫、通知、Ln/Col、彩蛋
│   ├── resume.js       # 履歷區塊樹狀導覽（tab/panel 切換、鍵盤操作）
│   ├── works-data.js   # 作品集資料（新增作品改這裡，不用碰 index.html）
│   ├── works.js        # 作品卡片渲染 + 類型／技術雙維度篩選
│   └── skills.js       # 技能區塊點擊展開/收合詳情
└── assets/
    ├── img/            # 照片、作品封面圖
    └── files/          # 履歷 PDF
```

## 功能

- **編輯器殼**：標題列、活動列、檔案總管（含中文路標）、分頁、麵包屑、狀態列
- **Scrollspy**：捲動時檔案總管／分頁／狀態列／麵包屑四處同步目前區塊
- **命令面板**（`Ctrl+P`）：模糊過濾跳轉區塊與動作指令
- **整合終端機**（`` Ctrl+` ``）：`help`／`whoami`／`open <區塊>` 等指令
- **Zen Mode**：隱藏所有介面純閱讀（Esc 離開）
- **亮暗主題**：⚙ 一鍵切換 Dark+ ↔ Light+，記住偏好
- **打字機動畫**：進站時 `about.json` 逐行打出（尊重 reduced-motion）
- **履歷樹狀導覽**：`#resume` 左側可點選分類（教育背景／實習工讀／專案經歷／校園經歷精簡版／證照獎項／下載 PDF），右側顯示可讀內容，支援方向鍵操作
- **作品集資料驅動 + 篩選**：`#works` 卡片由 `js/works-data.js` 動態產生，可依「作品類型」（5 分類）與「技術標籤」（自動彙整、隨資料增減）複選篩選，維度間 AND、同維度內 OR
- **技能展開詳情**：`#skills` 點一下技能 pill 展開來源／年資頻率／相關作品，再點一次收合
- **學習紀錄時間軸**：`#notes` 以 Git log 風格呈現（時間軸線＋假 commit hash 裝飾），日期與標題維持可讀
- **RWD**：≤900px 檔案總管收成抽屜、內容單欄；`#resume` 另在 ≤640px 收合為橫向捲動分類列

## 開發

樣式改 `scss/`，兩種編譯方式擇一：

- **VS Code**：裝 Live Sass Compiler 後按 Watch Sass，存檔自動輸出到 `css/`（設定在 `.vscode/settings.json`）
- **指令**：`npx sass scss/main.scss css/styles.css --no-source-map`

本機預覽：`npx http-server . -p 8080`，開 `http://localhost:8080/`。

### 新增一個作品

編輯 `js/works-data.js` 的 `window.WORKS_DATA` 陣列，加一個物件即可（欄位說明見檔案內註解），
不需要修改 `index.html` 的 HTML 結構——首頁卡片與篩選 chip 都是由 `js/works.js` 在執行期動態產生。

### 新增一篇學習筆記

全文頁檔名用日期前綴：`notes/YYYY-MM-slug.html`（例如 `notes/2026-07-portfolio-journey.html`）。
首頁 `#notes` 與 `notes/index.html` 兩處清單目前都用 HTML 註解標記了每則筆記預定的檔名，
寫好全文頁後記得同步把對應的 `<a href>` 從 `notes/index.html`／`#` 換成真正的檔案路徑。

## 待辦

- [ ] 補真實大頭照（`assets/img/`，替換 index.html 與圖片檢視器的佔位）
- [ ] 補作品二、三的真實內容（`js/works-data.js` 對應物件的 `status` 改成 `"done"`，補上 `href`／`techTags`）
- [ ] 補作品封面圖（`assets/img/works/`，補齊後把對應物件的 `cover` 欄位從 `null` 改成圖片路徑）
- [ ] 履歷 PDF（`assets/files/`，接上「下載完整履歷」按鈕）
- [ ] GitHub／Instagram 個人頁連結（活動列圖示的 `href="#"`）
- [ ] 補齊頁面中所有【待填】內容
- [ ] 部署 GitHub Pages 後補 `og:image` 絕對網址
