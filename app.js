(function () {
  "use strict";

  var content = window.SITE_CONTENT;
  if (!content) {
    return;
  }

  var LANG_KEY = "site-lang";
  var THEME_KEY = "site-theme";

  var currentLang = resolveInitialLang();
  var currentTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  var activeTab = "all";

  var mainEl = document.getElementById("main-content");
  var langToggleBtn = document.getElementById("lang-toggle");
  var themeToggleBtn = document.getElementById("theme-toggle");

  function resolveInitialLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === "zh" || saved === "en") {
        return saved;
      }
    } catch (e) {
      // Ignore storage restriction
    }
    return content.defaultLang === "en" ? "en" : "zh";
  }

  function t(value, lang) {
    if (value == null) {
      return "";
    }
    if (typeof value === "string") {
      return value;
    }
    return value[lang] || value.zh || value.en || "";
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function isExternalHref(href) {
    return typeof href === "string" && /^https?:\/\//i.test(href);
  }

  function createIconSvg(iconName) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "15");
    svg.setAttribute("height", "15");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.9");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    if (iconName === "github") {
      var ghPath = document.createElementNS(svgNS, "path");
      ghPath.setAttribute(
        "d",
        "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
      );
      svg.appendChild(ghPath);
    } else if (iconName === "code") {
      var poly1 = document.createElementNS(svgNS, "polyline");
      poly1.setAttribute("points", "16 18 22 12 16 6");
      var poly2 = document.createElementNS(svgNS, "polyline");
      poly2.setAttribute("points", "8 6 2 12 8 18");
      svg.appendChild(poly1);
      svg.appendChild(poly2);
    } else if (iconName === "book") {
      var book1 = document.createElementNS(svgNS, "path");
      book1.setAttribute("d", "M4 19.5A2.5 2.5 0 0 1 6.5 17H20");
      var book2 = document.createElementNS(svgNS, "path");
      book2.setAttribute("d", "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z");
      svg.appendChild(book1);
      svg.appendChild(book2);
    } else {
      var p1 = document.createElementNS(svgNS, "path");
      p1.setAttribute("d", "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71");
      var p2 = document.createElementNS(svgNS, "path");
      p2.setAttribute("d", "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71");
      svg.appendChild(p1);
      svg.appendChild(p2);
    }

    return svg;
  }

  function createArrowIcon() {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "arrow-icon");
    svg.setAttribute("width", "12");
    svg.setAttribute("height", "12");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.1");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    var line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", "7");
    line.setAttribute("y1", "17");
    line.setAttribute("x2", "17");
    line.setAttribute("y2", "7");
    svg.appendChild(line);

    var poly = document.createElementNS(svgNS, "polyline");
    poly.setAttribute("points", "7 7 17 7 17 17");
    svg.appendChild(poly);

    return svg;
  }

  function createDownArrowIcon() {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "13");
    svg.setAttribute("height", "13");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.1");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    var line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", "12");
    line.setAttribute("y1", "5");
    line.setAttribute("x2", "12");
    line.setAttribute("y2", "19");
    svg.appendChild(line);

    var poly = document.createElementNS(svgNS, "polyline");
    poly.setAttribute("points", "19 12 12 19 5 12");
    svg.appendChild(poly);

    return svg;
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = currentTheme;
    try {
      localStorage.setItem(THEME_KEY, currentTheme);
    } catch (e) {
      // Ignore storage restriction
    }
    updateThemeButtonAria();
  }

  function updateThemeButtonAria() {
    if (!themeToggleBtn) {
      return;
    }
    var uiLang = content.ui[currentLang] || content.ui.zh;
    var isDark = currentTheme === "dark";
    themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    themeToggleBtn.setAttribute("aria-label", isDark ? uiLang.themeLightAria : uiLang.themeDarkAria);
    themeToggleBtn.setAttribute("title", isDark ? uiLang.themeLightAria : uiLang.themeDarkAria);
  }

  function renderNavLinks(lang) {
    var navEl = document.getElementById("nav-links");
    if (!navEl) {
      return;
    }
    clearNode(navEl);

    var sectionListMap = {
      works: content.works || [],
      projects: content.projects || [],
      notes: content.notes || []
    };

    (content.nav || []).forEach(function (item) {
      if (sectionListMap[item.id] && sectionListMap[item.id].length === 0) {
        return;
      }
      var a = document.createElement("a");
      a.href = "#" + item.id;
      a.textContent = t(item.label, lang);
      a.addEventListener("click", function () {
        if (activeTab !== "all" && activeTab !== item.id) {
          activeTab = "all";
          syncTabState();
        }
      });
      navEl.appendChild(a);
    });
  }

  function renderProfile(lang, uiLang) {
    var p = content.profile;
    var handleText = p.handle || "";

    document.getElementById("header-name").textContent = p.name;
    document.getElementById("hero-name").textContent = p.name;

    var handlePill = document.getElementById("hero-handle-pill");
    var heroHandle = document.getElementById("hero-handle");
    if (handleText) {
      heroHandle.textContent = handleText;
      handlePill.classList.remove("is-hidden");
    } else {
      handlePill.classList.add("is-hidden");
    }

    document.getElementById("hero-role").textContent = t(p.role, lang);
    document.getElementById("hero-affiliation").textContent = t(p.affiliation, lang);

    var crestSlot = document.getElementById("crest-slot");
    clearNode(crestSlot);
    if (p.avatarUrl) {
      var img = document.createElement("img");
      img.src = p.avatarUrl;
      img.alt = p.name;
      crestSlot.appendChild(img);
    } else {
      crestSlot.textContent = p.monogram || p.name.charAt(0).toUpperCase();
    }

    var bioContainer = document.getElementById("hero-bio");
    clearNode(bioContainer);
    var paragraphs = (p.bio && (p.bio[lang] || p.bio.zh)) || [];
    paragraphs.forEach(function (text) {
      var para = document.createElement("p");
      para.textContent = text;
      bioContainer.appendChild(para);
    });

    var linksContainer = document.getElementById("hero-links");
    clearNode(linksContainer);
    (p.links || []).forEach(function (link, idx) {
      var a = document.createElement("a");
      a.className = idx === 0 ? "pill-link is-primary" : "pill-link";
      a.href = link.href;
      if (isExternalHref(link.href)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.appendChild(createIconSvg(link.icon));
      var span = document.createElement("span");
      span.textContent = t(link.label, lang);
      a.appendChild(span);
      if (isExternalHref(link.href)) {
        a.appendChild(createArrowIcon());
      }
      linksContainer.appendChild(a);
    });

    // Secondary Explore anchor pill when sections exist
    var firstVisibleSection = getFirstVisibleSectionId();
    if (firstVisibleSection) {
      var exploreLink = document.createElement("a");
      exploreLink.className = "pill-link";
      exploreLink.href = "#" + firstVisibleSection;
      var exploreSpan = document.createElement("span");
      exploreSpan.textContent = uiLang.exploreBtn || (lang === "zh" ? "浏览内容" : "Explore");
      exploreLink.appendChild(exploreSpan);
      exploreLink.appendChild(createDownArrowIcon());
      linksContainer.appendChild(exploreLink);
    }
  }

  function getFirstVisibleSectionId() {
    if ((content.works || []).length > 0) return "works";
    if ((content.projects || []).length > 0) return "projects";
    if ((content.notes || []).length > 0) return "notes";
    return "";
  }

  function renderInterests(lang, uiLang) {
    var wrap = document.getElementById("interests-wrap");
    var list = document.getElementById("interests-list");
    var heading = document.getElementById("interests-heading");
    var items = content.interests || [];

    if (items.length === 0) {
      wrap.style.display = "none";
      return;
    }
    wrap.style.display = "";
    heading.textContent = uiLang.sections.interests;
    clearNode(list);
    items.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = t(item, lang);
      list.appendChild(li);
    });
  }

  function getAvailableTabs(uiLang) {
    var tabs = [{ id: "all", label: uiLang.allTab || (currentLang === "zh" ? "全部" : "All") }];
    if ((content.works || []).length > 0) {
      tabs.push({ id: "works", label: uiLang.sections.works });
    }
    if ((content.projects || []).length > 0) {
      tabs.push({ id: "projects", label: uiLang.sections.projects });
    }
    if ((content.notes || []).length > 0) {
      tabs.push({ id: "notes", label: uiLang.sections.notes });
    }
    return tabs;
  }

  function renderTabs(uiLang) {
    var tabsEl = document.getElementById("feed-tabs");
    var toolbarEl = tabsEl ? tabsEl.parentElement : null;
    if (!tabsEl) {
      return;
    }
    clearNode(tabsEl);
    var tabs = getAvailableTabs(uiLang);

    if (tabs.length <= 1) {
      if (toolbarEl) {
        toolbarEl.style.display = "none";
      }
      return;
    }
    if (toolbarEl) {
      toolbarEl.style.display = "";
    }

    var hasActive = tabs.some(function (tab) {
      return tab.id === activeTab;
    });
    if (!hasActive) {
      activeTab = "all";
    }

    tabs.forEach(function (tab) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (tab.id === activeTab ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("data-tab", tab.id);
      btn.setAttribute("aria-selected", tab.id === activeTab ? "true" : "false");
      btn.textContent = tab.label;

      btn.addEventListener("click", function () {
        if (activeTab === tab.id) {
          return;
        }
        activeTab = tab.id;
        syncTabState();
      });

      tabsEl.appendChild(btn);
    });
  }

  function syncTabState() {
    var buttons = document.querySelectorAll("#feed-tabs .tab-btn");
    buttons.forEach(function (btn) {
      var isSelected = btn.getAttribute("data-tab") === activeTab;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", isSelected ? "true" : "false");
    });

    var streamEl = document.getElementById("feed-stream");
    if (streamEl) {
      streamEl.classList.toggle("is-single-tab", activeTab !== "all");
    }

    var sectionMap = {
      works: content.works || [],
      projects: content.projects || [],
      notes: content.notes || []
    };

    Object.keys(sectionMap).forEach(function (secId) {
      var secEl = document.getElementById(secId);
      if (!secEl) {
        return;
      }
      var hasItems = sectionMap[secId].length > 0;
      var shouldShow = hasItems && (activeTab === "all" || activeTab === secId);
      secEl.classList.toggle("is-hidden", !shouldShow);
    });
  }

  function renderWorks(lang, uiLang) {
    var heading = document.getElementById("works-heading");
    var listEl = document.getElementById("works-list");
    var items = content.works || [];

    heading.textContent = uiLang.sections.works;
    clearNode(listEl);

    items.forEach(function (work) {
      var article = document.createElement("article");
      article.className = "work-item";

      var yearCol = document.createElement("div");
      yearCol.className = "work-year-col";
      var yearEl = document.createElement("span");
      yearEl.className = "work-year";
      yearEl.textContent = work.year || "";
      yearCol.appendChild(yearEl);

      var bodyCol = document.createElement("div");
      bodyCol.className = "work-body-col";

      var topLine = document.createElement("div");
      topLine.className = "work-top-line";

      var titleEl = document.createElement("h3");
      titleEl.className = "work-title";
      titleEl.textContent = t(work.title, lang);
      topLine.appendChild(titleEl);

      var statusText = t(work.status, lang);
      if (statusText) {
        var badge = document.createElement("span");
        badge.className = "work-status";
        badge.textContent = statusText;
        topLine.appendChild(badge);
      }
      bodyCol.appendChild(topLine);

      var authorsText = t(work.authors, lang);
      if (authorsText) {
        var authorsEl = document.createElement("p");
        authorsEl.className = "work-authors";
        authorsEl.textContent = authorsText;
        bodyCol.appendChild(authorsEl);
      }

      var summaryText = t(work.summary, lang);
      if (summaryText) {
        var summaryEl = document.createElement("p");
        summaryEl.className = "work-summary";
        summaryEl.textContent = summaryText;
        bodyCol.appendChild(summaryEl);
      }

      if (Array.isArray(work.links) && work.links.length > 0) {
        var linksRow = document.createElement("div");
        linksRow.className = "work-links";
        work.links.forEach(function (lnk) {
          var a = document.createElement("a");
          a.href = lnk.href;
          var labelSpan = document.createElement("span");
          labelSpan.textContent = t(lnk.label, lang);
          a.appendChild(labelSpan);
          if (isExternalHref(lnk.href)) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.appendChild(createArrowIcon());
          }
          linksRow.appendChild(a);
        });
        bodyCol.appendChild(linksRow);
      }

      article.appendChild(yearCol);
      article.appendChild(bodyCol);
      listEl.appendChild(article);
    });
  }

  function renderProjects(lang, uiLang) {
    var heading = document.getElementById("projects-heading");
    var gridEl = document.getElementById("projects-grid");
    var items = content.projects || [];

    heading.textContent = uiLang.sections.projects;
    clearNode(gridEl);

    items.forEach(function (proj, idx) {
      var card = document.createElement("a");
      card.className = "project-card spotlight-card";
      card.href = proj.href || "#";
      if (isExternalHref(proj.href)) {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }

      var head = document.createElement("div");
      head.className = "project-card-head";

      var iconBox = document.createElement("div");
      iconBox.className = "project-icon-box";
      iconBox.setAttribute("aria-hidden", "true");
      iconBox.appendChild(createIconSvg(proj.icon || (idx % 2 === 0 ? "code" : "book")));
      head.appendChild(iconBox);

      var headRight = document.createElement("div");
      headRight.className = "project-head-right";

      var tagText = t(proj.tag, lang);
      if (tagText) {
        var tagEl = document.createElement("span");
        tagEl.className = "project-tag";
        tagEl.textContent = tagText;
        headRight.appendChild(tagEl);
      }

      var arrowCircle = document.createElement("span");
      arrowCircle.className = "project-arrow-circle";
      arrowCircle.setAttribute("aria-hidden", "true");
      arrowCircle.appendChild(createArrowIcon());
      headRight.appendChild(arrowCircle);

      head.appendChild(headRight);

      var body = document.createElement("div");
      body.className = "project-card-body";

      var nameEl = document.createElement("h3");
      nameEl.className = "project-name";
      nameEl.textContent = t(proj.name, lang);
      body.appendChild(nameEl);

      var descEl = document.createElement("p");
      descEl.className = "project-desc";
      descEl.textContent = t(proj.description, lang);
      body.appendChild(descEl);

      card.appendChild(head);
      card.appendChild(body);
      gridEl.appendChild(card);
    });
  }

  function renderNotes(lang, uiLang) {
    var heading = document.getElementById("notes-heading");
    var listEl = document.getElementById("notes-list");
    var items = content.notes || [];

    heading.textContent = uiLang.sections.notes;
    clearNode(listEl);

    items.forEach(function (note) {
      var li = document.createElement("li");
      li.className = "note-item";

      var dateEl = document.createElement("span");
      dateEl.className = "note-date";
      dateEl.textContent = note.date || "";

      var textEl = document.createElement("p");
      textEl.className = "note-text";
      textEl.textContent = t(note.text, lang);

      li.appendChild(dateEl);
      li.appendChild(textEl);
      listEl.appendChild(li);
    });
  }

  function setupSpotlights() {
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return;
    }
    document.querySelectorAll(".spotlight-card").forEach(function (card) {
      if (card.dataset.spotlightBound === "true") {
        return;
      }
      card.dataset.spotlightBound = "true";
      card.addEventListener("pointermove", function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
        card.style.setProperty("--my", (e.clientY - rect.top) + "px");
      });
    });
  }

  function renderFooter(uiLang) {
    var year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent = "© " + year + " " + content.profile.name;
    document.getElementById("footer-note").textContent = uiLang.footerNote;
  }

  function renderAll(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (e) {
      // Ignore storage restriction
    }

    var uiLang = content.ui[currentLang] || content.ui.zh;
    var metaLang = content.meta[currentLang] || content.meta.zh;

    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = metaLang.title;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", metaLang.description);
    }

    if (langToggleBtn) {
      langToggleBtn.textContent = uiLang.langButton;
      langToggleBtn.setAttribute("aria-label", uiLang.langAria);
      langToggleBtn.setAttribute("title", uiLang.langAria);
    }

    updateThemeButtonAria();
    renderNavLinks(currentLang);
    renderProfile(currentLang, uiLang);
    renderInterests(currentLang, uiLang);
    renderTabs(uiLang);
    renderWorks(currentLang, uiLang);
    renderProjects(currentLang, uiLang);
    renderNotes(currentLang, uiLang);
    syncTabState();
    setupSpotlights();
    renderFooter(uiLang);
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", function () {
      var nextLang = currentLang === "zh" ? "en" : "zh";
      if (!mainEl) {
        renderAll(nextLang);
        return;
      }
      mainEl.classList.add("is-switching");
      window.setTimeout(function () {
        renderAll(nextLang);
        mainEl.classList.remove("is-switching");
      }, 90);
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  applyTheme(currentTheme);
  renderAll(currentLang);
})();
