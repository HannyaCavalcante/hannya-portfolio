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
    name: "Notificações em CRM B2B",
    category: "Case profissional · Discovery · Em andamento",
    tag: "CRM B2B",
    wip: true,
    desc: "Os avisos do produto se acumulam sem ninguém ver, e as pessoas passam a organizar o dia fora dele. Este discovery investigou por quê.",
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
      solucao: "Três entrevistas pelo The Mom Test, benchmark de quatro CRMs, oito dores priorizadas por RICE e cinco rascunhos que convergiram num hub único.",
    },
    context:
      "Problema real de um CRM SaaS B2B em que atuo, identificado no uso cotidiano, e não um exercício hipotético. Conduzido dentro de uma mentoria de Product Design, com o Double Diamond guiando as fases. Por confidencialidade, o produto, os clientes e as pessoas entrevistadas não são identificados.",
    overviewTitle: "Ponto de partida e o que eu fiz",
    overview:
      "O único sinal era um relato vago: as notificações são ruins. Em vez de desenhar uma solução, fui entender o que estava por trás disso. Conduzi três entrevistas com pessoas de Suporte, arquitetura de soluções e gestão de projetos, seguindo o The Mom Test: perguntas sobre o que a pessoa fez, nunca sobre o que ela faria, sem apresentar hipótese e com silêncio em vez de completar a fala. Em vez de perguntar se um resumo diário ajudaria, eu perguntava como a pessoa acompanha o que mudou no dia. O roteiro foi revisado por outra designer. Em paralelo fiz um benchmark de quatro CRMs e do iOS, documentado com print e anotação para servir de referência ao time, e priorizei as dores encontradas por RICE.",
    challengeTitle: "O que eu descobri",
    challenge:
      "O painel é dominado por automação. Numa tela compartilhada durante uma entrevista, 13 dos 15 avisos visíveis vinham de integrações e automações, e apenas 2 de pessoas. O filtro disponível separa lidas de não lidas, mas não dá para filtrar por origem nem limpar o histórico. Todas as pessoas entrevistadas já tinham criado um contorno: migraram a organização do dia para o calendário externo, desligaram lembretes que chegavam em excesso, passaram a usar tipo de tarefa como etiqueta de cor improvisada e levaram os avisos importantes para ferramentas de fora. Pelo The Mom Test, o sinal mais forte de problema real não é a reclamação e sim o contorno: quando alguém gasta esforço para contornar, o problema já custou mais do que uma reclamação registrada. A falha no aviso contamina as tarefas, porque uma notificação é a promessa de que algo merece atenção agora. Quebrada algumas vezes, a pessoa para de olhar, e aí o aviso vira ruído mesmo quando está certo.",
    solutionTitle: "A decisão e os próximos passos",
    solution:
      "Das oito dores priorizadas, o painel de avisos ficou em primeiro: alto impacto e o menor esforço. Na ideação desenhei cinco rascunhos deliberadamente feios, para a conversa ser sobre a ideia e não sobre o visual, cada um olhando o problema por um ângulo diferente: caixa de entrada com abas que separam gente de máquina, níveis de urgência em que só o crítico interrompe, resumo do dia para quem gerencia, notificação no centro com a agenda apenas dando contexto, e um painel de saúde das integrações. A rodada de validação convergiu para um hub único: o painel passa a centralizar todas as pendências e aprovações em vez de abrir módulos separados, as integrações e as atualizações de ferramentas externas entram nele, e a tela expandida foi descartada em favor de um modal lateral compacto, mais próximo de como a ferramenta já é usada. Desktop primeiro, mobile depois. A próxima etapa é a alta fidelidade, com mais de uma opção por tela e cada aviso classificado como crítico, sensível ao tempo ou passivo. As métricas que vão dizer se funcionou ficaram definidas: tarefas concluídas dentro do produto, clique nas notificações, contas com integração de calendário ativa e uso semanal de quem desliga os avisos.",
    galleryTitle: "Do roteiro à priorização, e o benchmark que apoiou as decisões",
    gallery: [
      { src: "assets/disc-roteiro.jpg", alt: "Roteiro de entrevista dividido em blocos, com as perguntas de cada etapa da conversa", caption: "O roteiro em blocos, do aquecimento ao fechamento." },
      { src: "assets/disc-testedamae.jpg", alt: "Quadro com as regras do The Mom Test aplicadas ao roteiro: falar do passado, não apresentar hipótese, usar o silêncio", caption: "As regras do The Mom Test que guiaram cada pergunta." },
      { src: "assets/disc-rice.jpg", alt: "Matriz RICE com as oito dores pontuadas por alcance, impacto, confiança e esforço", caption: "As oito dores por RICE. O painel de avisos lidera com folga." },
      { src: "assets/disc-hmw.jpg", alt: "Cartões de How Might We derivados dos achados das entrevistas", caption: "Os achados reescritos como How Might We." },
      { src: "assets/disc-rabiscos.svg", alt: "Prancha com cinco conceitos de rascunho e um cartão escuro resumindo a convergência para um hub único", caption: "Os cinco rascunhos e o que a rodada de validação escolheu." },
      { src: "assets/bench-salesforce.jpg", alt: "Painel de notificações do Salesforce anotado com os pontos observados", caption: "Salesforce: separação por origem no topo da lista." },
      { src: "assets/bench-dynamics.jpg", alt: "Painel de notificações do Dynamics anotado com os pontos observados", caption: "Dynamics: agrupamento por registro, não por tipo de aviso." },
      { src: "assets/bench-hubspot.jpg", alt: "Painel de notificações do HubSpot anotado com os pontos observados", caption: "HubSpot: filtro por tipo e ação direta no próprio aviso." },
      { src: "assets/bench-pipedrive.jpg", alt: "Painel de notificações do Pipedrive anotado com os pontos observados", caption: "Pipedrive: foco no que vence hoje, com o resto recolhido." },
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
    resultsTitle: "Decisões de design",
    resumo: {
      desafio: "Itens parados em casa viram descarte, e as plataformas que existem são pensadas para vender, não para trocar ou doar.",
      solucao: "Um fluxo em que venda, troca e doação moram no mesmo anúncio, com Design System próprio e progressão gamificada.",
    },
    tag: "Economia circular",
    name: "Reuse App",
    category: "Projeto em equipe · FIAP · No ar",
    desc: "Marketplace de economia circular onde as pessoas vendem, trocam e doam itens usados. Desenhei a experiência e ajudei a colocá-la no ar.",
    variant: "green",
    logo: "assets/reuse-logo.svg",
    coverBanner: true,
    coverBg: "#0E0E0E",
    year: "2025",
    date: "2025 – 2026",
    context: "Iniciativa própria, tocada em equipe durante a FIAP, unindo design, desenvolvimento full stack e estratégia.",
    role: "UX/UI, app mobile, desenvolvimento full stack e deploy",
    duration: "FIAP · Projeto em equipe",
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
      { num: "3 tipos de oferta", label: "venda, troca e doação no mesmo anúncio, para quem doa não precisar aprender outro fluxo" },
      { num: "XP + 8 níveis", label: "progressão com 8 conquistas desbloqueáveis, para dar retorno a cada troca concluída" },
      { num: "Busca sem acento", label: "quem digita cafe encontra o anúncio de café" },
    ],
    gallery: [],
  },

  {
    id: "itau",
    resumo: {
      desafio: "Na home, saldo, atalhos, avisos e promoções disputavam o mesmo espaço, sem uma ordem que dissesse para onde olhar primeiro.",
      solucao: "Pesquisa para definir persona e prioridades, hierarquia visual em três níveis e acessibilidade como critério de aprovação, não revisão final.",
    },
    tag: "Banco",
    name: "Redesign do app Itaú: home e fluxos principais",
    category: "Case acadêmico · EBAC · Setor bancário",
    desc: "Redesenho da home e dos fluxos mais usados do app do Itaú, conduzido pelo Double Diamond, com pesquisa, teste de usabilidade e acessibilidade como critério de aprovação.",
    variant: "dark",
    cover: "assets/itau-cover.svg",
    hideName: true,
    year: "2025",
    role: "UX/UI Designer (projeto individual)",
    duration: "Projeto de curso · EBAC",
    tools: ["Double Diamond", "Figma", "Marvel App", "Google Forms"],
    link: "https://www.behance.net/gallery/221760505/UX-UI-Case-Itau-EBAC",
    linkLabel: "Ver case completo no Behance",
    context:
      "Case de estudo desenvolvido durante o curso de UX|UI da EBAC, usando o app do Itaú como objeto de análise. Não é um trabalho contratado pelo banco.",
    overview:
      "Um app bancário é aberto com pressa: para pagar uma conta que vence hoje, conferir se o dinheiro caiu ou transferir antes que a loja feche. Nesse contexto cada elemento a mais na tela cobra um preço em atenção. Parti dessa premissa para redesenhar a home do app e os fluxos mais usados, pagar e transferir, conduzindo o projeto pelo Double Diamond: descoberta, definição, desenvolvimento e entrega, com a decisão de cada fase apoiada em dado e não em preferência.",
    challenge:
      "Saldo, atalhos, avisos e promoções disputavam o mesmo espaço, sem uma ordem que dissesse ao usuário para onde olhar primeiro. O efeito aparecia nas tarefas mais banais, que são também as de maior frequência. E o público de um banco de varejo não é um recorte confortável: são todas as idades, todos os níveis de familiaridade com tecnologia e pessoas com deficiência usando leitor de tela. Contraste insuficiente, alvos de toque pequenos e ordem de leitura mal definida deixavam parte desse público de fora.",
    solutionTitle: "Decisões de design",
    solution:
      "A pesquisa veio de questionário e de entrevistas, e foi ela que definiu a persona e as prioridades do redesenho. A partir dos insights estabeleci uma hierarquia visual em três níveis, separando informação principal, ação e secundário, e a apliquei sobre a tipografia Itaú Display e a paleta da marca, mantendo a identidade do banco enquanto reduzia a carga cognitiva. Os fluxos críticos foram reescritos em etapas claras, cada uma com confirmação e feedback. O protótipo navegável foi montado no Marvel App e testado com usuários. A acessibilidade entrou como critério de aprovação e não como revisão final: nenhuma tela avançava sem contraste, dimensionamento de alvo de toque e ordem de leitura validados.",
    results: [
      { num: "-30%", label: "etapas no fluxo principal, depois do redesenho" },
      { num: "9/10", label: "satisfação declarada no teste de usabilidade" },
    ],
    gallery: [
      { src: "assets/thumb-itau.jpg", alt: "Telas do redesenho da home do app, com saldo, atalhos e avisos em três níveis de hierarquia", caption: "A home refeita em três níveis: informação principal, ação e secundário." },
    ],
  },

  {
    id: "tasker",
    resultsTitle: "O que foi entregue",
    resumo: {
      desafio: "Apps de tarefas punem quem atrasa, e para quem já tem dificuldade de concentração isso leva ao abandono.",
      solucao: "Double Diamond de ponta a ponta, com persona, matriz CSD, benchmark de cinco apps e teste em baixa fidelidade antes da alta.",
    },
    tag: "Produtividade",
    name: "Tasker",
    category: "Case acadêmico · EBAC · Produtividade",
    desc: "Aplicativo de tarefas gamificado para jovens com dificuldade de manter o foco. O desafio era manter o engajamento sem criar mais ansiedade.",
    variant: "image",
    image: "assets/tasker-cover.webp",
    cover: "assets/tasker-cover.webp",
    hideName: true,
    year: "2025",
    context: "Projeto desenvolvido no curso de UX|UI da EBAC, por iniciativa própria, para aplicar e testar o que eu estava aprendendo.",
    role: "UX/UI Designer (projeto individual)",
    duration: "Projeto de conclusão · EBAC",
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
      { num: "5 apps", label: "analisados em benchmarking de produtividade" },
      { num: "Baixa antes da alta", label: "teste de usabilidade em wireframe antes de investir em alta fidelidade" },
      { num: "WCAG", label: "contraste e tipografia validados para leitura rápida" },
    ],
    gallery: [
      { src: "assets/tasker-screens.webp", alt: "Telas do Tasker: lista de tarefas, progressão por níveis e tela de conquistas", caption: "A progressão recompensa a tarefa concluída, sem marcar o atraso." },
    ],
  },

  {
    id: "casa-vira-lata",
    resumo: {
      desafio: "A adoção travava em formulários longos, falta de informação sobre os animais e pouca confiança entre adotante e protetor.",
      solucao: "Fluxos curtos e guiados, perfis com histórico de saúde e mensagens diretas entre adotante e protetor.",
    },
    tag: "Causa animal",
    name: "Casa do Vira-Lata",
    category: "UX/UI · Causa animal",
    desc: "Plataforma que conecta ONGs e protetores independentes a quem quer adotar ou doar, transformando um processo burocrático em uma jornada curta e confiável.",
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
    results: [
      { num: "3 cliques", label: "para iniciar um pedido de adoção" },
      { num: "9/10", label: "nota média de satisfação no teste com o protótipo" },
    ],
    gallery: [
      { src: "assets/service-1.png", alt: "Telas da Casa do Vira-Lata: busca de animais, perfil com histórico de saúde e início do pedido de adoção", caption: "O perfil do animal responde antes da conversa começar." },
    ],
  },
];

window.VARIANT_BG = {
  purple: "linear-gradient(150deg, #9747FF, #5B2A9E)",
  green: "linear-gradient(150deg, #1F8A5B, #0E4F33)",
  dark: "linear-gradient(150deg, #2C2150, #120026)",
};
