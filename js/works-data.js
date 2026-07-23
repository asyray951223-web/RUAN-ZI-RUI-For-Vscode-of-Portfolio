// 作品集資料：新增一件作品只需要在 WORKS_DATA 加一個物件，不用改 index.html。
// 掛在 window 上（不用裸 const）：其餘 script 都用 IIFE 避免污染全域，
// 裸頂層 const 的隱性全域綁定不直觀，明確 window.WORKS_DATA 讓「故意設計成
// 全域可讀」這件事一看就懂。
//
// 欄位說明：
//   id        穩定 slug
//   status    "done"（已完成，可點擊）｜"placeholder"（尚未完成，僅預留位置）
//   title     標題
//   desc      一句話描述
//   cover     封面圖路徑；還沒有真圖時給 null（會顯示回退文字，不是破圖）
//   category  WORK_CATEGORIES 5 選 1
//   techTags  技術標籤陣列；標籤文字要跟 WORK_TECH_TAGS 裡的寫法完全一致（含大小寫/斜線），
//             篩選 chip 才會正確比對到；placeholder 項目給空陣列
//   role      負責項目/角色說明（不含分類字樣，分類已獨立成 category）
//   href      詳情頁路徑；沒有真連結時給 null（不要給 "#"，避免誤觸站內 scrollspy 跳轉）
//   year      選填，先只存不做排序 UI

window.WORK_CATEGORIES = ["個人專案", "課程作業", "團隊專案", "自主練習", "競賽作品"];

// 技術篩選 chip 的完整詞彙表：固定清單（不是從作品資料動態彙整），涵蓋科技業常見技術
// 加上資訊管理學系會接觸到的技術棧，即使目前作品還沒用到某個標籤也照樣列出來，
// 方便之後新增作品時直接從這裡選詞，用法比照 WORK_CATEGORIES。
window.WORK_TECH_TAGS = [
  // 前端
  "HTML", "CSS / SCSS", "JavaScript", "TypeScript", "React", "Vue.js",
  // 後端
  "Node.js", "Python", "Java", "PHP", "C#",
  // 資料庫
  "SQL", "MySQL", "PostgreSQL", "MongoDB", "SQL Server",
  // 資料分析
  "Excel", "Power BI", "Tableau",
  // 系統與專案管理
  "UML", "系統分析與設計", "Agile / Scrum", "Jira",
  // 工具與部署
  "Git / GitHub", "Docker", "AWS", "Linux",
  // 設計
  "Figma"
];

window.WORKS_DATA = [
  {
    id: "work-01",
    status: "done",
    title: "個人作品集網站",
    desc: "從零打造的個人網站，VS Code 編輯器風格＋RWD。",
    cover: null,
    category: "個人專案",
    techTags: ["HTML", "CSS / SCSS", "JavaScript"],
    role: "前端＋版面設計",
    href: "works/work-01.html",
    year: 2026
  },
  {
    id: "work-02",
    status: "placeholder",
    title: "【待填：作品二名稱】",
    desc: "【待填：一句話說明這個作品】",
    cover: null,
    category: "課程作業",
    techTags: [],
    role: "【待填：角色】",
    href: null,
    year: null
  },
  {
    id: "work-03",
    status: "placeholder",
    title: "【待填：作品三名稱】",
    desc: "【待填：一句話說明這個作品】",
    cover: null,
    category: "自主練習",
    techTags: [],
    role: "【待填：角色】",
    href: null,
    year: null
  }
];
