/* =========================================================
   SeuCode Club — layout compartilhado (topo + rodapé)
   Edite aqui os links, e-mail e textos globais do site.
   ========================================================= */

(function () {
  "use strict";

  var SITE = {
    name: "SeuCode",
    email: "contato@seucode.ai",
    nav: [
      { key: "recursos", label: "Recursos", href: "recursos.html" },
      { key: "planos", label: "Planos", href: "planos.html" },
      { key: "faq", label: "FAQ", href: "faq.html" },
      { key: "contato", label: "Contato", href: "contato.html" }
    ],
    loginHref: "entrar.html",
    cta: { label: "Assinar agora", href: "criar-conta.html?plano=anual" }
  };

  var page = document.body.getAttribute("data-page") || "";
  var activeKey = page === "conta" || page === "obrigado" ? "planos" : page;

  var icon = function (name, cls) {
    return (
      '<svg class="icon ' +
      (cls || "") +
      '" aria-hidden="true"><use href="#i-' +
      name +
      '"></use></svg>'
    );
  };

  var navLinks = SITE.nav
    .map(function (item) {
      var active = item.key === activeKey;
      return (
        '<li><a class="nav-link' +
        (active ? " is-active" : "") +
        '" href="' +
        item.href +
        '"' +
        (active ? ' aria-current="page"' : "") +
        ">" +
        item.label +
        "</a></li>"
      );
    })
    .join("");

  var header =
    '<div class="topbar">' +
    '<span class="topbar-long">Lançamento do clube: <strong>2 meses grátis</strong> no plano anual.</span> ' +
    '<a href="planos.html">Ver planos ' +
    icon("arrow") +
    "</a></div>" +
    '<header class="site-header" id="topo">' +
    '<div class="container header-inner">' +
    '<a class="brand" href="index.html" aria-label="SeuCode — página inicial">' +
    '<img src="assets/img/code-logo.png" width="38" height="38" alt="" />' +
    '<span class="brand-word">Seu<span>Code</span></span>' +
    '<span class="brand-tag">CLUB</span>' +
    "</a>" +
    '<nav class="nav" id="primary-nav" aria-label="Navegação principal">' +
    '<ul class="nav-list">' +
    navLinks +
    "</ul>" +
    '<div class="nav-mobile-actions">' +
    '<a class="btn btn-ghost" href="' +
    SITE.loginHref +
    '">Entrar</a>' +
    '<a class="btn btn-primary" href="' +
    SITE.cta.href +
    '">' +
    SITE.cta.label +
    "</a>" +
    "</div>" +
    "</nav>" +
    '<div class="header-actions">' +
    '<a class="btn btn-quiet" href="' +
    SITE.loginHref +
    '">Entrar</a>' +
    '<a class="btn btn-primary btn-sm" href="' +
    SITE.cta.href +
    '">' +
    SITE.cta.label +
    "</a>" +
    '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Abrir menu">' +
    icon("menu", "icon-menu") +
    icon("x", "icon-close") +
    "</button>" +
    "</div>" +
    "</div>" +
    "</header>";

  var footer =
    '<footer class="site-footer">' +
    '<div class="container">' +
    '<div class="footer-top">' +
    '<div class="footer-brand">' +
    '<a class="brand" href="index.html" aria-label="SeuCode — página inicial">' +
    '<img src="assets/img/code-logo.png" width="34" height="34" alt="" />' +
    '<span class="brand-word">Seu<span>Code</span></span>' +
    "</a>" +
    "<p>O clube de código com IA que programa junto: modelos de ponta, agente autônomo, voz em português e um tema Matrix para chamar de seu.</p>" +
    '<form class="newsletter" data-newsletter novalidate>' +
    '<label for="newsletter-email">Novidades do clube, sem spam.</label>' +
    '<div class="newsletter-row">' +
    '<input class="control" id="newsletter-email" type="email" name="email" placeholder="seu@email.com" required autocomplete="email" />' +
    '<button class="btn btn-primary" type="submit">Assinar</button>' +
    "</div>" +
    '<p class="form-status" role="status"></p>' +
    "</form>" +
    "</div>" +
    '<nav class="footer-col" aria-label="Produto">' +
    "<h4>Produto</h4>" +
    '<a href="recursos.html">Recursos</a>' +
    '<a href="planos.html">Planos</a>' +
    '<a href="recursos.html#desktop">SeuCode Desktop</a>' +
    '<a href="recursos.html#novidades">Novidades</a>' +
    "</nav>" +
    '<nav class="footer-col" aria-label="Clube">' +
    "<h4>Clube</h4>" +
    '<a href="contato.html#comunidade">Comunidade</a>' +
    '<a href="contato.html">Suporte</a>' +
    '<a href="faq.html">Perguntas frequentes</a>' +
    '<a href="mailto:' +
    SITE.email +
    '">' +
    SITE.email +
    "</a>" +
    "</nav>" +
    '<nav class="footer-col footer-col--legal" aria-label="Legal">' +
    "<h4>Legal</h4>" +
    '<a href="termos.html">Termos de uso</a>' +
    '<a href="privacidade.html">Privacidade</a>' +
    '<a href="seguranca.html">Segurança</a>' +
    '<a href="contato.html">Contato</a>' +
    "</nav>" +
    "</div>" +
    '<div class="footer-bottom">' +
    "<p>© " +
    new Date().getFullYear() +
    " SeuCode. Todos os direitos reservados.</p>" +
    '<span class="footer-made"><span class="dot"></span> feito com SeuCode</span>' +
    "</div>" +
    "</div>" +
    "</footer>";

  var sprite =
    '<svg class="svg-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
    '<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></symbol>' +
    '<symbol id="i-arrow-up-right" viewBox="0 0 24 24"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></symbol>' +
    '<symbol id="i-x" viewBox="0 0 24 24"><path d="m6 6 12 12"/><path d="M18 6 6 18"/></symbol>' +
    '<symbol id="i-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>' +
    '<symbol id="i-mic" viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1"/><path d="M12 19v3"/><path d="M8 22h8"/></symbol>' +
    '<symbol id="i-sparkles" viewBox="0 0 24 24"><path d="m12 3 1.7 4.6L18 9.3l-4.3 1.7L12 15.6l-1.7-4.6L6 9.3l4.3-1.7L12 3Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/><path d="M5 3l.6 1.4L7 5l-1.4.6L5 7l-.6-1.4L3 5l1.4-.6L5 3Z"/></symbol>' +
    '<symbol id="i-code" viewBox="0 0 24 24"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/></symbol>' +
    '<symbol id="i-terminal" viewBox="0 0 24 24"><path d="m4 17 6-6-6-6"/><path d="M12 19h8"/></symbol>' +
    '<symbol id="i-git" viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="6" r="3"/><path d="M6 9v6"/><path d="M18 9a9 9 0 0 1-9 9"/></symbol>' +
    '<symbol id="i-puzzle" viewBox="0 0 24 24"><path d="M9 3h6v3.2a1.8 1.8 0 1 0 3.6 0V6H21v6h-3.2a1.8 1.8 0 1 0 0 3.6H21v5.4h-5.4v-3.2a1.8 1.8 0 1 0-3.6 0V21H6v-5.4H3v-6h3V6h3V3Z"/></symbol>' +
    '<symbol id="i-grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></symbol>' +
    '<symbol id="i-cpu" viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3"/><path d="M15 2v3"/><path d="M9 19v3"/><path d="M15 19v3"/><path d="M2 9h3"/><path d="M2 15h3"/><path d="M19 9h3"/><path d="M19 15h3"/></symbol>' +
    '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></symbol>' +
    '<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="7" r="4"/><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></symbol>' +
    '<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/></symbol>' +
    '<symbol id="i-monitor" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></symbol>' +
    '<symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z"/></symbol>' +
    '<symbol id="i-play" viewBox="0 0 24 24"><path d="m6 3 14 9-14 9V3Z"/></symbol>' +
    '<symbol id="i-download" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></symbol>' +
    '<symbol id="i-card" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></symbol>' +
    '<symbol id="i-lock" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></symbol>' +
    '<symbol id="i-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></symbol>' +
    '<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>' +
    '<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></symbol>' +
    '<symbol id="i-external" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></symbol>' +
    '<symbol id="i-book" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></symbol>' +
    '<symbol id="i-star" viewBox="0 0 24 24"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z"/></symbol>' +
    '<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></symbol>' +
    '<symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></symbol>' +
    '<symbol id="i-command" viewBox="0 0 24 24"><path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6Z"/></symbol>' +
    '<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></symbol>' +
    '<symbol id="i-rocket" viewBox="0 0 24 24"><path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.8-.9.8-2.3-.1-3.2-.9-.9-2.1-.9-2.9.2Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.7 12.7 0 0 1 21 3a12.7 12.7 0 0 1-5.1 10A22 22 0 0 1 12 15Z"/><path d="M9 12H4s.5-3 2-4h5"/><path d="M12 15v5s3-.5 4-2v-5"/></symbol>' +
    '<symbol id="i-file" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></symbol>' +
    '<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z"/></symbol>' +
    '<symbol id="i-wand" viewBox="0 0 24 24"><path d="m15 4 5 5L8 21l-5-5L15 4Z"/><path d="m14 5 5 5"/><path d="M19 2v3"/><path d="M17.5 3.5h3"/><path d="M6 3v2"/><path d="M5 4h2"/></symbol>' +
    '<symbol id="i-alert" viewBox="0 0 24 24"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></symbol>' +
    '<symbol id="i-folder" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></symbol>' +
    '<symbol id="i-send" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></symbol>' +
    '<symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></symbol>' +
    '<symbol id="i-key" viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 9-9"/><path d="m17 6 3 3"/><path d="m14 9 3 3"/></symbol>' +
    '<symbol id="i-log-in" viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5"/><path d="M15 12H3"/></symbol>' +
    "</svg>";

  var headerEl = document.getElementById("site-header");
  var footerEl = document.getElementById("site-footer");

  if (headerEl) headerEl.innerHTML = header;
  if (footerEl) footerEl.innerHTML = footer;

  if (document.body && !document.querySelector(".svg-sprite")) {
    document.body.insertAdjacentHTML("afterbegin", sprite);
  }

  /* ---------- Chuva Matrix (canvas sutil) ---------- */

  if (document.body && !document.querySelector(".matrix-rain")) {
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<canvas class="matrix-rain" aria-hidden="true"></canvas>'
    );
  }

  function startMatrixRain() {
    var canvas = document.querySelector(".matrix-rain");
    var reduce = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : { matches: false };

    if (!canvas || !canvas.getContext) return;

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var glyphs =
      "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF{}[]<>/+=*#$%&";
    var fontSize = 13;
    var columnWidth = 26;
    var columns = [];
    var width = 0;
    var height = 0;
    var lastFrame = 0;
    var raf = 0;
    var reduced = reduce.matches;
    var frameGap = reduced ? 95 : 62;

    function randomChar() {
      return glyphs.charAt(Math.floor(Math.random() * glyphs.length));
    }

    function resetColumn(col, spread) {
      col.y = spread
        ? Math.random() * (height / fontSize + 20) - 10
        : -Math.random() * 16;
      var pace = reduced ? 0.4 : 1;
      col.speed = (0.08 + Math.random() * 0.22) * pace;
      col.length = 5 + Math.floor(Math.random() * 7);
      col.chars = [];
      col.lastRow = null;
      col.yellow = Math.random() < 0.12;
      for (var k = 0; k < col.length; k++) col.chars.push(randomChar());
    }

    function paint() {
      ctx.clearRect(0, 0, width, height);

      for (var i = 0; i < columns.length; i++) {
        var col = columns[i];
        var x = i * columnWidth + 4;
        var headRow = Math.floor(col.y);

        for (var j = 0; j < col.length; j++) {
          var y = (headRow - j) * fontSize;
          if (y < -fontSize || y > height) continue;
          if (j === 0) {
            ctx.fillStyle = col.yellow
              ? "rgba(255, 222, 89, 0.55)"
              : "rgba(168, 236, 192, 0.5)";
          } else {
            var alpha = 0.16 * (1 - j / col.length);
            ctx.fillStyle = "rgba(111, 213, 152, " + alpha.toFixed(3) + ")";
          }
          ctx.fillText(col.chars[j], x, y);
        }
      }
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      ctx.font = fontSize + "px 'JetBrains Mono', 'Cascadia Code', monospace";
      ctx.textBaseline = "top";
      columns = [];
      var count = Math.ceil(width / columnWidth) + 1;
      for (var i = 0; i < count; i++) {
        var col = {};
        resetColumn(col, true);
        columns.push(col);
      }
      paint();
    }

    function tick(now) {
      raf = window.requestAnimationFrame(tick);
      if (document.hidden) return;
      if (now - lastFrame < frameGap) return;
      lastFrame = now;

      for (var i = 0; i < columns.length; i++) {
        var col = columns[i];
        col.y += col.speed;
        var headRow = Math.floor(col.y);

        if (headRow !== col.lastRow) {
          col.chars.unshift(randomChar());
          col.chars.length = col.length;
          col.lastRow = headRow;
        }

        if ((headRow - col.length) * fontSize > height) {
          resetColumn(col, false);
        }
      }

      paint();
    }

    function start() {
      if (!raf) raf = window.requestAnimationFrame(tick);
    }

    function boot() {
      resize();
      start();
    }

    var resizeTimer = 0;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 220);
    });

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) lastFrame = 0;
    });

    if (reduce.addEventListener) {
      reduce.addEventListener("change", function (event) {
        reduced = event.matches;
        frameGap = reduced ? 95 : 62;
        lastFrame = 0;
      });
    }

    boot();
  }

  startMatrixRain();
})();
