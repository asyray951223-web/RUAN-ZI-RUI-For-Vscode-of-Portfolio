// 氛圍與彩蛋：打字機動畫、歡迎通知、狀態列 Ln/Col、分頁 ×、photo.jpg 檢視器、側欄拖寬
(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ===== about.json 打字機動畫＋閃爍游標（每個分頁 session 只播一次）=====
  // 用 [data-typewriter] 屬性選擇器而非視覺 class，讓容器換皮時這段邏輯不用跟著改
  const editor = document.querySelector("[data-typewriter]");
  const lines = editor ? Array.from(editor.querySelectorAll(".line")) : [];

  if (editor && lines.length) {
    const last = lines[lines.length - 1];
    let played = false;
    try {
      played = !!sessionStorage.getItem("typedOnce");
    } catch (e) { /* 無 sessionStorage 時每次都播 */ }

    if (reduced || played) {
      last.classList.add("line--caret");
    } else {
      editor.classList.add("is-typing");
      let i = 0;
      const timer = setInterval(() => {
        if (i > 0) lines[i - 1].classList.remove("line--caret");
        if (i >= lines.length) {
          clearInterval(timer);
          editor.classList.remove("is-typing");
          last.classList.add("line--caret");
          try {
            sessionStorage.setItem("typedOnce", "1");
          } catch (e) { /* 略過 */ }
          return;
        }
        lines[i].classList.add("line--shown", "line--caret");
        i += 1;
      }, 110);
    }
  }

  // ===== 歡迎通知 toast（每個 session 一次）=====
  const toast = document.getElementById("toast");
  const toastClose = document.getElementById("toast-close");

  function dismissToast() {
    if (!toast || toast.hidden) return;
    toast.classList.add("is-leaving");
    setTimeout(() => {
      toast.hidden = true;
    }, 300);
  }

  if (toast) {
    let shown = false;
    try {
      shown = !!sessionStorage.getItem("toastShown");
    } catch (e) { /* 略過 */ }

    if (!shown) {
      setTimeout(() => {
        toast.hidden = false;
        try {
          sessionStorage.setItem("toastShown", "1");
        } catch (e) { /* 略過 */ }
        setTimeout(dismissToast, 8000);
      }, 800);
    }
  }
  if (toastClose) toastClose.addEventListener("click", dismissToast);

  // ===== 狀態列 Ln, Col 跟著捲動跳（純氛圍）=====
  const content = document.getElementById("content");
  const statusPos = document.getElementById("status-pos");

  if (content && statusPos) {
    let ticking = false;
    content.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          statusPos.textContent = "Ln " + (Math.round(content.scrollTop / 24) + 1) + ", Col 1";
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  // ===== 分頁 ×（裝飾：點了抖一下，不真的關）=====
  document.querySelectorAll(".tab-close").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const tab = btn.closest("a");
      if (!tab || reduced) return;
      tab.classList.add("shake");
      setTimeout(() => tab.classList.remove("shake"), 350);
    });
  });

  // ===== photo.jpg 圖片檢視器 =====
  const photoItem = document.getElementById("photo-item");
  const photoViewer = document.getElementById("photo-viewer");
  const photoClose = document.getElementById("photo-close");

  if (photoItem && photoViewer) {
    photoItem.addEventListener("click", () => {
      photoViewer.hidden = false;
    });
    if (photoClose) photoClose.addEventListener("click", () => (photoViewer.hidden = true));
    photoViewer.querySelector("[data-close]")?.addEventListener("click", () => (photoViewer.hidden = true));
  }

  // 大頭照還沒放進 assets/img/ 前，載入失敗就退回「照片待補」文字，不留破圖 icon
  // （defer 腳本執行時圖片可能已經 404 完畢，error 事件早就錯過，所以要先補查 complete/naturalWidth）
  document.querySelectorAll(".about-collage__avatar-img, .photo-viewer__stage img").forEach((img) => {
    const markEmpty = () => img.closest(".about-collage__avatar, .photo-viewer__stage")?.classList.add("is-empty");
    if (img.complete && img.naturalWidth === 0) {
      markEmpty();
    } else {
      img.addEventListener("error", markEmpty, { once: true });
    }
  });

  // ===== 側欄拖曳調寬（桌面限定；寬度夾在 180–400px）=====
  const resizer = document.getElementById("explorer-resizer");
  const activitybarWidth = 48;

  if (resizer) {
    resizer.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      resizer.setPointerCapture(e.pointerId);

      const onMove = (ev) => {
        const w = Math.min(400, Math.max(180, ev.clientX - activitybarWidth));
        document.body.style.setProperty("--explorer-w", w + "px");
      };
      const onUp = () => {
        resizer.removeEventListener("pointermove", onMove);
        resizer.removeEventListener("pointerup", onUp);
      };

      resizer.addEventListener("pointermove", onMove);
      resizer.addEventListener("pointerup", onUp);
    });
  }
})();
