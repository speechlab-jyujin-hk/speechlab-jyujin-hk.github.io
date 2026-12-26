/* 語研 Speech Lab — 輕量增強（無 JS 時頁面內容仍然完整） */
(function () {
  var cfg = window.YUYAN_SITE || {};
  // 年份
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
  // 將來接商店／課程平台：config 填咗連結，先啟用對應按鈕
  document.querySelectorAll("[data-shop-link]").forEach(function (el) {
    if (cfg.shopUrl) { el.href = cfg.shopUrl; el.classList.remove("disabled"); el.textContent = "前往教材商店"; }
  });
  document.querySelectorAll("[data-courses-link]").forEach(function (el) {
    if (cfg.coursesUrl) { el.href = cfg.coursesUrl; el.classList.remove("disabled"); el.textContent = "查看課程／小組"; }
  });
})();
