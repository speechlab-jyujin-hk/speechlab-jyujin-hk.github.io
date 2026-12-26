# 語研 Speech Lab 網站（靜態網站源碼）

語研 Speech Lab｜樂言老師｜@speechlab.jyujin.hk｜2–12 歲
純 HTML/CSS/JS，無需 build，可直接放 GitHub Pages。繁體中文書面語、A+B 粉彩。

> 部署方式：由 Fung 自行上載／部署（Muse 不連接你的 GitHub）。以下係逐步教學，照做即可；卡住邊步，影相／抄低錯誤訊息俾 Muse。

## 結構

```
yuyan-website/
├── index.html                  首頁
├── free/
│   ├── index.html              免費指南總覽
│   ├── expression/index.html   Post 2《輕鬆表達完整指南》landing（關鍵詞「表達」）★ DM 連結用呢條，唔好改路徑
│   └── instructions/index.html Post 3《居家 3 步指令分階練習清單》landing（關鍵詞「指令」）★ DM 連結用呢條，唔好改路徑
├── shop/index.html             教材商店（電子／實體，籌備中）
├── courses/index.html          課程／小組（籌備中，現階段不招募個案）
├── about/index.html            關於樂言老師
├── faq/index.html              常見問題／聯絡（IG DM）／免責
├── 404.html
├── downloads/                  免費指南 PDF（付費教材唔好放呢度，見「擴充位」）
│   ├── 輕鬆表達完整指南.pdf
│   └── 居家3步指令分階練習清單-家長指南.pdf
├── assets/css/style.css        A+B 粉彩樣式
├── assets/js/site-config.js    ★ 集中設定：關鍵詞、教材、landing／下載路徑、商店／課程連結
├── assets/js/main.js           輕量增強（年份、商店／課程按鈕啟用）
├── assets/img/yuyan-icon-logo.jpg
├── data/guides.json            與 site-config.js 同步的資料版（俾將來工具／自動化讀）
├── sitemap.xml / robots.txt    SEO（已填正式網址 https://speechlab-jyujin-hk.github.io/）
└── .nojekyll                   GitHub Pages 直接派靜態檔案
```

## 部署到 GitHub Pages（自己上載，約 10 分鐘）

正式網站：https://speechlab-jyujin-hk.github.io/
GitHub Organization：`speechlab-jyujin-hk`
Repository：`speechlab-jyujin-hk.github.io`

1. 登入你自己嘅 GitHub，入 Organization `speechlab-jyujin-hk` → **New repository**。
   - Repository name 必須填：`speechlab-jyujin-hk.github.io`
   - 選 **Public**（免費 GitHub Pages 需要公開 repo；留意：公開 repo 入面嘅檔案任何人可見，所以付費教材 PDF 絕對唔好放入嚟）。
   - 不要勾選自動加 README／.gitignore（避免同現有檔案衝突）。
2. 入到新 repo → **uploading an existing file**（或 Add file → Upload files）。
   - 將上載包解壓後**入面嘅所有檔案同資料夾**拖入上載區（係入面嘅內容，唔係連外層資料夾一齊拖）。
   - 確認 `index.html` 喺 repo 根目錄，`free/`、`downloads/`、`assets/` 等資料夾齊全。
   - 底部 Commit changes。
3. Repo → **Settings** → 左邊 **Pages**：
   - Source 選 **Deploy from a branch**；Branch 選 `main`、資料夾選 `/ (root)` → Save。
4. 等 1–3 分鐘，Pages 頁面應顯示正式網址：https://speechlab-jyujin-hk.github.io/
5. 用手機逐條開一次，確認正常先出帖派連結：
   - 首頁：https://speechlab-jyujin-hk.github.io/
   - Post 2「表達」DM 連結：https://speechlab-jyujin-hk.github.io/free/expression/
   - Post 3「指令」DM 連結：https://speechlab-jyujin-hk.github.io/free/instructions/
   - 兩份指南下載按鈕。

源碼 canonical／OG／site-config／guides.json／sitemap／robots 已全部填正式網址，唔使再換 placeholder。

### 之後想用自己網域（可選）

買網域後喺 Settings → Pages → Custom domain 填寫，再按 GitHub 指示喺網域商加 DNS 記錄。換網域唔影響 `free/expression/` 等路徑，舊 DM 連結如需保留，記得同時保留舊網址轉址安排。

## 內容更新

### 加一份新免費指南（配合新帖）
1. PDF 定稿（書面語、icon 水印、footer「語研 Speech Lab｜樂言老師 @speechlab.jyujin.hk」），放 `downloads/`。
2. 複製 `free/expression/` 資料夾改名做新 slug（例 `free/storytelling/`），改入面 `index.html`：標題、年齡標籤、關鍵詞、內容清單、三步 CTA、下載按鈕相對路徑（`../../downloads/<檔名>.pdf`）、SEO meta／canonical／og。
3. `free/index.html` 同首頁 `index.html` 各加一張指南卡。
4. `assets/js/site-config.js` 同 `data/guides.json` 各加一項（slug、keyword、title、landingPath、downloadPath）。
5. `sitemap.xml` 加新 landing 網址。
6. 上載改動檔案到 GitHub（Upload files 覆蓋或逐個 Edit），等 Pages 更新後手機實測。
7. DM／ManyChat 連結用新 landing page 完整網址；流程跟 `../ig-comment-dm-website-sop.md`。

### 改現有指南
- 只換 PDF 內容：同檔名覆蓋 `downloads/` 入面嘅 PDF 即可，landing 同 DM 連結唔使改。
- 改文字：直接改對應 `index.html`。**唔好改資料夾名／路徑**，否則已派出去嘅 DM 連結會失效。

### 寫作標準
- 繁體中文書面語；品牌落款次序「語研 Speech Lab｜樂言老師」。
- 唔捏造價格、資歷年期、療效；未推出嘅產品寫「籌備中」。
- 每頁保留免責：內容不能取代個別臨床評估或治療。

## 將來擴充位（賣電子教材／課程／實體教材／班）

現階段商店同課程頁只係「籌備中」佔位，**唔好喺公開 repo 放付費檔案或收款資料**。準備好先按需要接：

| 方向 | 建議接法 | 要改嘅位 |
|---|---|---|
| 電子教材（PDF） | Stripe Payment Link／Shopify／其他數碼產品平台收款＋自動派檔；網站只放產品介紹同購買按鈕 | `site-config.js` 填 `shopUrl`，`shop/index.html` 按鈕自動啟用（main.js 已處理）；或逐件產品加購買連結 |
| 實體教材 | Shopify 等電商平台處理庫存、運費、付款；網站連去商店 | 同上 `shopUrl` |
| 課程／小組 | 課程平台或報名表單＋付款連結；網站放課程資訊、對象、時間（確定先寫） | `site-config.js` 填 `coursesUrl`，`courses/index.html` 按鈕自動啟用 |
| 收集名單 | 之後如用電郵工具，喺 landing page 加訂閱表單（先確認私隱聲明） | 對應 `free/<slug>/index.html` |

原則：收款、派付費檔、學員資料交俾付費平台，GitHub Pages 只做公開介紹同免費指南派發。接任何平台前核對收費、退款同私隱條款。

## 注意

- 免費指南 PDF 放公開網站＝有連結即可下載，屬 lead magnet 取捨；換取嘅係留言＋追蹤，唔係硬性門檻。
- 備份：goal workspace 同 GitHub repo 各存一份，唔好只存一處。
- 網站維護 Space：語研網站維護（slug: yu-yan-wang-zhan-wei-hu）；留言派發 SOP：`../ig-comment-dm-website-sop.md`。
