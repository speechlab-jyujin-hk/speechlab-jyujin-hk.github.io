/* 語研 Speech Lab — 輕量增強（無 JS 時頁面內容仍然完整） */
(function () {
  var cfg = window.YUYAN_SITE || {};
  function track(eventName, params) {
    if (typeof window.gtag === "function") window.gtag("event", eventName, params || {});
  }
  document.querySelectorAll('a[href*="instagram.com/speechlab.jyujin.hk"]').forEach(function (link) {
    link.addEventListener("click", function () { track("click_instagram", { link_url: link.href }); });
  });
  var guideLink = document.querySelector("[data-age-download]");
  if (guideLink) track("view_guide", { guide_title: guideLink.getAttribute("data-guide-title") || document.title });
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

  // 下載 pop-up 年齡收集：家長按下載先彈出問題，答案 POST 去 Apps Script 寫入 Google Sheet。
  var ageCollectorUrl = String(cfg.ageCollectorUrl || "").trim();
  var AGE_OPTIONS = ["2–3 歲", "3–4 歲", "4–5 歲", "5–6 歲", "6–9 歲", "9–12 歲", "其他"];
  var modal = null, lastTrigger = null, pendingLink = null, submitting = false;

  // 去重：同一瀏覽器同一份教材只計第一次，避免家長重覆下載拉偏年齡統計。
  // 已計過就跳過 pop-up 直接開啟；唔同教材各計一次。localStorage 用唔到就照舊彈 pop-up 收集。
  function countedKey(link) {
    return "yuyan-age-counted:" + (link.getAttribute("data-guide-title") || document.title);
  }
  function readCounted(link) {
    try {
      var raw = window.localStorage.getItem(countedKey(link));
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function markCounted(link, age) {
    try {
      window.localStorage.setItem(countedKey(link),
        JSON.stringify({ age: age, ts: new Date().toISOString() }));
    } catch (e) { /* 儲存被封鎖：下次照舊收集，唔影響開啟指南 */ }
  }

  function buildModal() {
    modal = document.createElement("div");
    modal.className = "age-modal-overlay";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="age-modal" role="dialog" aria-modal="true" aria-labelledby="age-modal-title">' +
      '<button type="button" class="age-modal-close" data-age-close aria-label="關閉">×</button>' +
      '<h3 id="age-modal-title">孩子現在幾歲？</h3>' +
      '<p class="age-help">選擇後即可開啟指南，也幫助我們了解家長的需要。</p>' +
      '<div class="age-options">' +
      AGE_OPTIONS.map(function (age) {
        return '<button type="button" data-age="' + age + '">' + age + '</button>';
      }).join("") +
      '</div>' +
      '<p class="age-status" data-age-status aria-live="polite"></p>' +
      '<button type="button" class="btn ghost age-modal-cancel" data-age-close>取消</button>' +
      '</div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeModal();
    });
    modal.querySelectorAll("[data-age-close]").forEach(function (btn) {
      btn.addEventListener("click", closeModal);
    });
    modal.querySelectorAll("[data-age]").forEach(function (btn) {
      btn.addEventListener("click", function () { chooseAge(btn.getAttribute("data-age")); });
    });
    modal.addEventListener("keydown", function (event) {
      if (event.key === "Escape") { event.preventDefault(); closeModal(); return; }
      if (event.key !== "Tab") return;
      var focusable = Array.prototype.slice.call(
        modal.querySelectorAll("button:not([disabled])"));
      if (!focusable.length) return;
      var first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    });
  }

  function openModal(link) {
    if (!modal) buildModal();
    pendingLink = link;
    lastTrigger = link;
    submitting = false;
    modal.querySelector("[data-age-status]").textContent = "";
    modal.querySelectorAll("[data-age]").forEach(function (b) { b.disabled = false; });
    modal.hidden = false;
    document.body.classList.add("age-modal-open");
    var first = modal.querySelector("[data-age]");
    if (first) first.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("age-modal-open");
    pendingLink = null;
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  }

  function openTarget(link, preOpened) {
    var href = link.href;
    if (link.target === "_blank") {
      if (preOpened && !preOpened.closed) { preOpened.location.href = href; return; }
      window.open(href, "_blank", "noopener");
    } else {
      var a = document.createElement("a");
      a.href = href;
      if (link.hasAttribute("download")) a.setAttribute("download", link.getAttribute("download") || "");
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }

  function chooseAge(age) {
    if (submitting || !pendingLink) return;
    submitting = true;
    var link = pendingLink;
    var status = modal.querySelector("[data-age-status]");
    status.textContent = "正在記錄，請稍等……";
    modal.querySelectorAll("[data-age]").forEach(function (b) { b.disabled = true; });
    // 同步預開新分頁，避免 async 之後被瀏覽器擋 pop-up
    var preOpened = null;
    if (link.target === "_blank") {
      try { preOpened = window.open("about:blank", "_blank"); } catch (e) { preOpened = null; }
    }
    var payload = {
      age: age,
      guide: link.getAttribute("data-guide-title") || document.title,
      page: location.href,
      ts: new Date().toISOString()
    };
    track("submit_child_age", { guide_title: payload.guide, child_age: age });
    markCounted(link, age);
    var done = function () {
      track(link.href.indexOf("drive.google.com") !== -1 ? "open_drive" : "download_guide", { guide_title: payload.guide, child_age: age });
      closeModal();
      openTarget(link, preOpened);
    };
    var request;
    try {
      request = fetch(ageCollectorUrl, {
        method: "POST",
        mode: "no-cors",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: JSON.stringify(payload)
      });
    } catch (e) { request = Promise.reject(e); }
    // 最多等 3 秒；成功、失敗或逾時都照開啟指南，唔鎖死家長
    Promise.race([
      request,
      new Promise(function (resolve) { setTimeout(resolve, 3000); })
    ]).then(done, done);
  }

  document.querySelectorAll("[data-age-download]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      track("click_download", { guide_title: link.getAttribute("data-guide-title") || document.title, link_url: link.href });
      if (!/^https:\/\//.test(ageCollectorUrl)) {
        console.warn("[語研] ageCollectorUrl 未設定，下載前年齡收集未啟用。");
        return; // fail-safe：直接開啟原本目標
      }
      var counted = readCounted(link);
      if (counted) {
        // 已計過：唔彈 pop-up、唔再寫入 Sheet，直接開啟；GA4 開啟事件照計
        track(link.href.indexOf("drive.google.com") !== -1 ? "open_drive" : "download_guide",
          { guide_title: link.getAttribute("data-guide-title") || document.title, child_age: counted.age || "" });
        return;
      }
      event.preventDefault();
      openModal(link);
    });
  });
})();
