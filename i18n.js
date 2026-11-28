/* ============================================================
   Idioma PT / EN
   ------------------------------------------------------------
   O português é o texto escrito no HTML. Aqui fica só o inglês:
   ao trocar de idioma, cada elemento com data-i18n recebe a
   tradução, e o original é guardado para voltar ao português.
   Os cases continuam só em português (há um aviso na página).
   ============================================================ */
(function () {
  "use strict";

  var EN = {
    "skip": "Skip to content",
    "theme.toggle": "Switch theme",
    "nav.projects": "Projects",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.process": "Process",
    "nav.cta": "Let's talk",

    "hero.badge": "Hi! Open to B2B product roles",
    "hero.title": 'I\'m Hannya,<br /><span class="hero__grad">Product Designer</span>',
    "hero.text": "I design B2B SaaS CRM products: I turn each company's sales process into flows people use every day. With a Web Design degree, I speak the language of the engineers who build it.",
    "hero.cta": "See projects",
    "hero.cta2": "Get in touch",
    "hero.years": "6 years",
    "hero.years-label": "of experience",
    "hero.clients-label": "clients served",

    "projects.eyebrow": "01 · Projects",
    "projects.title": "Featured work",
    "projects.lead": "Selected projects across discovery, product and delivery.",
    "feature.tag": "Professional case · B2B CRM",
    "feature.wip": "In progress",
    "feature.title": "Notifications in a B2B CRM",
    "feature.text": "Product alerts pile up unseen, and people end up organising their day outside the product. A discovery to redesign how the product asks for attention without adding noise.",
    "feature.s1": "alerts came from automation",
    "feature.s2": "pain points ranked by RICE",
    "feature.s3": "products benchmarked",
    "card.itau.tag": "Banking · EBAC",
    "card.itau.title": "Itaú app redesign",
    "card.itau.text": "Home and most-used flows, with accessibility as an approval criterion, not a final step.",
    "card.reuse.tag": "Circular economy · Live",
    "card.reuse.text": "A marketplace to sell, swap and donate, from Design System to deploy.",
    "card.reuse.live": "Open the live platform",
    "card.tasker.tag": "Productivity · EBAC",
    "card.tasker.text": "Gamified tasks that keep people consistent without adding anxiety.",
    "card.viralata.tag": "Animal welfare",
    "card.viralata.text": "Adoption and donation in a short, safe journey between shelters and rescuers.",

    "services.eyebrow": "02 · Services",
    "services.title": "What I deliver",
    "services.desc": "From the design to the implementation.",
    "services.s1": "Product interfaces",
    "services.s1-text": "Screens and flows for digital products, from the navigation map to an interface ready to implement, with accessibility as an approval criterion.",
    "services.s2": "Rebuilding processes",
    "services.s2-text": "I map how the company works today and turn that into a flow inside the product, separating the business rule from the habit inherited from the older tool.",
    "services.s3": "Web design and landing pages",
    "services.s3-text": "Sites and conversion pages, from layout to publishing, built to load fast and work well on a phone.",
    "services.s4": "Visual identity",
    "services.s4-text": "Brand, palette, typography and application, with the editorial grounding of someone who started in graphic design.",
    "services.s5-text": "HTML, CSS and JavaScript, and React when the project calls for it. I deliver the interface implemented, not just the Figma file.",
    "services.s6": "Development with AI",
    "services.s6-text": "A clickable prototype in hours with Lovable and Claude Code, to validate the idea before investing in high fidelity.",
    "services.more": "See how I work, step by step →",

    "about.eyebrow": "03 · About",
    "about.title": "From graphic design to product.",
    "about.p1": "I started in graphic design, where the first lesson is that hierarchy is no accident: what people see first is what someone decided. I moved to UX/UI when I realised the same question applies to a flow, not just a page.",
    "about.p2": "My Web Design Technology degree from FIAP shortened the distance between sketch and production. Today, in B2B CRM, every interface choice touches the sales routine of companies that need to sell every day.",
    "about.v1": "I turn business process into product",
    "about.v1-text": "I separate the real business rule from the habit inherited from the older tool.",
    "about.v2": "I look for the problem before anyone asks",
    "about.v2-text": "NPS, CSAT and talking to Support show what is broken while it is still cheap to act.",
    "about.v3": "I design for the people who implement",
    "about.v3-text": "States and behaviours specified; one client's solution becomes a Design System pattern.",
    "about.v4": "I use AI for the mechanical, not the judgement",
    "about.v4-text": "The time it frees goes into understanding the problem behind the request.",

    "exp.eyebrow": "04 · Experience",
    "exp.title": "Career",
    "exp.j1": "UX Implementation Analyst",
    "exp.j1-date": "oct/2026 – present",
    "exp.j1-text": "I configure the platform for B2B clients, translating each company's sales process into fields, documents and business rules, with PMs and implementation squads.",
    "exp.j2-date": "jan/2025 – sep/2026",
    "exp.j2-text": "I designed and prototyped in Figma the flows that replaced clients' manual processes. Dev Mode handoff, post-implementation visual QA and evolution of the internal Design System.",
    "exp.j3-date": "may/2024 – jan/2025",
    "exp.j3-text": "E-commerce interfaces for different segments, seeking conversion without hurting usability, mobile-first and with technical specs for developers.",
    "exp.j4": "Junior Graphic Designer",
    "exp.j4-date": "jan/2022 – feb/2024",
    "exp.j4-text": "Editorial pieces, visual identity and event materials for a business publication, adapted for web, social media and print.",

    "contact.title": "Shall we talk?",
    "contact.text": "I'm open to Product Design roles in B2B products, where design decisions touch the process of the people who use the tool to work.",
    "contact.email": "Send an email",
    "footer.badge": "Certified in UX | UI by EBAC",

    "pd.back": "Back to projects",
    "pd.loading": "Loading project…",
    "pd.err-title": "Project not found",
    "pd.err-text": "We couldn't find this project. All the cases are still in the portfolio.",
    "pd.err-cta": "Back to portfolio",
    "pd.langnote": "Case content is in Portuguese for now.",
    "pd.challenge": "Challenge",
    "pd.solution": "How I solved it",
    "pd.cta-title": "Liked the process?",
    "pd.cta-text": "This is how I work on product every day. If your team faces a complex problem that doesn't have a clear name yet, that's exactly the kind of challenge I like to take on.",
    "pd.next": "Next project",

    "proc.back": "Back to portfolio",
    "proc.badge": "Work framework",
    "proc.eyebrow": "How I think",
    "proc.title": "Process",
    "proc.intro": "Process is what separates a pretty delivery from one that solves the problem. This is the path I follow, adapted to each project's deadline and access to users.",
    "proc.step1": "Discovery",
    "proc.step2": "Definition",
    "proc.step3": "Ideation",
    "proc.step4": "Prototyping",
    "proc.step5": "Testing and iteration",
    "proc.step6": "Delivery and follow-up",
    "proc.s1": "The problem shows up through several paths: NPS and CSAT, conversations with Support and Customer Success, reading the journey inside the product. The number shows something is wrong. The conversation with the people who talk to the client shows why.",
    "proc.s1-prat": "In the Notifications case, a vague complaint became a concrete finding: 13 of 15 alerts came from automation.",
    "proc.s2": "I group pain points by proximity to separate symptom from cause, and prioritise by real impact on the client. Small, well-chosen adjustments often pay off more than large deliveries.",
    "proc.s2-prat": "Eight pain points ranked by RICE, each backed by interview evidence.",
    "proc.s3": "I prefer to ideate with the team, which brings different views of market and product. When the deadline doesn't allow it, I use AI as a sounding board. An idea leaves the table when it doesn't solve the original problem or no data supports it.",
    "proc.s3-prat": "Five deliberately ugly sketches, so the conversation is about the idea.",
    "proc.s4": "I match fidelity to the moment: quick to validate, high fidelity to test or hand off. I review against usability heuristics and accessibility criteria for different ages and abilities.",
    "proc.s4-prat": "In the Itaú case, no screen moved on without contrast, touch target and reading order validated.",
    "proc.s5": "Moderated or unmoderated tests, depending on access to users. I watch where people hesitate and what they say unprompted. I decide by the severity of the problem, not the number of reports.",
    "proc.s5-prat": "In Tasker, the low-fidelity test came before high fidelity, so mistakes stayed cheap.",
    "proc.s6": "I deliver with a documented handoff and update the Design System when a solution repeats across accounts. In the first week after launch, I check whether new problems appeared.",
    "proc.s6-prat": "In ReUse I designed and built, and saw the real cost of every decision.",
    "proc.prat": "In practice",
    "proc.prat-cta": "See the case",
    "proc.ai-eyebrow": "A tool, not the judgement",
    "proc.ai-title": "How I use AI",
    "proc.ai-body": "I use AI for the mechanical work: organising interviews and tickets, clustering findings, generating layout variations, prototyping quickly with Lovable and Claude Code, and documenting the handoff. The judgement stays mine: what matters, what changes and what reaches the user.",
    "proc.end-title": "The cycle never ends.",
    "proc.end-text": "Every delivery becomes the starting point for the next discovery.",
    "proc.cta": "See projects",
    "proc.cta2": "Let's talk",

    "nf.title": "This page does not exist",
    "nf.text": "The address may have changed, or the link that brought you here has a typo. All the projects are still in the portfolio.",
    "nf.cta": "See the projects"
  };

  var KEY = "hc-lang";
  var originals = new WeakMap();

  function getLang() {
    try { return localStorage.getItem(KEY) === "en" ? "en" : "pt"; } catch (e) { return "pt"; }
  }

  function translate(el, key, read, write) {
    if (!originals.has(el)) originals.set(el, read());
    write(getLang() === "en" && EN[key] !== undefined ? EN[key] : originals.get(el));
  }

  function apply() {
    var en = getLang() === "en";
    document.documentElement.lang = en ? "en" : "pt-BR";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      translate(el, el.dataset.i18n,
        function () { return el.innerHTML; },
        function (v) { el.innerHTML = v; });
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      translate(el, el.dataset.i18nAria,
        function () { return el.getAttribute("aria-label"); },
        function (v) { el.setAttribute("aria-label", v); });
    });
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-label", en ? "Mudar para português" : "Switch to English");
      btn.querySelectorAll("[data-lang]").forEach(function (s) {
        s.classList.toggle("is-active", s.dataset.lang === (en ? "en" : "pt"));
      });
    });
  }

  function toggle() {
    try { localStorage.setItem(KEY, getLang() === "en" ? "pt" : "en"); } catch (e) {}
    apply();
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply();
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", toggle);
    });
  });

  window.HC_I18N = { apply: apply, getLang: getLang };
})();
