// 互動功能：命令面板（Ctrl+P）、整合終端機（Ctrl+`）、Zen Mode、亮暗主題切換
(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function goTo(href) {
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    } else {
      window.location.href = href;
    }
  }

  // ===== 亮暗主題 =====
  const themeBtn = document.getElementById("act-theme");

  function applyTheme(light) {
    document.body.classList.toggle("theme-light", light);
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch (e) { /* 隱私模式下沒有 localStorage，略過記憶 */ }
  }

  function toggleTheme() {
    applyTheme(!document.body.classList.contains("theme-light"));
  }

  try {
    if (localStorage.getItem("theme") === "light") applyTheme(true);
  } catch (e) { /* 同上 */ }

  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

  // ===== Zen Mode =====
  const zenExit = document.getElementById("zen-exit");

  function setZen(on) {
    document.body.classList.toggle("zen", on);
  }

  if (zenExit) zenExit.addEventListener("click", () => setZen(false));

  // ===== 整合終端機 =====
  const terminal = document.getElementById("terminal");
  const termOut = document.getElementById("terminal-out");
  const termInput = document.getElementById("terminal-input");
  const termClose = document.getElementById("terminal-close");
  const termBtn = document.getElementById("act-terminal");
  let termBooted = false;

  function termPrint(text) {
    termOut.textContent += text + "\n";
    termOut.scrollTop = termOut.scrollHeight;
  }

  function setTerminal(open) {
    if (!terminal) return;
    terminal.hidden = !open;
    if (open) {
      if (!termBooted) {
        termBooted = true;
        termPrint("歡迎來到 portfolio 終端機！輸入 help 查看可用指令。");
      }
      termInput.focus();
    }
  }

  const commands = {
    help() {
      termPrint(
        "可用指令：\n" +
          "  whoami            我是誰\n" +
          "  open <區塊>       跳到區塊（about / resume / works / skills /\n" +
          "                    notes / activities / goals / contact / work-01）\n" +
          "  skills            技能清單\n" +
          "  contact           聯絡方式\n" +
          "  theme             切換亮／暗主題\n" +
          "  zen               進入 Zen 模式\n" +
          "  clear             清空畫面\n" +
          "  exit              關閉終端機"
      );
    },
    whoami() {
      termPrint("阮梓睿（RUAN ZI RUI）— 銘傳大學 資訊管理學系 大二｜全端學習中");
    },
    skills() {
      termPrint("技術：HTML、CSS/SCSS、JavaScript、Git、Python\n工具：VS Code、Notion、Figma\n語言：中文（母語）、英文");
    },
    contact() {
      termPrint("Email: asyray951223@gmail.com（或 open contact 使用表單）");
    },
    theme() {
      toggleTheme();
      termPrint("已切換為" + (document.body.classList.contains("theme-light") ? "亮色" : "深色") + "主題。");
    },
    zen() {
      setTerminal(false);
      setZen(true);
    },
    clear() {
      termOut.textContent = "";
    },
    exit() {
      setTerminal(false);
    },
  };

  const openTargets = {
    about: "#about", resume: "#resume", works: "#works", skills: "#skills",
    notes: "#notes", activities: "#activities", goals: "#goals", contact: "#contact",
    "work-01": "works/work-01.html", "notes-page": "notes/index.html",
  };

  function runCommand(raw) {
    const input = raw.trim();
    if (!input) return;
    termPrint("guest@portfolio:~$ " + input);
    const [cmd, arg] = input.split(/\s+/);

    if (cmd === "open") {
      if (arg && openTargets[arg]) {
        termPrint("正在開啟 " + arg + " …");
        goTo(openTargets[arg]);
      } else {
        termPrint("open：找不到「" + (arg || "") + "」。可用：" + Object.keys(openTargets).join(", "));
      }
      return;
    }

    if (commands[cmd]) {
      commands[cmd]();
    } else {
      termPrint("'" + cmd + "' 不是可用指令。輸入 help 查看指令清單。");
    }
  }

  if (termInput) {
    termInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        runCommand(termInput.value);
        termInput.value = "";
      }
    });
  }
  if (termClose) termClose.addEventListener("click", () => setTerminal(false));
  if (termBtn) termBtn.addEventListener("click", () => setTerminal(terminal.hidden));

  // ===== 命令面板（Quick Open）=====
  const palette = document.getElementById("cmd-palette");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");
  const searchBtn = document.getElementById("act-search");

  const entries = [
    { label: "about.json", hint: "自我介紹", icon: "file--json", href: "#about" },
    { label: "resume.md", hint: "履歷摘要", icon: "file--md", href: "#resume" },
    { label: "works.html", hint: "作品集", icon: "file--html", href: "#works" },
    { label: "skills.js", hint: "技能", icon: "file--js", href: "#skills" },
    { label: "notes.md", hint: "學習紀錄", icon: "file--md", href: "#notes" },
    { label: "activities.md", hint: "校園經歷", icon: "file--md", href: "#activities" },
    { label: "goals.md", hint: "目標願景", icon: "file--md", href: "#goals" },
    { label: "contact.html", hint: "聯絡方式", icon: "file--html", href: "#contact" },
    { label: "works/work-01.html", hint: "作品：個人作品集網站", icon: "file--html", href: "works/work-01.html" },
    { label: "notes/index.html", hint: "學習筆記列表頁", icon: "file--html", href: "notes/index.html" },
    { label: "> 切換亮／暗主題", hint: "Preferences: Color Theme", action: toggleTheme },
    { label: "> Zen Mode", hint: "檢視：切換 Zen 模式", action: () => setZen(true) },
    { label: "> 開啟終端機", hint: "Terminal: Toggle（Ctrl+`）", action: () => setTerminal(true) },
  ];

  let filtered = entries;
  let selected = 0;

  function renderList() {
    cmdList.innerHTML = "";
    if (!filtered.length) {
      const li = document.createElement("li");
      li.className = "cmd-empty";
      li.textContent = "沒有符合的結果";
      cmdList.appendChild(li);
      return;
    }
    filtered.forEach((entry, i) => {
      const li = document.createElement("li");
      if (entry.icon) li.className = "file " + entry.icon;
      if (i === selected) li.classList.add("is-selected");
      li.textContent = entry.label;
      const hint = document.createElement("span");
      hint.className = "cmd-hint";
      hint.textContent = entry.hint;
      li.appendChild(hint);
      li.addEventListener("click", () => execute(entry));
      cmdList.appendChild(li);
    });
  }

  function filterList() {
    const q = cmdInput.value.trim().toLowerCase();
    filtered = q
      ? entries.filter((e) => (e.label + e.hint).toLowerCase().includes(q))
      : entries;
    selected = 0;
    renderList();
  }

  function execute(entry) {
    setPalette(false);
    if (entry.action) entry.action();
    else goTo(entry.href);
  }

  function setPalette(open) {
    if (!palette) return;
    palette.hidden = !open;
    if (open) {
      cmdInput.value = "";
      filterList();
      cmdInput.focus();
    }
  }

  if (cmdInput) {
    cmdInput.addEventListener("input", filterList);
    cmdInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selected = Math.min(selected + 1, filtered.length - 1);
        renderList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selected = Math.max(selected - 1, 0);
        renderList();
      } else if (e.key === "Enter" && filtered[selected]) {
        execute(filtered[selected]);
      }
    });
  }
  if (searchBtn) searchBtn.addEventListener("click", () => setPalette(true));
  palette?.querySelector("[data-close]")?.addEventListener("click", () => setPalette(false));

  // ===== 全域快捷鍵與 Esc 收斂 =====
  document.addEventListener("keydown", (e) => {
    // Ctrl+P / Ctrl+Shift+P：命令面板（攔下瀏覽器列印）
    if (e.ctrlKey && (e.key === "p" || e.key === "P")) {
      e.preventDefault();
      setPalette(palette.hidden);
      return;
    }
    // Ctrl+`：終端機
    if (e.ctrlKey && e.key === "`") {
      e.preventDefault();
      setTerminal(terminal.hidden);
      return;
    }
    if (e.key === "Escape") {
      const photoViewer = document.getElementById("photo-viewer");
      if (palette && !palette.hidden) setPalette(false);
      else if (photoViewer && !photoViewer.hidden) photoViewer.hidden = true;
      else if (terminal && !terminal.hidden) setTerminal(false);
      else if (document.body.classList.contains("zen")) setZen(false);
    }
  });
})();
