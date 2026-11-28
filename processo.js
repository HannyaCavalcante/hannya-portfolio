/* ============================================================
   Página Processo — Hannya Cavalcante
   ============================================================ */
(function () {
  "use strict";

  function el(id) { return document.getElementById(id); }

  function initJourney() {
    var chapters = Array.prototype.slice.call(document.querySelectorAll(".proc-chapter"));
    var end      = el("procEnd");
    var pathFill = el("procPathFill");
    var path     = document.querySelector(".proc-path");
    var reduced  = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!chapters.length) return;

    /* Fecha a trilha no último marcador (a altura do bloco final varia) */
    function sizePath() {
      if (!path) return;
      var marks = document.querySelectorAll(".proc-chapter__mark");
      var last  = marks[marks.length - 1];
      if (!last) return;
      path.style.height = "auto";
      path.style.bottom = "auto";
      var pathTop  = path.getBoundingClientRect().top;
      var markRect = last.getBoundingClientRect();
      path.style.height = Math.max(0, markRect.top + markRect.height / 2 - pathTop) + "px";
    }

    if (reduced) {
      chapters.forEach(function (c) { c.classList.add("is-lit"); });
      if (end) end.classList.add("is-lit");
      if (pathFill) pathFill.style.height = "100%";
      sizePath();
      window.addEventListener("load", sizePath);
      window.addEventListener("resize", sizePath, { passive: true });
      return;
    }

    /* Acende cada capítulo ao entrar em cena */
    var litIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-lit");
          litIO.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -12% 0px" });

    chapters.forEach(function (c) { litIO.observe(c); });
    if (end) litIO.observe(end);

    /* Trilha preenche conforme o scroll atravessa a jornada */
    if (pathFill && path) {
      var ticking = false;

      function draw() {
        var rect = path.getBoundingClientRect();
        var mid  = window.innerHeight * 0.55;
        var pct  = (mid - rect.top) / rect.height * 100;
        pathFill.style.height = Math.max(0, Math.min(100, pct)) + "%";
        ticking = false;
      }

      window.addEventListener("scroll", function () {
        if (!ticking) { ticking = true; requestAnimationFrame(draw); }
      }, { passive: true });
      window.addEventListener("resize", function () { sizePath(); draw(); }, { passive: true });
      window.addEventListener("load", function () { sizePath(); draw(); });
      sizePath();
      draw();
    }
  }

  function initTheme() {
    var btn  = el("themeToggle");
    var sun  = btn ? btn.querySelector(".icon-sun")  : null;
    var moon = btn ? btn.querySelector(".icon-moon") : null;
    function apply(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (sun && moon) {
        sun.style.display  = theme === "dark" ? "none"  : "block";
        moon.style.display = theme === "dark" ? "block" : "none";
      }
      try { localStorage.setItem("hc-theme", theme); } catch (e) {}
    }
    // O escuro e o padrao do site. O claro continua a um clique, e a
    // escolha de quem visita vence o padrao nas proximas visitas.
    var saved = "dark";
    try { saved = localStorage.getItem("hc-theme") || "dark"; } catch (e) {}
    apply(saved);
    if (btn) {
      btn.addEventListener("click", function () {
        apply(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
    }
  }

  function initNav() {
    var burger = el("burger");
    var links  = el("navLinks");
    if (burger && links) burger.addEventListener("click", function () { links.classList.toggle("is-open"); });
    document.querySelectorAll("[data-link]").forEach(function (a) {
      a.addEventListener("click", function () { if (links) links.classList.remove("is-open"); });
    });
  }

  function initCursor() {
    var cur   = el("fcursor");
    var label = el("fcursorLabel");
    if (!cur) return;
    if (window.matchMedia("(pointer: coarse)").matches) { cur.style.display = "none"; return; }
    // O cursor nativo so e escondido no primeiro movimento do mouse, quando
    // finalmente sabemos onde ele esta. Escondendo antes disso a tela ficava
    // sem cursor nenhum ate a pessoa mexer o mouse, porque o cursor falso
    // nasce parado no canto superior esquerdo. Isso acontecia a cada
    // carregamento e a cada navegacao entre paginas.
    cur.classList.add("is-hidden");

    // Navegacao por teclado: o cursor falso fica parado onde o mouse parou e
    // so atrapalha, entao o escondemos no Tab e o trazemos de volta no
    // primeiro movimento do mouse. Nao use :focus-within no CSS para isso:
    // aquele seletor casa tambem com foco vindo de clique.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Tab") cur.classList.add("is-hidden");
    });
    window.addEventListener("mousemove", function (e) {
      document.documentElement.classList.add("has-fcursor");
      cur.classList.remove("is-hidden");
      cur.style.transform = "translate(" + (e.clientX - 3) + "px, " + (e.clientY - 2) + "px)";
    });
    document.addEventListener("mouseleave", function () { cur.classList.add("is-hidden"); });
    document.addEventListener("mouseenter", function () { cur.classList.remove("is-hidden"); });
    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest("[data-cursor], a, button, input");
      if (t) { cur.classList.add("is-active"); if (label) label.textContent = t.getAttribute("data-cursor-label") || "Ver"; }
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest("[data-cursor], a, button, input")) cur.classList.remove("is-active");
    });
  }

  function initYear() {
    var y = el("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initNav();
    initCursor();
    initYear();
    initJourney();
  });
})();
