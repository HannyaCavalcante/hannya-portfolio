/* ============================================================
   Comportamento comum a todas as páginas
   Tema, menu no celular, link ativo, animação de entrada,
   contagem dos números, bolinhas do topo, cursor e ano no rodapé.
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Tema: escuro por padrão; a escolha de quem visita fica salva. */
  function initTheme() {
    var root = document.documentElement;
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = root.dataset.theme === "light" ? "dark" : "light";
        root.dataset.theme = next;
        try { localStorage.setItem("hc-theme", next); } catch (e) {}
      });
    });
  }

  /* Menu no celular */
  function initMenu() {
    var btn = document.querySelector("[data-menu-toggle]");
    var list = btn && document.getElementById(btn.getAttribute("aria-controls"));
    if (!list) return;

    function setOpen(open) {
      list.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    }
    btn.addEventListener("click", function () { setOpen(!list.classList.contains("is-open")); });
    list.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* Marca no menu a seção que está na tela (só na Home). */
  function initScrollSpy() {
    var links = document.querySelectorAll("[data-spy]");
    if (!links.length || !("IntersectionObserver" in window)) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          if (a.hash === "#" + entry.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    links.forEach(function (a) {
      var section = document.querySelector(a.hash);
      if (section) io.observe(section);
    });
  }

  /* Itens de uma mesma lista entram um depois do outro: cada um
     recebe a sua posição em --i, que o CSS usa como atraso. */
  function stagger(el) {
    if (el.style.getPropertyValue("--i")) return;
    var item = el.closest("li") || el;
    var index = item.parentElement ? Array.prototype.indexOf.call(item.parentElement.children, item) : 0;
    if (index > 0) el.style.setProperty("--i", index % 6);
  }

  /* Entrada suave dos blocos. Exposto para a página de case,
     que monta o conteúdo depois do carregamento. */
  function observeReveal(scope) {
    var items = (scope || document).querySelectorAll(".reveal:not(.in-view)");
    items.forEach(stagger);
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in-view"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* Cursor no estilo Figma. O cursor nativo só some no primeiro
     movimento do mouse, para a tela nunca ficar sem ponteiro. */
  function initCursor() {
    var cursor = document.querySelector(".fcursor");
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;
    var interactive = "a, button, input, [data-cursor]";
    cursor.classList.add("is-hidden");

    window.addEventListener("mousemove", function (e) {
      document.documentElement.classList.add("has-fcursor");
      cursor.classList.remove("is-hidden");
      cursor.style.transform = "translate(" + (e.clientX - 3) + "px," + (e.clientY - 2) + "px)";
    }, { passive: true });
    document.addEventListener("mouseleave", function () { cursor.classList.add("is-hidden"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Tab") cursor.classList.add("is-hidden"); });
    document.addEventListener("mouseover", function (e) { cursor.classList.toggle("is-active", !!e.target.closest(interactive)); });
  }

  /* Números contam de zero até o valor quando aparecem na tela.
     O valor final já está no HTML, então sem JavaScript nada muda. */
  function initCountUp() {
    var items = document.querySelectorAll("[data-count]");
    if (reduceMotion || !items.length || !("IntersectionObserver" in window)) return;

    function run(el) {
      var target = Number(el.dataset.count);
      var prefix = el.dataset.prefix || "";
      var suffix = el.dataset.suffix || "";
      var start = performance.now();
      var duration = 1400;
      function tick(now) {
        var t = Math.min((now - start) / duration, 1);
        el.textContent = prefix + Math.round(target * (1 - Math.pow(1 - t, 3))) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* As bolinhas do topo seguem o mouse de leve. */
  function initParallax() {
    var hero = document.querySelector(".hero");
    if (!hero || reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
    hero.addEventListener("mousemove", function (e) {
      var rect = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((e.clientX - rect.left) / rect.width - 0.5).toFixed(3));
      hero.style.setProperty("--my", ((e.clientY - rect.top) / rect.height - 0.5).toFixed(3));
    });
    hero.addEventListener("mouseleave", function () {
      hero.style.setProperty("--mx", 0);
      hero.style.setProperty("--my", 0);
    });
  }

  /* Menu ganha sombra depois que a página rola. */
  function initNavShadow() {
    var nav = document.querySelector(".nav");
    if (!nav) return;
    function update() { nav.classList.toggle("is-scrolled", window.scrollY > 8); }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initMenu();
    initScrollSpy();
    observeReveal();
    initCountUp();
    initParallax();
    initNavShadow();
    initCursor();
    initYear();
  });

  window.HC = { observeReveal: observeReveal };
})();
