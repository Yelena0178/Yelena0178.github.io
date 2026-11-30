/**
 * 个人学术主页内容配置文件 / Personal Academic Homepage Content Configuration
 *
 * 使用说明 / How to edit:
 * 1. 本文件是整站内容的唯一数据源，支持直接通过 GitHub 网页端编辑器修改并提交。
 *    This file is the single source of truth for all site text and links.
 * 2. 所有中英文文本字段均使用 { zh: "...", en: "..." } 结构，修改后右上角语言切换将同步生效。
 *    All bilingual fields use { zh: "...", en: "..." } so the language toggle stays in sync.
 * 3. 如需隐藏某个区块，可将对应数组（如 works、projects、notes）设为空数组 []。
 *    To hide a section, set its array (e.g., works, projects, notes) to [].
 */

window.SITE_CONTENT = {
  // 默认语言："zh"（中文）或 "en"（英文）
  // Default language when no user preference is saved in localStorage
  defaultLang: "zh",

  // 页面元信息 / Page <title> and <meta name="description">
  meta: {
    zh: {
      title: "Yelena — 个人学术主页",
      description: "Yelena 的个人学术主页：研究方向、论文与预印本、开源项目及研究笔记。"
    },
    en: {
      title: "Yelena — Personal Academic Homepage",
      description: "Personal academic homepage of Yelena: research interests, selected works, open-source projects, and notes."
    }
  },

  // 顶部导航栏锚点 / Top navigation links
  nav: [
    { id: "about", label: { zh: "简介", en: "About" } },
    { id: "works", label: { zh: "代表成果", en: "Works" } },
    { id: "projects", label: { zh: "开源项目", en: "Projects" } },
    { id: "notes", label: { zh: "动态记录", en: "Notes" } }
  ],

  // 个人资料 / Profile & Bio
  profile: {
    name: "Yelena",
    // 若无头像图片，将显示极简几何首字母徽标；如需使用头像，可填写图片路径或 GitHub 头像链接：
    // If avatarUrl is empty, a minimalist monogram crest is shown. Example: "https://github.com/Yelena0178.png"
    monogram: "Y",
    avatarUrl: "",
    role: {
      zh: "研究者 · 数学与理论物理（示例职称 / 可在此替换）",
      en: "Researcher · Mathematical & Theoretical Physics (Placeholder)"
    },
    affiliation: {
      zh: "个人主页模板 · 请在 content.js 中更新所属机构与研究简介",
      en: "Academic Homepage Template · Customize your affiliation and bio in content.js"
    },
    bio: {
      zh: [
        "欢迎来到我的个人学术主页。此处为模板示例简介：你可以将这段文字替换为你的学术背景、当前关注的研究问题以及合作方式说明。",
        "本页面采用纯静态极简架构构建，所有栏目内容、双语文本、论文列表与项目链接均集中在 content.js 中维护，无需任何构建工具即可直接在 GitHub Pages 上部署更新。"
      ],
      en: [
        "Welcome to my personal academic homepage. This is a clean placeholder biography that you can replace with your academic background, current research focus, and collaboration notes.",
        "Built as a zero-dependency static site, every section—bilingual copy, publications, projects, and timeline notes—is maintained in content.js for effortless editing and instant deployment on GitHub Pages."
      ]
    },
    // 个人外部链接 / External profile links (privacy-safe: no email listed by default)
    links: [
      {
        label: { zh: "GitHub", en: "GitHub" },
        href: "https://github.com/Yelena0178",
        icon: "github"
      }
      // 可按需取消注释并替换以下示例链接 / Uncomment and customize as needed:
      // { label: { zh: "Google Scholar", en: "Google Scholar" }, href: "https://scholar.google.com/", icon: "scholar" },
      // { label: { zh: "ORCID", en: "ORCID" }, href: "https://orcid.org/", icon: "orcid" },
      // { label: { zh: "arXiv", en: "arXiv" }, href: "https://arxiv.org/", icon: "arxiv" },
      // { label: { zh: "个人简历 (PDF)", en: "CV (PDF)" }, href: "cv.pdf", icon: "document" }
    ]
  },

  // 研究兴趣关键词 / Research Interests
  interests: [
    { zh: "数学物理", en: "Mathematical Physics" },
    { zh: "广义相对论", en: "General Relativity" },
    { zh: "微分几何与偏微分方程", en: "Differential Geometry & PDEs" },
    { zh: "科学计算与符号推演", en: "Scientific & Symbolic Computing" }
  ],

  // 论文与研究工作（示例占位条目）/ Selected Works & Preprints (Editable placeholders)
  works: [
    {
      year: "2026",
      status: { zh: "示例 · 预印本", en: "Sample · Preprint" },
      title: {
        zh: "示例研究标题：非线性偏微分方程中的渐近行为与稳定性分析",
        en: "Sample Manuscript Title: Asymptotic Behavior and Stability in Nonlinear PDEs"
      },
      authors: {
        zh: "Yelena（示例作者条目）",
        en: "Yelena (Placeholder Author Entry)"
      },
      summary: {
        zh: "此处展示论文或工作论文的简明摘要，建议控制在两到三句话以内，突出核心问题、研究方法与主要结论。",
        en: "A concise two-sentence abstract placeholder illustrating how preprints, working papers, or journal articles are presented in this layout."
      },
      links: [
        { label: { zh: "代码仓库", en: "Repository" }, href: "https://github.com/Yelena0178" },
        { label: { zh: "预印本链接（待填）", en: "Preprint (TBD)" }, href: "#works" }
      ]
    },
    {
      year: "2025",
      status: { zh: "示例 · 工作手稿", en: "Sample · Working Note" },
      title: {
        zh: "示例笔记标题：符号计算与数值验证在理论推导中的协同工作流",
        en: "Sample Note Title: Combining Symbolic Derivation and Numerical Verification"
      },
      authors: {
        zh: "Yelena（示例作者条目）",
        en: "Yelena (Placeholder Author Entry)"
      },
      summary: {
        zh: "用于演示多年度、按时间倒序排列的成果条目样式；你可以增删条目、调整年份，或链接到 arXiv、PDF 与复现代码。",
        en: "Demonstrates chronological academic entries sorted by year. Add, remove, or link entries directly to arXiv, PDFs, or reproducibility artifacts."
      },
      links: [
        { label: { zh: "GitHub 主页", en: "GitHub Profile" }, href: "https://github.com/Yelena0178" }
      ]
    }
  ],

  // 开源与研究项目（示例占位条目）/ Projects & Software (Editable placeholders)
  projects: [
    {
      name: { zh: "示例项目一 · 研究工具箱", en: "Sample Project I · Research Toolkit" },
      tag: { zh: "示例模板", en: "Template" },
      description: {
        zh: "用于展示软件工具、数值实验代码或研究资料仓库的简介卡片，点击卡片可直接跳转至对应 GitHub 仓库。",
        en: "An example card for software packages, computational notebooks, or research archives. Links directly to the target repository."
      },
      href: "https://github.com/Yelena0178"
    },
    {
      name: { zh: "示例项目二 · 专题笔记与讲义", en: "Sample Project II · Lecture Notes" },
      tag: { zh: "开源文档", en: "Open Notes" },
      description: {
        zh: "适合放置开放获取的课程讲义、专题推导备忘录或复现指南。可在 content.js 中自由增减卡片数量。",
        en: "Ideal for open-access lecture notes, derivation memos, or reproducibility guides. Easily add or remove cards inside content.js."
      },
      href: "https://github.com/Yelena0178"
    }
  ],

  // 近期动态与更新日志 / Updates & Notes
  notes: [
    {
      date: "2026-11",
      text: {
        zh: "启用个人学术主页模板（yelena0178.github.io），支持中英双语切换与浅色/深色阅读主题。",
        en: "Launched the personal academic homepage template (yelena0178.github.io) with CN/EN toggle and light/dark themes."
      }
    },
    {
      date: "2026-11",
      text: {
        zh: "示例动态：后续可在 content.js 中更新学术报告、论文发布、代码开源等最新进展。",
        en: "Sample update: record upcoming talks, new preprints, or open-source releases by editing content.js."
      }
    }
  ],

  // 界面固定文案 / Interface labels
  ui: {
    zh: {
      sections: {
        interests: "研究方向",
        works: "代表成果",
        projects: "开源与项目",
        notes: "近期动态"
      },
      langButton: "EN",
      langAria: "切换为英文 (Switch to English)",
      themeLightAria: "切换至浅色模式",
      themeDarkAria: "切换至深色模式",
      externalHint: "外部链接",
      footerNote: "极简学术主页模板 · 内容由 content.js 驱动"
    },
    en: {
      sections: {
        interests: "Research Interests",
        works: "Selected Works",
        projects: "Projects & Repositories",
        notes: "Updates & Notes"
      },
      langButton: "中文",
      langAria: "Switch to Chinese (切换为中文)",
      themeLightAria: "Switch to light mode",
      themeDarkAria: "Switch to dark mode",
      externalHint: "External link",
      footerNote: "Minimalist Academic Template · Configured via content.js"
    }
  }
};
