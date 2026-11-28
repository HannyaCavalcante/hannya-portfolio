/* ============================================================
   Dados dos projetos — compartilhado entre index e páginas de detalhe
   Edite/adicione informações de cada projeto aqui.

   Ordem da vitrine: o case profissional abre a lista, o que prova
   implementação vem em segundo e os acadêmicos vêm depois.

   Todo número aqui precisa responder "de quanto para quanto?" e
   "medido como?". Se não responder, não entra.

   gallery aceita string (src) ou { src, alt, caption }. O alt descreve
   o que a imagem mostra, não o nome do projeto.
   ============================================================ */
window.PROJECTS_DATA = [
  {
    id: "notificacoes-crm",
    metaDesc: "Discovery de notificações num CRM SaaS B2B: entrevistas pelo The Mom Test, benchmark de quatro CRMs, priorização RICE e cinco caminhos de solução que convergiram num hub único.",
    name: "Notificações em CRM B2B",
    category: "Case profissional · Discovery · Em andamento",
    tag: "CRM B2B",
    wip: true,
    desc: "As notificações do sistema se acumulam sem resposta e o time comercial acaba organizando a rotina por fora. Este discovery investigou a raiz desse desencaixe para redesenhar como o produto pede atenção sem gerar ruído.",
    variant: "dark",
    cover: "assets/crm-cover.svg",
    hideName: true,
    featured: true,
    year: "2026",
    role: "Discovery conduzido por mim, em mentoria de Product Design",
    duration: "Outubro de 2026 – em andamento",
    tools: [
      "Double Diamond",
      "The Mom Test",
      "Entrevistas",
      "Benchmark",
      "RICE",
      "Figma",
      "Claude",
    ],
    resumo: {
      desafio: "O painel de avisos acumula mais automação do que gente: 13 dos 15 itens visíveis não vinham de pessoas, e não há como filtrar por origem.",
      solucao: "Três entrevistas pelo The Mom Test, benchmark de quatro CRMs, oito dores priorizadas por RICE e cinco caminhos de solução que convergiram num hub único.",
    },
    context:
      "Problema real de um CRM SaaS B2B em que atuo, identificado no uso cotidiano, e não um exercício hipotético. Conduzido dentro de uma mentoria de Product Design, com o Double Diamond guiando as fases. Por confidencialidade, o produto, os clientes e as pessoas entrevistadas não são identificados.",
    overviewTitle: "Ponto de partida e o que eu fiz",
    overview:
      "O único sinal era um relato vago: as notificações são ruins. Em vez de desenhar uma solução, fui entender o que estava por trás disso. Conduzi três entrevistas com pessoas de Suporte, arquitetura de soluções e gestão de projetos, seguindo o The Mom Test: perguntas sobre o que a pessoa fez, nunca sobre o que ela faria, sem apresentar hipótese e com silêncio em vez de completar a fala. Em vez de perguntar se um resumo diário ajudaria, eu perguntava como a pessoa acompanha o que mudou no dia. O roteiro foi revisado por outra designer. Em paralelo fiz um benchmark de quatro CRMs e do iOS, documentado com print e anotação para servir de referência ao time, e priorizei as dores encontradas por RICE.",
    challengeTitle: "O que eu descobri",
    challenge:
      "O painel é dominado por automação. Numa tela compartilhada durante uma entrevista, 13 dos 15 avisos visíveis vinham de integrações e automações, e apenas 2 de pessoas. O filtro disponível separa lidas de não lidas, mas não dá para filtrar por origem nem limpar o histórico. Todas as pessoas entrevistadas já tinham criado um contorno: migraram a organização do dia para o calendário externo, desligaram lembretes que chegavam em excesso, passaram a usar tipo de tarefa como etiqueta de cor improvisada e levaram os avisos importantes para ferramentas de fora. Pelo The Mom Test, o sinal mais forte de problema real não é a reclamação e sim o contorno: quando alguém gasta esforço para contornar, o problema já custou mais do que uma reclamação registrada. A falha no aviso contamina as tarefas, porque uma notificação é a promessa de que algo merece atenção agora. Quebrada algumas vezes, a pessoa para de olhar, e aí o aviso vira ruído mesmo quando está certo.",
    solutionTitle: "Os cinco caminhos que eu desenhei",
    solution:
      "Das oito dores priorizadas, o painel de avisos ficou em primeiro: alto impacto e o menor esforço. Antes de desenhar a solução, abri o problema em cinco rascunhos deliberadamente feios, para a conversa ser sobre a ideia e não sobre cor e espaçamento. Cada um parte de um ângulo diferente e ataca uma dor específica das entrevistas. A caixa de entrada com abas separa o que vem de gente do que vem de integração, com ação no próprio aviso e um jeito de limpar o que já passou. Os níveis de urgência funcionam como no celular: só o crítico interrompe, e cada pessoa escolhe, por tipo de aviso, como quer ser avisada. O resumo do dia entrega na entrada o que é de hoje e o que está esperando por ela, com a automação fechada numa linha só de contagem. A notificação no centro inverte a tela: o aviso puxa a ação e a agenda vira coluna de apoio, com erro de sincronização aparecendo como aviso que dá para tentar de novo. E a saúde das integrações tira a máquina do sino e dá a ela uma tela própria, com status por conector e uma reconexão que não dispara avalanche de aviso antigo.",
    secoes: [
      {
        titulo: "O que ficou decidido",
        texto: "A rodada de validação dos cinco rascunhos convergiu para um caminho só, e o escopo da solução está fechado.",
        itens: [
          { forte: "Um hub único.", texto: "O painel passa a centralizar pendências e aprovações em vez de abrir módulos separados, e as integrações e as atualizações de ferramentas externas passam a morar nele." },
          { forte: "Modal lateral no lugar da tela expandida.", texto: "Fica mais perto de como a ferramenta já é usada e não tira a pessoa do contexto em que ela estava." },
          { forte: "O sino volta a ser de gente.", texto: "A automação sai dele e ganha a tela de saúde das integrações, para o número no sino voltar a significar que alguém precisa de você." },
          { forte: "Desktop primeiro.", texto: "O uso do dia a dia acontece no desktop. A versão mobile entra na sequência, e não em paralelo." },
          { forte: "Rascunho antes de alta fidelidade.", texto: "A revisão da alta fidelidade anterior foi encerrada. A próxima conversa começa pelos rascunhos, com mais de uma opção por tela." },
        ],
      },
      {
        titulo: "O que a mentoria apontou",
        texto: "A sessão de revisão trouxe correções de método que mudaram como eu vou conduzir a próxima etapa.",
        itens: [
          { texto: "Alta fidelidade com muitas mudanças de uma vez sobrecarrega quem assiste e puxa a discussão para cor e espaçamento. O certo é apresentar por partes, um problema de cada vez." },
          { texto: "Divergir mais antes de convergir, usando IA alimentada com as dores e o benchmark, e dinâmicas como os seis chapéus, em vez de parar na primeira ideia que parece boa." },
          { texto: "Para levar a um PM ou a um CPO, quantificar quantas pessoas citaram cada dor e com que perfil, num gráfico que condense as falas repetidas." },
          { texto: "O produto tem perfis muito diferentes, de quem gerencia a quem opera log de integração. Priorizar só o escopo de tarefas deixa gente de fora." },
          { texto: "O benchmark precisa virar documentação viva no Figma, com print, vídeo e anotação, para servir a outros designers e não só a mim." },
        ],
      },
      {
        titulo: "Próximos passos",
        itens: [
          { texto: "Alta fidelidade do hub, com componentização e style guide, e depois a versão mobile." },
          { texto: "Levantar com o time de desenvolvimento a lista de todos os tipos de notificação que existem no código e classificar cada um como crítico, sensível ao tempo ou passivo." },
          { texto: "Quantificar as dores por pessoa e por perfil, para a priorização parar de depender só da minha leitura das entrevistas." },
          { texto: "Nova rodada de entrevistas, desta vez com usuários de clientes e não apenas com público interno." },
          { texto: "Consolidar o estudo num material de cerca de uma hora, no formato de apresentação para PM ou CPO." },
        ],
      },
      {
        titulo: "Como eu vou saber se funcionou",
        texto: "As métricas ficaram definidas antes da tela final, para o resultado não ser avaliado por preferência de quem olha.",
        itens: [
          { texto: "Tarefas concluídas dentro do produto, em vez de migradas para o calendário externo." },
          { texto: "Cliques na notificação e tempo até abrir o aviso." },
          { texto: "Contas com integração de calendário ativa, já que desligar era o contorno mais comum." },
          { texto: "Uso semanal de quem hoje desliga os avisos." },
          { texto: "Menções a notificação nos chamados de suporte e nas respostas de NPS." },
        ],
      },
    ],
    galleryTitle: "Os artefatos do discovery",
    gallery: [
      { grupo: "Pesquisa e priorização",
        src: "assets/disc-roteiro.jpg",
        alt: "Roteiro de entrevista em funil com seis blocos cronometrados, do contexto e hábitos até dados e fontes, ao lado das perguntas de pesquisa que guiaram a escuta",
        caption: "O roteiro é um funil: começa na rotina geral e só chega na aba de notificações no quarto bloco." },
      { src: "assets/disc-testedamae.jpg",
        alt: "Três princípios do The Mom Test e uma tabela com perguntas a evitar, o motivo de cada uma e a pergunta que entrou no lugar",
        caption: "Cada pergunta que induzia a resposta virou uma pergunta sobre o que já aconteceu." },
      { src: "assets/disc-rice.jpg",
        alt: "Tabela RICE com oito dores pontuadas por alcance, impacto, confiança e esforço, com o painel sem filtro em primeiro lugar e score 6,4",
        caption: "As oito dores por RICE. O painel sem filtro lidera com 6,4 e o e-mail de lembrete vem atrás com 5,6." },
      { src: "assets/disc-hmw.jpg",
        alt: "Matriz de impacto por esforço com perguntas How Might We distribuídas em quatro quadrantes, com o painel controlável no quadrante de alto impacto e menor esforço",
        caption: "Os achados viraram How Might We, separados por impacto e esforço. O painel ficou no quadrante por onde começar." },
      { grupo: "Benchmark: quatro CRMs e o iOS",
        src: "assets/bench-salesforce.jpg",
        alt: "Slide de benchmark do Salesforce, com print do sino em painel lateral e da tela de criação de tipos de notificação pelo administrador",
        caption: "Salesforce: quem cria os tipos de aviso e escolhe o canal é o administrador, não a pessoa que usa." },
      { src: "assets/bench-dynamics.jpg",
        alt: "Slide de benchmark do Dynamics 365, com print da central de notificações e do resumo de caso gerado por IA",
        caption: "Dynamics 365: limpar tudo de uma vez já existe, e o aviso expira sozinho em 14 dias." },
      { src: "assets/bench-hubspot.jpg",
        alt: "Slide de benchmark do HubSpot, com print da matriz de tópicos por canal e da janela de preferências de canal e som",
        caption: "HubSpot: a escolha é por tópico e por canal, com busca para achar o tipo de aviso e um botão que desliga tudo." },
      { src: "assets/bench-pipedrive.jpg",
        alt: "Slide de benchmark do Pipedrive, com print do painel de notificações, das preferências de alerta e do cartão de próxima ação sugerida",
        caption: "Pipedrive: dá para pausar os alertas do dia e escolher quantos minutos antes o lembrete chega." },
    ],
    nota:
      "Limitação da amostra: foram três entrevistas, todas com público interno. A próxima rodada inclui usuários de clientes. O case está em andamento: a descoberta e a ideação terminaram e o escopo da solução está fechado. A próxima etapa é a alta fidelidade do hub, com componentização e style guide, e na sequência a versão mobile. Atualizo esta página conforme o estudo avança.",
    results: [
      { num: "13/15", label: "avisos no painel vinham de automação, não de pessoas" },
      { num: "8", label: "dores priorizadas por RICE, com evidência de entrevista" },
      { num: "5", label: "produtos no benchmark: quatro CRMs e o iOS" },
    ],
  },

  {
    id: "reuse",
    metaDesc: "Marketplace de economia circular onde se vende, troca e doa: do Design System ao deploy, com venda, troca e doação no mesmo anúncio.",
    resultsTitle: "Decisões de design",
    resumo: {
      desafio: "Itens parados em casa viram descarte, e as plataformas que existem são pensadas para vender, não para trocar ou doar.",
      solucao: "Um fluxo em que venda, troca e doação moram no mesmo anúncio, com Design System próprio e progressão gamificada.",
    },
    tag: "Economia circular",
    name: "ReUse",
    category: "Projeto em equipe · FIAP · No ar",
    desc: "Marketplace de economia circular para vender, trocar e doar itens usados. Desenhei a jornada do zero até o lançamento, equilibrando confiança entre pessoas e simplicidade na publicação.",
    variant: "image",
    image: "assets/reuse-produtos.jpg",
    cover: "assets/reuse-produtos.jpg",
    logo: "assets/reuse-logo.svg",
    year: "2025",
    date: "2025 – 2026",
    context: "Iniciativa própria, tocada em equipe durante a FIAP, unindo design, desenvolvimento full stack e estratégia.",
    role: "UX/UI, app mobile, desenvolvimento full stack e deploy",
    tools: ["Next.js 14", "TypeScript", "Tailwind", "Prisma", "PostgreSQL", "React Native"],
    link: "https://reuse-web-jhfm.vercel.app/",
    linkLabel: "Acessar plataforma",
    link2: "https://github.com/1TWDOR-11/reuse-web",
    link2Label: "Ver no GitHub",
    team: [
      { name: "Hannya", role: "UX/UI, Mobile, FullStack & Deploy", link: "https://www.linkedin.com/in/hannyacavalcante/" },
      { name: "Gabriel", role: "UX e UI", link: "https://www.linkedin.com/in/oliveiragab/" },
      { name: "Mari", role: "Marketing, UX, FullStack", link: "https://www.linkedin.com/in/mariana-nikaido/" },
    ],
    overview:
      "A ReUse é um marketplace de economia circular onde é possível vender, trocar e doar produtos usados. A plataforma combina listagem por categorias, perfis de usuário avaliados, chat de negociação e uma camada de gamificação que transforma o consumo consciente numa experiência envolvente.",
    challenge:
      "Muitos itens ficam parados em casa sem uso, gerando desperdício e descarte desnecessário. As plataformas que já existem são pensadas para vender: trocar e doar ficam como anexo de um fluxo de venda. O desafio era fazer com que trocar e doar fossem tão fáceis e recompensadores quanto comprar algo novo.",
    solutionTitle: "Da tela ao código",
    solution:
      "Desenhei um fluxo completo: listagem com filtro por categoria e busca que ignora acentos, página de detalhe com os três tipos de oferta no mesmo anúncio, venda, troca ou doação, e status visível. No perfil, avatar, bio, avaliação por estrelas e badges, porque trocar com um desconhecido exige confiança e o perfil é onde ela se constrói. Em Meus Anúncios, métricas de visualizações, favoritos e mensagens. A gamificação tem sistema de XP, 8 níveis progressivos, 8 conquistas desbloqueáveis e toasts animados em tempo real, além de chat flutuante para negociação e acompanhamento de pedidos, de Aguardando a Em Trânsito e Entregue. Construí o Design System do produto e implementei parte da aplicação, em Next.js com Prisma e PostgreSQL, hoje no ar na Vercel. Codar o que eu mesma desenhei me deixou ver na prática o custo de cada decisão de design.",
    results: [
      { num: "3", label: "tipos de oferta no mesmo anúncio: venda, troca e doação, para quem doa não precisar aprender outro fluxo" },
      { num: "8", label: "níveis de progressão com 8 conquistas, para dar retorno a cada troca concluída" },
      { num: "0", label: "acentos atrapalhando a busca: quem digita cafe encontra o anúncio de café" },
    ],
    galleryTitle: "A plataforma no ar",
    gallery: [
      { src: "assets/reuse-produtos.jpg", moldura: true,
        alt: "Listagem de produtos da ReUse, com filtro por categoria na lateral esquerda e seis anúncios em grade, cada um com foto, preço e parcelamento",
        caption: "A listagem abre por categoria, e o preço vem com o parcelamento, porque é a primeira pergunta de quem compra usado." },
      { src: "assets/reuse-anuncio.jpg", moldura: true,
        alt: "Página de um anúncio na ReUse, com a foto grande, preço, descrição, o perfil de quem anuncia e o botão Negociar",
        caption: "No anúncio, o perfil de quem oferta fica acima do botão de ação: a confiança vem antes da conversa." },
      { src: "assets/reuse-negociacao.jpg", moldura: true,
        alt: "Tela de negociação da ReUse, com a lista de conversas à esquerda e o chat à direita, mostrando o anúncio negociado no topo e o XP ganho por mensagem",
        caption: "A negociação carrega o anúncio no topo do chat, para ninguém perder de vista o que está sendo trocado." },
      { src: "assets/reuse-perfil.jpg", moldura: true,
        alt: "Perfil de usuário da ReUse, com avaliação em estrelas, selos, barra de progresso de XP, cinco níveis e uma grade de oito conquistas",
        caption: "O perfil junta reputação e progressão: estrelas e selos de um lado, nível e conquistas do outro." },
    ],
  },

  {
    id: "itau",
    metaDesc: "Case acadêmico de redesign da home e dos fluxos principais de um app bancário, com acessibilidade como critério de aprovação e não como revisão final.",
    resumo: {
      desafio: "Na home, saldo, atalhos, avisos e promoções disputavam o mesmo espaço, sem uma ordem que dissesse para onde olhar primeiro.",
      solucao: "Pesquisa para definir persona e prioridades, hierarquia visual em três níveis e acessibilidade como critério de aprovação, não revisão final.",
    },
    tag: "Banco",
    name: "Redesign do app Itaú: home e fluxos principais",
    category: "Case acadêmico · EBAC · Setor bancário",
    desc: "Redesenho da home e dos fluxos mais usados do app, conduzido pelo Double Diamond, com pesquisa, testes de usabilidade e acessibilidade tratados como critério de aprovação, não etapa final.",
    variant: "image",
    image: "assets/thumb-itau.jpg",
    cover: "assets/thumb-itau.jpg",
    hideName: true,
    year: "2025",
    role: "UX/UI Designer (projeto individual)",
    tools: ["Double Diamond", "Figma", "Marvel App", "Google Forms"],
    link: "https://www.behance.net/gallery/221760505/UX-UI-Case-Itau-EBAC",
    linkLabel: "Ver case completo no Behance",
    context:
      "Case de estudo desenvolvido durante o curso de UX|UI da EBAC, usando o app do Itaú como objeto de análise. Não é um trabalho contratado pelo banco.",
    overview:
      "Um app bancário é aberto com pressa: para pagar uma conta que vence hoje, conferir se o dinheiro caiu ou transferir antes que a loja feche. Nesse contexto cada elemento a mais na tela cobra um preço em atenção. Parti dessa premissa para redesenhar a home do app e os fluxos mais usados, pagar e transferir, conduzindo o projeto pelo Double Diamond: descoberta, definição, desenvolvimento e entrega, com a decisão de cada fase apoiada em dado e não em preferência.",
    challenge:
      "Saldo, atalhos, avisos e promoções disputavam o mesmo espaço, sem uma ordem que dissesse ao usuário para onde olhar primeiro. O efeito aparecia nas tarefas mais banais, que são também as de maior frequência. E o público de um banco de varejo não é um recorte confortável: são todas as idades, todos os níveis de familiaridade com tecnologia e pessoas com deficiência usando leitor de tela. Contraste insuficiente, alvos de toque pequenos e ordem de leitura mal definida deixavam parte desse público de fora.",
    destaque: {
      num: "82%",
      texto: "das 23 pessoas pesquisadas relatavam dificuldade de navegação. O problema não era o que o app fazia, era achar onde ficava.",
    },
    solutionTitle: "Decisões de design",
    solution:
      "A pesquisa veio de questionário e de entrevistas, e foi ela que definiu a persona e as prioridades do redesenho. A partir dos insights estabeleci uma hierarquia visual em três níveis, separando informação principal, ação e secundário, e a apliquei sobre a tipografia Itaú Display e a paleta da marca, mantendo a identidade do banco enquanto reduzia a carga cognitiva. Os fluxos críticos foram reescritos em etapas claras, cada uma com confirmação e feedback. O protótipo navegável foi montado no Marvel App e testado com usuários. A acessibilidade entrou como critério de aprovação e não como revisão final: nenhuma tela avançava sem contraste, dimensionamento de alvo de toque e ordem de leitura validados.",
    secoes: [
      {
        titulo: "Os três pontos de fricção",
        texto: "A pesquisa qualitativa foi com usuários reais de bancos diferentes, não só do Itaú. Três problemas apareceram em praticamente todas as conversas.",
        itens: [
          { forte: "Complexidade na navegação.", texto: "Dificuldade em localizar funcionalidades básicas. “Entender aonde ficam as coisas é o maior problema pra mim.”" },
          { forte: "Falta de personalização.", texto: "A tela é a mesma para perfis financeiros muito diferentes. “Não é muito prático ver meus boletos, fica perdido no meio de tanta coisa.”" },
          { forte: "Acessibilidade limitada.", texto: "Daltonismo e baixa visão ficavam de fora da leitura da tela. “Tenho daltonismo e de vez em quando não consigo navegar direito.”" },
        ],
      },
    ],
    resultsTitle: "O que a pesquisa e o teste mostraram",
    results: [
      { num: "23", label: "pessoas pesquisadas, usuárias de bancos diferentes" },
      { num: "82%", label: "relatavam dificuldade de navegação" },
      { num: "7", label: "soluções implementadas no redesenho" },
      { num: "5", label: "pessoas testaram o protótipo navegável" },
    ],
    gallery: [],
  },

  {
    id: "tasker",
    metaDesc: "App de tarefas gamificado para jovens com dificuldade de foco, desenhado para manter o engajamento sem punir quem atrasa.",
    resultsTitle: "O que foi entregue",
    resumo: {
      desafio: "Apps de tarefas punem quem atrasa, e para quem já tem dificuldade de concentração isso leva ao abandono.",
      solucao: "Double Diamond de ponta a ponta, com persona, matriz CSD, benchmark de cinco apps e teste em baixa fidelidade antes da alta.",
    },
    tag: "Produtividade",
    name: "Tasker",
    category: "Case acadêmico · EBAC · Produtividade",
    desc: "App de tarefas gamificado para jovens com dificuldade de manter o foco. O desafio central foi sustentar a constância sem transformar cada tarefa em mais ansiedade.",
    variant: "image",
    image: "assets/tasker-cover.webp",
    cover: "assets/tasker-cover.webp",
    hideName: true,
    year: "2025",
    context: "Projeto desenvolvido no curso de UX|UI da EBAC, por iniciativa própria, para aplicar e testar o que eu estava aprendendo.",
    role: "UX/UI Designer (projeto individual)",
    tools: ["Double Diamond", "Persona", "Matriz CSD", "Benchmark", "Figma", "Google Forms", "WCAG"],
    link: "https://medium.com/@hannyacavalcantestyles/ux-ui-estudo-de-caso-tasker-a-revolu%C3%A7%C3%A3o-gamificada-na-organiza%C3%A7%C3%A3o-e-produtividade-9caef47f25f5",
    linkLabel: "Ler estudo de caso",
    link2: "https://www.figma.com/proto/VHyxRWUBey1X44ZlYbEbZx/Tasker?node-id=64-3632&t=IptudAdtO20ZFk6D-1",
    link2Label: "Ver protótipo no Figma",
    overview:
      "O Tasker nasce em um mundo saturado de telas e estímulos rápidos, onde manter o foco virou um desafio real. É uma ferramenta pensada para ajudar jovens a recuperar o controle do próprio tempo, organizando tarefas de forma gamificada e motivadora.",
    challenge:
      "Apps de tarefas costumam punir quem atrasa: lista vermelha, alerta, contador de dias perdidos. Para quem já tem dificuldade de concentração, isso acelera o abandono. Era preciso manter o engajamento sem gerar mais ansiedade do que a tarefa em si já gera.",
    solution:
      "Apliquei o Double Diamond nas quatro fases. Construí persona, mapa de empatia e matriz CSD, e fiz benchmarking de TickTick, Notion, Todoist, GoodNotes e Plantie procurando o que engaja sem punir. A pesquisa quantitativa foi por Google Forms, complementada por entrevistas. Testei em baixa fidelidade antes de investir em alta, e só depois evoluí para a identidade visual e o protótipo navegável no Figma, com contraste conforme a WCAG e a tipografia Palanquin escolhida para leitura rápida.",
    results: [
      { num: "5", label: "apps analisados em benchmarking de produtividade" },
      { num: "2", label: "rodadas: teste em baixa fidelidade antes de investir na alta" },
      { num: "AA", label: "contraste e tipografia validados pela WCAG para leitura rápida" },
    ],
    gallery: [
      { src: "assets/tasker-screens.webp", alt: "Quatro telas do Tasker em mockup de celular: boas-vindas, perfil, calendário do mês e criação de tarefa", caption: "As telas finais em alta fidelidade, na paleta verde escolhida para não carregar a leitura." },
    ],
  },

  {
    id: "casa-vira-lata",
    metaDesc: "Plataforma que conecta ONGs e protetores a quem quer adotar, com pedido de adoção em três cliques e perfil do animal com histórico de saúde.",
    resumo: {
      desafio: "A adoção travava em formulários longos, falta de informação sobre os animais e pouca confiança entre adotante e protetor.",
      solucao: "Fluxos curtos e guiados, perfis com histórico de saúde e mensagens diretas entre adotante e protetor.",
    },
    tag: "Causa animal",
    name: "Casa do Vira-Lata",
    category: "UX/UI · Causa animal",
    desc: "Plataforma que conecta ONGs e protetores independentes a quem quer adotar ou doar, transformando um processo burocrático e fragmentado em uma jornada curta e segura.",
    variant: "image",
    image: "assets/service-1.png",
    cover: "assets/service-1.png",
    hideName: true,
    year: "2024",
    role: "UX/UI Designer",
    duration: "6 semanas",
    tools: ["Figma", "FigJam", "Maze"],
    link: "https://www.figma.com/proto/ZX35nmTU375zOKbmBkCJr9/Casa-do-Vira-lata?node-id=12-58&page-id=0%3A1&starting-point-node-id=12%3A58&t=xYQrVvXiYkMx2VDO-1",
    linkLabel: "Ver protótipo no Figma",
    link2: "https://www.behance.net/gallery/250012117/Casa-do-Vira-Lata-Ux-Case",
    link2Label: "Ver estudo no Behance",
    overview:
      "A Casa do Vira-Lata é uma plataforma que conecta protetores independentes e ONGs a pessoas dispostas a adotar ou doar. O objetivo foi transformar um processo geralmente burocrático e fragmentado em uma jornada acolhedora, transparente e fácil de seguir.",
    challenge:
      "A adoção travava em três pontos: formulários longos, pouca informação sobre os animais e falta de confiança entre adotante e protetor. Era preciso reduzir a fricção sem perder o cuidado necessário com cada adoção.",
    solutionTitle: "Decisões de design",
    solution:
      "O pedido de adoção cabe em três cliques, porque o formulário longo foi dividido: o essencial vem antes, o resto fica para depois do primeiro contato. O perfil do animal traz fotos e histórico de saúde, que responde às dúvidas que antes travavam a conversa. As mensagens diretas entre adotante e protetor criam confiança antes do encontro. A identidade visual usa tons quentes e ilustrações leves para transmitir acolhimento sem infantilizar a causa.",
    gallery: [],
  },
];

window.VARIANT_BG = {
  purple: "linear-gradient(150deg, #9747FF, #5B2A9E)",
  green: "linear-gradient(150deg, #1F8A5B, #0E4F33)",
  dark: "linear-gradient(150deg, #2C2150, #120026)",
};
