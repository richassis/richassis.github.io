<!--
ARQUIVO DE DADOS PARA GERAÇÃO DE PORTFÓLIO
Não é o texto final do site. É a matéria-prima: contém mais detalhe do que
cabe num currículo de uma página, para que um agente/gerador de portfólio
escolha o que expor em cada seção (home, projetos, sobre, etc.) e possa
criar páginas individuais de projeto com profundidade técnica real.
Tudo aqui é factual/verificado por Richard, exceto onde marcado [A DEFINIR].
-->

# Richard de Assis — dados para portfólio

## Contato e links

- E-mail: richardjcassis@gmail.com
- Telefone: 53999008397
- LinkedIn: https://linkedin.com/in/richard-de-assis-3a8135217/ (exibir como `linkedin.com/in/richard-de-assis`)
- GitHub: https://github.com/richassis
- Localização: Rio Grande, RS — Brasil
- Idiomas: Português (nativo) · Inglês [A DEFINIR — nível]

## Identidade profissional

- Desenvolvedor e técnico em automação industrial, atualmente no 6º semestre de Engenharia de Computação (FURG, Campus Carreiros).
- Combina três frentes que normalmente aparecem separadas: desenvolvimento web full-stack (back-end e front-end), automação industrial/redes de protocolo, e robótica aplicada (visão computacional, ROS 2) em projetos de P&D.
- Único vínculo formal (CLT) até aqui: quase 4 anos na Augen Engenharia (hoje Biossolvit), começando como estagiário.

### Texto de perfil (pronto para "Sobre" / hero da home)

> Desenvolvedor e técnico em automação industrial, atualmente no 6º semestre de Engenharia de Computação. Passei quase quatro anos na indústria construindo sistemas de ponta a ponta — integração por protocolo, redes industriais, banco relacional modelado do zero e a interface que o operador usa —, e hoje levo essa mesma visão de sistema para o desenvolvimento web, entre back-end e front-end, e para projetos de robótica e automação em P&D.

---

## Experiência

### Augen Engenharia S.A. (hoje Biossolvit)
**Técnico de Desenvolvimento III** — Rio Grande, RS · Estágio, depois CLT
**jun 2021 — mar 2025** (quase 4 anos)

Única experiência formal de trabalho até o momento. Começou como estagiário e assumiu, no último ano, a liderança técnica do setor de desenvolvimento de software de supervisão e controle — uma equipe pequena (ele e uma estagiária).

O que fez, em detalhe:
- Entregou 4 projetos de software de supervisão e controle industrial de ponta a ponta: do levantamento de requisito com o cliente até a entrega em campo.
- Integração de equipamentos via **OPC**, **Modbus** e **HTTP**, incluindo a escrita de pontes/gateways entre protocolos que não conversavam nativamente entre si.
- Modelagem de banco de dados relacional em **SQL Server**: esquema, relacionamentos, *triggers*, consultas de histórico consumidas pelas telas de operação. É a base da experiência dele em SQL até hoje.
- Desenvolvimento de telas de operação, mapas e subtelas em **JavaScript e React**, rodando sobre uma base legada em **VBScript** — teve que integrar tecnologia nova em cima de sistema antigo.
- Prioridade de design constante: leitura imediata de estado por quem está na sala de controle (interface para operação crítica, não para uso casual).
- Plataforma principal: **Elipse E3** (SCADA).
- Ferramentas/linguagens usadas nesse período: SQL Server, VBScript, JavaScript, React, OPC, Modbus, HTTP, Elipse E3.

Ângulo para portfólio: é a experiência que mostra ownership real (liderança técnica, projeto do requisito à entrega em campo) e uma base de dados/SQL muito mais sólida que a média de quem só fez projetos acadêmicos.

---

### FBOT — Equipe de Robótica, FURG
**Desenvolvedor de software**
**abr 2024 — atual**

A FBOT é a equipe de robótica da FURG, que desenvolve o **BORIS**, robô autônomo de serviço que compete em competições internacionais (RoboCup).

O que fez, em detalhe:
- Construiu a camada de inteligência do robô: agentes de código (usando `smolagents`), planejamento de tarefas e engenharia de prompt, incluindo um sistema de prompts sensível ao tipo de tarefa recebida (`TaskPromptBuilder`/`GPSRPromptBuilder`).
- Refatorou o pacote `fbot_intelligence`, migrando a integração de LLM de LangChain para LiteLLM (roteamento de modelo mais simples e desacoplado).
- Trabalhou na integração de detecção de objetos com Moondream (normalização de rótulos curtos) e avaliou Gemini como alternativa para grounding espacial/detecção.
- Atuou em visão computacional e nuvem de pontos, integração de rede entre módulos do robô, e computação embarcada.
- Melhorias no nó ROS 2 `neck_controller.py`: taxa de throttle, filtro de salto (jump filter), suavização EMA.
- Contribuiu com logística/coordenação para a RoboCup 2026 em Seul, Coreia do Sul (patrocínio, viagem, planejamento de tarefas GPSR); comprou motores DYNAMIXEL XM430-W350-T da ROBOTIS Coreia com urgência após falha de um braço robótico (WidowX-250S).
- Planejou a migração da gestão de projetos da equipe do Trello para o GitHub Projects, a partir da análise de uma exportação de 1.922 cartões.
- Está desenvolvendo (com handoff técnico documentado) uma proposta de artigo para o **ICRA 2027** sobre execução concorrente de comandos GPSR com alocação ativa de atenção do robô (gaze allocation).
- **Segundo autor** do artigo **BORISAGENT**, destaque no *RoboCup Symposium 2026*.
- Resultado da equipe na **RoboCup 2026** (Seul): 4º lugar na liga Industrial, 15º lugar na liga @Home.

Ângulo para portfólio: melhor vitrine de IA aplicada a robótica (agentes, LLMs, prompt engineering) + publicação com autoria.

---

### TEC/FURG — Centro de Robótica e Ciência de Dados
**Pesquisador de graduação — bolsista**
**jan 2025 — atual**

Guarda-chuva institucional para dois projetos de P&D distintos, com Petrobras e STIHL.

#### Projeto iCrane (com Petrobras)
Sistema de gêmeo digital para um guindaste de unidade **FPSO** (Floating Production Storage and Offloading) da Petrobras, para apoiar operadores em ambiente offshore.

Detalhe técnico (rico, bom para página de projeto dedicada):
- Membro do time que constrói, no **Gazebo**, o gêmeo digital da unidade, consolidando modelos entregues por múltiplas subequipes em um único ambiente de simulação de alta fidelidade.
- Desenvolve a interface que entrega os dados do guindaste ao operador: leitura em tempo real, alarmes e indicação visual de estado.
- Percepção do guindaste físico em **ROS 2**: detecção de objetos com **YOLO**, reconstrução de nuvem de pontos com **Open3D**, controle **PTZ/ONVIF** de câmera de inspeção (câmera Intelbras VIP 7230 AE).
- Projetou a arquitetura de rede entre os módulos embarcados para operação **offshore**, com enlace intermitente e latência não garantida — dois segmentos de rede (IPG 10.58.66.0/26 e RAI 172.18.58.0/24).
- Hardware: dois NVIDIA Jetson AGX Orin (icranevs1/icranevs2), câmeras estéreo Carnegie Robotics MultiSense S30, LiDAR Livox HAP, câmera Dahua.
- Decisões técnicas centrais: Fast DDS com descoberta unicast explícita de peers, `ROS_DOMAIN_ID=0`, `web_video_server` atrás de nginx/TLS na porta 8443, servidor NTP central (SLIM).
- Resolveu problemas de rede não triviais: rotas duplicadas 172.18.0.0/16 com MTU incompatível, conflitos de bridge do Docker, configuração de NTP via chrony, reset de relógio do Jetson após queda de energia (corrigido com serviço `systemd` oneshot).
- Clonagem dos Jetson AGX Orin via `l4t_backup_restore.sh`, com diferenciação de hostname/chaves SSH/`ROS_DOMAIN_ID` por unidade.
- Produziu documentação formal de IP/firewall (várias versões) entregue a um time externo de TI/automação, diagrama de arquitetura de rede, e ferramentas de exportação para DOCX/PDF via Pandoc.
- Integração com CLP (Siemens, protocolo via `python-snap7`) do próprio guindaste, lendo variáveis de operação real (ângulo de lança, carga do guincho, raio de operação, posição de cabo).
- Otimização de streaming RTSP/MJPEG sobre LTE para monitoramento remoto.
- **Coautor** do artigo *"Experimental Evaluation of Stereo Vision Reconstruction Error in Crane Digital Twins"*, aceito no **IECON 2026**.

#### Robot Gardener (com STIHL)
**jan 2025 — dez 2025** (concluído, remoto)

Projeto de P&D com a **STIHL** para uma plataforma móvel autônoma que identifica e elimina plantas invasoras em gramados.

- Membro do time de Algoritmos de Visão Computacional e Datasets.
- Treinou modelos de **segmentação de imagem 2D** sobre um dataset proprietário para separar plantas invasoras da grama.
- Ajudou a construir fisicamente a plataforma móvel autônoma, que elimina as plantas por **eletrocussão**, a partir da posição 3D obtida ao projetar as detecções de volta ao mundo real.
- Apresentava resultados quinzenalmente diretamente a engenheiros sêniores da **STIHL International**.

Ângulo para portfólio: bom projeto para mostrar visão computacional ponta a ponta — do modelo 2D até o efeito físico no mundo real — e também "hardware" (construção da plataforma), não só software.

---

### GeRelat — Residência em TIC, BRISA
**Desenvolvedor back-end — bolsista**
**mar 2026 — set 2026**
Link ao vivo: https://gerelat.tech

Plataforma web de geração semiautomática de relatórios e atas a partir de templates, criada para resolver documentos repetitivos de eventos e reuniões — o próprio cliente do projeto de residência foi a BRISA.

- Atuou majoritariamente no **back-end**: **Python** e **Django**, com **PostgreSQL**.
- Modelagem dos dados, motor que preenche os templates e monta o documento final.
- Avaliou arquiteturas concorrentes para o editor de texto rico (OnlyOffice vs. ProseMirror) antes de decidir pela abordagem adotada.

Ângulo para portfólio: melhor vitrine de back-end "de produto" (Django + Postgres + lógica de negócio real), com link ao vivo para demonstrar.

---

### CPU Didática — FURG
**Desenvolvedor web — bolsista**
**dez 2025 — atual**
Link ao vivo: https://cpu-didatica.vercel.app/

Aplicação web que anima o *datapath* de uma CPU passo a passo, para ensino de arquitetura e organização de computadores.

- Front-end em **TypeScript, Next.js e CSS**; estado gerenciado com **Zustand**.
- Sistema de *snapshots* de execução que permite percorrer o ciclo de instrução nos dois sentidos (avançar e voltar no tempo).
- Refez a interface do zero, incluindo um sistema de design próprio documentado em `DESIGN.md` — tokens de CSS e especificação de componentes versionados junto do código — para fugir deliberadamente da estética genérica de interface gerada por IA.
- Refatorou o sistema de modos da aplicação, de três estados sobrepostos para dois modos limpos (Programa/Edição).

Ângulo para portfólio: melhor vitrine de front-end e de senso de design/UX próprio (justifica ter uma seção de "processo de design", com o DESIGN.md como artefato).

---

## Publicações

- **"Experimental Evaluation of Stereo Vision Reconstruction Error in Crane Digital Twins"** — aceito no **IECON 2026**. (Projeto iCrane.)
- **BORISAGENT** — destaque no **RoboCup Symposium 2026**. Richard é **segundo autor**. (Projeto FBOT/BORIS.)

## Competências técnicas

**Back-end:** Python, Node.js, Django, APIs REST, integração de sistemas por OPC, Modbus e HTTP

**Dados:** SQL Server, PostgreSQL, modelagem relacional, *triggers*, consultas de histórico

**Front-end:** JavaScript, TypeScript, React, Next.js, HTML/CSS, Figma

**Infraestrutura e outros:** Git, Docker, Linux, arquitetura de rede, sistemas embarcados, visão computacional (OpenCV, YOLO), ROS 2, VBScript

## Formação

- **Engenharia de Computação** — FURG, Campus Carreiros. 6º semestre, em curso.
- **Técnico em Automação Industrial** — IFRS, Campus Rio Grande. fev 2018 — dez 2022.

## Notas para quem for montar o portfólio

- Os três projetos de P&D institucional (iCrane, Robot Gardener) e os dois de bolsa em desenvolvimento web (GeRelat, CPU Didática) têm nível de detalhe suficiente para virarem páginas de "case study" individuais, não só um card na lista de projetos.
- CPU Didática e GeRelat têm link ao vivo — priorizar esses dois para demonstração interativa na home.
- Há um eixo narrativo natural para a seção "Sobre": automação industrial (protocolos, redes, dados) → desenvolvimento web (back-end e front-end) → robótica/IA aplicada (visão computacional, agentes, ROS 2). Os três se conectam por "sistemas de ponta a ponta que entregam informação confiável para alguém tomar uma decisão" (operador de sala de controle, operador de guindaste offshore, usuário de uma plataforma web).
- Itens marcados **[A DEFINIR]** precisam de confirmação de Richard antes de publicar.
