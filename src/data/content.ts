// Conteúdo estruturado extraído de portfolio-dados.md (fonte única da verdade).
// Não inventar experiências, datas ou tecnologias além do que está lá.

export const profile = {
  name: "Richard de Assis",
  role: "Desenvolvedor · Automação Industrial · Robótica",
  location: "Rio Grande, RS — Brasil",
  tagline:
    "Desenvolvedor e técnico em automação industrial, atualmente no 6º semestre de Engenharia de Computação.",
  bio: "Passei quase quatro anos na indústria construindo sistemas de ponta a ponta — integração por protocolo, redes industriais, banco relacional modelado do zero e a interface que o operador usa —, e hoje levo essa mesma visão de sistema para o desenvolvimento web, entre back-end e front-end, e para projetos de robótica e automação em P&D.",
  thread:
    "Automação industrial (protocolos, redes, dados) → desenvolvimento web (back-end e front-end) → robótica/IA aplicada (visão computacional, agentes, ROS 2). Os três se conectam por sistemas de ponta a ponta que entregam informação confiável para alguém tomar uma decisão.",
};

export const contact = {
  email: "richardjcassis@gmail.com",
  phone: "+55 53 99900-8397",
  linkedinUrl: "https://linkedin.com/in/richard-de-assis-3a8135217/",
  linkedinLabel: "linkedin.com/in/richard-de-assis",
  githubUrl: "https://github.com/richassis",
  githubLabel: "github.com/richassis",
};

export type ProjectSlug =
  | "cpu-didatica"
  | "gerelat"
  | "icrane"
  | "robot-gardener"
  | "fbot-boris";

export interface Project {
  slug: ProjectSlug;
  title: string;
  org: string;
  period: string;
  oneLiner: string;
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  featured: boolean;
  summary: string;
  highlights: string[];
  angle: string;
}

export const projects: Project[] = [
  {
    slug: "cpu-didatica",
    title: "CPU Didática",
    org: "FURG",
    period: "dez 2025 — atual",
    oneLiner:
      "Aplicação web que anima o datapath de uma CPU passo a passo, para ensino de arquitetura e organização de computadores.",
    stack: ["TypeScript", "Next.js", "Zustand", "CSS"],
    liveUrl: "https://cpu-didatica.vercel.app/",
    liveLabel: "cpu-didatica.vercel.app",
    featured: true,
    summary:
      "Aplicação web que anima o datapath de uma CPU passo a passo, para ensino de arquitetura e organização de computadores.",
    highlights: [
      "Front-end em TypeScript, Next.js e CSS; estado gerenciado com Zustand.",
      "Sistema de snapshots de execução que permite percorrer o ciclo de instrução nos dois sentidos (avançar e voltar no tempo).",
      "Refez a interface do zero, incluindo um sistema de design próprio documentado em DESIGN.md — tokens de CSS e especificação de componentes versionados junto do código — para fugir deliberadamente da estética genérica de interface gerada por IA.",
      "Refatorou o sistema de modos da aplicação, de três estados sobrepostos para dois modos limpos (Programa/Edição).",
    ],
    angle:
      "Melhor vitrine de front-end e de senso de design/UX próprio — o DESIGN.md original desse projeto foi, inclusive, a base da identidade visual deste portfólio.",
  },
  {
    slug: "gerelat",
    title: "GeRelat",
    org: "Residência em TIC, BRISA — cliente BRISA",
    period: "mar 2026 — set 2026",
    oneLiner:
      "Plataforma web de geração semiautomática de relatórios e atas a partir de templates, para documentos repetitivos de eventos e reuniões.",
    stack: ["Python", "Django", "PostgreSQL"],
    liveUrl: "https://gerelat.tech",
    liveLabel: "gerelat.tech",
    featured: true,
    summary:
      "Plataforma web de geração semiautomática de relatórios e atas a partir de templates, criada para resolver documentos repetitivos de eventos e reuniões — o próprio cliente do projeto de residência foi a BRISA.",
    highlights: [
      "Atuou majoritariamente no back-end: Python e Django, com PostgreSQL.",
      "Modelagem dos dados, motor que preenche os templates e monta o documento final.",
      "Avaliou arquiteturas concorrentes para o editor de texto rico (OnlyOffice vs. ProseMirror) antes de decidir pela abordagem adotada.",
    ],
    angle:
      "Melhor vitrine de back-end de produto (Django + Postgres + lógica de negócio real), com link ao vivo para demonstrar.",
  },
  {
    slug: "icrane",
    title: "iCrane",
    org: "TEC/FURG — Centro de Robótica e Ciência de Dados, com Petrobras",
    period: "jan 2025 — atual",
    oneLiner:
      "Gêmeo digital para um guindaste de unidade FPSO da Petrobras, para apoiar operadores em ambiente offshore.",
    stack: ["ROS 2", "Gazebo", "YOLO", "Open3D", "Python", "Docker"],
    featured: false,
    summary:
      "Sistema de gêmeo digital para um guindaste de unidade FPSO (Floating Production Storage and Offloading) da Petrobras, para apoiar operadores em ambiente offshore.",
    highlights: [
      "Membro do time que constrói, no Gazebo, o gêmeo digital da unidade, consolidando modelos entregues por múltiplas subequipes em um único ambiente de simulação de alta fidelidade.",
      "Desenvolve a interface que entrega os dados do guindaste ao operador: leitura em tempo real, alarmes e indicação visual de estado.",
      "Percepção do guindaste físico em ROS 2: detecção de objetos com YOLO, reconstrução de nuvem de pontos com Open3D, controle PTZ/ONVIF de câmera de inspeção (Intelbras VIP 7230 AE).",
      "Projetou a arquitetura de rede entre os módulos embarcados para operação offshore, com enlace intermitente e latência não garantida — dois segmentos de rede (IPG 10.58.66.0/26 e RAI 172.18.58.0/24).",
      "Hardware: dois NVIDIA Jetson AGX Orin (icranevs1/icranevs2), câmeras estéreo Carnegie Robotics MultiSense S30, LiDAR Livox HAP, câmera Dahua.",
      "Decisões técnicas centrais: Fast DDS com descoberta unicast explícita de peers, ROS_DOMAIN_ID=0, web_video_server atrás de nginx/TLS na porta 8443, servidor NTP central (SLIM).",
      "Resolveu problemas de rede não triviais: rotas duplicadas 172.18.0.0/16 com MTU incompatível, conflitos de bridge do Docker, configuração de NTP via chrony, reset de relógio do Jetson após queda de energia (corrigido com serviço systemd oneshot).",
      "Clonagem dos Jetson AGX Orin via l4t_backup_restore.sh, com diferenciação de hostname/chaves SSH/ROS_DOMAIN_ID por unidade.",
      "Produziu documentação formal de IP/firewall (várias versões) entregue a um time externo de TI/automação, diagrama de arquitetura de rede, e ferramentas de exportação para DOCX/PDF via Pandoc.",
      "Integração com CLP (Siemens, protocolo via python-snap7) do próprio guindaste, lendo variáveis de operação real (ângulo de lança, carga do guincho, raio de operação, posição de cabo).",
      "Otimização de streaming RTSP/MJPEG sobre LTE para monitoramento remoto.",
      "Coautor do artigo \"Experimental Evaluation of Stereo Vision Reconstruction Error in Crane Digital Twins\", aceito no IECON 2026.",
    ],
    angle:
      "Case técnico mais denso do portfólio: rede offshore, percepção 3D e integração com CLP industrial em um único sistema.",
  },
  {
    slug: "robot-gardener",
    title: "Robot Gardener",
    org: "TEC/FURG — Centro de Robótica e Ciência de Dados, com STIHL",
    period: "jan 2025 — dez 2025 (concluído, remoto)",
    oneLiner:
      "Plataforma móvel autônoma que identifica e elimina plantas invasoras em gramados.",
    stack: ["Visão computacional", "Segmentação 2D", "Python"],
    featured: false,
    summary:
      "Projeto de P&D com a STIHL para uma plataforma móvel autônoma que identifica e elimina plantas invasoras em gramados.",
    highlights: [
      "Membro do time de Algoritmos de Visão Computacional e Datasets.",
      "Treinou modelos de segmentação de imagem 2D sobre um dataset proprietário para separar plantas invasoras da grama.",
      "Ajudou a construir fisicamente a plataforma móvel autônoma, que elimina as plantas por eletrocussão, a partir da posição 3D obtida ao projetar as detecções de volta ao mundo real.",
      "Apresentava resultados quinzenalmente diretamente a engenheiros sêniores da STIHL International.",
    ],
    angle:
      "Bom projeto para mostrar visão computacional ponta a ponta — do modelo 2D até o efeito físico no mundo real — e também hardware, não só software.",
  },
  {
    slug: "fbot-boris",
    title: "FBOT — BORIS",
    org: "Equipe de Robótica, FURG",
    period: "abr 2024 — atual",
    oneLiner:
      "Camada de inteligência (agentes, LLMs, prompt engineering) do BORIS, robô autônomo de serviço que compete na RoboCup.",
    stack: ["ROS 2", "Python", "smolagents", "LiteLLM", "Visão computacional"],
    featured: false,
    summary:
      "A FBOT é a equipe de robótica da FURG, que desenvolve o BORIS, robô autônomo de serviço que compete em competições internacionais (RoboCup).",
    highlights: [
      "Construiu a camada de inteligência do robô: agentes de código (usando smolagents), planejamento de tarefas e engenharia de prompt, incluindo um sistema de prompts sensível ao tipo de tarefa recebida (TaskPromptBuilder/GPSRPromptBuilder).",
      "Refatorou o pacote fbot_intelligence, migrando a integração de LLM de LangChain para LiteLLM (roteamento de modelo mais simples e desacoplado).",
      "Trabalhou na integração de detecção de objetos com Moondream (normalização de rótulos curtos) e avaliou Gemini como alternativa para grounding espacial/detecção.",
      "Atuou em visão computacional e nuvem de pontos, integração de rede entre módulos do robô, e computação embarcada.",
      "Melhorias no nó ROS 2 neck_controller.py: taxa de throttle, filtro de salto (jump filter), suavização EMA.",
      "Contribuiu com logística/coordenação para a RoboCup 2026 em Seul, Coreia do Sul (patrocínio, viagem, planejamento de tarefas GPSR); comprou motores DYNAMIXEL XM430-W350-T da ROBOTIS Coreia com urgência após falha de um braço robótico (WidowX-250S).",
      "Planejou a migração da gestão de projetos da equipe do Trello para o GitHub Projects, a partir da análise de uma exportação de 1.922 cartões.",
      "Está desenvolvendo (com handoff técnico documentado) uma proposta de artigo para o ICRA 2027 sobre execução concorrente de comandos GPSR com alocação ativa de atenção do robô (gaze allocation).",
      "Segundo autor do artigo BORISAGENT, destaque no RoboCup Symposium 2026.",
      "Resultado da equipe na RoboCup 2026 (Seul): 4º lugar na liga Industrial, 15º lugar na liga @Home.",
    ],
    angle:
      "Melhor vitrine de IA aplicada a robótica (agentes, LLMs, prompt engineering) + publicação com autoria.",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);

export interface ExperienceEntry {
  org: string;
  role: string;
  period: string;
  location?: string;
  detail: string[];
  projectSlug?: ProjectSlug;
}

export const experience: ExperienceEntry[] = [
  {
    org: "Augen Engenharia S.A. (hoje Biossolvit)",
    role: "Técnico de Desenvolvimento III",
    period: "jun 2021 — mar 2025 (quase 4 anos)",
    location: "Rio Grande, RS · Estágio, depois CLT",
    detail: [
      "Única experiência formal de trabalho até o momento. Começou como estagiário e assumiu, no último ano, a liderança técnica do setor de desenvolvimento de software de supervisão e controle — uma equipe pequena (ele e uma estagiária).",
      "Entregou 4 projetos de software de supervisão e controle industrial de ponta a ponta: do levantamento de requisito com o cliente até a entrega em campo.",
      "Integração de equipamentos via OPC, Modbus e HTTP, incluindo a escrita de pontes/gateways entre protocolos que não conversavam nativamente entre si.",
      "Modelagem de banco de dados relacional em SQL Server: esquema, relacionamentos, triggers, consultas de histórico consumidas pelas telas de operação.",
      "Desenvolvimento de telas de operação, mapas e subtelas em JavaScript e React, rodando sobre uma base legada em VBScript.",
      "Prioridade de design constante: leitura imediata de estado por quem está na sala de controle (interface para operação crítica, não para uso casual). Plataforma principal: Elipse E3 (SCADA).",
    ],
  },
  {
    org: "FBOT — Equipe de Robótica, FURG",
    role: "Desenvolvedor de software",
    period: "abr 2024 — atual",
    detail: [
      "Camada de inteligência do BORIS: agentes de código, planejamento de tarefas, prompt engineering, visão computacional e integração de rede embarcada.",
    ],
    projectSlug: "fbot-boris",
  },
  {
    org: "TEC/FURG — Centro de Robótica e Ciência de Dados",
    role: "Pesquisador de graduação — bolsista",
    period: "jan 2025 — atual",
    detail: [
      "Guarda-chuva institucional para dois projetos de P&D distintos, com Petrobras (iCrane) e STIHL (Robot Gardener).",
    ],
  },
  {
    org: "GeRelat — Residência em TIC, BRISA",
    role: "Desenvolvedor back-end — bolsista",
    period: "mar 2026 — set 2026",
    detail: [
      "Back-end em Python/Django com PostgreSQL para plataforma de geração semiautomática de relatórios e atas.",
    ],
    projectSlug: "gerelat",
  },
  {
    org: "CPU Didática — FURG",
    role: "Desenvolvedor web — bolsista",
    period: "dez 2025 — atual",
    detail: [
      "Front-end em TypeScript/Next.js para aplicação que anima o datapath de uma CPU, com sistema de design próprio.",
    ],
    projectSlug: "cpu-didatica",
  },
];

export interface Publication {
  title: string;
  venue: string;
  role: string;
  projectSlug?: ProjectSlug;
}

export const publications: Publication[] = [
  {
    title:
      "Experimental Evaluation of Stereo Vision Reconstruction Error in Crane Digital Twins",
    venue: "IECON 2026 (aceito)",
    role: "Coautor",
    projectSlug: "icrane",
  },
  {
    title: "BORISAGENT",
    venue: "RoboCup Symposium 2026 (destaque)",
    role: "Segundo autor",
    projectSlug: "fbot-boris",
  },
];

export const skills = [
  {
    category: "Back-end",
    items: ["Python", "Node.js", "Django", "APIs REST", "OPC", "Modbus", "HTTP"],
  },
  {
    category: "Dados",
    items: [
      "SQL Server",
      "PostgreSQL",
      "Modelagem relacional",
      "Triggers",
      "Consultas de histórico",
    ],
  },
  {
    category: "Front-end",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "HTML/CSS", "Figma"],
  },
  {
    category: "Infraestrutura e outros",
    items: [
      "Git",
      "Docker",
      "Linux",
      "Arquitetura de rede",
      "Sistemas embarcados",
      "OpenCV",
      "YOLO",
      "ROS 2",
      "VBScript",
    ],
  },
];

export const education = [
  {
    school: "FURG — Campus Carreiros",
    degree: "Engenharia de Computação",
    period: "6º semestre, em curso",
  },
  {
    school: "IFRS — Campus Rio Grande",
    degree: "Técnico em Automação Industrial",
    period: "fev 2018 — dez 2022",
  },
];

export const languages = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Fluente" },
];
