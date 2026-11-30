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

  function createIconSvg(iconName) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "15");
    svg.setAttribute("height", "15");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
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

  function isExternalHref(href) {
    return typeof href === "string" && /^https?:\/\//i.test(href);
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

  function renderNav(lang) {
    var navEl = document.getElementById("site-nav");
    if (!navEl) {
      return;
    }
    clearNode(navEl);
    var items = content.nav || [];
    items.forEach(function (item) {
      var sectionListMap = {
        works: content.works,
        projects: content.projects,
        notes: content.notes
      };
      if (sectionListMap[item.id] && sectionListMap[item.id].length === 0) {
        return;
      }
      var a = document.createElement("a");
      a.href = "#" + item.id;
      a.textContent = t(item.label, lang);
      navEl.appendChild(a);
    });
  }

  function renderProfile(lang) {
    var p = content.profile;
    document.getElementById("brand-name").textContent = p.name;
    document.getElementById("hero-name").textContent = p.name;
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
    (p.links || []).forEach(function (link) {
      var a = document.createElement("a");
      a.className = "pill-link";
      a.href = link.href;
      if (isExternalHref(link.href)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.appendChild(createIconSvg(link.icon));
      var span = document.createElement("span");
      span.textContent = t(link.label, lang);
      a.appendChild(span);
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

  function renderWorks(lang, uiLang) {
    var section = document.getElementById("works");
    var heading = document.getElementById("works-heading");
    var listEl = document.getElementById("works-list");
    var items = content.works || [];

    if (items.length === 0) {
      section.classList.add("is-hidden");
      return;
    }
    section.classList.remove("is-hidden");
    heading.textContent = uiLang.sections.works;
    clearNode(listEl);

    items.forEach(function (work) {
      var article = document.createElement("article");
      article.className = "work-item";

      var metaCol = document.createElement("div");
      metaCol.className = "work-meta-col";
      var yearEl = document.createElement("span");
      yearEl.className = "work-year";
      yearEl.textContent = work.year || "";
      metaCol.appendChild(yearEl);

      var bodyCol = document.createElement("div");
      bodyCol.className = "work-body-col";

      var headerLine = document.createElement("div");
      headerLine.className = "work-header-line";

      var titleEl = document.createElement("h3");
      titleEl.className = "work-title";
      titleEl.textContent = t(work.title, lang);
      headerLine.appendChild(titleEl);

      var statusText = t(work.status, lang);
      if (statusText) {
        var badge = document.createElement("span");
        badge.className = "work-status";
        badge.textContent = statusText;
        headerLine.appendChild(badge);
      }
      bodyCol.appendChild(headerLine);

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
          a.textContent = t(lnk.label, lang);
          if (isExternalHref(lnk.href)) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
          }
          linksRow.appendChild(a);
        });
        bodyCol.appendChild(linksRow);
      }

      article.appendChild(metaCol);
      article.appendChild(bodyCol);
      listEl.appendChild(article);
    });
  }

  function renderProjects(lang, uiLang) {
    var section = document.getElementById("projects");
    var heading = document.getElementById("projects-heading");
    var gridEl = document.getElementById("projects-grid");
    var items = content.projects || [];

    if (items.length === 0) {
      section.classList.add("is-hidden");
      return;
    }
    section.classList.remove("is-hidden");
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

      var tagText = t(proj.tag, lang);
      if (tagText) {
        var tagEl = document.createElement("span");
        tagEl.className = "project-tag";
        tagEl.textContent = tagText;
        top.appendChild(tagEl);
      }

      var descEl = document.createElement("p");
      descEl.className = "project-desc";
      descEl.textContent = t(proj.description, lang);

      card.appendChild(top);
      card.appendChild(descEl);
      gridEl.appendChild(card);
    });
  }

  function renderNotes(lang, uiLang) {
    var section = document.getElementById("notes");
    var heading = document.getElementById("notes-heading");
    var listEl = document.getElementById("notes-list");
    var items = content.notes || [];

    if (items.length === 0) {
      section.classList.add("is-hidden");
      return;
    }
    section.classList.remove("is-hidden");
    heading.textContent = uiLang.sections.notes;
    clearNode(listEl);

    items.forEach(function (note) {
      var li = document.createElement("li");
      li.className = "note-item";

      var dateEl = document.createElement("span");
      dateEl.className = "note-date";
      dateEl.textContent = note.date || "";

      var textEl = document.createElement("span");
      textEl.className = "note-text";
      textEl.textContent = t(note.text, lang);

      li.appendChild(dateEl);
      li.appendChild(textEl);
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
    renderNav(currentLang);
    renderProfile(currentLang);
    renderInterests(currentLang, uiLang);
    renderWorks(currentLang, uiLang);
    renderProjects(currentLang, uiLang);
    renderNotes(currentLang, uiLang);
    renderFooter(uiLang);
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", function () {
      renderAll(currentLang === "zh" ? "en" : "zh");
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
