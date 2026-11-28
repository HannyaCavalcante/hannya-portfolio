/* ============================================================
   Conteúdo dos cases
   ------------------------------------------------------------
   projeto.html?id=<id> monta a página a partir daqui (projeto.js).
   A ordem da lista define o "Próximo projeto".

   Cada case tem:
     cabeçalho  name, category, tag, wip, desc, context, cover, links, meta
     resumo     challenge, solution
     destaque   highlight { num, text, dots? }
     corpo      sections: [{ title, lead, band, layout, blocks: [...] }]
   band:   "tint" (faixa clara) | "brand" (cor do case) | omitido
   layout: "split" (título ao lado do texto) | omitido (empilhado)
   Tipos de bloco: veja renderBlock() em projeto.js.

   Regra da casa: todo número responde "de quanto para quanto?"
   e "medido como?". Se não responde, não entra.
   ============================================================ */
window.PROJECTS = [
  {
    id: "notificacoes-crm",
    name: "Notificações em CRM B2B",
    category: "Case profissional · Discovery · Em andamento",
    tag: "CRM B2B",
    wip: true,
    brand: "#B173FF",
    metaDesc: "Discovery de notificações num CRM SaaS B2B: entrevistas pelo The Mom Test, benchmark de quatro CRMs, priorização RICE e cinco caminhos de solução que convergiram num hub único.",
    desc: "Os avisos do produto se acumulam sem ninguém ver, e as pessoas passam a organizar o dia fora dele. Este discovery investigou por quê.",
    context: "Problema real de um CRM SaaS B2B em que atuo, identificado no uso cotidiano, e não um exercício hipotético. Conduzido em mentoria de Product Design com o Double Diamond como guia. Por confidencialidade, produto, clientes e entrevistados não são identificados.",
    meta: [
      { k: "Função", v: "Discovery conduzido por mim, em mentoria de Product Design" },
      { k: "Período", v: "Outubro de 2026 – em andamento" },
      { k: "Ferramentas e métodos", v: "Double Diamond, The Mom Test, Entrevistas, Benchmark, RICE, Figma, Claude", wide: true }
    ],
    challenge: "O painel de avisos acumula mais automação do que gente, e não há como filtrar por origem.",
    solution: "Três entrevistas pelo The Mom Test, benchmark de quatro CRMs mais iOS, oito dores priorizadas por RICE e cinco caminhos de solução convergindo para um hub único.",
    highlight: {
      num: "13/15",
      text: "avisos visíveis no painel vinham de integrações e automações. Só 2 vinham de pessoas.",
      sub: "O filtro existente separava lidas de não lidas, sem permitir filtrar por origem nem limpar o histórico.",
      dots: { total: 15, people: 2 }
    },
    sections: [
      {
        title: "Ponto de partida",
        heading: "Tudo começou com “as notificações são ruins”.",
        layout: "split",
        blocks: [
          { type: "prose", paragraphs: [
            "Em vez de pular direto para uma solução, fui investigar a raiz do problema. Conduzi três entrevistas com pessoas de Suporte, Arquitetura de Soluções e Gestão de Projetos aplicando o The Mom Test: perguntas sobre comportamentos reais no passado, nunca sobre intenções futuras, evitando induzir respostas e usando o silêncio para deixar a pessoa elaborar. O roteiro passou pela revisão de outra designer."
          ] },
          { type: "compare", before: "“Um resumo diário ajudaria?”", after: "“Como você acompanha o que mudou no seu dia?”", beforeLabel: "Em vez de", afterLabel: "Eu perguntava" },
          { type: "prose", muted: true, paragraphs: [
            "Em paralelo, fiz um benchmark de quatro CRMs e do iOS, registrando prints e anotações como referência para o time, e priorizei as dores encontradas usando RICE."
          ] }
        ]
      },
      {
        title: "O que eu descobri",
        heading: "Todo mundo já tinha criado um contorno.",
        lead: "Na lógica do The Mom Test, o contorno é o sinal mais forte de dor real: quando alguém gasta energia construindo uma gambiarra, o problema já custou mais do que uma reclamação isolada.",
        band: "tint",
        blocks: [
          { type: "cards", min: 240, numbered: true, items: [
            { text: "Migraram a organização do dia para um calendário externo." },
            { text: "Desligaram lembretes que chegavam em excesso." },
            { text: "Usaram o tipo de tarefa como etiqueta de cor improvisada." },
            { text: "Levaram avisos críticos para ferramentas de fora." }
          ] },
          { type: "callout", text: "Quando o aviso falha repetidas vezes, ele contamina a confiança na ferramenta e passa a ser ignorado mesmo quando traz algo importante." }
        ]
      },
      {
        title: "Os cinco caminhos que eu desenhei",
        heading: "Rascunhos simples de propósito.",
        lead: "Entre oito dores priorizadas via RICE, o painel ficou em 1º lugar por combinar alto impacto e menor esforço. Antes de polir telas, abri o espaço de solução em cinco rascunhos deliberadamente simples, para manter o foco na ideia e na lógica do fluxo, e não em cor, tipografia ou espaçamento.",
        blocks: [
          { type: "figure", src: "assets/notif-rascunhos.webp", alt: "Cinco rascunhos à mão das telas de notificação, cada um com anotações do que resolve e dúvidas para conversar", caption: "Rodada 1 dos rascunhos: cada caminho parte de um ângulo diferente e de uma dor das entrevistas.", zoom: true },
          { type: "rows", items: [
            { title: "Caixa de entrada com abas", text: "Separa notificações de pessoas das de integração, com ações no próprio item e limpeza de histórico." },
            { title: "Níveis de urgência", text: "Inspirados no celular: apenas o crítico interrompe, com preferência de canal ajustável por tipo de aviso." },
            { title: "Resumo do dia", text: "Destaca logo na entrada o que vence hoje e o que aguarda ação, condensando automações em uma linha de contagem." },
            { title: "Notificação no centro", text: "Inverte a tela para o aviso puxar a ação, com a agenda como coluna de apoio e falhas de sincronização exibidas como aviso recuperável." },
            { title: "Saúde das integrações", text: "Tira a máquina do sino e cria um espaço próprio por conector, evitando avalanche de alertas antigos na reconexão." }
          ] }
        ]
      },
      {
        title: "O que ficou decidido",
        heading: "Os cinco rascunhos convergiram para um hub único.",
        band: "brand",
        blocks: [
          { type: "cards", min: 220, items: [
            { title: "Um hub único", text: "Centraliza pendências e aprovações em vez de abrir módulos separados, abrigando também integrações e atualizações de ferramentas externas." },
            { title: "Modal lateral em vez de tela expandida", text: "Mantém o contexto da operação atual sem arrancar a pessoa do fluxo." },
            { title: "Sino de volta às pessoas", text: "Automações saem do sino e vão para a saúde das integrações, devolvendo o significado real ao contador." },
            { title: "Desktop primeiro", text: "Prioriza o uso cotidiano no desktop, deixando o mobile para a etapa seguinte." },
            { title: "Rascunho antes da alta fidelidade", text: "A próxima conversa parte de rascunhos, com múltiplas opções por tela." }
          ] }
        ]
      },
      {
        title: "Artefatos do discovery",
        heading: "Priorizar com evidência, não com opinião.",
        blocks: [
          { type: "figures", items: [
            { src: "assets/disc-rice.jpg", alt: "Tabela RICE com oito dores pontuadas por alcance, impacto, confiança e esforço, com o painel sem filtro em primeiro lugar e score 6,4", caption: "Priorização RICE: o painel sem filtro lidera com 6,4, seguido pelo e-mail de lembrete com 5,6." },
            { src: "assets/disc-hmw.jpg", alt: "Matriz de impacto por esforço com perguntas How Might We, com o painel controlável no quadrante de alto impacto e menor esforço", caption: "How Might We por impacto e esforço: o painel entrou direto no quadrante de ação imediata." },
            { src: "assets/disc-roteiro.jpg", alt: "Roteiro de entrevista em funil com seis blocos cronometrados", caption: "Funil no roteiro: começa na rotina geral e só entra em notificações no quarto bloco." },
            { src: "assets/disc-testedamae.jpg", alt: "Três princípios do The Mom Test e uma tabela com perguntas a evitar e a pergunta que entrou no lugar", caption: "Cada pergunta indutiva virou uma pergunta sobre fatos ocorridos." }
          ] },
          { type: "cards", min: 240, compact: true, items: [
            { title: "Salesforce", text: "Criação de avisos e escolha de canal centralizadas no administrador, não no usuário final." },
            { title: "Dynamics 365", text: "Limpeza em massa disponível e expiração automática de avisos em 14 dias." },
            { title: "HubSpot", text: "Seleção por tópico e canal, busca por tipo de aviso e opção de desativar tudo." },
            { title: "Pipedrive", text: "Pausa de alertas do dia e escolha de antecedência, em minutos, para lembretes." }
          ] }
        ]
      },
      {
        title: "Método, próximos passos e métricas",
        band: "tint",
        blocks: [
          { type: "columns", items: [
            { title: "O que a mentoria apontou", bullets: [
              { strong: "Apresentar por partes:", text: "muitas mudanças em alta fidelidade de uma vez puxam o papo para estética." },
              { strong: "Expandir a divergência", text: "com IA alimentada por dores e benchmark, e dinâmicas como os Seis Chapéus." },
              { strong: "Quantificar para lideranças:", text: "quantas pessoas e quais perfis citaram cada dor." },
              { strong: "Cobrir todos os perfis,", text: "de quem gerencia a quem opera logs de integração." },
              { strong: "Benchmark como ativo vivo", text: "no Figma, com prints, vídeos e anotações para o time." }
            ] },
            { title: "Próximos passos", bullets: [
              { text: "Alta fidelidade do hub, com componentização e style guide, seguida da versão mobile." },
              { text: "Mapear com engenharia todos os tipos de notificação e classificá-los como crítico, sensível ao tempo ou passivo." },
              { text: "Quantificar as dores por pessoa e perfil." },
              { text: "Novas entrevistas com usuários finais de clientes." },
              { text: "Consolidar o estudo numa apresentação de cerca de uma hora para PM e CPO." }
            ] },
            { title: "Como vou saber se funcionou", bullets: [
              { text: "Tarefas concluídas dentro do produto em vez de migradas para calendário externo." },
              { text: "Taxa de cliques e tempo até abrir as notificações." },
              { text: "Adoção da integração de calendário." },
              { text: "Uso semanal entre quem hoje silencia os avisos." },
              { text: "Menções a notificações em tickets de suporte e NPS." }
            ] }
          ] }
        ]
      },
      {
        title: "Resultados até aqui",
        blocks: [
          { type: "stats", items: [
            { num: "13/15", label: "avisos no painel vinham de automação, não de pessoas" },
            { num: "8", label: "dores priorizadas por RICE com evidência em entrevista" },
            { num: "5", label: "produtos analisados no benchmark: quatro CRMs e o iOS" }
          ] },
          { type: "note", label: "Em andamento.", text: "Amostra inicial limitada a três entrevistas internas; a próxima rodada amplia para usuários de clientes. Descoberta e ideação estão concluídas e o escopo está fechado. Agora sigo para alta fidelidade do hub, componentização, style guide e, em seguida, mobile, atualizando este case conforme o trabalho avança." }
        ]
      }
    ]
  },

  {
    id: "itau",
    name: "Redesign do app Itaú: home e fluxos principais",
    category: "Case acadêmico · EBAC · Setor bancário",
    tag: "Banco",
    brand: "#FF6100",
    onBrand: "#1A0A00",
    deep: "#000169",
    metaDesc: "Case acadêmico de redesign da home e dos fluxos principais de um app bancário, com acessibilidade como critério de aprovação e não como revisão final.",
    desc: "Redesenho da home e dos fluxos mais usados do app, conduzido pelo Double Diamond, com pesquisa, testes de usabilidade e acessibilidade tratados como critério de aprovação, não etapa final.",
    context: "Case de estudo desenvolvido no curso de UX/UI da EBAC, usando o app do Itaú como objeto de análise. Não é um projeto contratado pelo banco.",
    cover: "assets/thumb-itau.jpg",
    links: [{ href: "https://www.behance.net/gallery/221760505/UX-UI-Case-Itau-EBAC", label: "Ver case completo no Behance" }],
    meta: [
      { k: "Função", v: "UX/UI Designer (projeto individual)" },
      { k: "Ano", v: "2025" },
      { k: "Ferramentas e métodos", v: "Double Diamond, Figma, Marvel App, Google Forms", wide: true }
    ],
    challenge: "Na home, saldo, atalhos, avisos e promoções disputavam o mesmo espaço, sem uma ordem clara que indicasse para onde olhar primeiro.",
    solution: "Pesquisa para definir persona e prioridades, hierarquia visual em três níveis e acessibilidade tratada como critério de aprovação desde o início.",
    highlight: {
      num: "82%",
      text: "das 23 pessoas pesquisadas relataram dificuldade de navegação. O problema não era o que o app fazia, era achar onde cada coisa ficava.",
      deep: true
    },
    sections: [
      {
        title: "O problema",
        heading: "Recursos demais, sem hierarquia para quem tem pressa.",
        lead: "A partir de pesquisa quanti-quali com usuários reais de diferentes bancos, identifiquei três pontos centrais de fricção na rotina financeira.",
        blocks: [
          { type: "cards", min: 300, numbered: true, items: [
            { title: "Navegação e arquitetura de informação", text: "Dificuldade em localizar funcionalidades básicas do dia a dia.", quote: "Entender onde ficam as coisas é o maior problema para mim." },
            { title: "Sobrecarga e falta de personalização", text: "A interface tratava perfis financeiros diferentes da mesma forma, diluindo o que importava.", quote: "Não é prático ver meus boletos; fica tudo perdido no meio de tanta coisa." },
            { title: "Barreiras de acessibilidade", text: "Baixo contraste e falta de adaptação para daltônicos, idosos e pessoas com baixa visão.", quote: "Tenho daltonismo e, de vez em quando, não consigo navegar direito." }
          ] }
        ]
      },
      {
        title: "O processo",
        heading: "Double Diamond como guia de decisão",
        lead: "Cada etapa foi estruturada para transformar evidências de pesquisa em escolhas claras de interface.",
        band: "tint",
        blocks: [
          { type: "phases", items: [
            { name: "Descoberta", sub: "Expandir o problema", items: ["Desk research sobre bancos digitais", "Formulário quantitativo com 23 respostas", "Entrevistas com usuários de Itaú, Inter e Nubank", "Matriz CSD para organizar certezas, suposições e dúvidas"] },
            { name: "Definição", sub: "Focar no real", color: "#FD853A", items: ["Persona representativa", "Mapa de empatia completo", "Jornada do usuário em 4 etapas", "Benchmarking de concorrentes"] },
            { name: "Desenvolvimento", sub: "Explorar e testar", color: "#8A8CFF", items: ["Wireframes para mobile, desktop e smartwatch", "7 soluções priorizadas e prototipadas", "Testes de usabilidade com 5 usuários", "Iterações guiadas por feedback real"] },
            { name: "Entrega", sub: "Refinar a solução", color: "#C4A6FF", items: ["Protótipos interativos de alta fidelidade", "Guia de cores e sistema visual", "Tipografia Itaú Display aplicada", "Design System documentado"] }
          ] }
        ]
      },
      {
        title: "A persona",
        blocks: [
          { type: "persona",
            name: "Bárbara Silva · 29 anos",
            quote: "Quer crescer financeiramente sem precisar decifrar o app.",
            text: "Iniciando a trajetória em investimentos, busca clareza, autonomia e flexibilidade no celular.",
            tags: ["Investidora iniciante", "Anti-burocracia", "Mobile-first"],
            lists: [
              { title: "Necessidades", items: ["Entender números e riscos sem jargão financeiro", "Ajustar limites do cartão conforme a rotina variável"] },
              { title: "Dores", items: ["Etapas burocráticas em tarefas simples", "Insegurança diante de golpes e falta de transparência", "Sensação de estagnação financeira"] }
            ] },
          { type: "journey", title: "Jornada atual no app", items: [
            { step: "Abre o app", mood: "Indecisa", note: "“Será uma boa opção para investir?”" },
            { step: "Busca onde investir", mood: "Perdida", note: "Funcionalidades e informações competindo na tela." },
            { step: "Explora opções", mood: "Confusa", note: "Termos e caminhos parecem complexos demais." },
            { step: "Conclui ou desiste", mood: "Aliviada", note: "Termina, mas insegura sobre ter feito a melhor escolha." }
          ] }
        ]
      },
      {
        title: "A solução",
        heading: "De insights de pesquisa a decisões de interface",
        band: "deep",
        blocks: [
          { type: "cards", min: 280, items: [
            { badge: "Prototipado", title: "Menu e navegação simplificados", text: "Arquitetura de informação reorganizada em três níveis de prioridade, com acesso direto às ações mais frequentes e menos ruído visual." },
            { badge: "Prototipado", title: "Interface inclusiva e acessível", text: "Paleta adaptada para daltonismo, modo escuro com alto contraste, ajuste de fonte para baixa visão e compatibilidade com leitores de tela." },
            { badge: "Prototipado", title: "Assistente virtual contextual", text: "Fluxo conversacional para tirar dúvidas rápidas e orientar decisões, especialmente nos primeiros passos em investimentos." },
            { badge: "Prototipado", title: "Painel personalizável", text: "Home ajustada às prioridades de cada cliente, com limite do cartão, escala de texto e atalhos visíveis." }
          ] },
          { type: "palette", colors: ["#FF6100", "#000169", "#FBDCC8", "#2F2F2F", "#4A4A4A", "#D9D9D9"], font: "Itaú Display", note: "Fonte oficial do projeto, com legibilidade e continuidade com a marca." }
        ]
      },
      {
        title: "Wireframes e alta fidelidade",
        heading: "Estrutura pensada para três plataformas",
        lead: "Mobile, desktop e smartwatch com a mesma lógica de prioridade: o que é principal continua principal até no pulso.",
        blocks: [
          { type: "figure", src: "assets/itau-wireframes.jpg", alt: "Wireframes de baixa fidelidade do app em celular, desktop e smartwatch, com a mesma estrutura de navegação", caption: "Wireframes em três larguras.", zoom: true },
          { type: "figure", src: "assets/itau-mockups.jpg", alt: "Mockups do redesign em notebook, desktop, smartwatches e celulares", caption: "Telas finais com a paleta acessível, hierarquia de leitura e a Itaú Display.", zoom: true }
        ]
      },
      {
        title: "Testes e resultados",
        heading: "Validado com usuários reais",
        lead: "Duas tarefas cronometradas com 5 participantes representativos: ajustar o limite de crédito e ativar o modo de acessibilidade.",
        band: "tint",
        blocks: [
          { type: "stats", items: [
            { num: "100%", label: "das tarefas concluídas com sucesso" },
            { num: "Bom", label: "na avaliação geral de usabilidade" },
            { num: "1", label: "ponto de atrito de criticidade média, mapeado para ajuste" },
            { num: "5", label: "usuários representativos testados" }
          ] }
        ]
      },
      {
        title: "O que este estudo reforçou",
        heading: "Design que inclui é design que funciona.",
        layout: "split",
        blocks: [
          { type: "bullets", large: true, items: [
            { strong: "Pesquisa qualitativa revela o que métricas isoladas escondem:", text: "entender por que alguém trava muda a arquitetura da tela." },
            { strong: "Acessibilidade não é acabamento:", text: "quando entra desde o início, melhora a navegação para todo mundo." },
            { strong: "Simplicidade e personalização se complementam:", text: "dar controle não precisa significar uma tela poluída." }
          ] },
          { type: "tags", items: ["Double Diamond", "Matriz CSD", "Desk Research", "Benchmarking", "Persona", "Mapa de Empatia", "Jornada do Usuário", "Wireframes", "Testes de Usabilidade", "Design System", "Figma"] }
        ]
      }
    ]
  },

  {
    id: "reuse",
    name: "ReUse",
    category: "Projeto em equipe · FIAP · No ar",
    tag: "Economia circular",
    brand: "#4ADE80",
    onBrand: "#04140B",
    metaDesc: "Marketplace de economia circular onde se vende, troca e doa: do Design System ao deploy, com venda, troca e doação no mesmo anúncio.",
    desc: "Marketplace de economia circular para vender, trocar e doar itens usados. Desenhei a jornada do zero até o lançamento, equilibrando confiança entre pessoas e simplicidade na publicação.",
    context: "Iniciativa própria em equipe na FIAP, unindo design, desenvolvimento full stack e estratégia.",
    cover: "assets/reuse-produtos.jpg",
    links: [
      { href: "https://reuse-web-jhfm.vercel.app/", label: "Acessar plataforma" },
      { href: "https://github.com/1TWDOR-11/reuse-web", label: "Ver no GitHub" }
    ],
    meta: [
      { k: "Função", v: "UX/UI, app mobile, desenvolvimento full stack e deploy" },
      { k: "Período", v: "2025 – 2026" },
      { k: "Stack", v: "Next.js 14, TypeScript, Tailwind, Prisma, PostgreSQL, React Native", wide: true }
    ],
    challenge: "Itens parados em casa viram descarte, e os marketplaces existentes tratam troca e doação como remendo de um fluxo de venda.",
    solution: "Um anúncio único com venda, troca e doação no mesmo fluxo, apoiado por Design System próprio, sinais de confiança no perfil e gamificação.",
    sections: [
      {
        title: "O desafio",
        heading: "Trocar e doar tão simples quanto comprar.",
        layout: "split",
        blocks: [
          { type: "prose", paragraphs: [
            "Muitos objetos permanecem parados em casa até virarem descarte evitável. As plataformas existentes priorizam a compra e venda tradicional, tratando troca e doação como exceção ou etapa secundária.",
            "O desafio era tornar trocar e doar tão simples e recompensadores quanto comprar, sem obrigar ninguém a aprender fluxos diferentes nem abrir mão da segurança ao lidar com outras pessoas."
          ] }
        ]
      },
      {
        title: "Da tela ao código",
        heading: "A jornada completa: descoberta, negociação, reputação e engajamento.",
        band: "tint",
        blocks: [
          { type: "cards", min: 220, compact: true, items: [
            { title: "Busca e listagem", text: "Filtros por categoria e busca tolerante a acentos, para que “cafe” encontre “café”." },
            { title: "Página do anúncio", text: "Venda, troca ou doação no mesmo lugar, com status visível e o essencial para decidir." },
            { title: "Confiança e reputação", text: "Perfil com avaliação por estrelas e selos, visível antes do primeiro contato." },
            { title: "Gestão e acompanhamento", text: "Métricas em Meus Anúncios, chat flutuante e pedido em Aguardando, Em Trânsito e Entregue." },
            { title: "Gamificação", text: "XP, níveis, conquistas e toasts em tempo real para reforçar boas práticas de circulação." }
          ] },
          { type: "callout", text: "Construí o Design System e implementei parte da aplicação em Next.js, Prisma e PostgreSQL, com deploy na Vercel. Programar o que eu mesma desenhei tornou tangível o custo técnico e de manutenção de cada escolha de interface." }
        ]
      },
      {
        title: "A plataforma no ar",
        heading: "Cada tela responde a uma dúvida.",
        blocks: [
          { type: "figures", items: [
            { src: "assets/reuse-produtos.jpg", title: "Listagem de produtos", alt: "Listagem da ReUse com filtro por categoria na lateral e seis anúncios com foto, preço e parcelamento", caption: "O preço já vem com parcelamento, respondendo logo de cara à primeira dúvida de quem avalia um item usado." },
            { src: "assets/reuse-anuncio.jpg", title: "Página do anúncio", alt: "Página de anúncio com foto ampla, preço, descrição, reputação de quem anuncia e botão Negociar", caption: "O perfil de quem anuncia aparece acima do botão de ação: a confiança vem antes da conversa." },
            { src: "assets/reuse-negociacao.jpg", title: "Tela de negociação", alt: "Lista de conversas à esquerda e chat à direita, com o item negociado no topo e feedback de XP", caption: "O anúncio fica no topo do chat para nenhuma das partes perder o contexto do que está sendo negociado." },
            { src: "assets/reuse-perfil.jpg", title: "Perfil de usuário", alt: "Perfil com avaliação por estrelas, selos, barra de XP, níveis e grade de conquistas", caption: "Reputação e selos de um lado, progresso e conquistas do outro." }
          ] }
        ]
      },
      {
        title: "Decisões de design",
        heading: "Três números, três decisões.",
        band: "brand",
        blocks: [
          { type: "stats", items: [
            { num: "3", label: "modalidades no mesmo anúncio, para quem doa ou troca não aprender um fluxo separado" },
            { num: "8", label: "conquistas desbloqueáveis e progressão por XP a cada ciclo concluído" },
            { num: "0", label: "bloqueios por acentuação na busca" }
          ] }
        ]
      },
      {
        title: "Equipe",
        blocks: [
          { type: "team", items: [
            { name: "Hannya Cavalcante", role: "UX/UI, Mobile, Full Stack e Deploy", href: "https://www.linkedin.com/in/hannyacavalcante/" },
            { name: "Gabriel", role: "UX e UI", href: "https://www.linkedin.com/in/oliveiragab/" },
            { name: "Mari", role: "Marketing, UX e Full Stack", href: "https://www.linkedin.com/in/mariana-nikaido/" }
          ] }
        ]
      }
    ]
  },

  {
    id: "tasker",
    name: "Tasker",
    category: "Case acadêmico · EBAC · Produtividade",
    tag: "Produtividade",
    brand: "#34D399",
    onBrand: "#04140B",
    metaDesc: "App de tarefas gamificado para jovens com dificuldade de foco, desenhado para manter o engajamento sem punir quem atrasa.",
    desc: "App de tarefas gamificado para jovens com dificuldade de manter o foco. O desafio central foi sustentar a constância sem transformar cada tarefa em mais ansiedade.",
    context: "Projeto desenvolvido no curso de UX/UI da EBAC, por iniciativa própria, para aplicar e testar o que eu estava aprendendo.",
    cover: "assets/tasker-cover.webp",
    links: [
      { href: "https://medium.com/@hannyacavalcantestyles/ux-ui-estudo-de-caso-tasker-a-revolu%C3%A7%C3%A3o-gamificada-na-organiza%C3%A7%C3%A3o-e-produtividade-9caef47f25f5", label: "Ler estudo de caso" },
      { href: "https://www.figma.com/proto/VHyxRWUBey1X44ZlYbEbZx/Tasker?node-id=64-3632&t=IptudAdtO20ZFk6D-1", label: "Ver protótipo no Figma" }
    ],
    meta: [
      { k: "Função", v: "UX/UI Designer (projeto individual)" },
      { k: "Ano", v: "2025" },
      { k: "Ferramentas e métodos", v: "Double Diamond, Persona, Matriz CSD, Benchmark, Figma, Google Forms, WCAG", wide: true }
    ],
    challenge: "Apps de tarefas punem quem atrasa, e para quem já tem dificuldade de concentração isso leva ao abandono.",
    solution: "Double Diamond de ponta a ponta, com persona, matriz CSD, benchmark de cinco apps e teste em baixa fidelidade antes da alta.",
    sections: [
      {
        title: "Visão geral",
        heading: "Recuperar o controle do próprio tempo.",
        layout: "split",
        blocks: [
          { type: "prose", paragraphs: [
            "O Tasker nasce em um mundo saturado de telas e estímulos rápidos, onde manter o foco virou um desafio real. É uma ferramenta pensada para ajudar jovens a recuperar o controle do próprio tempo, organizando tarefas de forma gamificada e motivadora.",
            "Apps de tarefas costumam punir quem atrasa: lista vermelha, alerta, contador de dias perdidos. Para quem já tem dificuldade de concentração, isso acelera o abandono. Era preciso manter o engajamento sem gerar mais ansiedade do que a tarefa em si já gera."
          ] }
        ]
      },
      {
        title: "Como eu fiz",
        heading: "Engajar sem punir.",
        band: "tint",
        layout: "split",
        blocks: [
          { type: "prose", paragraphs: [
            "Apliquei o Double Diamond nas quatro fases. Construí persona, mapa de empatia e matriz CSD, e fiz benchmarking de TickTick, Notion, Todoist, GoodNotes e Plantie procurando o que engaja sem punir. A pesquisa quantitativa foi por Google Forms, complementada por entrevistas.",
            "Testei em baixa fidelidade antes de investir em alta, e só depois evoluí para a identidade visual e o protótipo navegável no Figma, com contraste conforme a WCAG e a tipografia Palanquin escolhida para leitura rápida."
          ] }
        ]
      },
      {
        title: "As telas",
        blocks: [
          { type: "figure", src: "assets/tasker-screens.webp", alt: "Quatro telas do Tasker em mockup de celular: boas-vindas, perfil, calendário do mês e criação de tarefa", caption: "As telas finais em alta fidelidade, na paleta verde escolhida para não carregar a leitura.", zoom: true }
        ]
      },
      {
        title: "O que foi entregue",
        band: "brand",
        blocks: [
          { type: "stats", items: [
            { num: "5", label: "apps analisados em benchmarking de produtividade" },
            { num: "2", label: "rodadas: teste em baixa fidelidade antes de investir na alta" },
            { num: "AA", label: "contraste e tipografia validados pela WCAG para leitura rápida" }
          ] }
        ]
      }
    ]
  },

  {
    id: "casa-vira-lata",
    name: "Casa do Vira-Lata",
    category: "UX/UI · Causa animal",
    tag: "Causa animal",
    brand: "#FEB273",
    onBrand: "#1A0A00",
    metaDesc: "Plataforma que conecta ONGs e protetores a quem quer adotar, com pedido de adoção em etapas e perfil do animal com histórico de saúde.",
    desc: "Plataforma que conecta ONGs e protetores independentes a quem quer adotar ou doar, transformando um processo burocrático e fragmentado em uma jornada curta, acolhedora e segura.",
    cover: "assets/service-1.png",
    links: [
      { href: "https://www.figma.com/proto/ZX35nmTU375zOKbmBkCJr9/Casa-do-Vira-lata?node-id=12-58&page-id=0%3A1&starting-point-node-id=12%3A58&t=xYQrVvXiYkMx2VDO-1", label: "Ver protótipo no Figma" },
      { href: "https://www.behance.net/gallery/250012117/Casa-do-Vira-Lata-Ux-Case", label: "Ver estudo no Behance" }
    ],
    meta: [
      { k: "Função", v: "UX/UI Designer" },
      { k: "Ano", v: "2024" },
      { k: "Duração", v: "6 semanas" },
      { k: "Ferramentas", v: "Figma, FigJam, Maze" }
    ],
    challenge: "A adoção esfriava no meio do caminho por causa de formulários extensos, perfis incompletos dos animais e insegurança entre adotante e protetor.",
    solution: "Fluxo de adoção em etapas, começando pelo essencial, perfis transparentes com histórico de saúde e chat direto entre as partes.",
    sections: [
      {
        title: "O desafio",
        heading: "Menos atrito, sem perder a responsabilidade.",
        layout: "split",
        blocks: [
          { type: "prose", paragraphs: [
            "A Casa do Vira-Lata conecta protetores independentes e ONGs a pessoas interessadas em adotar ou apoiar a causa com doações. O projeto nasceu para substituir jornadas espalhadas entre formulários genéricos e mensagens soltas em redes sociais por uma experiência clara, humana e confiável.",
            "A adoção costuma falhar em três pontos: formulário longo logo na entrada, falta de informação prática sobre o animal e pouca visibilidade sobre quem está do outro lado. O equilíbrio era reduzir o atrito sem abrir mão do rigor que uma adoção exige."
          ] }
        ]
      },
      {
        title: "Decisões de design",
        heading: "Quatro decisões, uma jornada curta.",
        band: "tint",
        blocks: [
          { type: "rows", items: [
            { title: "Pedido de adoção em três passos", text: "Em vez de barrar o interesse com um questionário exaustivo, o adotante manifesta interesse com o essencial, e as perguntas detalhadas entram depois do primeiro contato." },
            { title: "Perfil completo e transparente do animal", text: "Fotos reais, porte, temperamento e histórico de saúde visíveis logo na página, respondendo às dúvidas que antes travavam a conversa." },
            { title: "Mensagens diretas entre adotante e protetor", text: "Um canal integrado para alinhar expectativas e construir confiança antes do encontro presencial." },
            { title: "Identidade visual acolhedora e madura", text: "Tons quentes e ilustrações leves que humanizam a jornada sem infantilizar a responsabilidade da causa." }
          ] }
        ]
      }
    ]
  }
];
