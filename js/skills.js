// 技能區塊：點擊 pill 展開/收合詳情（來源／年資頻率／相關作品）
(function () {
  document.querySelectorAll("[data-skill-group]").forEach((list) => {
    const group = list.closest(".skills-group");
    const detail = group && group.querySelector(".skills-detail");
    if (!detail) return;

    list.addEventListener("click", (e) => {
      const btn = e.target.closest(".skill-pill");
      if (!btn) return;

      const wasOpen = btn.getAttribute("aria-expanded") === "true";
      list.querySelectorAll('.skill-pill[aria-expanded="true"]').forEach((b) => b.setAttribute("aria-expanded", "false"));

      if (wasOpen) {
        detail.hidden = true;
        return;
      }

      btn.setAttribute("aria-expanded", "true");
      detail.innerHTML =
        '<div class="skills-detail__title">' + btn.textContent.trim() + "</div>" +
        '<div class="skills-detail__row"><span class="skills-detail__label">來源</span><span class="skills-detail__value">' + btn.dataset.source + "</span></div>" +
        '<div class="skills-detail__row"><span class="skills-detail__label">年資／頻率</span><span class="skills-detail__value">' + btn.dataset.duration + "</span></div>" +
        '<div class="skills-detail__row"><span class="skills-detail__label">相關作品</span><span class="skills-detail__value">' + btn.dataset.work + "</span></div>";
      detail.hidden = false;
    });
  });
})();
