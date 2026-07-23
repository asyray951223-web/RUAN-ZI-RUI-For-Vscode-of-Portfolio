// 作品集卡片渲染 + 篩選（依賴 window.WORKS_DATA／window.WORK_CATEGORIES／window.WORK_TECH_TAGS，見 works-data.js）
(function () {
  const DATA = window.WORKS_DATA || [];
  const CATEGORIES = window.WORK_CATEGORIES || [];
  // 技術標籤是固定詞彙表（不是從作品資料動態彙整），涵蓋科技業常見技術，
  // 即使目前作品都還沒用到某個標籤也照樣列出來，比照 WORK_CATEGORIES 的做法
  const TECH_TAGS = window.WORK_TECH_TAGS || [];
  const grid = document.querySelector("[data-works-grid]");
  const filterRoot = document.querySelector("[data-work-filter]");
  const catGroup = document.querySelector("[data-work-filter-category]");
  const techGroup = document.querySelector("[data-work-filter-tech]");
  const statusEl = document.querySelector("[data-work-status]");
  const resetBtn = document.querySelector("[data-work-reset]");
  if (!grid || !filterRoot || !DATA.length) return;

  const state = { category: new Set(), tech: new Set() };

  function buildChip(type, value) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-chip";
    btn.dataset.filterType = type;
    btn.dataset.filterValue = value;
    btn.setAttribute("aria-pressed", "false");
    btn.textContent = value;
    return btn;
  }

  CATEGORIES.forEach((c) => catGroup.appendChild(buildChip("category", c)));
  TECH_TAGS.forEach((t) => techGroup.appendChild(buildChip("tech", t)));

  function matches(work) {
    const catOk = state.category.size === 0 || state.category.has(work.category);
    const techOk =
      state.tech.size === 0 || (work.techTags || []).some((t) => state.tech.has(t));
    return catOk && techOk; // 維度間 AND，維度內用 Set 天然達成 OR
  }

  function buildCard(work) {
    const li = document.createElement("li");
    const placeholder = work.status === "placeholder";
    // 沒有真連結（href 為 null）一律不渲染成 <a>，避免重蹈 resume.js 修過的
    // href="#" 誤觸全站 scrollspy 跳轉的坑
    const el = document.createElement(work.href ? "a" : "div");
    el.className = "work-card" + (placeholder ? " work-card--placeholder" : "");
    if (work.href) el.href = work.href;

    const tabstrip = document.createElement("div");
    tabstrip.className = "work-card__tabstrip";
    const dot = document.createElement("span");
    dot.className = "work-card__tabstrip-dot";
    dot.setAttribute("aria-hidden", "true");
    tabstrip.append(dot, document.createTextNode(work.id + ".json"));

    const cover = document.createElement("div");
    cover.className = "work-card__cover";
    if (work.cover) {
      const img = document.createElement("img");
      img.className = "work-card__cover-img";
      img.src = work.cover;
      img.alt = "";
      img.loading = "lazy";
      const fallback = document.createElement("span");
      fallback.className = "work-card__cover-fallback";
      fallback.textContent = "封面圖（待補）";
      cover.append(img, fallback);
    } else {
      cover.textContent = placeholder ? "尚未完成" : "封面圖（待補）";
    }

    const body = document.createElement("div");
    body.className = "work-card__body";

    const title = document.createElement("h3");
    title.className = "work-card__title";
    title.textContent = work.title;

    const desc = document.createElement("p");
    desc.className = "work-card__desc";
    desc.textContent = work.desc;

    const tagList = document.createElement("ul");
    tagList.className = "tag-list";
    (work.techTags || []).forEach((t) => {
      const tag = document.createElement("li");
      tag.className = "tag";
      tag.textContent = t;
      tagList.appendChild(tag);
    });

    const role = document.createElement("p");
    role.className = "work-card__role";
    role.textContent = work.category + "｜" + work.role;

    body.append(title, desc, tagList, role);
    el.append(tabstrip, cover, body);
    li.appendChild(el);
    return li;
  }

  // 複用 extras.js 對 about 大頭照的失敗回退判斷式，但獨立實作——
  // works.js 動態插入的 <img> 出現在 extras.js 執行「之後」，
  // extras.js 當下的 querySelectorAll 掃描不到這批還沒存在的節點。
  function wireCoverFallback(container) {
    container.querySelectorAll(".work-card__cover-img").forEach((img) => {
      const markEmpty = () => img.closest(".work-card__cover")?.classList.add("is-empty");
      if (img.complete && img.naturalWidth === 0) markEmpty();
      else img.addEventListener("error", markEmpty, { once: true });
    });
  }

  function render() {
    const visible = DATA.filter(matches);
    grid.innerHTML = "";
    visible.forEach((w) => grid.appendChild(buildCard(w)));
    wireCoverFallback(grid);

    statusEl.textContent = visible.length
      ? "顯示 " + visible.length + " / " + DATA.length + " 件作品"
      : "沒有符合篩選條件的作品，試試清除篩選。";

    const anyActive = state.category.size || state.tech.size;
    resetBtn.hidden = !anyActive;
  }

  filterRoot.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (chip) {
      const { filterType, filterValue } = chip.dataset;
      const set = state[filterType];
      const pressed = chip.getAttribute("aria-pressed") === "true";
      pressed ? set.delete(filterValue) : set.add(filterValue);
      chip.setAttribute("aria-pressed", String(!pressed));
      render();
      return;
    }
    if (e.target.closest("[data-work-reset]")) {
      state.category.clear();
      state.tech.clear();
      filterRoot
        .querySelectorAll('.filter-chip[aria-pressed="true"]')
        .forEach((c) => c.setAttribute("aria-pressed", "false"));
      render();
    }
  });

  render();
})();
