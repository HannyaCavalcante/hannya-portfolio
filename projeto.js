/* ============================================================
   Página de case
   Lê ?id= da URL, encontra o case em window.PROJECTS e monta
   a página. Todo texto passa por esc() antes de virar HTML.
   ============================================================ */
(function () {
  "use strict";

  var PROJECTS = window.PROJECTS || [];

  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var BACK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>';

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function list(items, render) { return (items || []).map(render).join(""); }

  /* ---------- Blocos ---------- */

  function bullet(item) {
    return "<li>" + (item.strong ? "<strong>" + esc(item.strong) + "</strong> " : "") + esc(item.text) + "</li>";
  }

  function figure(item, zoom) {
    var img = '<img src="' + esc(item.src) + '" alt="' + esc(item.alt) + '" loading="lazy" />';
    if (zoom) {
      img = '<button class="zoom" type="button" data-zoom="' + esc(item.src) + '" data-caption="' + esc(item.caption) +
        '" aria-label="Ampliar imagem: ' + esc(item.alt) + '">' + img + "</button>";
    }
    return '<figure class="figure reveal"><div class="figure__frame">' + img + "</div>" +
      (item.caption ? "<figcaption>" + (item.title ? "<strong>" + esc(item.title) + "</strong>" : "") + esc(item.caption) + "</figcaption>" : "") +
      "</figure>";
  }

  var BLOCKS = {
    prose: function (b) {
      return '<div class="prose' + (b.muted ? " prose--muted" : "") + '">' +
        list(b.paragraphs, function (p) { return "<p>" + esc(p) + "</p>"; }) + "</div>";
    },

    callout: function (b) { return '<p class="callout">' + esc(b.text) + "</p>"; },

    compare: function (b) {
      return '<div class="grid compare">' +
        '<div class="card compare__before"><span class="summary__label">' + esc(b.beforeLabel) + '</span><p>' + esc(b.before) + "</p></div>" +
        '<div class="card compare__after"><span class="summary__label summary__label--brand">' + esc(b.afterLabel) + '</span><p>' + esc(b.after) + "</p></div>" +
        "</div>";
    },

    cards: function (b) {
      return '<ul class="grid' + (b.compact ? " grid--tight" : "") + '" style="--min:' + (b.min || 280) + 'px">' +
        list(b.items, function (item, i) {
          return '<li class="card reveal' + (b.compact ? " card--compact" : "") + '">' +
            (b.numbered ? '<span class="case-card__n">' + pad(i + 1) + "</span>" : "") +
            (item.badge ? '<span class="case-card__badge">' + esc(item.badge) + "</span>" : "") +
            (item.title ? '<h3 class="card__title">' + esc(item.title) + "</h3>" : "") +
            '<p class="card__text">' + esc(item.text) + "</p>" +
            (item.quote ? '<blockquote class="quote"><p>“' + esc(item.quote) + '”</p><footer>Usuário pesquisado</footer></blockquote>' : "") +
            "</li>";
        }) + "</ul>";
    },

    rows: function (b) {
      return '<ol class="rows">' + list(b.items, function (item, i) {
        return '<li class="row reveal"><span class="row__n">' + pad(i + 1) + '</span><h3 class="row__title">' + esc(item.title) +
          '</h3><p class="row__text">' + esc(item.text) + "</p></li>";
      }) + "</ol>";
    },

    phases: function (b) {
      return '<ol class="phases">' + list(b.items, function (p, i) {
        return '<li class="phase reveal"' + (p.color ? ' style="--phase:' + esc(p.color) + '"' : "") + ">" +
          '<div><span class="phase__n">' + pad(i + 1) + '</span><h3 class="phase__name">' + esc(p.name) + '</h3><p class="phase__sub">' + esc(p.sub) + "</p></div>" +
          '<ul class="bullets">' + list(p.items, function (t) { return "<li>" + esc(t) + "</li>"; }) + "</ul></li>";
      }) + "</ol>";
    },

    persona: function (b) {
      return '<div class="persona">' +
        '<div class="persona__card reveal"><span class="persona__name">' + esc(b.name) + "</span>" +
          '<p class="persona__quote">' + esc(b.quote) + "</p><p>" + esc(b.text) + "</p>" +
          '<ul class="tags">' + list(b.tags, function (t) { return '<li class="tag">' + esc(t) + "</li>"; }) + "</ul></div>" +
        '<div class="grid persona__lists">' + list(b.lists, function (l) {
          return '<div class="card"><h3 class="card__title card__title--s">' + esc(l.title) + '</h3><ul class="bullets">' +
            list(l.items, function (t) { return "<li>" + esc(t) + "</li>"; }) + "</ul></div>";
        }) + "</div></div>";
    },

    journey: function (b) {
      return '<div class="case-section__body"><h3 class="card__title">' + esc(b.title) + '</h3><ol class="grid grid--tight journey">' +
        list(b.items, function (s, i) {
          return '<li class="card journey__step"><span class="journey__label">' + (i + 1) + " · " + esc(s.step) +
            '</span><span class="journey__mood">' + esc(s.mood) + '</span><p class="card__text">' + esc(s.note) + "</p></li>";
        }) + "</ol></div>";
    },

    figure: function (b) { return figure(b, b.zoom); },

    figures: function (b) {
      return '<div class="grid figures">' + list(b.items, function (item) { return figure(item, true); }) + "</div>";
    },

    palette: function (b) {
      return '<div class="palette"><ul class="palette__swatches">' +
        list(b.colors, function (c) { return '<li style="background:' + esc(c) + '" title="' + esc(c) + '"></li>'; }) +
        '</ul><p class="palette__type"><strong>' + esc(b.font) + "</strong><span>" + esc(b.note) + "</span></p></div>";
    },

    stats: function (b) {
      return '<div class="stats">' + list(b.items, function (s) {
        return '<p class="stat"><span class="stat__num">' + esc(s.num) + '</span><span class="stat__label">' + esc(s.label) + "</span></p>";
      }) + "</div>";
    },

    bullets: function (b) {
      return '<ul class="bullets' + (b.large ? " bullets--large" : "") + '">' + list(b.items, bullet) + "</ul>";
    },

    columns: function (b) {
      return '<div class="grid" style="--min:300px">' + list(b.items, function (col) {
        return '<div class="column"><h3 class="card__title">' + esc(col.title) + '</h3><ul class="bullets">' +
          list(col.bullets, bullet) + "</ul></div>";
      }) + "</div>";
    },

    tags: function (b) {
      return '<ul class="tags">' + list(b.items, function (t) { return '<li class="tag">' + esc(t) + "</li>"; }) + "</ul>";
    },

    note: function (b) { return '<p class="note"><strong>' + esc(b.label) + "</strong> " + esc(b.text) + "</p>"; },

    team: function (b) {
      return '<ul class="grid grid--tight" style="--min:240px">' + list(b.items, function (m) {
        return '<li><a class="card team__member" href="' + esc(m.href) + '" target="_blank" rel="noopener"><strong>' +
          esc(m.name) + "</strong><span>" + esc(m.role) + "</span></a></li>";
      }) + "</ul>";
    }
  };

  function renderBlock(block) {
    var render = BLOCKS[block.type];
    return render ? render(block) : "";
  }

  /* ---------- Seções ---------- */

  function renderSection(section, index) {
    var bandClass = section.band ? " band band--" + section.band : "";
    var head =
      '<div class="section-head__title"><span class="eyebrow">' + pad(index + 1) + " · " + esc(section.title) + "</span>" +
      (section.heading ? '<h2 class="h2">' + esc(section.heading) + "</h2>" : "") + "</div>";
    var lead = section.lead ? '<p class="lead section-head__lead">' + esc(section.lead) + "</p>" : "";
    var body = '<div class="case-section__body">' + section.blocks.map(renderBlock).join("") + "</div>";

    var inner = section.layout === "split"
      ? '<div class="split">' + head + '<div class="split__main">' + lead + body + "</div></div>"
      : '<div class="section-head">' + head + lead + "</div>" + body;

    return '<section class="section' + bandClass + '"><div class="container">' + inner + "</div></section>";
  }

  /* ---------- Cabeçalho do case ---------- */

  function renderHero(p) {
    var links = list(p.links, function (l, i) {
      return '<a class="btn ' + (i === 0 ? "btn--brand" : "btn--ghost") + '" href="' + esc(l.href) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>";
    });
    var meta = list(p.meta, function (m) {
      return '<div class="meta__item' + (m.wide ? " meta__item--wide" : "") + '"><dt>' + esc(m.k) + "</dt><dd>" + esc(m.v) + "</dd></div>";
    });
    var pills = '<div class="pills"><span class="pill">' + esc(p.tag) + "</span>" +
      (p.wip ? '<span class="pill pill--orange" data-i18n="feature.wip">Em andamento</span>' : "") + "</div>";

    return (
      '<div class="container">' +
        '<div class="backbar"><a class="backlink" href="index.html#projetos">' + BACK + '<span data-i18n="pd.back">Voltar aos projetos</span></a>' +
          '<span class="backbar__cat">' + esc(p.category) + "</span></div>" +
        '<header class="case-hero">' +
          '<div class="case-hero__top"><div class="case-hero__intro">' + pills +
            '<h1 class="case-hero__title">' + esc(p.name) + "</h1>" +
            '<p class="case-hero__desc">' + esc(p.desc) + "</p>" +
            (p.context ? '<p class="case-hero__context">' + esc(p.context) + "</p>" : "") +
            '<p class="case-hero__context langnote" data-i18n="pd.langnote"></p>' +
          "</div>" + (links ? '<div class="case-hero__links">' + links + "</div>" : "") + "</div>" +
          (p.cover ? '<div class="case-hero__cover"><img src="' + esc(p.cover) + '" alt="" fetchpriority="high" /></div>' : "") +
          '<dl class="meta">' + meta + "</dl>" +
          '<div class="grid summary">' +
            '<div class="card"><span class="summary__label" data-i18n="pd.challenge">Desafio</span><p class="card__text">' + esc(p.challenge) + "</p></div>" +
            '<div class="card"><span class="summary__label summary__label--brand" data-i18n="pd.solution">Como resolvi</span><p class="card__text">' + esc(p.solution) + "</p></div>" +
          "</div>" +
        "</header>" +
      "</div>"
    );
  }

  function renderHighlight(h) {
    if (!h) return "";
    var dots = "";
    if (h.dots) {
      for (var i = 0; i < h.dots.total; i++) {
        dots += '<span class="' + (i >= h.dots.total - h.dots.people ? "is-people" : "") + '"></span>';
      }
      dots = '<div class="highlight__dots" aria-hidden="true">' + dots + "</div>";
    }
    return '<section class="highlight' + (h.deep ? " highlight--deep" : "") + '">' +
      '<div class="highlight__inner container">' +
        '<div class="highlight__figure"><span class="highlight__num">' + esc(h.num) + "</span>" + dots + "</div>" +
        '<div class="highlight__copy"><p class="highlight__text">' + esc(h.text) + "</p>" +
          (h.sub ? '<p class="lead">' + esc(h.sub) + "</p>" : "") + "</div>" +
      "</div></section>";
  }

  function renderEnd(next) {
    return '<div class="container"><div class="case-end">' +
      '<div class="card case-end__cta"><h2 class="h2" data-i18n="pd.cta-title">Gostou do processo?</h2>' +
        '<p class="card__text" data-i18n="pd.cta-text">É assim que eu atuo em produto todos os dias. Se o seu time enfrenta um problema complexo que ainda não tem nome claro, é exatamente o tipo de desafio que eu gosto de assumir.</p>' +
        '<div class="case-end__actions"><a class="btn btn--orange" href="mailto:hannyacavalcante@hotmail.com" data-i18n="contact.email">Enviar e-mail</a>' +
        '<a class="btn btn--ghost" href="https://www.linkedin.com/in/hannyacavalcante/" target="_blank" rel="noopener">LinkedIn</a></div></div>' +
      '<a class="case-end__next" href="projeto.html?id=' + esc(next.id) + '"><span class="eyebrow case-end__label" data-i18n="pd.next">Próximo projeto</span>' +
        '<span class="case-end__next-name">' + esc(next.name) + ARROW + "</span></a>" +
      "</div></div>";
  }

  /* ---------- Lupa nas imagens ---------- */

  function initLightbox() {
    var dialog = document.getElementById("lightbox");
    if (!dialog || !dialog.showModal) return;
    var img = document.getElementById("lightboxImg");
    var cap = document.getElementById("lightboxCap");

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-zoom]");
      if (trigger) {
        img.src = trigger.dataset.zoom;
        img.alt = trigger.querySelector("img").alt;
        cap.textContent = trigger.dataset.caption || "";
        dialog.showModal();
      } else if (e.target === dialog) {
        dialog.close();
      }
    });
  }

  /* ---------- Montagem ---------- */

  function render() {
    var id = new URLSearchParams(location.search).get("id");
    var index = PROJECTS.findIndex(function (p) { return p.id === id; });
    document.getElementById("caseLoading").hidden = true;

    if (index === -1) {
      document.getElementById("caseError").hidden = false;
      return;
    }

    var p = PROJECTS[index];
    var next = PROJECTS[(index + 1) % PROJECTS.length];
    var main = document.getElementById("conteudo");
    var article = document.getElementById("caseContent");

    document.title = p.name + " — Hannya Cavalcante";
    var description = document.querySelector('meta[name="description"]');
    if (description && p.metaDesc) description.setAttribute("content", p.metaDesc);

    main.style.setProperty("--brand", p.brand || "#B173FF");
    main.style.setProperty("--on-brand", p.onBrand || "#0A0014");
    if (p.deep) main.style.setProperty("--deep", p.deep);

    article.innerHTML =
      renderHero(p) +
      renderHighlight(p.highlight) +
      p.sections.map(renderSection).join("") +
      renderEnd(next);
    article.hidden = false;

    if (window.HC_I18N) window.HC_I18N.apply();
    if (window.HC) window.HC.observeReveal(article);
  }

  document.addEventListener("DOMContentLoaded", function () {
    render();
    initLightbox();
  });
})();
