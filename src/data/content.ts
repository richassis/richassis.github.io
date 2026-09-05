// Conteúdo estruturado extraído de portfolio-dados.md (fonte única da verdade).
// Não inventar experiências, datas ou tecnologias além do que está lá.
// Voz em primeira pessoa em todo o texto autoral.

export const profile = {
  name: "Richard de Assis",
  role: "Desenvolvedor · Automação Industrial · Robótica",
  location: "Rio Grande, RS — Brasil",
  photo: null as string | null, // ex.: "/images/profile.jpg"
  tagline:
    "Desenvolvedor e técnico em automação industrial, atualmente no 6º semestre de Engenharia de Computação.",
  bio: "Passei quase quatro anos na indústria construindo sistemas de ponta a ponta — integração por protocolo, redes industriais, banco relacional modelado do zero e a interface que o operador usa —, e hoje levo essa mesma visão de sistema para o desenvolvimento web, entre back-end e front-end, e para projetos de robótica e automação em P&D.",
  focus: ["Automação industrial", "Desenvolvimento web", "Robótica & IA aplicada"],
};

export const contact = {
  email: "richardjcassis@gmail.com",
  phone: "+55 53 99900-8397",
  linkedinUrl: "https://linkedin.com/in/richard-de-assis-3a8135217/",
  linkedinLabel: "linkedin.com/in/richard-de-assis",
  githubUrl: "https://github.com/richassis",
  githubLabel: "github.com/richassis",
};

export type EntrySlug =
  | "cpu-didatica"
  | "gerelat"
  | "fbot-boris"
  | "icrane"
  | "robot-gardener"
  | "augen-engenharia";

export type EntryStatus = "atual" | "concluido";

export interface Entry {
  slug: EntrySlug;
  title: string;
  org: string;
  role: string;
  period: string;
  status: EntryStatus;
  oneLiner: string;
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  image?: string; // ex.: "/images/projects/cpu-didatica.png"
  imageAlt?: string;
  highlights: string[];
}

export const entries: Entry[] = [
  {
    slug: "cpu-didatica",
    title: "CPU Didática",
    org: "FURG",
    role: "Desenvolvedor web — bolsista",
    period: "dez 2025 — atual",
    status: "atual",
    oneLiner:
      "Aplicação web que anima o datapath de uma CPU passo a passo, para ensino de arquitetura e organização de computadores.",
    stack: ["TypeScript", "Next.js", "Zustand", "CSS"],
    liveUrl: "https://cpu-didatica.vercel.app/",
    liveLabel: "cpu-didatica.vercel.app",
    imageAlt: "Screenshot da CPU Didática",
    highlights: [
      "Construí o front-end em TypeScript, Next.js e CSS; gerencio o estado com Zustand.",
      "Implementei um sistema de snapshots de execução que permite percorrer o ciclo de instrução nos dois sentidos — avançar e voltar no tempo.",
      "Refiz a interface do zero, incluindo um sistema de design próprio documentado em DESIGN.md — tokens de CSS e especificação de componentes versionados junto do código — para fugir deliberadamente da estética genérica de interface gerada por IA.",
      "Refatorei o sistema de modos da aplicação, de três estados sobrepostos para dois modos limpos (Programa/Edição).",
    ],
  },
  {
    slug: "gerelat",
    title: "GeRelat",
    org: "Residência em TIC, BRISA",
    role: "Desenvolvedor back-end — bolsista",
    period: "mar 2026 — set 2026",
    status: "atual",
    oneLiner:
      "Plataforma web de geração semiautomática de relatórios e atas a partir de templates, para documentos repetitivos de eventos e reuniões — cliente do projeto foi a própria BRISA.",
    stack: ["Python", "Django", "PostgreSQL"],
    liveUrl: "https://gerelat.tech",
    liveLabel: "gerelat.tech",
    imageAlt: "Screenshot do GeRelat",
    highlights: [
      "Atuei majoritariamente no back-end: Python e Django, com PostgreSQL.",
      "Modelei os dados e o motor que preenche os templates e monta o documento final.",
      "Avaliei arquiteturas concorrentes para o editor de texto rico (OnlyOffice vs. ProseMirror) antes de decidir pela abordagem adotada.",
    ],
  },
  {
    slug: "fbot-boris",
    title: "FBOT — BORIS",
    org: "Equipe de Robótica, FURG",
    role: "Desenvolvedor de software",
    period: "abr 2024 — atual",
    status: "atual",
    oneLiner:
      "Camada de inteligência (agentes, LLMs, prompt engineering) do BORIS, robô autônomo de serviço que compete na RoboCup.",
    stack: ["ROS 2", "Python", "smolagents", "LiteLLM", "Visão computacional"],
    imageAlt: "Robô BORIS da equipe FBOT",
    highlights: [
      "Construí a camada de inteligência do robô: agentes de código (usando smolagents), planejamento de tarefas e engenharia de prompt, incluindo um sistema de prompts sensível ao tipo de tarefa recebida (TaskPromptBuilder/GPSRPromptBuilder).",
      "Refatorei o pacote fbot_intelligence, migrando a integração de LLM de LangChain para LiteLLM — roteamento de modelo mais simples e desacoplado.",
      "Trabalhei na integração de detecção de objetos com Moondream (normalização de rótulos curtos) e avaliei o Gemini como alternativa para grounding espacial/detecção.",
      "Atuei em visão computacional e nuvem de pontos, integração de rede entre módulos do robô e computação embarcada.",
      "Melhorei o nó ROS 2 neck_controller.py: taxa de throttle, filtro de salto (jump filter), suavização EMA.",
      "Contribuí com logística e coordenação para a RoboCup 2026 em Seul, Coreia do Sul (patrocínio, viagem, planejamento de tarefas GPSR); comprei motores DYNAMIXEL XM430-W350-T da ROBOTIS Coreia com urgência depois da falha de um braço robótico (WidowX-250S).",
      "Planejei a migração da gestão de projetos da equipe do Trello para o GitHub Projects, a partir da análise de uma exportação de 1.922 cartões.",
      "Estou desenvolvendo, com handoff técnico documentado, uma proposta de artigo para o ICRA 2027 sobre execução concorrente de comandos GPSR com alocação ativa de atenção do robô (gaze allocation).",
      "Sou segundo autor do artigo BORISAGENT, destaque no RoboCup Symposium 2026.",
      "Resultado da equipe na RoboCup 2026 (Seul): 4º lugar na liga Industrial, 15º lugar na liga @Home.",
    ],
  },
  {
    slug: "icrane",
    title: "iCrane",
    org: "TEC/FURG — Centro de Robótica e Ciência de Dados, com Petrobras",
    role: "Pesquisador de graduação — bolsista",
    period: "jan 2025 — atual",
    status: "atual",
    oneLiner:
      "Gêmeo digital para um guindaste de unidade FPSO da Petrobras, para apoiar operadores em ambiente offshore.",
    stack: ["ROS 2", "Gazebo", "YOLO", "Open3D", "Python", "Docker"],
    imageAlt: "Diagrama do gêmeo digital do guindaste iCrane",
    highlights: [
      "Sou membro do time que constrói, no Gazebo, o gêmeo digital da unidade, consolidando modelos entregues por múltiplas subequipes em um único ambiente de simulação de alta fidelidade.",
      "Desenvolvo a interface que entrega os dados do guindaste ao operador: leitura em tempo real, alarmes e indicação visual de estado.",
      "Implemento a percepção do guindaste físico em ROS 2: detecção de objetos com YOLO, reconstrução de nuvem de pontos com Open3D e controle PTZ/ONVIF de câmera de inspeção (Intelbras VIP 7230 AE).",
      "Projetei a arquitetura de rede entre os módulos embarcados para operação offshore, com enlace intermitente e latência não garantida — dois segmentos de rede (IPG 10.58.66.0/26 e RAI 172.18.58.0/24).",
      "Hardware: dois NVIDIA Jetson AGX Orin (icranevs1/icranevs2), câmeras estéreo Carnegie Robotics MultiSense S30, LiDAR Livox HAP, câmera Dahua.",
      "Decisões técnicas centrais: Fast DDS com descoberta unicast explícita de peers, ROS_DOMAIN_ID=0, web_video_server atrás de nginx/TLS na porta 8443, servidor NTP central (SLIM).",
      "Resolvi problemas de rede não triviais: rotas duplicadas 172.18.0.0/16 com MTU incompatível, conflitos de bridge do Docker, configuração de NTP via chrony e reset de relógio do Jetson após queda de energia (corrigido com um serviço systemd oneshot).",
      "Cloniei os Jetson AGX Orin via l4t_backup_restore.sh, com diferenciação de hostname/chaves SSH/ROS_DOMAIN_ID por unidade.",
      "Produzi documentação formal de IP/firewall (várias versões) entregue a um time externo de TI/automação, um diagrama de arquitetura de rede e ferramentas de exportação para DOCX/PDF via Pandoc.",
      "Integrei com o CLP (Siemens, protocolo via python-snap7) do próprio guindaste, lendo variáveis de operação real (ângulo de lança, carga do guincho, raio de operação, posição de cabo).",
      "Otimizei o streaming RTSP/MJPEG sobre LTE para monitoramento remoto.",
      "Sou coautor do artigo \"Experimental Evaluation of Stereo Vision Reconstruction Error in Crane Digital Twins\", aceito no IECON 2026.",
    ],
  },
  {
    slug: "robot-gardener",
    title: "Robot Gardener",
    org: "TEC/FURG — Centro de Robótica e Ciência de Dados, com STIHL",
    role: "Visão computacional e datasets",
    period: "jan 2025 — dez 2025",
    status: "concluido",
    oneLiner:
      "Plataforma móvel autônoma que identifica e elimina plantas invasoras em gramados.",
    stack: ["Visão computacional", "Segmentação 2D", "Python"],
    imageAlt: "Plataforma robótica do Robot Gardener",
    highlights: [
      "Fui membro do time de Algoritmos de Visão Computacional e Datasets.",
      "Treinei modelos de segmentação de imagem 2D sobre um dataset proprietário para separar plantas invasoras da grama.",
      "Ajudei a construir fisicamente a plataforma móvel autônoma, que elimina as plantas por eletrocussão, a partir da posição 3D obtida ao projetar as detecções de volta ao mundo real.",
      "Apresentava resultados quinzenalmente direto a engenheiros sêniores da STIHL International.",
    ],
  },
  {
    slug: "augen-engenharia",
    title: "Augen Engenharia S.A. (hoje Biossolvit)",
    org: "Rio Grande, RS",
    role: "Técnico de Desenvolvimento III",
    period: "jun 2021 — mar 2025",
    status: "concluido",
    oneLiner:
      "Software de supervisão e controle industrial: da integração por protocolo ao banco de dados e à interface do operador.",
    stack: ["SQL Server", "VBScript", "JavaScript", "React", "OPC", "Modbus", "Elipse E3"],
    imageAlt: "Tela de supervisão e controle desenvolvida na Augen Engenharia",
    highlights: [
      "Foi minha única experiência formal de trabalho até aqui. Comecei como estagiário e assumi, no último ano, a liderança técnica do setor de desenvolvimento de software de supervisão e controle — uma equipe pequena (eu e uma estagiária).",
      "Entreguei 4 projetos de software de supervisão e controle industrial de ponta a ponta: do levantamento de requisito com o cliente até a entrega em campo.",
      "Integrei equipamentos via OPC, Modbus e HTTP, incluindo a escrita de pontes/gateways entre protocolos que não conversavam nativamente entre si.",
      "Modelei um banco de dados relacional em SQL Server: esquema, relacionamentos, triggers, consultas de histórico consumidas pelas telas de operação.",
      "Desenvolvi telas de operação, mapas e subtelas em JavaScript e React, rodando sobre uma base legada em VBScript.",
      "Mantive como prioridade constante a leitura imediata de estado por quem está na sala de controle — interface para operação crítica, não para uso casual. Plataforma principal: Elipse E3 (SCADA).",
    ],
  },
];

export const currentEntries = entries.filter((e) => e.status === "atual");
export const pastEntries = entries.filter((e) => e.status === "concluido");

export interface Publication {
  title: string;
  venue: string;
  role: string;
  entrySlug?: EntrySlug;
}

export const publications: Publication[] = [
  {
    title:
      "Experimental Evaluation of Stereo Vision Reconstruction Error in Crane Digital Twins",
    venue: "IECON 2026 (aceito)",
    role: "Coautor",
    entrySlug: "icrane",
  },
  {
    title: "BORISAGENT",
    venue: "RoboCup Symposium 2026 (destaque)",
    role: "Segundo autor",
    entrySlug: "fbot-boris",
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
