/* 語研 Speech Lab — 網站集中設定
   之後加新帖／新指南：喺 guides 加一項，並同步更新 data/guides.json 同對應 HTML 頁。
   DM 連結永遠用 landingPath（穩定路徑），唔好直接派 PDF 連結。 */
window.YUYAN_SITE = {
  brand: "語研 Speech Lab｜樂言老師",
  instagramHandle: "@speechlab.jyujin.hk",
  instagramUrl: "https://www.instagram.com/speechlab.jyujin.hk/",
  /* 部署後改成正式網址，例：https://<github-username>.github.io/<repo>/ */
  siteUrl: "https://speechlab-jyujin-hk.github.io/",
  /* 下載 pop-up 年齡收集（Google Sheet + Apps Script 後台）：
     填入 Apps Script Web App 的 /exec URL 後，家長按下載會先彈出年齡問題，
     答案 POST 到 Apps Script 寫入 Google Sheet；留空時直接開啟指南（fail-safe）。
     例：https://script.google.com/macros/s/XXXX/exec */
  ageCollectorUrl: "https://script.google.com/macros/s/AKfycbyDdvY-Q76343B1uVadbpiaQPbhZjEXVoXmGQMGxFek6xL2FEJjKG-2FHL_Cm0KICoo/exec",
  guides: [
    {
      slug: "expression",
      post: "Post 2",
      keyword: "表達",
      title: "輕鬆表達完整指南",
      audience: "家長",
      ages: "2–4 歲",
      topic: "詞彙・日常場景表達",
      landingPath: "free/expression/",
      downloadUrl: "https://drive.google.com/file/d/1eClvCTS7gXYxQuQH1Pr3QTlP1dcpKKWu/view?usp=sharing",
      contents: ["三個場景任務卡（逛超市／乘車／家居）", "示範句＋升級句", "家長避雷對照表", "7 日打卡表"]
    },
    {
      slug: "instructions",
      post: "Post 3",
      keyword: "指令",
      title: "居家 3 步指令分階練習清單",
      audience: "家長",
      ages: "3–5 歲",
      topic: "理解・多步指令",
      landingPath: "free/instructions/",
      downloadUrl: "https://drive.google.com/file/d/1FC69rjmtvISw3PHwKkTL2afVgKB4VjA7/view?usp=sharing",
      contents: ["居家練習 3 步（取得專注／慢講加手勢／複述加讚賞）", "Level 1 兩步指令", "Level 2 三步指令加順序詞", "Level 3 時間／空間詞", "家長常見問題"]
    }
  ],
  /* 將來擴充位：有付費產品先填，唔好預先填價格。
     shopUrl: Stripe Payment Link / Shopify / 其他商店連結
     coursesUrl: 課程平台連結 */
  shopUrl: "",
  coursesUrl: ""
};
