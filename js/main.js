// 主頁編輯器殼的互動：
// 1) Scrollspy——捲動時同步「檔案總管、分頁列、狀態列、麵包屑」四處的目前檔案
// 2) 手機版檔案總管抽屜開合
(function () {
  const sections = document.querySelectorAll("main .section[id]");
  const spyLinks = document.querySelectorAll("[data-spy]");
  const statusFile = document.getElementById("status-file");
  const crumbFile = document.getElementById("crumb-file");
  const content = document.getElementById("content");
  if (!sections.length || !spyLinks.length) return;

  // #id → 對應的檔名與所有連結（檔案總管＋分頁各一個）
  const filesFor = {};
  spyLinks.forEach((link) => {
    const id = link.getAttribute("href").slice(1);
    (filesFor[id] = filesFor[id] || { links: [] }).links.push(link);
    filesFor[id].name = link.dataset.file;
  });

  let currentId = null;

  function setActive(id) {
    const entry = filesFor[id];
    if (!entry) return;
    currentId = id;
    spyLinks.forEach((link) => link.classList.remove("is-active"));
    entry.links.forEach((link) => link.classList.add("is-active"));
    if (statusFile) statusFile.textContent = entry.name;
    if (crumbFile) crumbFile.textContent = entry.name;
  }

  // 網址 hash 只在「捲動停止後」才同步——
  // 平滑捲動途中呼叫 replaceState 會讓瀏覽器中止錨點捲動動畫
  function syncHash() {
    if (currentId) history.replaceState(null, "", "#" + currentId);
  }

  if (content) {
    let hashTimer;
    content.addEventListener(
      "scroll",
      () => {
        clearTimeout(hashTimer);
        hashTimer = setTimeout(syncHash, 150);
      },
      { passive: true }
    );
  }

  // rootMargin 把觀察範圍縮成 viewport 中線附近的細帶：
  // 哪個區塊壓到中線，哪個就是「目前檔案」
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));

  // ===== 手機版：檔案總管抽屜 =====
  const toggle = document.getElementById("drawer-toggle");
  const overlay = document.getElementById("drawer-overlay");
  const explorer = document.getElementById("explorer");

  function setDrawer(open) {
    document.body.classList.toggle("drawer-open", open);
    if (toggle) toggle.setAttribute("aria-expanded", String(open));
  }

  if (toggle) {
    toggle.addEventListener("click", () => {
      setDrawer(!document.body.classList.contains("drawer-open"));
    });
  }
  if (overlay) {
    overlay.addEventListener("click", () => setDrawer(false));
  }
  if (explorer) {
    // 點檔案後自動收抽屜（桌面版沒有抽屜，收合無感）
    explorer.addEventListener("click", (event) => {
      if (event.target.closest("a")) setDrawer(false);
    });
  }

  // ===== 活動列「檔案總管」開關（仿 VS Code）=====
  const explorerToggle = document.getElementById("explorer-toggle");
  const mobileQuery = window.matchMedia("(max-width: 900px)");

  if (explorerToggle) {
    explorerToggle.addEventListener("click", () => {
      if (mobileQuery.matches) {
        // 手機：等同 ☰，開合抽屜
        setDrawer(!document.body.classList.contains("drawer-open"));
      } else {
        // 桌面：收合／展開左側檔案總管
        const collapsed = document.body.classList.toggle("explorer-collapsed");
        explorerToggle.setAttribute("aria-expanded", String(!collapsed));
      }
    });
  }
})();
