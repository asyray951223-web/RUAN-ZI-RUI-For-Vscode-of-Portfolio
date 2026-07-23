// resume.md 內部的樹狀導覽（tab/panel 切換），命名空間與外層 .explorer scrollspy 完全獨立
(function () {
  const root = document.querySelector("[data-resume]");
  if (!root) return;

  const tree = root.querySelector(".resume-browser__tree");
  const tabs = Array.from(root.querySelectorAll("[data-resume-tab]"));
  const panels = Array.from(root.querySelectorAll("[data-resume-panel]"));
  if (!tree || !tabs.length || !panels.length) return;

  function activate(id, opts) {
    const focus = !!(opts && opts.focus);
    tabs.forEach((tab) => {
      const isMatch = tab.dataset.resumeTab === id;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
      tab.tabIndex = isMatch ? 0 : -1;
      if (isMatch && focus) tab.focus();
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.resumePanel !== id;
    });
  }

  tree.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-resume-tab]");
    if (tab) activate(tab.dataset.resumeTab);
  });

  // PDF 還沒補檔案前，下載按鈕的 href="#" 會觸發站內 scrollspy 誤判成切到別的區塊；
  // 之後補上真的檔案（href 換成 assets/files/...）就會自動不再符合這個條件
  const downloadLink = root.querySelector('[data-resume-panel="download"] a[href="#"]');
  if (downloadLink) {
    downloadLink.addEventListener("click", (e) => e.preventDefault());
  }

  // 方向鍵／Home／End 在樹狀項目間移動並即時切換內容，符合 VS Code 樹狀檢視的操作直覺
  tree.addEventListener("keydown", (e) => {
    const current = tabs.findIndex((t) => t.classList.contains("is-active"));
    let next = null;
    if (e.key === "ArrowDown") next = (current + 1) % tabs.length;
    else if (e.key === "ArrowUp") next = (current - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next !== null) {
      e.preventDefault();
      activate(tabs[next].dataset.resumeTab, { focus: true });
    }
  });
})();
