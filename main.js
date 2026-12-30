/* ==========================================================================
   Daily Usage — landing page
   Lógica: i18n (pt/en/es/fr), renderização e tema claro/escuro.
   ========================================================================== */

(function () {
  "use strict";

  /* --------------------------- Ícones -------------------------------- */
  var ICONS = {
    widget: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    limit: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    day: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    week: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    settings: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
  };

  var FEATURES = [
    { icon: "widget", title: "feat.widget.title", text: "feat.widget.text" },
    { icon: "limit", title: "feat.limit.title", text: "feat.limit.text" },
    { icon: "day", title: "feat.day.title", text: "feat.day.text" },
    { icon: "week", title: "feat.week.title", text: "feat.week.text" },
    { icon: "settings", title: "feat.settings.title", text: "feat.settings.text" },
    { icon: "bell", title: "feat.bell.title", text: "feat.bell.text" },
    { icon: "lock", title: "feat.lock.title", text: "feat.lock.text" }
  ];

  var STEPS = [
    { title: "step.1.title", text: "step.1.text" },
    { title: "step.2.title", text: "step.2.text" },
    { title: "step.3.title", text: "step.3.text" }
  ];

  /* --------------------------- i18n ---------------------------------- */
  var I18N = {
    pt: {
      "nav.recursos": "Recursos",
      "nav.instalar": "Instalar",
      "hero.eyebrow": "Android · Widget · Gratuito",
      "hero.title1": "Seu tempo de tela,",
      "hero.title2": "em tempo real",
      "hero.subtitle": "Acompanhe o tempo de tela ligado, os desbloqueios, os períodos do dia e a evolução semanal e mensal — tudo processado e salvo localmente no seu aparelho.",
      "hero.download": "Baixar APK",
      "hero.github": "Ver no GitHub",
      "widget.label": "TEMPO DE TELA",
      "widget.unlocks": "Desbloqueios",
      "widget.limit": "Limite: 4h",
      "features.title": "Recursos",
      "features.subtitle": "Tudo o que o Daily Usage oferece para você entender seu uso de tela.",
      "feat.widget.title": "Widgets em 3 tamanhos",
      "feat.widget.text": "Pequeno (2×1), Médio (2×2) e Grande (4×2), redimensionáveis, com tempo de tela, desbloqueios e barra de limite diário.",
      "feat.limit.title": "Limite diário inteligente",
      "feat.limit.text": "Defina de 2h a 8h e veja a barra mudar de cor (verde, amarela, vermelha), com aviso ao exceder o limite.",
      "feat.day.title": "Aba Diário",
      "feat.day.text": "Tempo total de tela, primeiro desbloqueio, períodos do dia (Madrugada, Manhã, Tarde, Noite) e lista de apps usados.",
      "feat.week.title": "Aba Semanal",
      "feat.week.text": "Comparação justa com a semana anterior, gráficos interativos, ritmo acumulado e grade de consistência no mês.",
      "feat.settings.title": "Aba Configuração",
      "feat.settings.text": "Tema (automático/claro/escuro), idioma (PT/EN/ES/FR), notificações e personalização do widget com prévia ao vivo.",
      "feat.bell.title": "Notificações inteligentes",
      "feat.bell.text": "Avisos de novas atualizações e resumo semanal toda segunda-feira às 8h.",
      "feat.lock.title": "Privacidade local",
      "feat.lock.text": "Todos os dados de uso são processados e salvos somente no seu aparelho.",
      "install.title": "Como instalar",
      "install.subtitle": "Em poucos passos você começa a acompanhar seu uso de tela.",
      "install.cta": "Baixar Daily Usage",
      "install.note": "Requer Android 8.0 ou superior",
      "step.1.title": "Baixe o APK",
      "step.1.text": "Pegue o DailyUsage.apk na página de Releases do GitHub.",
      "step.2.title": "Instale no celular",
      "step.2.text": "Instale em um Android 8.0 ou superior e abra o app.",
      "step.3.title": "Conceda o acesso",
      "step.3.text": "O guia inicial ajuda a ativar o Acesso ao uso e adicionar o widget à tela inicial.",
      "footer.copy": "© {year} Daily Usage · feito por",
      "footer.releases": "Releases"
    },

    en: {
      "nav.recursos": "Features",
      "nav.instalar": "Install",
      "hero.eyebrow": "Android · Widget · Free",
      "hero.title1": "Your screen time,",
      "hero.title2": "in real time",
      "hero.subtitle": "Track your screen-on time, unlocks, periods of the day, and weekly and monthly trends — everything processed and stored locally on your device.",
      "hero.download": "Download APK",
      "hero.github": "View on GitHub",
      "widget.label": "SCREEN TIME",
      "widget.unlocks": "Unlocks",
      "widget.limit": "Limit: 4h",
      "features.title": "Features",
      "features.subtitle": "Everything Daily Usage offers to help you understand your screen usage.",
      "feat.widget.title": "Widgets in 3 sizes",
      "feat.widget.text": "Small (2×1), Medium (2×2) and Large (4×2), resizable, with screen time, unlocks and a daily limit bar.",
      "feat.limit.title": "Smart daily limit",
      "feat.limit.text": "Set from 2h to 8h and watch the bar change color (green, yellow, red), with a warning when you exceed the limit.",
      "feat.day.title": "Daily tab",
      "feat.day.text": "Total screen time, first unlock, periods of the day (Early morning, Morning, Afternoon, Night) and the list of apps used.",
      "feat.week.title": "Weekly tab",
      "feat.week.text": "Fair comparison with the previous week, interactive charts, accumulated pace and a monthly consistency grid.",
      "feat.settings.title": "Settings tab",
      "feat.settings.text": "Theme (automatic/light/dark), language (PT/EN/ES/FR), notifications and widget customization with live preview.",
      "feat.bell.title": "Smart notifications",
      "feat.bell.text": "New update alerts and a weekly summary every Monday at 8 AM.",
      "feat.lock.title": "Local privacy",
      "feat.lock.text": "All usage data is processed and stored only on your device.",
      "install.title": "How to install",
      "install.subtitle": "In a few steps you can start tracking your screen usage.",
      "install.cta": "Download Daily Usage",
      "install.note": "Requires Android 8.0 or newer",
      "step.1.title": "Download the APK",
      "step.1.text": "Get DailyUsage.apk from the GitHub Releases page.",
      "step.2.title": "Install on your phone",
      "step.2.text": "Install on Android 8.0 or newer and open the app.",
      "step.3.title": "Grant access",
      "step.3.text": "The onboarding guide helps you enable Usage access and add the widget to your home screen.",
      "footer.copy": "© {year} Daily Usage · made by",
      "footer.releases": "Releases"
    },

    es: {
      "nav.recursos": "Funciones",
      "nav.instalar": "Instalar",
      "hero.eyebrow": "Android · Widget · Gratis",
      "hero.title1": "Tu tiempo de pantalla,",
      "hero.title2": "en tiempo real",
      "hero.subtitle": "Sigue el tiempo de pantalla encendida, los desbloqueos, los periodos del día y la evolución semanal y mensual — todo procesado y guardado localmente en tu dispositivo.",
      "hero.download": "Descargar APK",
      "hero.github": "Ver en GitHub",
      "widget.label": "TIEMPO DE PANTALLA",
      "widget.unlocks": "Desbloqueos",
      "widget.limit": "Límite: 4h",
      "features.title": "Funciones",
      "features.subtitle": "Todo lo que Daily Usage ofrece para ayudarte a entender tu uso de pantalla.",
      "feat.widget.title": "Widgets en 3 tamaños",
      "feat.widget.text": "Pequeño (2×1), Mediano (2×2) y Grande (4×2), redimensionables, con tiempo de pantalla, desbloqueos y barra de límite diario.",
      "feat.limit.title": "Límite diario inteligente",
      "feat.limit.text": "Define de 2h a 8h y mira la barra cambiar de color (verde, amarilla, roja), con aviso al superar el límite.",
      "feat.day.title": "Pestaña Diario",
      "feat.day.text": "Tiempo total de pantalla, primer desbloqueo, periodos del día (Madrugada, Mañana, Tarde, Noche) y lista de apps usadas.",
      "feat.week.title": "Pestaña Semanal",
      "feat.week.text": "Comparación justa con la semana anterior, gráficos interactivos, ritmo acumulado y cuadrícula de consistencia mensual.",
      "feat.settings.title": "Pestaña Configuración",
      "feat.settings.text": "Tema (automático/claro/oscuro), idioma (PT/EN/ES/FR), notificaciones y personalización del widget con vista previa en vivo.",
      "feat.bell.title": "Notificaciones inteligentes",
      "feat.bell.text": "Avisos de nuevas actualizaciones y resumen semanal cada lunes a las 8h.",
      "feat.lock.title": "Privacidad local",
      "feat.lock.text": "Todos los datos de uso se procesan y guardan solo en tu dispositivo.",
      "install.title": "Cómo instalar",
      "install.subtitle": "En pocos pasos empiezas a seguir tu uso de pantalla.",
      "install.cta": "Descargar Daily Usage",
      "install.note": "Requiere Android 8.0 o superior",
      "step.1.title": "Descarga el APK",
      "step.1.text": "Descarga DailyUsage.apk desde la página de Releases de GitHub.",
      "step.2.title": "Instala en el celular",
      "step.2.text": "Instala en un Android 8.0 o superior y abre la app.",
      "step.3.title": "Concede el acceso",
      "step.3.text": "La guía inicial te ayuda a activar el Acceso de uso y añadir el widget a la pantalla de inicio.",
      "footer.copy": "© {year} Daily Usage · hecho por",
      "footer.releases": "Versiones"
    },

    fr: {
      "nav.recursos": "Fonctionnalités",
      "nav.instalar": "Installer",
      "hero.eyebrow": "Android · Widget · Gratuit",
      "hero.title1": "Votre temps d'écran,",
      "hero.title2": "en temps réel",
      "hero.subtitle": "Suivez votre temps d'écran allumé, vos déverrouillages, les périodes de la journée et l'évolution hebdomadaire et mensuelle — le tout traité et enregistré localement sur votre appareil.",
      "hero.download": "Télécharger l'APK",
      "hero.github": "Voir sur GitHub",
      "widget.label": "TEMPS D'ÉCRAN",
      "widget.unlocks": "Déverrouillages",
      "widget.limit": "Limite : 4h",
      "features.title": "Fonctionnalités",
      "features.subtitle": "Tout ce que Daily Usage offre pour vous aider à comprendre votre usage d'écran.",
      "feat.widget.title": "Widgets en 3 tailles",
      "feat.widget.text": "Petit (2×1), Moyen (2×2) et Grand (4×2), redimensionnables, avec temps d'écran, déverrouillages et barre de limite quotidienne.",
      "feat.limit.title": "Limite quotidienne intelligente",
      "feat.limit.text": "Définissez de 2h à 8h et voyez la barre changer de couleur (vert, jaune, rouge), avec un avertissement en cas de dépassement.",
      "feat.day.title": "Onglet Quotidien",
      "feat.day.text": "Temps d'écran total, premier déverrouillage, périodes de la journée (Aube, Matin, Après-midi, Nuit) et liste des apps utilisées.",
      "feat.week.title": "Onglet Hebdomadaire",
      "feat.week.text": "Comparaison équitable avec la semaine précédente, graphiques interactifs, rythme cumulé et grille de régularité mensuelle.",
      "feat.settings.title": "Onglet Configuration",
      "feat.settings.text": "Thème (automatique/clair/sombre), langue (PT/EN/ES/FR), notifications et personnalisation du widget avec aperçu en direct.",
      "feat.bell.title": "Notifications intelligentes",
      "feat.bell.text": "Alertes de nouvelles mises à jour et résumé hebdomadaire chaque lundi à 8h.",
      "feat.lock.title": "Confidentialité locale",
      "feat.lock.text": "Toutes les données d'usage sont traitées et enregistrées uniquement sur votre appareil.",
      "install.title": "Comment installer",
      "install.subtitle": "En quelques étapes, commencez à suivre votre usage d'écran.",
      "install.cta": "Télécharger Daily Usage",
      "install.note": "Nécessite Android 8.0 ou version ultérieure",
      "step.1.title": "Téléchargez l'APK",
      "step.1.text": "Récupérez DailyUsage.apk sur la page Releases de GitHub.",
      "step.2.title": "Installez sur votre téléphone",
      "step.2.text": "Installez sur Android 8.0 ou plus et ouvrez l'app.",
      "step.3.title": "Autorisez l'accès",
      "step.3.text": "Le guide de démarrage vous aide à activer l'Accès à l'utilisation et à ajouter le widget à l'écran d'accueil.",
      "footer.copy": "© {year} Daily Usage · créé par",
      "footer.releases": "Versions"
    }
  };

  /* --------------------------- Util ---------------------------------- */
  var SUPPORTED = ["pt", "en", "es", "fr"];
  var year = new Date().getFullYear();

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

  function t(lang, key) {
    var dict = I18N[lang] || I18N.pt;
    return dict[key] != null ? dict[key] : (I18N.pt[key] || key);
  }

  function renderFeature(f, lang) {
    return (
      '<article class="feature-card">' +
        '<span class="feature-icon">' + iconSvg(f.icon) + "</span>" +
        '<h3 class="feature-title">' + escapeHtml(t(lang, f.title)) + "</h3>" +
        '<p class="feature-text">' + escapeHtml(t(lang, f.text)) + "</p>" +
      "</article>"
    );
  }

  function renderStep(s, i, lang) {
    return (
      '<div class="step">' +
        '<span class="step-num" aria-hidden="true">' + (i + 1) + "</span>" +
        '<div class="step-body">' +
          '<h3 class="step-title">' + escapeHtml(t(lang, s.title)) + "</h3>" +
          '<p class="step-text">' + escapeHtml(t(lang, s.text)) + "</p>" +
        "</div>" +
      "</div>"
    );
  }

  /* --------------------------- Idioma -------------------------------- */
  var LANG_KEY = "daily-usage-lang";
  var langSelect = document.getElementById("langSelect");

  function detectLang() {
    var nav = (navigator.language || navigator.userLanguage || "pt").toLowerCase();
    var code = nav.slice(0, 2);
    return SUPPORTED.indexOf(code) >= 0 ? code : "pt";
  }

  function getLang() {
    try { return localStorage.getItem(LANG_KEY) || "auto"; }
    catch (e) { return "auto"; }
  }

  function effectiveLang() {
    var l = getLang();
    return l === "auto" ? detectLang() : l;
  }

  function applyLang() {
    var lang = effectiveLang();
    document.documentElement.setAttribute("lang", lang === "pt" ? "pt-BR" : lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = t(lang, el.getAttribute("data-i18n"));
      if (val != null) el.textContent = val.replace("{year}", year);
    });

    var grid = document.getElementById("featuresGrid");
    if (grid) grid.innerHTML = FEATURES.map(function (f) { return renderFeature(f, lang); }).join("");

    var steps = document.getElementById("stepsGrid");
    if (steps) steps.innerHTML = STEPS.map(function (s, i) { return renderStep(s, i, lang); }).join("");

    if (langSelect) langSelect.value = getLang();
  }

  if (langSelect) {
    langSelect.addEventListener("change", function () {
      try { localStorage.setItem(LANG_KEY, langSelect.value); }
      catch (e) { /* ignore */ }
      applyLang();
    });
  }

  /* --------------------------- Tema --------------------------------- */
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  var sunIcon = document.querySelector(".icon-sun");
  var moonIcon = document.querySelector(".icon-moon");
  var THEME_KEY = "daily-usage-theme";

  function getTheme() {
    try { return localStorage.getItem(THEME_KEY) || "auto"; }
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
      try { localStorage.setItem(THEME_KEY, effectiveTheme() === "dark" ? "light" : "dark"); }
      catch (e) { /* ignore */ }
      applyTheme();
    });
  }

  function onSystemChange() {
    if (getTheme() === "auto") applyTheme();
  }
  if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
  else if (mq.addListener) mq.addListener(onSystemChange);

  applyLang();
  applyTheme();
})();
