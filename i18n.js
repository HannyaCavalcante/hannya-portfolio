/* ============================================================
   Internacionalização PT / EN — Hannya Cavalcante
   ============================================================ */
(function () {
  "use strict";

  var T = {
    pt: {
      "nav.services":     "Serviços",
      "skip":             "Pular para o conteúdo",
      "nav.projects":     "Projetos",
      "nav.process":      "Processo",
      "nav.contact":      "Contato",
      "hero.badge":       "Olá!",
      "hero.title":       'Eu sou Hannya,<br /><span class="br-accent">Product Designer</span>',
      "hero.quote":       "Transformo processos comerciais complexos em fluxos claros que as pessoas usam todos os dias. Com base em Web Design, desenho produtos pensando em quem usa e falo a língua de quem implementa.",
      "hero.cta":         "Ver projetos",
      "hero.years-sub":   "de experiência",
      "services.title":   "Serviços",
      "hero.cta2":        "Entre em contato",
      "services.desc":    "O que eu entrego, do desenho à implementação.",
      "services.s1":      "Interfaces de produto",
      "services.s1-text": "Telas e fluxos de produto digital, do mapa de navegação à interface pronta para implementar, com acessibilidade como critério de aprovação.",
      "services.s2":      "Reconstrução de processos",
      "services.s2-text": "Mapeio como a empresa trabalha hoje e transformo isso em fluxo dentro do produto, separando a regra de negócio do hábito herdado da ferramenta antiga.",
      "services.s3":      "Web design e landing page",
      "services.s3-text": "Sites e páginas de conversão, do layout à publicação, pensados para carregar rápido e funcionar bem no celular.",
      "services.s4":      "Identidade visual",
      "services.s4-text": "Marca, paleta, tipografia e aplicação, com a base editorial de quem começou no design gráfico.",
      "services.s5":      "Front-end",
      "services.s5-text": "HTML, CSS e JavaScript, e React quando o projeto pede. Entrego a interface implementada, não só o arquivo do Figma.",
      "services.s6":      "Desenvolvimento com IA",
      "services.s6-text": "Protótipo navegável em horas com Lovable e Claude Code, para validar a ideia antes de investir em alta fidelidade.",
      "nav.about":        "Sobre mim",
      "about.title":      "Sobre mim",
      "about.p1":         "Minha história com design começou no editorial e no design gráfico, onde aprendi que hierarquia nunca é acaso: alguém decidiu o que merece o primeiro olhar. Quando migrei para UX/UI, percebi que a mesma pergunta vale para um fluxo inteiro, não só para uma página.",
      "about.p2":         "A graduação em Tecnologia em Web Design pela FIAP entrou por uma razão muito prática: encurtar a distância entre o rascunho e a produção. Entender como o código ganha forma evita retrabalho, ruído de comunicação e decisões bonitas no papel mas difíceis de sustentar no sistema.",

      "about.p3":        "Hoje, atuando com CRM B2B, cada escolha de interface encosta direto na rotina comercial de empresas que precisam vender todos os dias.",
      "about.value-title":"Como eu penso",

      "about.value-sub": "Princípios que guiam minhas decisões de produto no dia a dia.",
      "about.v1-title":   "Traduzo processo de negócio em produto",
      "about.v1-text":    "Cada operação comercial tem suas próprias nuances. Meu trabalho é fazer o sistema abraçar o processo sem virar uma colcha de retalhos, separando necessidade real do negócio de hábito herdado de planilha ou ferramenta antiga.",
      "about.v2-title":   "Investigo antes que vire chamado",
      "about.v2-text":    "Nem todo problema chega pronto num briefing. Sinais de NPS e CSAT, conversas com Suporte e leitura de comportamento no produto ajudam a atacar gargalos enquanto ainda custa pouco mudar.",
      "about.v3-title":   "Desenho pensando em quem implementa",
      "about.v3-text":    "Entrego handoff com estados e regras explícitas, e promovo ao Design System aquilo que se repete entre clientes. Quando a solução de um caso vira padrão, o produto ganha escala sem perder consistência.",
      "about.v4-title":   "Uso IA no mecânico, não no julgamento",
      "about.v4-text":    "Deixo a IA acelerar síntese, variações iniciais e documentação para sobrar energia onde o critério humano é insubstituível: entender o contexto por trás do pedido.",
      "exp.title":        "Minha Experiência Profissional",
      "exp.co1":          "Ploomes · Grupo Sankhya",
      "exp.dt1":          "out/2026 – atual",
      "exp.t1a":          "Configuração de CRM",
      "exp.t1b":          "Mapeamento de fluxos",
      "exp.t1c":          "PMs e squads",
      "exp.t1d":          "Regras de negócio",
      "exp.t1e":          "IA aplicada",
      "exp.t1f":          "Documentação",
      "exp.co2":          "Ploomes · Grupo Sankhya",
      "exp.dt2":          "jan/2025 – set/2026",
      "exp.t2a":          "Prototipagem",
      "exp.t2b":          "Handoff (Dev Mode)",
      "exp.t2c":          "QA visual",
      "exp.t2d":          "Design System",
      "exp.role2":        "UI Designer",
      "exp.co3":          "Ge-Commerce",
      "exp.dt3":          "mai/2024 – jan/2025",
      "exp.t3a":          "E-commerce",
      "exp.t3b":          "Conversão",
      "exp.t3c":          "Mobile-first",
      "exp.t3d":          "Specs para devs",
      "exp.co4":          "Empreenda Revista",
      "exp.dt4":          "jan/2022 – fev/2024",
      "exp.t4a":          "Editorial",
      "exp.t4b":          "Identidade visual",
      "exp.t4c":          "Materiais de evento",
      "exp.role-impl":    "UX Analista de<br />Implementação",
      "exp.focus-impl":   "Tradução de processos comerciais B2B em campos, documentos e regras de negócio dentro da plataforma, em parceria próxima com PMs e squads de implementação.",
      "exp.role1":        "Web Designer<br />Customer Delivery",
      "exp.role3":        "Designer Gráfico<br />Júnior",
      "exp.focus1":       "Desenho e prototipação no Figma de fluxos que substituíram controles manuais de clientes em CRM SaaS B2B, com handoff via Dev Mode, QA visual pós-entrega e evolução de componentes do Design System.",
      "exp.focus2":       "Criação de interfaces de e-commerce para diferentes segmentos, equilibrando conversão e usabilidade em layouts responsivos mobile-first com especificação técnica para engenharia.",
      "exp.focus3":       "Produção editorial, identidade visual e materiais digitais e de eventos para uma publicação de negócios, adaptando narrativas para web, redes sociais e impresso.",
      "impact.title":     "Vamos conversar?",
      "impact.text":      "Estou aberta a oportunidades de Product Design em produtos B2B, onde o design molda o trabalho real de quem opera o sistema todos os dias. Se o seu time tem um desafio assim, vamos trocar ideia.",
      "impact.stat1-sfx": " anos",
      "impact.stat1-lbl": "de experiência no mercado",
      "impact.stat2-sfx": " clientes",
      "impact.stat2-lbl": "atendidos em diferentes segmentos",
      "impact.cta":       "Ir para o contato",
      "theme.toggle":     "Alternar tema",
      "hero.years":       "6 anos",
      "portfolio.title":  "Portfólio em Destaque",

      "portfolio.sub":   "Projetos selecionados entre descoberta, produto e execução.",
      "contact.title":    "Me manda uma mensagem.",
      "contact.badge":    "Certificada em UX | UI pela EBAC",
      "footer.role":      "Product Designer",
      "footer.copy":      "Todos os direitos reservados.",
      "pd.back":          "Voltar aos projetos",
      "pd.overview":      "Visão geral",
      "pd.sum.challenge": "desafio",
      "pd.sum.solve":     "como resolvi",
      "pd.challenge":     "O desafio",
      "pd.solution":      "A solução",
      "pd.results":       "Resultados",
      "pd.gallery":       "Telas do projeto",
      "pd.langnote":      "O conteúdo dos cases está em português.",
      "pd.nota-badge":    "Em andamento",
      "pd.team":          "Equipe",
      "pd.contact":       "Vamos conversar →",
      "pd.next-label":    "Próximo projeto",
      "pd.chamada-eyebrow": "Gostou do processo?",
      "pd.chamada-title":  "É assim que eu trabalho em produto todos os dias.",
      "pd.chamada-text":   "Se o seu time tem um problema que ninguém conseguiu nomear direito ainda, é o tipo de coisa que eu gosto de pegar.",
      "pd.loading":       "Carregando projeto…",
      "pd.err-title":     "Projeto não encontrado",
      "pd.err-text":      "Não conseguimos localizar este projeto.",
      "pd.err-cta":       "Voltar ao portfólio",
      "erro404.cat":      "Erro 404",
      "erro404.title":    "Esta página não existe",
      "erro404.text":     "O endereço pode ter mudado de nome, ou o link que te trouxe aqui está com um caractere a mais. Os projetos continuam todos no portfólio.",
      "erro404.cta":      "Ver os projetos",
      "pd.meta.role":     "Função",
      "pd.meta.date":     "Data",
      "pd.meta.period":   "Período",
      "pd.meta.year":     "Ano",
      "pd.meta.context":  "Contexto",
      "pd.meta.duration": "Duração",
      "pd.meta.tools":    "Ferramentas & métodos",
      "proc.back":        "Voltar ao portfólio",
      "proc.badge":       "Framework de trabalho",
      "proc.title":       "Processo",
      "proc.subtitle":    "Como eu penso",
      "proc.step1-title": "Descoberta",
      "proc.step2-title": "Definição do problema",
      "proc.step3-title": "Ideação",
      "proc.step4-title": "Prototipação",
      "proc.step5-title": "Teste e iteração",
      "proc.step6-title": "Entrega e acompanhamento",
      "proc.cta":         "Ver projetos",
      "exp.now": "Atual",
      "contact.email": "Enviar e-mail",
      "proc.intro": "Processo é o que separa uma entrega bonita de uma entrega que resolve. Este é o caminho que sigo, adaptado ao prazo e ao acesso a usuários de cada projeto.",
      "proc.prat": "Na prática",
      "proc.prat-cta": "ver o case",
      "proc.s1": "O problema aparece por vários caminhos: pesquisa de NPS e CSAT, conversa com Suporte e Customer Success, leitura da jornada dentro do produto. O número mostra que algo está errado. A conversa com quem atende o cliente mostra o porquê.",
      "proc.s1-prat": "No case de Notificações, um relato vago virou um achado concreto: 13 de 15 avisos no painel vinham de automação, não de pessoas.",
      "proc.s2": "Agrupo as dores por proximidade para separar sintoma de causa, e priorizo pelo impacto real no cliente. Pequenos ajustes bem escolhidos costumam render mais do que grandes entregas.",
      "proc.s2-prat": "Oito dores priorizadas por RICE no case de Notificações, cada uma com evidência de entrevista por trás.",
      "proc.s3": "Prefiro idear com o time, que traz visões diferentes de mercado e de produto. Quando o prazo não permite, uso IA como interlocutor para ampliar o repertório de opções. Uma ideia sai da mesa quando não resolve o problema original ou quando nenhum dado sustenta que ela é o caminho.",
      "proc.s3-prat": "Cinco rascunhos deliberadamente feios no case de Notificações, para a conversa ser sobre a ideia e não sobre o visual.",
      "proc.s4": "Ajusto a fidelidade ao momento: protótipo rápido para validar uma ideia, alta fidelidade para testar ou fazer o handoff. Reviso tudo com as heurísticas de usabilidade e com critérios de acessibilidade, pensando em idades e capacidades diferentes.",
      "proc.s4-prat": "No case do Itaú, nenhuma tela avançava sem contraste, alvo de toque e ordem de leitura validados.",
      "proc.s5": "Uso testes moderados ou não moderados, conforme o projeto e o acesso real a usuários. Observo onde a pessoa hesita, o que ela comenta sem ser perguntada e quanto tempo leva. Decido o que mudar pela gravidade do problema, não pela quantidade de relatos: uma dor de poucos power users pesa diferente da mesma dor em muitos usuários casuais.",
      "proc.s5-prat": "No Tasker, o teste em baixa fidelidade veio antes de investir em alta, para o erro sair barato.",
      "proc.s6": "Entrego as telas com handoff documentado e atualizo o Design System quando a solução se repete entre contas. Na primeira semana depois do lançamento acompanho se surgiram problemas que não existiam antes.",
      "proc.s6-prat": "No ReUse eu desenhei e implementei, o que me ensinou o custo real de cada decisão de design.",
      "proc.ai-title": "Como eu uso IA",
      "proc.ai-body": "Uso IA no trabalho mecânico: organizar entrevistas e tickets, agrupar achados, gerar variações de layout, prototipar rápido com Lovable e Claude Code e documentar o handoff. O julgamento continua sendo meu: o que importa, o que muda e o que vai para o usuário.",
      "proc.end-title": "O ciclo não termina.",
      "proc.end-sub": "Cada entrega vira ponto de partida para a próxima descoberta.",
    },
    en: {
      "nav.services":     "Services",
      "skip":             "Skip to content",
      "nav.projects":     "Projects",
      "nav.process":      "Process",
      "nav.contact":      "Contact",
      "hero.badge":       "Hello!",
      "hero.title":       'I\'m Hannya,<br /><span class="br-accent">Product Designer</span>',
      "hero.quote":       "I turn complex sales processes into clear flows people use every day. With a Web Design background, I design products for the people who use them and speak the language of the people who build them.",
      "hero.cta":         "See projects",
      "hero.years-sub":   "of experience",
      "services.title":   "Services",
      "hero.cta2":        "Contact me",
      "services.desc":    "What I deliver, from the design to the implementation.",
      "services.s1":      "Product interfaces",
      "services.s1-text": "Screens and flows for digital products, from the navigation map to an interface ready to implement, with accessibility as an approval criterion.",
      "services.s2":      "Rebuilding processes",
      "services.s2-text": "I map how the company works today and turn that into a flow inside the product, separating the business rule from the habit inherited from the older tool.",
      "services.s3":      "Web design and landing pages",
      "services.s3-text": "Sites and conversion pages, from layout to publishing, built to load fast and work well on a phone.",
      "services.s4":      "Visual identity",
      "services.s4-text": "Brand, palette, typography and application, with the editorial grounding of someone who started in graphic design.",
      "services.s5":      "Front-end",
      "services.s5-text": "HTML, CSS and JavaScript, and React when the project calls for it. I deliver the interface implemented, not just the Figma file.",
      "services.s6":      "Development with AI",
      "services.s6-text": "A clickable prototype in hours with Lovable and Claude Code, to validate the idea before investing in high fidelity.",
      "nav.about":        "About me",
      "about.title":      "About me",
      "about.p1":         "My history with design started in editorial and graphic design, where I learned that hierarchy is never an accident: somebody decided what deserves the first look. When I moved to UX/UI, I realised the same question applies to a whole flow, not just a page.",
      "about.p2":         "The Web Design Technology degree from FIAP came in for a very practical reason: to shorten the distance between the sketch and production. Understanding how code takes shape avoids rework, communication noise and decisions that look good on paper but are hard to sustain in the system.",

      "about.p3":        "Today, working on B2B CRM, every interface choice touches the daily sales routine of companies that have to keep selling.",
      "about.value-title":"How I think",

      "about.value-sub": "Principles that guide my product decisions day to day.",
      "about.v1-title":   "I turn business process into product",
      "about.v1-text":    "Every sales operation has its own nuances. My job is to make the system hold that process without turning it into a patchwork, separating a real business need from a habit inherited from a spreadsheet or an older tool.",
      "about.v2-title":   "I investigate before it becomes a ticket",
      "about.v2-text":    "Not every problem arrives as a brief. NPS and CSAT signals, conversations with Support and reading behaviour inside the product help tackle bottlenecks while changing is still cheap.",
      "about.v3-title":   "I design for the people who implement",
      "about.v3-text":    "I hand off with explicit states and rules, and promote to the Design System whatever repeats across clients. When one case's solution becomes a pattern, the product scales without losing consistency.",
      "about.v4-title":   "I use AI for the mechanical, not the judgement",
      "about.v4-text":    "I let AI speed up synthesis, first variations and documentation, so energy is left where human judgement cannot be replaced: understanding the context behind the request.",
      "exp.title":        "My Professional Experience",
      "exp.co1":          "Ploomes · Grupo Sankhya",
      "exp.dt1":          "oct/2026 – present",
      "exp.t1a":          "CRM configuration",
      "exp.t1b":          "Workflow mapping",
      "exp.t1c":          "PMs & squads",
      "exp.t1d":          "Business rules",
      "exp.t1e":          "Applied AI",
      "exp.t1f":          "Documentation",
      "exp.co2":          "Ploomes · Grupo Sankhya",
      "exp.dt2":          "jan/2025 – sep/2026",
      "exp.t2a":          "Prototyping",
      "exp.t2b":          "Handoff (Dev Mode)",
      "exp.t2c":          "Visual QA",
      "exp.t2d":          "Design System",
      "exp.role2":        "UI Designer",
      "exp.co3":          "Ge-Commerce",
      "exp.dt3":          "may/2024 – jan/2025",
      "exp.t3a":          "E-commerce",
      "exp.t3b":          "Conversion",
      "exp.t3c":          "Mobile-first",
      "exp.t3d":          "Dev specs",
      "exp.co4":          "Empreenda Revista",
      "exp.dt4":          "jan/2022 – feb/2024",
      "exp.t4a":          "Editorial",
      "exp.t4b":          "Visual identity",
      "exp.t4c":          "Event materials",
      "exp.role-impl":    "UX Implementation<br />Analyst",
      "exp.focus-impl":   "Translating B2B sales processes into fields, documents and business rules inside the platform, working closely with PMs and implementation squads.",
      "exp.role1":        "Web Designer<br />Customer Delivery",
      "exp.role3":        "Junior Graphic<br />Designer",
      "exp.focus1":       "Design and prototyping in Figma of the flows that replaced clients' manual controls in a B2B SaaS CRM, with Dev Mode handoff, post-delivery visual QA and evolution of Design System components.",
      "exp.focus2":       "E-commerce interface design across different segments, balancing conversion and usability in responsive mobile-first layouts with technical specs for engineering.",
      "exp.focus3":       "Editorial production, visual identity and digital and event materials for a business publication, adapting narratives for web, social media and print.",
      "impact.title":     "Shall we talk?",
      "impact.text":      "I'm open to Product Design roles in B2B products, where design shapes the real work of the people who run the system every day. If your team has a challenge like that, let's talk.",
      "impact.stat1-sfx": " years",
      "impact.stat1-lbl": "of market experience",
      "impact.stat2-sfx": " clients",
      "impact.stat2-lbl": "across different market segments",
      "impact.cta":       "Go to contact",
      "theme.toggle":     "Switch theme",
      "hero.years":       "6 years",
      "portfolio.title":  "Featured Portfolio",

      "portfolio.sub":   "Selected projects across discovery, product and delivery.",
      "contact.title":    "Send me a message.",
      "contact.badge":    "Certified in UX | UI by EBAC",
      "footer.role":      "Product Designer",
      "footer.copy":      "All rights reserved.",
      "pd.back":          "Back to projects",
      "pd.overview":      "Overview",
      "pd.sum.challenge": "challenge",
      "pd.sum.solve":     "how I solved it",
      "pd.challenge":     "The challenge",
      "pd.solution":      "The solution",
      "pd.results":       "Results",
      "pd.gallery":       "Project screens",
      "pd.langnote":      "Case content is in Portuguese for now.",
      "pd.nota-badge":    "In progress",
      "pd.team":          "Team",
      "pd.contact":       "Let's talk →",
      "pd.next-label":    "Next project",
      "pd.chamada-eyebrow": "Liked the process?",
      "pd.chamada-title":  "This is how I work on product every day.",
      "pd.chamada-text":   "If your team has a problem nobody has managed to name properly yet, that is the kind of thing I like to pick up.",
      "pd.loading":       "Loading project…",
      "pd.err-title":     "Project not found",
      "pd.err-text":      "We couldn't find this project.",
      "pd.err-cta":       "Back to portfolio",
      "erro404.cat":      "Error 404",
      "erro404.title":    "This page does not exist",
      "erro404.text":     "The address may have been renamed, or the link that brought you here has one character too many. The projects are all still in the portfolio.",
      "erro404.cta":      "See the projects",
      "pd.meta.role":     "Role",
      "pd.meta.date":     "Date",
      "pd.meta.period":   "Period",
      "pd.meta.year":     "Year",
      "pd.meta.context":  "Context",
      "pd.meta.duration": "Duration",
      "pd.meta.tools":    "Tools & methods",
      "proc.back":        "Back to portfolio",
      "proc.badge":       "Work framework",
      "proc.title":       "Process",
      "proc.subtitle":    "How I think",
      "proc.step1-title": "Discovery",
      "proc.step2-title": "Problem definition",
      "proc.step3-title": "Ideation",
      "proc.step4-title": "Prototyping",
      "proc.step5-title": "Testing and iteration",
      "proc.step6-title": "Delivery and follow-up",
      "proc.cta":         "See projects",
      "exp.now": "Current",
      "contact.email": "Send an email",
      "proc.intro": "Process is what separates a pretty delivery from one that solves the problem. This is the path I follow, adapted to each project's deadline and access to users.",
      "proc.prat": "In practice",
      "proc.prat-cta": "see the case",
      "proc.s1": "The problem shows up through several paths: NPS and CSAT surveys, conversations with Support and Customer Success, reading the journey inside the product. The number shows something is wrong. The conversation with the people who talk to the client shows why.",
      "proc.s1-prat": "In the Notifications case, a vague complaint turned into a concrete finding: 13 of the 15 alerts in the panel came from automation, not from people.",
      "proc.s2": "I group the pain points by proximity to separate symptom from cause, and prioritise by real impact on the client. Small, well-chosen adjustments often pay off more than large deliveries.",
      "proc.s2-prat": "Eight pain points prioritised by RICE in the Notifications case, each one backed by interview evidence.",
      "proc.s3": "I prefer to ideate with the team, which brings different views of the market and the product. When the deadline does not allow it, I use AI as a sounding board to widen the range of options. An idea leaves the table when it does not solve the original problem, or when no data supports it being the right path.",
      "proc.s3-prat": "Five deliberately ugly sketches in the Notifications case, so the conversation would be about the idea and not about the looks.",
      "proc.s4": "I match fidelity to the moment: a quick prototype to validate an idea, high fidelity to test or to hand off. I review everything against usability heuristics and accessibility criteria, with different ages and abilities in mind.",
      "proc.s4-prat": "In the Itaú case, no screen moved forward without contrast, touch target size and reading order validated.",
      "proc.s5": "I run moderated or unmoderated tests, depending on the project and on real access to users. I watch where someone hesitates, what they say unprompted and how long they take. I decide what changes by the severity of the problem, not by the number of reports: a pain point from a few power users weighs differently from the same one across many casual users.",
      "proc.s5-prat": "In Tasker, the low-fidelity test came before investing in high fidelity, so mistakes stayed cheap.",
      "proc.s6": "I deliver the screens with a documented handoff and update the Design System when a solution repeats across accounts. In the first week after launch I check whether problems appeared that were not there before.",
      "proc.s6-prat": "In ReUse I designed and implemented, which taught me the real cost of every design decision.",
      "proc.ai-title": "How I use AI",
      "proc.ai-body": "I use AI for the mechanical work: organising interviews and tickets, clustering findings, generating layout variations, prototyping quickly with Lovable and Claude Code, and documenting the handoff. The judgement stays mine: what matters, what changes and what reaches the user.",
      "proc.end-title": "The cycle does not end.",
      "proc.end-sub": "Every delivery becomes the starting point for the next discovery.",
    },
  };

  function getLang() {
    try { return localStorage.getItem("hc-lang") || "pt"; } catch (e) { return "pt"; }
  }

  function saveLang(lang) {
    try { localStorage.setItem("hc-lang", lang); } catch (e) {}
  }

  function applyLang(lang) {
    // rotulo de leitor de tela tambem e texto, e tambem precisa de traducao
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = (T[lang] || {})[el.getAttribute("data-i18n-aria")];
      if (v) el.setAttribute("aria-label", v);
    });
    var t = T[lang] || T.pt;
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.documentElement.setAttribute("data-lang", lang === "en" ? "en" : "pt");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t[k] != null) el.textContent = t[k];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (t[k] != null) el.innerHTML = t[k];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-placeholder");
      if (t[k] != null) el.placeholder = t[k];
    });

    document.querySelectorAll("[data-i18n-suffix]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-suffix");
      if (t[k] == null) return;
      el.setAttribute("data-suffix", t[k]);
      // O valor final ja vem escrito no HTML (em PT) para a pagina funcionar
      // sem JavaScript. Ao trocar de idioma reescrevemos o texto aqui, senao o
      // sufixo traduzido so apareceria quando a contagem animada rodasse.
      if (el.hasAttribute("data-count")) {
        el.textContent = (el.getAttribute("data-prefix") || "") +
                         el.getAttribute("data-count") + t[k];
      }
    });

    updateToggles(lang);
  }

  function updateToggles(lang) {
    document.querySelectorAll(".lang-toggle").forEach(function (btn) {
      var ptEl = btn.querySelector(".lang-pt");
      var enEl = btn.querySelector(".lang-en");
      if (ptEl) ptEl.classList.toggle("is-active", lang === "pt");
      if (enEl) enEl.classList.toggle("is-active", lang === "en");
      btn.setAttribute("aria-label", lang === "pt" ? "Switch to English" : "Mudar para Português");
    });
  }

  function toggle() {
    var next = getLang() === "pt" ? "en" : "pt";
    saveLang(next);
    applyLang(next);
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(getLang());
    document.querySelectorAll(".lang-toggle").forEach(function (btn) {
      btn.addEventListener("click", toggle);
    });
  });

  window.HC_I18N = { toggle: toggle, getLang: getLang, apply: applyLang };
})();
