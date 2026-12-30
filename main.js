/* ==========================================================================
   Daily Usage — landing page
   Lógica: renderização dos recursos/passos, tema claro/escuro e ano.
   ========================================================================== */

(function () {
  "use strict";

  /* --------------------------- Dados --------------------------------- */
  var FEATURES = [
    { icon: "widget", title: "Widgets em 3 tamanhos", text: "Pequeno (2×1), Médio (2×2) e Grande (4×2), redimensionáveis, com tempo de tela, desbloqueios e barra de limite diário." },
    { icon: "limit", title: "Limite diário inteligente", text: "Defina de 2h a 8h e veja a barra mudar de cor (verde, amarela, vermelha), com aviso ao exceder o limite." },
    { icon: "day", title: "Aba Diário", text: "Tempo total de tela, primeiro desbloqueio, períodos do dia (Madrugada, Manhã, Tarde, Noite) e lista de apps usados." },
    { icon: "week", title: "Aba Semanal", text: "Comparação justa com a semana anterior, gráficos interativos, ritmo acumulado e grade de consistência no mês." },
    { icon: "settings", title: "Aba Configuração", text: "Tema (automático/claro/escuro), idioma (PT/EN/ES/FR), notificações e personalização do widget com prévia ao vivo." },
    { icon: "update", title: "Atualizador integrado", text: "Busca novas versões no GitHub Releases e baixa e instala o APK direto pelo app." },
    { icon: "bell", title: "Notificações inteligentes", text: "Avisos de novas atualizações e resumo semanal toda segunda-feira às 8h." },
    { icon: "lock", title: "Privacidade local", text: "Todos os dados de uso são processados e salvos somente no seu aparelho." }
  ];

  var STEPS = [
    { title: "Baixe o APK", text: "Pegue o DailyUsage.apk na página de Releases do GitHub." },
    { title: "Instale no celular", text: "Instale em um Android 8.0 ou superior e abra o app." },
    { title: "Conceda o acesso", text: "O guia inicial ajuda a ativar o Acesso ao uso e adicionar o widget à tela inicial." }
  ];

  var ICONS = {
    widget: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    limit: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    day: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    week: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    settings: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    update: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
  };

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function iconSvg(name) {
    return (
      '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || "") +
      "</svg>"
    );
  }

  function renderFeature(f) {
    return (
      '<article class="feature-card">' +
        '<span class="feature-icon">' + iconSvg(f.icon) + "</span>" +
        '<h3 class="feature-title">' + escapeHtml(f.title) + "</h3>" +
        '<p class="feature-text">' + escapeHtml(f.text) + "</p>" +
      "</article>"
    );
  }

  function renderStep(s, i) {
    return (
      '<div class="step">' +
        '<span class="step-num" aria-hidden="true">' + (i + 1) + "</span>" +
        '<div class="step-body">' +
          '<h3 class="step-title">' + escapeHtml(s.title) + "</h3>" +
          '<p class="step-text">' + escapeHtml(s.text) + "</p>" +
        "</div>" +
      "</div>"
    );
  }

  /* --------------------------- Render -------------------------------- */
  var grid = document.getElementById("featuresGrid");
  if (grid) grid.innerHTML = FEATURES.map(renderFeature).join("");

  var steps = document.getElementById("stepsGrid");
  if (steps) steps.innerHTML = STEPS.map(renderStep).join("");

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --------------------------- Tema --------------------------------- */
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  var sunIcon = document.querySelector(".icon-sun");
  var moonIcon = document.querySelector(".icon-moon");
  var STORAGE_KEY = "daily-usage-theme";

  function getTheme() {
    try { return localStorage.getItem(STORAGE_KEY) || "auto"; }
    catch (e) { return "auto"; }
  }

  function effectiveTheme() {
    return getTheme() === "auto" ? (mq.matches ? "dark" : "light") : getTheme();
  }

  function applyTheme() {
    root.setAttribute("data-theme", getTheme());
    var isDark = effectiveTheme() === "dark";
    if (sunIcon) sunIcon.style.display = isDark ? "block" : "none";
    if (moonIcon) moonIcon.style.display = isDark ? "none" : "block";
    if (toggle) toggle.setAttribute("aria-label", isDark ? "Mudar para tema claro" : "Mudar para tema escuro");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      try { localStorage.setItem(STORAGE_KEY, effectiveTheme() === "dark" ? "light" : "dark"); }
      catch (e) { /* ignore */ }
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
