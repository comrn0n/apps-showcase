/* ==========================================================================
   Apps Showcase — lógica de renderização, tema claro/escuro e navegação
   ========================================================================== */

(function () {
  "use strict";

  var data = window.APPS_SHOWCASE || {};
  var CONFIG = data.CONFIG || {};
  var APPS = data.APPS || [];

  /* ----------------------------- Config ----------------------------- */
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var key = el.getAttribute("data-config");
    var value = CONFIG[key];
    if (value == null) return;
    if (el.tagName === "A") {
      el.setAttribute("href", value);
    } else {
      el.textContent = value;
    }
  });

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var countEl = document.getElementById("appCount");
  if (countEl) {
    countEl.textContent = APPS.length + (APPS.length === 1 ? " app" : " apps");
  }

  /* --------------------------- Ícones ------------------------------- */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderIcon(app) {
    if (app.icon === "daily-usage") {
      return (
        '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' +
        escapeHtml(app.name) +
        '">' +
        '<defs><linearGradient id="g-' + app.id + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#7C7CFF"/><stop offset="1" stop-color="#5B5BF0"/>' +
        "</linearGradient></defs>" +
        '<rect width="64" height="64" rx="16" fill="url(#g-' + app.id + ')"/>' +
        '<circle cx="32" cy="29" r="13" fill="none" stroke="#fff" stroke-width="3.4"/>' +
        '<path d="M32 21.5v7.5l6 4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<rect x="13" y="49" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.35)"/>' +
        '<rect x="13" y="49" width="25" height="5" rx="2.5" fill="#fff"/>' +
        "</svg>"
      );
    }

    // Ícone genérico (fallback) — grade de apps
    return (
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' +
      escapeHtml(app.name) +
      '">' +
      '<defs><linearGradient id="g-' + app.id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#7C7CFF"/><stop offset="1" stop-color="#5B5BF0"/>' +
      "</linearGradient></defs>" +
      '<rect width="64" height="64" rx="16" fill="url(#g-' + app.id + ')"/>' +
      '<rect x="14" y="14" width="16" height="16" rx="5" fill="#fff"/>' +
      '<rect x="34" y="14" width="16" height="16" rx="5" fill="#fff" opacity="0.6"/>' +
      '<rect x="14" y="34" width="16" height="16" rx="5" fill="#fff" opacity="0.6"/>' +
      '<rect x="34" y="34" width="16" height="16" rx="5" fill="#fff"/>' +
      "</svg>"
    );
  }

  /* --------------------------- Cards -------------------------------- */
  function renderApp(app) {
    var tags = (app.tags || []).map(function (t) {
      return '<span class="tag">' + escapeHtml(t) + "</span>";
    }).join("");

    var metaParts = [];
    if (app.version) metaParts.push("v" + escapeHtml(app.version));
    if (app.platform) metaParts.push(escapeHtml(app.platform));
    var meta = metaParts.join(" · ");

    var buttons = [];
    if (app.links && app.links.github) {
      buttons.push(
        '<a class="btn btn-primary" href="' + escapeHtml(app.links.github) +
        '" target="_blank" rel="noopener">GitHub ↗</a>'
      );
    }
    if (app.links && app.links.download) {
      buttons.push(
        '<a class="btn btn-secondary" href="' + escapeHtml(app.links.download) +
        '" target="_blank" rel="noopener">Baixar APK</a>'
      );
    }

    return (
      '<article class="app-card" style="--accent:' + escapeHtml(app.accent || "#5B5BF0") + '">' +
        '<span class="app-card-bar" aria-hidden="true"></span>' +
        '<div class="app-card-top">' +
          '<div class="app-icon">' + renderIcon(app) + "</div>" +
          '<div class="app-head">' +
            '<h3 class="app-name">' + escapeHtml(app.name) + "</h3>" +
            '<p class="app-meta">' + meta + "</p>" +
          "</div>" +
        "</div>" +
        '<p class="app-tagline">' + escapeHtml(app.tagline || "") + "</p>" +
        '<p class="app-description">' + escapeHtml(app.description || "") + "</p>" +
        '<div class="app-tags">' + tags + "</div>" +
        '<div class="app-actions">' + buttons.join("") + "</div>" +
      "</article>"
    );
  }

  var grid = document.getElementById("appsGrid");
  if (grid) {
    grid.innerHTML = APPS.map(renderApp).join("");
  }

  /* --------------------------- Tema --------------------------------- */
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  var sunIcon = document.querySelector(".icon-sun");
  var moonIcon = document.querySelector(".icon-moon");
  var STORAGE_KEY = "apps-showcase-theme";

  function getTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY) || "auto";
    } catch (e) {
      return "auto";
    }
  }

  function setTheme(t) {
    root.setAttribute("data-theme", t);
  }

  function effectiveTheme() {
    return getTheme() === "auto" ? (mq.matches ? "dark" : "light") : getTheme();
  }

  function applyTheme() {
    setTheme(getTheme());
    var isDark = effectiveTheme() === "dark";
    if (sunIcon) sunIcon.style.display = isDark ? "block" : "none";
    if (moonIcon) moonIcon.style.display = isDark ? "none" : "block";
    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        isDark ? "Mudar para tema claro" : "Mudar para tema escuro"
      );
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          effectiveTheme() === "dark" ? "light" : "dark"
        );
      } catch (e) {
        /* ignore */
      }
      applyTheme();
    });
  }

  function onSystemChange() {
    if (getTheme() === "auto") applyTheme();
  }

  if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
  else if (mq.addListener) mq.addListener(onSystemChange);

  applyTheme();
})();
