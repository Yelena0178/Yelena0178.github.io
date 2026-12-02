/**
 * 个人主页内容配置文件 / Personal Homepage Content Configuration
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
      title: "Yelena — 个人主页",
      description: "Yelena 的个人主页：研究方向、代表成果、开源项目与近期动态。"
    },
    en: {
      title: "Yelena — Personal Homepage",
      description: "Personal homepage of Yelena: research focus, selected works, open-source projects, and notes."
    }
  },

  // 顶部浮动导航与筛选标签 / Navigation & filter tabs
  nav: [
    { id: "works", label: { zh: "代表成果", en: "Works" } },
    { id: "projects", label: { zh: "开源项目", en: "Projects" } },
    { id: "notes", label: { zh: "动态", en: "Notes" } }
  ],

  // 个人资料 / Profile & Bio
  profile: {
    name: "Yelena",
    // 显示在状态胶囊中的 @handle；设为空字符串 "" 可隐藏
    // Handle displayed in the status pill; set to "" to hide
    handle: "@Yelena0178",
    // 若无头像图片，将显示极简首字母徽标；如需使用头像，可填写图片路径或 GitHub 头像链接：
    // If avatarUrl is empty, a crisp monogram badge is shown. Example: "https://github.com/Yelena0178.png"
    monogram: "Y",
    avatarUrl: "",
    role: {
      zh: "数学与理论物理研究者",
      en: "Mathematical & Theoretical Physics"
    },
    affiliation: {
      zh: "专注于理论推导、数值验证与开源研究工具",
      en: "Theory, Numerical Verification & Open Research Tools"
    },
    bio: {
      zh: [
        "关注数学物理、广义相对论与科学计算。这里用于集中整理研究工作、开源工具仓库与阶段性笔记。",
        "全部栏目内容均在 content.js 中以纯文本配置维护，可直接按需修改简介、论文条目与项目卡片。"
      ],
      en: [
        "Focused on mathematical physics, general relativity, and scientific computing. A quiet space for selected manuscripts, open tools, and notes.",
        "Every section on this page is driven by content.js—customize your bio, publications, projects, and updates in one place."
      ]
    },
    // 个人外部链接 / External profile links (privacy-safe: no email listed by default)
    links: [
      {
        label: { zh: "GitHub", en: "GitHub" },
        href: "https://github.com/Yelena0178",
        icon: "github"
      }
      // 可按需取消注释并替换以下链接 / Uncomment and customize as needed:
      // { label: { zh: "Google Scholar", en: "Google Scholar" }, href: "https://scholar.google.com/", icon: "scholar" },
      // { label: { zh: "ORCID", en: "ORCID" }, href: "https://orcid.org/", icon: "orcid" },
      // { label: { zh: "arXiv", en: "arXiv" }, href: "https://arxiv.org/", icon: "arxiv" },
      // { label: { zh: "个人简历 (PDF)", en: "CV (PDF)" }, href: "cv.pdf", icon: "document" }
    ]
  },

  // 研究兴趣关键词 / Focus & Research Interests
  interests: [
    { zh: "数学物理", en: "Mathematical Physics" },
    { zh: "广义相对论", en: "General Relativity" },
    { zh: "偏微分方程", en: "Partial Differential Equations" },
    { zh: "科学计算", en: "Scientific Computing" }
  ],

  // 论文与研究工作（模板条目，可在 content.js 中替换为真实成果）/ Selected Works
  works: [
    {
      year: "2026",
      status: { zh: "预印本", en: "Preprint" },
      title: {
        zh: "非线性偏微分方程中的渐近行为与稳定性分析",
        en: "Asymptotic Behavior and Stability Analysis in Nonlinear PDEs"
      },
      authors: {
        zh: "Yelena",
        en: "Yelena"
      },
      summary: {
        zh: "研究非线性演化方程在长时尺度下的渐近衰减与临界结构，并结合符号与数值方法验证核心估计。",
        en: "Investigates late-time decay and critical structures in nonlinear evolution equations, combining analytical estimates with reproducible verification."
      },
      links: [
        { label: { zh: "代码仓库", en: "Repository" }, href: "https://github.com/Yelena0178" }
      ]
    },
    {
      year: "2025",
      status: { zh: "工作手稿", en: "Working Paper" },
      title: {
        zh: "符号推演与数值核验在理论建模中的协同工作流",
        en: "Combining Symbolic Derivation and Numerical Verification"
      },
      authors: {
        zh: "Yelena",
        en: "Yelena"
      },
      summary: {
        zh: "整理从解析推导、形式化检查到高精度数值交叉验证的轻量工作流与可复现脚本规范。",
        en: "Outlines a lightweight reproducible workflow connecting analytical derivations, symbolic checks, and high-precision numerical cross-validation."
      },
      links: [
        { label: { zh: "GitHub", en: "GitHub" }, href: "https://github.com/Yelena0178" }
      ]
    }
  ],

  // 开源与研究项目（模板卡片，可在 content.js 中修改）/ Projects
  projects: [
    {
      name: { zh: "研究计算工具箱", en: "Research Computation Toolkit" },
      tag: { zh: "Code", en: "Code" },
      icon: "code",
      description: {
        zh: "面向理论物理与微分方程研究的脚本集合、符号验算模块与可复现实验框架。",
        en: "Modular scripts, symbolic verification helpers, and reproducible experiment templates for mathematical physics."
      },
      href: "https://github.com/Yelena0178"
    },
    {
      name: { zh: "专题推导与讲义笔记", en: "Technical Notes & Memos" },
      tag: { zh: "Notes", en: "Notes" },
      icon: "book",
      description: {
        zh: "开放整理的专题笔记、文献梳理与方法论备忘录，持续记录阶段性思考。",
        en: "Open technical memos, literature syntheses, and methodological notes maintained alongside active projects."
      },
      href: "https://github.com/Yelena0178"
    }
  ],

  // 近期动态与更新日志 / Updates & Notes
  notes: [
    {
      date: "2026-12",
      text: {
        zh: "启用全新极简黑白个人主页，支持中英双语切换与浅色 / 纯黑深色模式。",
        en: "Launched the minimal monochrome personal homepage with CN/EN switching and Light / Lights-Out dark themes."
      }
    },
    {
      date: "2026-11",
      text: {
        zh: "开始在 GitHub 整理并归档开源研究代码与公开笔记。",
        en: "Began organizing open-source research utilities and public technical notes on GitHub."
      }
    }
  ],

  // 界面固定文案 / Interface labels
  ui: {
    zh: {
      allTab: "全部",
      exploreBtn: "浏览内容",
      sections: {
        interests: "研究方向",
        works: "代表成果",
        projects: "开源项目",
        notes: "近期动态"
      },
      langButton: "EN",
      langAria: "切换为英文 (Switch to English)",
      themeLightAria: "切换至浅色模式",
      themeDarkAria: "切换至纯黑模式",
      footerNote: "极简黑白个人主页 · 内容由 content.js 驱动"
    },
    en: {
      allTab: "All",
      exploreBtn: "Explore",
      sections: {
        interests: "Focus",
        works: "Selected Works",
        projects: "Projects",
        notes: "Notes"
      },
      langButton: "中文",
      langAria: "Switch to Chinese (切换为中文)",
      themeLightAria: "Switch to light mode",
      themeDarkAria: "Switch to pure black mode",
      footerNote: "Minimal Monochrome Homepage · Configured via content.js"
    }
  }
};
