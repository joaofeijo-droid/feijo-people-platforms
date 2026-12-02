export const contact = {
  email: "joao.feijo@grupovillela.com",
  whatsapp: "5551985484318",
  whatsappLabel: "(51) 98548-4318",
  linkedin: "https://www.linkedin.com/in/joaofeijoo",
};

export const waLink = (text: string) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export type Platform = {
  id: string;
  index: string;
  name: string;
  client: string;
  tagline: string;
  problem: string;
  solution: string;
  impact: string[];
  stack: string[];
  metrics: { value: string; label: string }[];
  url: string;
  span: string;
};

export const platforms: Platform[] = [
  {
    id: "villela",
    index: "P.01",
    name: "Villela Recruiter",
    client: "Grupo Villela",
    tagline: "ATS inteligente com IA para recrutamento, hunting e pipeline.",
    problem:
      "Processos seletivos comerciais em escala nacional geridos em planilhas soltas, sem SLA visível nem histórico confiável de candidatos.",
    solution:
      "ATS próprio com banco de candidatos, controle de R&S por vaga, definição de perfil, dashboards de produtividade e gestão de unidades e usuários com permissões.",
    impact: [
      "Pipeline e SLA de cada vaga visíveis para diretoria e gestores",
      "Banco de talentos centralizado e reutilizável",
      "Indicadores de produtividade em tempo real",
    ],
    stack: ["TanStack Start", "Lovable Cloud", "IA generativa", "Dashboards", "RBAC"],
    metrics: [
      { value: "+200", label: "processos seletivos suportados" },
      { value: "57", label: "evoluções de banco em produção" },
      { value: "8", label: "módulos operacionais" },
    ],
    url: "",
    span: "md:col-span-4 md:row-span-2",
  },
  {
    id: "fgf",
    index: "P.02",
    name: "FGF Ocorrências",
    client: "Federação Gaúcha de Futebol",
    tagline: "Gestão operacional e de ocorrências para o futebol gaúcho.",
    problem:
      "Ocorrências de partidas e demandas institucionais chegavam por canais dispersos, sem rastreabilidade entre departamentos.",
    solution:
      "Registro estruturado de ocorrências, encaminhamento por departamento, ações institucionais, anexos e trilha de auditoria.",
    impact: [
      "Cada ocorrência com responsável, status e histórico",
      "Fluxo único entre departamentos",
      "Base para relatórios e decisões da federação",
    ],
    stack: ["TanStack Start", "PostgreSQL", "Storage", "Permissões"],
    metrics: [
      { value: "10", label: "ciclos de evolução" },
      { value: "100%", label: "ocorrências rastreáveis" },
    ],
    url: "https://fgf-ocorrencias.lovable.app",
    span: "md:col-span-2",
  },
  {
    id: "matilha",
    index: "P.03",
    name: "Matilha RH",
    client: "Matilha Digital",
    tagline: "Gestão de pessoas com permissões sob medida.",
    problem:
      "Dados de colaboradores em planilha, com acesso igual para todos e vencimentos de documentos esquecidos.",
    solution:
      "Cadastro de colaboradores e projetos, perfis de acesso (sócios, RH, financeiro somente leitura) e alertas de vencimento no sistema.",
    impact: [
      "Financeiro consulta sem poder editar",
      "Alertas de vencimento automáticos",
      "Fim das planilhas paralelas",
    ],
    stack: ["TanStack Start", "Lovable Cloud", "RLS", "Alertas"],
    metrics: [
      { value: "3", label: "perfis de acesso" },
      { value: "22", label: "evoluções de banco" },
    ],
    url: "https://matilha-rh.lovable.app",
    span: "md:col-span-2",
  },
  {
    id: "gempp",
    index: "P.04",
    name: "GEMPP Digital",
    client: "Grupo Escoteiro do Mar Passo da Pátria",
    tagline: "Plataforma e design system náutico modular.",
    problem:
      "Um grupo de 55 anos sem casa digital própria, dependente de redes sociais para comunicar ramos, agenda e inscrições.",
    solution:
      "Site institucional com design system náutico reaproveitável por outros grupos, páginas por ramo, agenda, painel administrativo e captação via WhatsApp por idade.",
    impact: [
      "Inscrição com ramo indicado automaticamente pela idade",
      "Modelo replicável para outros grupos escoteiros",
      "Conteúdo editável pelo próprio grupo",
    ],
    stack: ["Design System", "TanStack Start", "Painel Admin", "Mobile-first"],
    metrics: [
      { value: "55", label: "anos de história digitalizados" },
      { value: "4", label: "ramos com páginas dedicadas" },
    ],
    url: "https://gempp.lovable.app",
    span: "md:col-span-6",
  },
];

export const method = [
  { n: "01", title: "Diagnóstico de dores reais", text: "Converso com quem opera o processo, mapeio planilhas, retrabalho e gargalos. O software nasce do problema, não da ferramenta.", out: "Mapa de dores + escopo priorizado" },
  { n: "02", title: "Arquitetura & UX", text: "Defino dados, perfis de acesso e fluxos antes da primeira tela. Interface pensada para quem usa todo dia.", out: "Modelo de dados + protótipo navegável" },
  { n: "03", title: "Desenvolvimento ágil com IA e Lovable", text: "Ciclos curtos com entregas usáveis em dias, não meses. IA acelera a construção; o critério de negócio guia as decisões.", out: "Plataforma em produção, evoluindo semanalmente" },
  { n: "04", title: "Implantação & Governança", text: "Treinamento, permissões, indicadores e rotina de melhoria contínua. A ferramenta precisa ser adotada, não só entregue.", out: "Adoção, KPIs e playbook de uso" },
];

export const timeline = [
  { period: "2023 — hoje", org: "Grupo Villela", role: "Analista de RH · antes Assistente Sênior, Pleno e Júnior", text: "R&S em âmbito nacional, +200 processos comerciais conduzidos, KPIs de produtividade e SLA, playbooks e dashboards gerenciais. Criador do Villela Recruiter." },
  { period: "2026", org: "Federação Gaúcha de Futebol", role: "Plataforma de ocorrências", text: "Desenho e construção do sistema de gestão operacional e de ocorrências da federação." },
  { period: "2026", org: "Escoteiros do Brasil · GEMPP", role: "Plataforma e design system", text: "Casa digital do Grupo Escoteiro do Mar Passo da Pátria, modelo replicável para outros grupos." },
  { period: "2021 — 2023", org: "Banrisul", role: "Operador de Negócios", text: "Análise de crédito, negociação e atendimento consultivo. 80% de sucesso nas negociações de planos de pagamento." },
  { period: "2019 — 2022", org: "Setor público · RS e Porto Alegre", role: "Estágios em Administração e RH", text: "−30% no tempo de processamento de dados, −25% no tempo de resposta a candidatos, 100% de conformidade em auditorias internas." },
  { period: "2016 — 2019", org: "Accor · Gera Sul Veículos", role: "Assistente administrativo", text: "Operação, atendimento internacional em três idiomas, relatórios de desempenho e controle de leads." },
];

export const education = [
  { title: "Pós-graduação em Gestão Corporativa e Inovação", org: "UNIASSELVI · 2026" },
  { title: "Pós-graduação em Gestão de Tecnologia e Transformação Organizacional", org: "UNIASSELVI · 2025–2026" },
  { title: "Bacharelado em Administração", org: "Estácio · 2020–2023" },
  { title: "Tecnólogo em Gestão de Recursos Humanos", org: "Estácio · 2018–2020" },
];

export const certifications = [
  "Liderança e Gestão de Equipes",
  "Perfis Comportamentais e Processos Seletivos",
  "Mentalidade Inovadora",
  "Tendências para 2035 — Gestão e Liderança",
  "Instagram Marketing",
  "Inglês profissional",
];

export const services = [
  { title: "Softwares internos", text: "ATS, RH, ocorrências, controles operacionais: o sistema que substitui a planilha crítica da sua empresa." },
  { title: "Plataformas web", text: "Portais, áreas logadas e sites institucionais com design system próprio e painel de gestão." },
  { title: "Automações com IA", text: "Triagem, resumos, classificação e fluxos que tiram o trabalho repetitivo das pessoas." },
  { title: "Dashboards & KPIs", text: "Indicadores de produtividade, SLA e performance conectados à operação real." },
];

/* ───────── FEIJÓ® · marca, navegação e Hero ───────── */

export const brand = {
  name: "FEIJÓ",
  mark: "®",
  edition: "PORTFÓLIO 2026",
  place: "Porto Alegre, RS",
  // Coordenadas de Porto Alegre (cidade já informada no portfólio).
  coords: "30.03°S  51.22°O",
};

export const siteNav = [
  { label: "Projetos", id: "plataformas" },
  { label: "Trajetória", id: "trajetoria" },
  { label: "Sobre", id: "sobre" },
  { label: "Contato", id: "contato" },
] as const;

export const hero = {
  identity: "JOÃO FEIJÓ — RH, PRODUTO & TECNOLOGIA",
  lines: ["PESSOAS.", "TECNOLOGIA."],
  accent: ["PRODUTOS", "DIGITAIS."],
  description:
    "Transformo operações complexas em experiências digitais, plataformas e soluções inteligentes.",
  primary: { label: "EXPLORAR PROJETOS", id: "plataformas" },
  secondary: { label: "VER CURRÍCULO" },
  // "+200" consta em timeline/platforms; "04" é platforms.length (derivado no Hero).
  indicators: { selections: "200+", selectionsLabel: "processos seletivos conduzidos", platformsLabel: "plataformas desenvolvidas" },
};
