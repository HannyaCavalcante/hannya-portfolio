/* ============================================================
   Página de detalhe do projeto — Hannya Cavalcante
   ============================================================ */
(function () {
  "use strict";

  const DATA = window.PROJECTS_DATA || [];
  const VARIANT_BG = window.VARIANT_BG || {};

  function getId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
  }

  function el(id) { return document.getElementById(id); }

  // Cada case segue a mesma estrutura, mas o nome de cada bloco muda com o
  // tipo de trabalho: num discovery o terceiro bloco e uma decisao, nao uma
  // solucao entregue. Quando o projeto nao define um titulo proprio, fica a
  // traducao padrao do data-i18n.
  function blockTitle(blockId, text) {
    if (!text) return;
    var b = el(blockId);
    var h = b && b.querySelector(".pd-block__title");
    if (h) { h.removeAttribute("data-i18n"); h.textContent = text; }
  }

  // Lupa: o slide de benchmark tem texto que so se le em tamanho grande.
  function ligarLupa() {
    var dlg = el("lightbox"), img = el("lightboxImg"), cap = el("lightboxCap");
    if (!dlg || !img) return;
    document.querySelectorAll(".pd-shot__zoom").forEach(function (b) {
      b.addEventListener("click", function () {
        img.src = b.getAttribute("data-src");
        img.alt = b.getAttribute("data-alt") || "";
        if (cap) cap.textContent = b.getAttribute("data-cap") || "";
        if (dlg.showModal) dlg.showModal();
      });
    });
    var fechar = el("lightboxClose");
    if (fechar) fechar.addEventListener("click", function () { dlg.close(); });
    // clique fora da imagem tambem fecha
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }

  function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Pecas de um case: cada uma existe porque a informacao nao cabe num
  // paragrafo. Sao as mesmas da apresentacao do case do Itau.
  function peca(sec) {
    if (!sec.tipo) return "";

    if (sec.tipo === "pontos") {
      return '<ol class="pd-pontos">' + sec.itens.map(function (i, k) {
        return '<li class="pd-ponto">' +
          '<span class="pd-ponto__n">' + (k + 1) + "</span>" +
          '<div class="pd-ponto__corpo">' +
            '<p class="pd-ponto__texto">' + esc(i.texto) + "</p>" +
            (i.voz ? '<blockquote class="pd-ponto__voz"><span>' + esc(i.voz) + "</span>" +
              (i.autor ? '<cite>' + esc(i.autor) + "</cite>" : "") + "</blockquote>" : "") +
          "</div></li>";
      }).join("") + "</ol>";
    }

    if (sec.tipo === "diamante") {
      return '<div class="pd-diamante">' + sec.fases.map(function (f, k) {
        return '<div class="pd-fase' + (f.estado ? " pd-fase--" + f.estado : "") + '">' +
          '<span class="pd-fase__losango" aria-hidden="true">' + (k + 1) + "</span>" +
          '<h3 class="pd-fase__nome">' + esc(f.nome) + "</h3>" +
          '<p class="pd-fase__sub">' + esc(f.sub) + "</p>" +
          '<ul class="pd-fase__itens">' + (f.itens || []).map(function (t) {
            return "<li>" + esc(t) + "</li>";
          }).join("") + "</ul>" +
        "</div>";
      }).join("") + "</div>";
    }

    if (sec.tipo === "cards") {
      return '<div class="pd-cards">' + sec.itens.map(function (i) {
        return '<article class="pd-card">' +
          '<h3 class="pd-card__titulo">' + esc(i.titulo) + "</h3>" +
          '<p class="pd-card__texto">' + esc(i.texto) + "</p>" +
          (i.selo ? '<span class="pd-card__selo">' + esc(i.selo) + "</span>" : "") +
        "</article>";
      }).join("") + "</div>";
    }

    if (sec.tipo === "metricas") {
      return '<div class="pd-metricas">' + sec.itens.map(function (i) {
        return '<div class="pd-metrica"><span class="pd-metrica__num">' + esc(i.num) +
          '</span><span class="pd-metrica__label">' + esc(i.label) + "</span></div>";
      }).join("") + "</div>";
    }

    if (sec.tipo === "paleta") {
      return '<div class="pd-paleta">' +
        '<ul class="pd-paleta__cores">' + sec.cores.map(function (c) {
          return '<li><span style="background:' + c + '"></span><code>' + esc(c) + "</code></li>";
        }).join("") + "</ul>" +
        (sec.tipografia ? '<div class="pd-paleta__tipo"><strong>' + esc(sec.tipografia.nome) +
          "</strong><span>" + esc(sec.tipografia.nota) + "</span></div>" : "") +
      "</div>";
    }

    if (sec.tipo === "persona") {
      return '<div class="pd-persona">' +
        '<div class="pd-persona__ficha">' +
          '<h3 class="pd-persona__nome">' + esc(sec.nome) + "</h3>" +
          '<p class="pd-persona__frase">' + esc(sec.frase) + "</p>" +
          '<dl><dt>Idade</dt><dd>' + esc(sec.idade) + "</dd>" +
          "<dt>Perfil</dt><dd>" + esc(sec.perfil) + "</dd></dl>" +
          '<ul class="pd-persona__tags">' + sec.tags.map(function (t) {
            return "<li>" + esc(t) + "</li>";
          }).join("") + "</ul>" +
        "</div>" +
        '<div class="pd-persona__colunas">' +
          ["necessidades", "dores"].map(function (chave) {
            var bloco = sec[chave];
            if (!bloco) return "";
            return '<div class="pd-persona__bloco"><h4>' + esc(bloco.titulo) + "</h4><ul>" +
              bloco.itens.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") +
              "</ul></div>";
          }).join("") +
          (sec.jornada ? '<div class="pd-persona__jornada"><h4>' + esc(sec.jornada.titulo) + "</h4><ol>" +
            sec.jornada.etapas.map(function (e) {
              return "<li><strong>" + esc(e.acao) + "</strong><em>" + esc(e.emocao) + "</em><span>" + esc(e.nota) + "</span></li>";
            }).join("") + "</ol></div>" : "") +
        "</div>" +
      "</div>";
    }

    if (sec.tipo === "imagem") {
      return '<figure class="pd-figura">' +
        '<button class="pd-shot__zoom" type="button" data-src="' + sec.src + '" data-cap="' +
          esc(sec.caption || "").replace(/"/g, "&quot;") + '" data-alt="' + esc(sec.alt).replace(/"/g, "&quot;") +
          '" aria-label="Ampliar imagem" data-cursor data-cursor-label="Ampliar">' +
        '<img src="' + sec.src + '" alt="' + esc(sec.alt) + '" loading="lazy" />' +
        "</button>" +
        (sec.caption ? '<figcaption>' + esc(sec.caption) + "</figcaption>" : "") +
      "</figure>";
    }

    if (sec.tipo === "tags") {
      return '<ul class="pd-tags">' + sec.itens.map(function (t) {
        return "<li>" + esc(t) + "</li>";
      }).join("") + "</ul>";
    }

    return "";
  }

  function fillProject(p, index) {
    document.title = p.name + " — Hannya Cavalcante";
    // a mesma descricao em todos os cases e o que aparecia ao compartilhar
    var desc = document.querySelector('meta[name="description"]');
    if (desc && p.metaDesc) desc.setAttribute("content", p.metaDesc);

    el("pdCategory").textContent = p.category || "Projeto";
    el("pdTitle").textContent = p.name;
    el("pdDesc").textContent = p.desc || "";
    el("pdOverview").textContent = p.overview || "";
    el("pdChallenge").textContent = p.challenge || "";
    el("pdSolution").textContent = p.solution || "";
    [["pdOverviewBlock", p.overview], ["pdChallengeBlock", p.challenge], ["pdSolutionBlock", p.solution]]
      .forEach(function (par) {
        var b = el(par[0]);
        if (b) b.hidden = !par[1];
      });
    blockTitle("pdOverviewBlock", p.overviewTitle);
    blockTitle("pdChallengeBlock", p.challengeTitle);
    blockTitle("pdSolutionBlock", p.solutionTitle);

    /* nota de contexto */
    if (p.context) {
      var ctx = el("pdContext");
      ctx.textContent = p.context;
      ctx.hidden = false;
    }

    /* meta */
    const meta = [];
    if (p.role) meta.push(["pd.meta.role", p.role]);
    if (p.date) meta.push(["pd.meta.period", p.date]);
    else if (p.year) meta.push(["pd.meta.year", p.year]);
    if (p.duration) meta.push(["pd.meta.duration", p.duration]);
    if (p.tools && p.tools.length) meta.push(["pd.meta.tools", p.tools.join(", ")]);
    el("pdMeta").innerHTML = meta
      .map(function (m) {
        return '<div class="pd-meta__item"><span class="pd-meta__k" data-i18n="' + m[0] + '"></span><span class="pd-meta__v">' + m[1] + "</span></div>";
      })
      .join("");
    /* resumo em 4 colunas */
    if (p.resumo) {
      el("pdSummary").hidden = false;
      el("pdSumChallenge").textContent = p.resumo.desafio || "";
      el("pdSumSolve").textContent = p.resumo.solucao || "";
      var pills = "";
      if (p.tag) pills += '<span class="pd-summary__pill">' + p.tag + "</span>";
      if (p.wip) pills += '<span class="pd-summary__pill pd-summary__pill--wip">Em andamento</span>';
      el("pdSummaryPills").innerHTML = pills;
    }

    if (window.HC_I18N) window.HC_I18N.apply(window.HC_I18N.getLang());

    /* cover */
    const cover = el("pdCover");
    const coverWrap = el("pdCoverWrap");
    if (p.coverBanner && coverWrap) coverWrap.classList.add("pd-cover--banner");
    // Os botoes de link viviam no rodape do case, a uma rolagem inteira do
    // topo. Quem quer so o protótipo ou o Behance nao deveria ter que
    // procurar. Eles sobem para o hero e o rodape fica so com o contato.
    var heroLinks = el("pdHeroLinks");
    if (heroLinks) {
      var botoes = [];
      if (p.link) botoes.push([p.link, p.linkLabel || "Ver no Behance", "btn-pill"]);
      if (p.link2) botoes.push([p.link2, p.link2Label || "Ver protótipo", "btn-pill btn-pill--ghost"]);
      if (p.link3) botoes.push([p.link3, p.link3Label || "Ver vídeo", "btn-pill btn-pill--ghost"]);
      heroLinks.innerHTML = botoes
        .map(function (b) {
          return '<a class="' + b[2] + '" href="' + b[0] + '" target="_blank" rel="noopener" data-cursor>' + b[1] + "</a>";
        })
        .join("");
      heroLinks.hidden = !botoes.length;
    }
    if (p.cover) {
      cover.style.backgroundImage = "url(" + p.cover + ")";
      cover.classList.add("pd-cover__inner--image");
    } else {
      cover.style.backgroundImage = "none";
      cover.style.background = p.coverBg || VARIANT_BG[p.variant] || VARIANT_BG.purple;
      if (p.logo) {
        cover.innerHTML = '<img class="pd-cover__logo" src="' + p.logo + '" alt="' + p.name + '" />';
      } else {
        cover.innerHTML = '<span class="pd-cover__mark">' + p.name + "</span>";
      }
    }

    /* results */
    if (p.results && p.results.length) {
      // "Resultados" so cabe quando os itens sao efeito. Quando sao entrega,
      // o projeto define o proprio titulo em resultsTitle.
      blockTitle("pdResultsBlock", p.resultsTitle);
      el("pdResults").innerHTML = p.results
        .map(function (r) {
          return '<div class="pd-result"><div class="pd-result__num">' + r.num + '</div><div class="pd-result__label">' + r.label + "</div></div>";
        })
        .join("");
    } else {
      el("pdResultsBlock").hidden = true;
    }

    /* nota de fechamento, para case que ainda nao acabou */
    if (p.nota) {
      el("pdNotaBlock").hidden = false;
      el("pdNota").textContent = p.nota;
    }

    /* Regua de etapas: diz de relance o que ja foi feito, o que esta em
       curso e o que vem depois. Num case em andamento isso vale mais que
       um paragrafo explicando o mesmo. */
    var etapasBloco = el("pdEtapasBlock");
    if (etapasBloco && p.etapas && p.etapas.length) {
      etapasBloco.hidden = false;
      el("pdEtapas").innerHTML = p.etapas
        .map(function (e, i) {
          var estado = e.estado || "feito";
          var n = ("0" + (i + 1)).slice(-2);
          return '<li class="pd-etapa pd-etapa--' + estado + '">' +
            '<span class="pd-etapa__marca" aria-hidden="true"></span>' +
            '<span class="pd-etapa__n">' + n + "</span>" +
            '<span class="pd-etapa__nome">' + e.nome + "</span>" +
            (e.nota ? '<span class="pd-etapa__nota">' + e.nota + "</span>" : "") +
            "</li>";
        })
        .join("");
    }

    /* Destaque: o achado que sustenta o case, em tamanho de cartaz */
    if (p.destaque && el("pdDestaqueBlock")) {
      el("pdDestaqueBlock").hidden = false;
      el("pdDestaqueNum").textContent = p.destaque.num;
      el("pdDestaqueTexto").textContent = p.destaque.texto;
    }

    /* blocos livres: cada case decide quais fazem sentido */
    var secoes = el("pdSecoes");
    if (secoes) {
      secoes.innerHTML = (p.secoes || [])
        .map(function (sec) {
          var corpo = sec.texto
            ? '<p class="pd-block__text">' + sec.texto + "</p>"
            : "";
          if (!sec.tipo && sec.itens && sec.itens.length) {
            corpo += '<ul class="pd-list">' +
              sec.itens.map(function (i) {
                return "<li>" + (i.forte ? "<strong>" + i.forte + "</strong> " : "") + i.texto + "</li>";
              }).join("") +
              "</ul>";
          }
          // pares antes/depois: a mudanca fica visivel sem precisar comparar
          // dois paragrafos de memoria
          if (sec.pares && sec.pares.length) {
            corpo += '<div class="pd-pares">' +
              sec.pares.map(function (par) {
                return '<div class="pd-par">' +
                  '<div class="pd-par__lado pd-par__lado--antes">' +
                    '<span class="pd-par__rotulo">' + (par.rotuloAntes || "Como era") + "</span>" +
                    "<p>" + par.antes + "</p>" +
                  "</div>" +
                  '<span class="pd-par__seta" aria-hidden="true">&#8594;</span>' +
                  '<div class="pd-par__lado pd-par__lado--depois">' +
                    '<span class="pd-par__rotulo">' + (par.rotuloDepois || "Como fica") + "</span>" +
                    "<p>" + par.depois + "</p>" +
                  "</div>" +
                "</div>";
              }).join("") +
              "</div>";
          }
          corpo += peca(sec);
          var largo = sec.tipo && /diamante|mockup|imagem|wireframe/.test(sec.tipo);
          return '<section class="pd-block' + (largo ? " pd-block--wide" : "") + ' reveal">' +
            '<h2 class="pd-block__title">' + sec.titulo + "</h2>" +
            (sec.chamada ? '<p class="pd-chamada-sec">' + sec.chamada + "</p>" : "") +
            corpo +
            "</section>";
        })
        .join("");
    }

    /* gallery */
    if (p.gallery && p.gallery.length) {
      el("pdGalleryBlock").hidden = false;
      // titulo proprio quando a galeria nao e de telas do projeto
      blockTitle("pdGalleryBlock", p.galleryTitle);
      el("pdGallery").innerHTML = p.gallery
        .map(function (g) {
          var img = typeof g === "string" ? { src: g } : g;
          var alt = img.alt || p.name;
          // grupos dao respiro entre artefatos de natureza diferente
          var cabeca = img.grupo ? '<h3 class="pd-gallery__grupo">' + img.grupo + "</h3>" : "";
          // print de produto ganha moldura de navegador, para ficar claro que
          // e a tela de um site no ar e nao um slide
          var moldura = img.moldura
            ? '<span class="pd-shot__bar" aria-hidden="true"><i></i><i></i><i></i></span>'
            : "";
          return cabeca +
            '<figure class="pd-shot' + (img.moldura ? " pd-shot--app" : "") + '">' +
            moldura +
            '<button class="pd-shot__zoom" type="button" data-src="' + img.src + '" data-cap="' +
              (img.caption || "").replace(/"/g, "&quot;") + '" data-alt="' + alt.replace(/"/g, "&quot;") +
              '" aria-label="Ampliar imagem" data-cursor data-cursor-label="Ampliar">' +
            '<img src="' + img.src + '" alt="' + alt + '" loading="lazy" />' +
            "</button>" +
            (img.caption ? '<figcaption class="pd-shot__cap">' + img.caption + "</figcaption>" : "") +
            "</figure>";
        })
        .join("");
      ligarLupa();
    }
    ligarLupa();

    /* team */
    if (p.team && p.team.length) {
      el("pdTeamBlock").hidden = false;
      el("pdTeam").innerHTML = p.team
        .map(function (m) {
          var tag = m.link ? "a" : "div";
          var attrs = m.link
            ? ' href="' + m.link + '" target="_blank" rel="noopener" data-cursor data-cursor-label="LinkedIn"'
            : "";
          var li = m.link
            ? '<svg class="pd-teammate__li" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3 0-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9V9z"/></svg>'
            : "";
          return "<" + tag + ' class="pd-teammate' + (m.link ? " pd-teammate--link" : "") + '"' + attrs + '><span class="pd-teammate__name">' + m.name + li + '</span><span class="pd-teammate__role">' + m.role + "</span></" + tag + ">";
        })
        .join("");
    }


    /* próximo projeto */
    const next = DATA[(index + 1) % DATA.length];
    if (next) {
      const nextEl = el("pdNext");
      nextEl.href = "projeto.html?id=" + next.id;
      el("pdNextName").textContent = next.name;
    }

    el("pdLoading").hidden = true;
    el("pdContent").hidden = false;
  }

  function showError() {
    el("pdLoading").hidden = true;
    el("pdError").hidden = false;
  }

  /* ---------- Reveal ---------- */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("in-view"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    const btn = el("themeToggle");
    const sun = btn ? btn.querySelector(".icon-sun") : null;
    const moon = btn ? btn.querySelector(".icon-moon") : null;
    function apply(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (sun && moon) {
        sun.style.display = theme === "dark" ? "none" : "block";
        moon.style.display = theme === "dark" ? "block" : "none";
      }
      try { localStorage.setItem("hc-theme", theme); } catch (e) {}
    }
    // O escuro e o padrao do site. O claro continua a um clique, e a
    // escolha de quem visita vence o padrao nas proximas visitas.
    let saved = "dark";
    try { saved = localStorage.getItem("hc-theme") || "dark"; } catch (e) {}
    apply(saved);
    if (btn) {
      btn.addEventListener("click", function () {
        const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(cur);
      });
    }
  }

  /* ---------- Nav ---------- */
  function initNav() {
    const burger = el("burger");
    const links = el("navLinks");
    if (burger && links) burger.addEventListener("click", function () { links.classList.toggle("is-open"); });
    document.querySelectorAll("[data-link]").forEach(function (a) {
      a.addEventListener("click", function () { if (links) links.classList.remove("is-open"); });
    });
  }

  /* ---------- Cursor (estilo Figma) ---------- */
  function initCursor() {
    const cur = el("fcursor");
    const label = el("fcursorLabel");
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
      const t = e.target.closest("[data-cursor], a, button, input");
      if (t) { cur.classList.add("is-active"); if (label) label.textContent = t.getAttribute("data-cursor-label") || "Ver"; }
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest("[data-cursor], a, button, input")) cur.classList.remove("is-active");
    });
  }

  function initYear() {
    const y = el("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initNav();
    initCursor();
    initYear();
    initReveal();

    const id = getId();
    const idx = DATA.findIndex(function (p) { return p.id === id; });
    if (idx === -1) { showError(); return; }
    fillProject(DATA[idx], idx);
    // A pagina Processo linka direto para um bloco do case. O conteudo so
    // existe depois do fillProject, entao o salto tem que vir aqui, e nao
    // no carregamento.
    var alvo = location.hash ? document.querySelector(location.hash) : null;
    if (alvo) alvo.scrollIntoView();
    else window.scrollTo(0, 0);
  });
})();
