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

  function createMonogramSvg(size) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    var path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M6 5l6 7.5L18 5M12 12.5V19.5");
    svg.appendChild(path);
    return svg;
  }

  function renderAvatarContent(container, profile, svgSize) {
    clearNode(container);
    if (profile.avatarUrl) {
      var img = document.createElement("img");
      img.src = profile.avatarUrl;
      img.alt = profile.name;
      container.appendChild(img);
      return;
    }
    var mark = profile.monogram || (profile.name ? profile.name.charAt(0).toUpperCase() : "Y");
    if (mark.toUpperCase() === "Y") {
      container.appendChild(createMonogramSvg(svgSize));
    } else {
      container.textContent = mark;
    }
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

    var path = document.createElementNS(svgNS, "path");
    if (iconName === "github") {
      path.setAttribute(
        "d",
        "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
      );
    } else {
      path.setAttribute("d", "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71");
      var path2 = document.createElementNS(svgNS, "path");
      path2.setAttribute("d", "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71");
      svg.appendChild(path2);
    }
    svg.appendChild(path);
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

  function renderProfile(lang) {
    var p = content.profile;
    var handleText = p.handle || "";

    document.getElementById("header-name").textContent = p.name;
    document.getElementById("hero-name").textContent = p.name;

    var headerHandle = document.getElementById("header-handle");
    var heroHandle = document.getElementById("hero-handle");
    if (handleText) {
      headerHandle.textContent = handleText;
      headerHandle.classList.remove("is-hidden");
      heroHandle.textContent = handleText;
      heroHandle.classList.remove("is-hidden");
    } else {
      headerHandle.classList.add("is-hidden");
      heroHandle.classList.add("is-hidden");
    }

    var roleText = t(p.role, lang);
    var affText = t(p.affiliation, lang);
    document.getElementById("hero-role").textContent = roleText;
    document.getElementById("hero-affiliation").textContent = affText;

    var metaDot = document.querySelector(".profile-meta .meta-dot");
    if (metaDot) {
      metaDot.style.display = roleText && affText ? "" : "none";
    }

    renderAvatarContent(document.getElementById("crest-slot"), p, 36);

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
    if (!tabsEl) {
      return;
    }
    clearNode(tabsEl);
    var tabs = getAvailableTabs(uiLang);

    if (tabs.length <= 1) {
      tabsEl.style.display = "none";
      return;
    }
    tabsEl.style.display = "";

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

      var metaRow = document.createElement("div");
      metaRow.className = "work-meta-row";

      var authorsText = t(work.authors, lang);
      if (authorsText) {
        var authorsSpan = document.createElement("span");
        authorsSpan.className = "work-authors-inline";
        authorsSpan.textContent = authorsText;
        metaRow.appendChild(authorsSpan);
      }

      if (work.year) {
        var dot = document.createElement("span");
        dot.setAttribute("aria-hidden", "true");
        dot.textContent = "·";
        metaRow.appendChild(dot);

        var yearEl = document.createElement("span");
        yearEl.className = "work-year";
        yearEl.textContent = work.year;
        metaRow.appendChild(yearEl);
      }

      var statusText = t(work.status, lang);
      if (statusText) {
        var badge = document.createElement("span");
        badge.className = "work-status";
        badge.textContent = statusText;
        metaRow.appendChild(badge);
      }

      article.appendChild(metaRow);

      var titleEl = document.createElement("h3");
      titleEl.className = "work-title";
      titleEl.textContent = t(work.title, lang);
      article.appendChild(titleEl);

      var summaryText = t(work.summary, lang);
      if (summaryText) {
        var summaryEl = document.createElement("p");
        summaryEl.className = "work-summary";
        summaryEl.textContent = summaryText;
        article.appendChild(summaryEl);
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
        article.appendChild(linksRow);
      }

      listEl.appendChild(article);
    });
  }

  function renderProjects(lang, uiLang) {
    var heading = document.getElementById("projects-heading");
    var gridEl = document.getElementById("projects-grid");
    var items = content.projects || [];

    heading.textContent = uiLang.sections.projects;
    clearNode(gridEl);

    items.forEach(function (proj) {
      var card = document.createElement("a");
      card.className = "project-card";
      card.href = proj.href || "#";
      if (isExternalHref(proj.href)) {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }

      var top = document.createElement("div");
      top.className = "project-card-top";

      var nameEl = document.createElement("h3");
      nameEl.className = "project-name";
      nameEl.textContent = t(proj.name, lang);
      top.appendChild(nameEl);

      var metaRight = document.createElement("div");
      metaRight.className = "project-meta-right";

      var tagText = t(proj.tag, lang);
      if (tagText) {
        var tagEl = document.createElement("span");
        tagEl.className = "project-tag";
        tagEl.textContent = tagText;
        metaRight.appendChild(tagEl);
      }

      var arrowWrap = document.createElement("span");
      arrowWrap.className = "project-arrow";
      arrowWrap.appendChild(createArrowIcon());
      metaRight.appendChild(arrowWrap);

      top.appendChild(metaRight);

      var descEl = document.createElement("p");
      descEl.className = "project-desc";
      descEl.textContent = t(proj.description, lang);

      card.appendChild(top);
      card.appendChild(descEl);
      gridEl.appendChild(card);
    });
  }

  function renderNotes(lang, uiLang) {
    var heading = document.getElementById("notes-heading");
    var listEl = document.getElementById("notes-list");
    var items = content.notes || [];
    var p = content.profile;

    heading.textContent = uiLang.sections.notes;
    clearNode(listEl);

    items.forEach(function (note) {
      var li = document.createElement("li");
      li.className = "note-item";

      var avatar = document.createElement("div");
      avatar.className = "note-avatar";
      avatar.setAttribute("aria-hidden", "true");
      renderAvatarContent(avatar, p, 17);

      var body = document.createElement("div");
      body.className = "note-body";

      var meta = document.createElement("div");
      meta.className = "note-meta";

      var authorEl = document.createElement("span");
      authorEl.className = "note-author";
      authorEl.textContent = p.name;
      meta.appendChild(authorEl);

      if (p.handle) {
        var handleEl = document.createElement("span");
        handleEl.className = "note-handle";
        handleEl.textContent = p.handle;
        meta.appendChild(handleEl);
      }

      if (note.date) {
        var sep = document.createElement("span");
        sep.className = "note-sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = "·";
        meta.appendChild(sep);

        var dateEl = document.createElement("span");
        dateEl.className = "note-date";
        dateEl.textContent = note.date;
        meta.appendChild(dateEl);
      }

      var textEl = document.createElement("p");
      textEl.className = "note-text";
      textEl.textContent = t(note.text, lang);

      body.appendChild(meta);
      body.appendChild(textEl);

      li.appendChild(avatar);
      li.appendChild(body);
      listEl.appendChild(li);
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
    renderProfile(currentLang);
    renderInterests(currentLang, uiLang);
    renderTabs(uiLang);
    renderWorks(currentLang, uiLang);
    renderProjects(currentLang, uiLang);
    renderNotes(currentLang, uiLang);
    syncTabState();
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
      }, 80);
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
