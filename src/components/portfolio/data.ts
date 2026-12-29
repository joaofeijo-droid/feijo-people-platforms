/** Todo o texto do portfólio mora aqui. Só entram fatos confirmados: nada de números, clientes ou prazos inventados. */

export const contact = {
  email: "joao.feijo@grupovillela.com",
  whatsapp: "5551985484318",
  whatsappLabel: "(51) 98548-4318",
  linkedin: "https://www.linkedin.com/in/joaofeijoo",
  linkedinLabel: "in/joaofeijoo",
};

export const waLink = (text: string) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const person = { name: "João Feijó", place: "Porto Alegre, RS" };

export const seo = {
  title: "João Feijó | Da planilha ao sistema",
  description:
    "Profissional de RH que constrói plataformas de gestão com IA. Conheça os sistemas feitos para o Grupo Villela, a Federação Gaúcha de Futebol, a Matilha Digital e o GEMPP.",
};

export const siteNav = [
  { label: "Projetos", id: "projetos" },
  { label: "Sobre", id: "sobre" },
  { label: "Trajetória", id: "trajetoria" },
  { label: "Estúdio", id: "estudio" },
] as const;

export const headerCta = {
  label: "Falar no WhatsApp",
  message: "Olá, João! Vi seu portfólio e quero conversar.",
};

export const hero = {
  title: "Tiro a operação da planilha e coloco em sistema.",
  description:
    "Sou João Feijó, de RH. Vivi por dentro os processos que travam uma empresa. Hoje construo, com IA, as plataformas que resolvem isso.",
  primary: { label: "Ver projetos", id: "projetos" },
  secondary: "Falar no WhatsApp",
};

/** Peça interativa do hero. As mesmas vagas, antes e depois. Dados fictícios. */
export const sheetToSystem = {
  file: "vagas_FINAL_v3 (2).xlsx",
  system: "Vagas em andamento",
  hint: "Arraste para comparar. Dados fictícios.",
  sliderLabel: "Comparar a planilha com o sistema",
  columns: ["Vaga", "Etapa", "Prazo", "Responsável"],
  rows: [
    {
      sheet: ["exec. comercial POA", "ENTREV.", "ver c/ Ana", "???"],
      system: ["Executivo comercial", "Entrevista", "2 dias", "Ana"],
      pace: 0.75,
    },
    {
      sheet: ["SDR (urgente!!)", "triagem", "12/13/26", "ana / bruno"],
      system: ["SDR", "Triagem", "6 dias", "Bruno"],
      pace: 0.35,
    },
    {
      sheet: ["Closer - reabrir?", "#REF!", "ontem", "Bruno"],
      system: ["Closer", "Proposta", "Vence hoje", "Bruno"],
      pace: 1,
    },
    {
      sheet: ["coord. vendas", "parado", "#VALOR!", ""],
      system: ["Coordenador de vendas", "Triagem", "9 dias", "Carla"],
      pace: 0.2,
    },
    {
      sheet: ["exec comercial (2)", "ok", "-", "Carla?"],
      system: ["Executivo comercial", "Contratado", "No prazo", "Carla"],
      pace: 0.6,
    },
  ],
};

export type DemoId = "villela" | "fgf" | "matilha" | "gempp";

export type Project = {
  id: DemoId;
  name: string;
  client: string;
  tagline: string;
  before: string;
  after: string;
  features: string[];
  link?: { label: string; url: string };
  note?: string;
};

export const projectsIntro = {
  title: "Quatro operações que ganharam sistema próprio",
  text: "Cada projeto começou com alguém perdendo tempo ou informação. Teste as demonstrações: a lógica é a do projeto, os dados são fictícios.",
  before: "Antes",
  after: "Agora",
};

export const projects: Project[] = [
  {
    id: "villela",
    name: "Villela Recruiter",
    client: "Grupo Villela",
    tagline: "Recrutamento em escala nacional, feito por quem recruta.",
    before:
      "Seleção comercial em escala nacional, em planilhas soltas. Ninguém via o prazo de cada vaga nem achava o histórico dos candidatos.",
    after:
      "Cada vaga tem etapa, prazo e responsável à vista. O banco de talentos fica em um só lugar e serve para a próxima seleção.",
    features: [
      "Banco de candidatos",
      "Funil por vaga",
      "Painéis de produtividade",
      "Permissões por unidade",
      "Apoio de IA",
    ],
    note: "Plataforma de uso interno",
  },
  {
    id: "fgf",
    name: "FGF Ocorrências",
    client: "Federação Gaúcha de Futebol",
    tagline: "Da ocorrência no campeonato até a decisão, sem perder o fio.",
    before:
      "Ocorrências e demandas chegavam por canais diferentes. Era difícil saber com quem estava cada caso.",
    after:
      "O registro segue para o jurídico ou o psicológico com documentos e histórico. O caso só sai da fila quando há decisão.",
    features: [
      "Registro rápido ou completo",
      "Encaminhamento",
      "Documentos privados",
      "Ações e campanhas",
      "Auditoria",
    ],
    link: { label: "Abrir tela de acesso", url: "https://fgf-ocorrencias.lovable.app" },
  },
  {
    id: "matilha",
    name: "Matilha RH",
    client: "Matilha Digital",
    tagline: "Gestão de pessoas com o acesso certo para cada função.",
    before:
      "Os dados da equipe ficavam em uma planilha com o mesmo acesso para todos. Vencimentos dependiam de memória.",
    after:
      "Sócios e RH editam, o financeiro consulta. O sistema avisa sobre vencimentos e notas fiscais pendentes.",
    features: [
      "Ficha do colaborador",
      "Três perfis de acesso",
      "Alertas de vencimento",
      "Histórico de reajustes",
      "Projetos por pessoa",
    ],
    link: { label: "Abrir tela de acesso", url: "https://matilha-rh.lovable.app" },
  },
  {
    id: "gempp",
    name: "GEMPP Digital",
    client: "Grupo Escoteiro do Mar Passo da Pátria",
    tagline: "A casa digital de um grupo escoteiro com 55 anos de história.",
    before:
      "O grupo dependia das redes sociais para falar de ramos, agenda e inscrições. Não tinha um endereço próprio.",
    after:
      "A família informa a idade, descobre o ramo e agenda a visita. A própria equipe do grupo atualiza o conteúdo.",
    features: [
      "Site institucional",
      "Ramo por idade",
      "Agenda e avisos",
      "Biblioteca",
      "Painel da equipe",
    ],
    link: { label: "Visitar o site", url: "https://gempp.lovable.app" },
  },
];

/** Textos das demonstrações. Pessoas e casos fictícios. */
export const demos = {
  villela: {
    title: "Executivo comercial",
    hint: "Toque em um candidato para avançar a etapa.",
    stages: ["Triagem", "Entrevista", "Proposta", "Contratado"],
    people: [
      { name: "Ana Souza", stage: 0 },
      { name: "Bruno Reis", stage: 0 },
      { name: "Carla Lima", stage: 1 },
      { name: "Diego Alves", stage: 2 },
    ],
    reset: "Recomeçar",
  },
  fgf: {
    title: "Ocorrências recentes",
    hint: "Toque no botão para dar andamento a cada caso.",
    steps: [
      { status: "Registrada", action: "Encaminhar" },
      { status: "Em análise", action: "Registrar decisão" },
      { status: "Decidida", action: "" },
    ],
    cases: [
      { title: "Conduta em partida", area: "Jurídico", step: 0 },
      { title: "Pedido de acolhimento", area: "Psicológico", step: 1 },
      { title: "Documento contestado", area: "Jurídico", step: 0 },
    ],
  },
  matilha: {
    title: "Equipe",
    hint: "Troque o perfil e veja o que muda.",
    roles: [
      { name: "Sócio", canEdit: true },
      { name: "RH", canEdit: true },
      { name: "Financeiro", canEdit: false },
    ],
    people: [
      { name: "Marina Teixeira", info: "Documento vence em 12 dias", alert: true },
      { name: "Lucas Prates", info: "Contrato em dia", alert: false },
      { name: "Renata Gomes", info: "Nota fiscal pendente", alert: true },
    ],
    edit: "Editar",
    read: "Só leitura",
  },
  gempp: {
    title: "Quantos anos tem quem vem?",
    hint: "Mova o controle para descobrir o ramo.",
    slider: "Idade de quem vai participar",
    unit: "anos",
    branches: [
      { from: 7, name: "Lobinho", ages: "até 10 anos" },
      { from: 11, name: "Escoteiro", ages: "11 a 14 anos" },
      { from: 15, name: "Sênior", ages: "15 a 17 anos" },
      { from: 18, name: "Pioneiro", ages: "18 a 21 anos" },
    ],
  },
};

export const moreProjects = {
  title: "Também saiu do papel",
  items: [
    {
      name: "Financeiro Escoteiro",
      text: "Mensalidades, contas e conciliação do extrato do banco para o grupo escoteiro. Estudei Conta Azul, Omie e Nibo e fiquei só com o que o grupo usa.",
    },
    {
      name: "Career Compass AI",
      text: "Análise de currículo e LinkedIn pela perspectiva de quem recruta. Cada recomendação mostra o problema, por que importa e como corrigir.",
    },
    {
      name: "Biblioteca de projetos",
      text: "Propostas, contratos e materiais de marca em modelos editáveis, para um projeto começar com tudo combinado por escrito.",
    },
  ],
};

export const about = {
  title: "Eu já estive do outro lado do processo",
  paragraphs: [
    "Comecei no atendimento e na administração, passei por banco e setor público e cheguei ao RH. No Grupo Villela, conduzi mais de 200 processos seletivos em âmbito nacional e criei playbooks, indicadores e painéis.",
    "Foi ali que percebi um padrão: o problema raramente era a pessoa. Era a informação espalhada. Em vez de montar mais uma planilha, comecei a construir o sistema.",
  ],
  recognition: "Top 10% global de usuários Lovable.",
  principlesTitle: "Como eu trabalho",
  principles: [
    {
      title: "O problema vem antes da ferramenta",
      text: "Converso com quem opera e descubro onde trava. Só depois escolho como construir.",
    },
    {
      title: "Estudo quem já faz bem",
      text: "Caju, iFood Benefícios, Pandapé e Conta Azul são referências. Aproveito o princípio e deixo de fora o que não serve.",
    },
    {
      title: "Prometo só o que dá para mostrar",
      text: "Sem caso inventado nem prazo mágico. A IA acelera, e a revisão continua humana.",
    },
    {
      title: "Aprender fazendo",
      text: "É um princípio do escotismo e também o meu: colocar uma primeira versão em uso e melhorar com quem usa.",
    },
  ],
};

export const methodTitle = "Do problema ao sistema em uso";
export const method = [
  {
    title: "Entender",
    text: "Mapeio com a equipe as planilhas, o retrabalho e os gargalos.",
    out: "Lista de problemas e prioridades",
  },
  {
    title: "Desenhar",
    text: "Defino dados, acessos e fluxos antes da primeira tela.",
    out: "Protótipo para testar",
  },
  {
    title: "Construir",
    text: "Trabalho em ciclos curtos, com IA e Lovable. Você acompanha cada parte.",
    out: "Primeira versão em uso",
  },
  {
    title: "Implantar",
    text: "Treino a equipe, ajusto permissões e acompanho os indicadores.",
    out: "Guia de uso e melhorias",
  },
];

export const trajectoryTitle = "Antes de construir sistemas, eu operei processos";
export const timeline = [
  {
    period: "2023 a hoje",
    org: "Grupo Villela",
    role: "Analista de RH, depois de passar por Assistente Júnior, Pleno e Sênior",
    text: "Recrutamento em âmbito nacional, com mais de 200 processos comerciais conduzidos. Indicadores de produtividade e prazo, playbooks e painéis gerenciais. Criei o Villela Recruiter.",
  },
  {
    period: "2026",
    org: "Federação Gaúcha de Futebol",
    role: "Plataforma de ocorrências",
    text: "Desenho e construção do sistema de gestão operacional e de ocorrências da federação.",
  },
  {
    period: "2026",
    org: "Escoteiros do Brasil, GEMPP",
    role: "Plataforma e design system",
    text: "Site e painel do Grupo Escoteiro do Mar Passo da Pátria, pensados para servir de modelo a outros grupos.",
  },
  {
    period: "2021 a 2023",
    org: "Banrisul",
    role: "Operador de Negócios",
    text: "Análise de crédito, negociação e atendimento consultivo. 80% de sucesso nas negociações de planos de pagamento.",
  },
  {
    period: "2019 a 2022",
    org: "Setor público, RS e Porto Alegre",
    role: "Estágios em Administração e RH",
    text: "Processamento de dados 30% mais rápido, resposta a candidatos 25% mais rápida e 100% de conformidade em auditorias internas.",
  },
  {
    period: "2016 a 2019",
    org: "Accor e Gera Sul Veículos",
    role: "Assistente administrativo",
    text: "Operação, atendimento internacional em três idiomas, relatórios de desempenho e controle de leads.",
  },
];

export const education = [
  { title: "Pós-graduação em Gestão Corporativa e Inovação", org: "UNIASSELVI, 2026" },
  {
    title: "Pós-graduação em Gestão de Tecnologia e Transformação Organizacional",
    org: "UNIASSELVI, 2025 a 2026",
  },
  { title: "Bacharelado em Administração", org: "Estácio, 2020 a 2023" },
  { title: "Tecnólogo em Gestão de Recursos Humanos", org: "Estácio, 2018 a 2020" },
];

export const certifications = [
  "Liderança e Gestão de Equipes",
  "Perfis Comportamentais e Processos Seletivos",
  "Mentalidade Inovadora",
  "Tendências para 2035: Gestão e Liderança",
  "Instagram Marketing",
  "Inglês profissional",
];

export const credentials = {
  education: "Formação",
  certifications: "Certificações",
  print: "Salvar currículo em PDF",
};

export const studio = {
  name: "Hollerix",
  title: "Sua operação merece um sistema próprio",
  text: "Hollerix é o meu estúdio de produtos digitais. Direto, colaborativo e mão na massa.",
  story:
    "O nome homenageia Herman Hollerith. A máquina de cartões perfurados dele processou o censo americano de 1890, e do sobrenome dele veio a palavra holerite.",
  cardAlt: "Cartão perfurado com o nome Hollerix",
  cardCaption: "Hollerix escrito no código dos cartões de Hollerith.",
  cta: "Contar meu problema",
  services: [
    {
      title: "Sistemas internos",
      text: "Recrutamento, RH, ocorrências, financeiro. O sistema que substitui a planilha mais crítica da empresa.",
    },
    {
      title: "Landing pages e sites",
      text: "Páginas com identidade própria, texto claro e um painel que a sua equipe consegue usar.",
    },
    {
      title: "MVPs",
      text: "Uma primeira versão no ar para aprender com usuários reais antes de investir mais.",
    },
    {
      title: "Automações e painéis",
      text: "Triagem, resumos e indicadores ligados à operação, com menos trabalho repetitivo.",
    },
  ],
};

export const contactSection = {
  title: "Qual planilha está dando mais trabalho?",
  text: "Conte em poucas linhas. Se eu puder ajudar, a gente marca uma conversa de 30 minutos.",
  meeting: {
    label: "Marcar pelo WhatsApp",
    message: "Olá, João! Quero marcar uma conversa de 30 minutos sobre um projeto.",
  },
};

export const form = {
  name: "Nome",
  email: "E-mail",
  company: "Empresa (opcional)",
  type: "O que você precisa?",
  types: ["Sistema interno", "Site ou landing page", "MVP", "Automação ou painel", "Outro"],
  message: "O que está travando hoje?",
  placeholder: "Ex.: controlamos férias em três planilhas e sempre falta alguma informação.",
  submit: "Enviar mensagem",
  sending: "Enviando…",
  doneTitle: "Mensagem enviada",
  doneText: "Vou ler e responder no e-mail que você informou.",
  errors: {
    name: "Escreva seu nome.",
    email: "Confira o e-mail. Ele precisa ter o formato nome@empresa.com.",
    message: "Conte em uma frase o que você precisa.",
    generic: "Confira os campos e tente de novo.",
    send: "A mensagem não foi enviada. Tente de novo ou chame no WhatsApp.",
  },
};

export const footer = { built: "Feito por mim, com IA e Lovable." };
