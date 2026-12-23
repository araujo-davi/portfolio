// Content taken from the current portfolio (index.html), unchanged.
const DOMAINS={
 "comb": {
  "c": "#ae91ff",
  "g": "combustion",
  "k": "Combustion control",
  "t": "Combustion & ignition control",
  "x": "Coordinates combustion phasing, ignition energy and efficiency while respecting stability, torque and protection limits.",
  "b": [
   [
    "Base spark & MBT",
    "Efficiency-oriented phasing"
   ],
   [
    "Spark corrections",
    "Operating-condition compensation"
   ],
   [
    "Ignition energy",
    "Dwell and actuation"
   ],
   [
    "Combustion limits",
    "Stability and protection"
   ]
  ],
  "f": [
   [
    "Operating state",
    "Speed, load and mixture"
   ],
   [
    "Base reference",
    "Desired combustion phasing"
   ],
   [
    "Corrections & limits",
    "Knock, thermal and torque"
   ],
   [
    "Ignition actuation",
    "Final angle and energy"
   ]
  ],
  "deep": "Turbulent jet ignition chamber",
  "dt": "A pre-chamber initiates combustion and sends multiple high-energy jets into the main chamber, creating distributed ignition sites and accelerating flame development.",
  "p": [
   [
    "Pre-chamber event",
    "Compact ignition event above the main chamber"
   ],
   [
    "Jet penetration",
    "Reactive jets emerge through the orifices"
   ],
   [
    "Distributed ignition",
    "Several regions ignite nearly simultaneously"
   ],
   [
    "Control relevance",
    "Spark, injection and charge must be coordinated"
   ]
  ],
  "m": [
   "Pre-chamber ignition",
   "Reactive jet formation",
   "Main-charge combustion"
  ]
 },
 "fuel": {
  "c": "#75cfff",
  "g": "combustion",
  "k": "Fuel and mixture control",
  "t": "Fueling & air-fuel ratio control",
  "x": "Calculates cylinder fuel demand and coordinates injection events, feedback corrections and mixture transitions.",
  "b": [
   [
    "Fuel mass target",
    "Cylinder-level demand"
   ],
   [
    "PFI / DI / PDI",
    "Split and scheduling"
   ],
   [
    "Closed-loop lambda",
    "Oxygen feedback"
   ],
   [
    "Fuel dynamics",
    "Wall-film effects"
   ]
  ],
  "f": [
   [
    "Air mass + lambda target",
    "Desired mixture"
   ],
   [
    "Cylinder fuel mass",
    "Base request"
   ],
   [
    "Feedback + compensation",
    "Adaptation and transients"
   ],
   [
    "Injection scheduling",
    "Pressure, split and timing"
   ]
  ],
  "deep": "Fuel delivery across the combustion cycle",
  "dt": "Fuel control combines requested mixture, cylinder-air estimate and injection-system capability to place the required fuel mass at the right time.",
  "p": [
   [
    "Mixture intent",
    "Performance, emissions and protection needs"
   ],
   [
    "Fuel dynamics",
    "Transport and evaporation effects"
   ],
   [
    "Injection strategy",
    "PFI, DI and multiple pulses"
   ],
   [
    "Feedback correction",
    "Oxygen sensing and adaptation"
   ]
  ],
  "m": [
   "Fuel-mass target",
   "Injection scheduling",
   "Mixture feedback"
  ]
 },
 "knock": {
  "c": "#ff8a73",
  "g": "combustion cross",
  "k": "Abnormal combustion",
  "t": "Knock & pre-ignition protection",
  "x": "Separates combustion vibration from operating background noise and coordinates progressive corrective action.",
  "b": [
   [
    "Signal conditioning",
    "Windowing and filtering"
   ],
   [
    "Background learning",
    "Operating-point noise"
   ],
   [
    "Event classification",
    "Intensity and persistence"
   ],
   [
    "Mitigation",
    "Retard, enrichment or derate"
   ]
  ],
  "f": [
   [
    "Sensor signal",
    "Cylinder vibration"
   ],
   [
    "Noise estimation",
    "Learned background"
   ],
   [
    "Adaptive detection",
    "Event severity"
   ],
   [
    "Corrective action",
    "Spark, fuel or torque"
   ]
  ],
  "deep": "Combustion signal versus background vibration",
  "dt": "Knock monitoring observes cylinder-related vibration in a defined window, learns expected background and reacts when energy departs from that reference.",
  "p": [
   [
    "Measurement window",
    "Synchronized with combustion"
   ],
   [
    "Noise reference",
    "Changes with speed and load"
   ],
   [
    "Event strength",
    "Filtered abnormal-combustion energy"
   ],
   [
    "Progressive action",
    "Grows with severity and persistence"
   ]
  ],
  "m": [
   "Vibration signal",
   "Adaptive comparison",
   "Cylinder correction"
  ]
 },
 "torque": {
  "c": "#61e2c1",
  "g": "combustion cross",
  "k": "Engine output estimation",
  "t": "Engine torque & combustion estimation",
  "x": "Links charge, combustion efficiency and pumping behavior to engine capability and deliverable torque.",
  "b": [
   [
    "IMEP estimation",
    "Indicated combustion work"
   ],
   [
    "PMEP estimation",
    "Pumping contribution"
   ],
   [
    "NMEP capability",
    "Net work on the piston"
   ],
   [
    "Constraint arbitration",
    "System limits"
   ]
  ],
  "f": [
   [
    "Combustion inputs",
    "Air, spark and lambda"
   ],
   [
    "IMEP + PMEP",
    "Work and pumping"
   ],
   [
    "NMEP capability",
    "Available output"
   ],
   [
    "Torque constraints",
    "Delivered capability"
   ]
  ],
  "deep": "Connecting combustion work to engine output",
  "dt": "Mean-effective-pressure estimators bridge cylinder work and torque capability while pumping and system constraints determine available output.",
  "p": [
   [
    "IMEP",
    "Indicated combustion work"
   ],
   [
    "PMEP",
    "Gas-exchange pumping contribution"
   ],
   [
    "NMEP",
    "Net cylinder work"
   ],
   [
    "Capability limits",
    "Thermal and stability boundaries"
   ]
  ],
  "m": [
   "Combustion state",
   "Work estimation",
   "Torque capability"
  ]
 },
 "after": {
  "c": "#ffad61",
  "g": "after",
  "k": "Emissions and temperature",
  "t": "Aftertreatment & thermal management",
  "x": "Coordinates exhaust energy, catalyst state, particulate-filter behavior and component protection.",
  "b": [
   [
    "Catalyst light-off",
    "Conversion readiness"
   ],
   [
    "Thermal coordination",
    "Airflow, spark and mixture"
   ],
   [
    "GPF management",
    "Soot load and regeneration"
   ],
   [
    "Protection",
    "Temperature and pressure limits"
   ]
  ],
  "f": [
   [
    "Thermal objective",
    "Light-off or protection"
   ],
   [
    "Combustion request",
    "Spark, mixture and airflow"
   ],
   [
    "Exhaust state",
    "Heat and composition"
   ],
   [
    "Catalyst / GPF",
    "Conversion and regeneration"
   ]
  ],
  "deep": "Oxygen storage, conversion and particulate control",
  "dt": "Aftertreatment control manages exhaust composition and temperature so the catalyst can store and release oxygen, convert species and support GPF regeneration.",
  "p": [
   [
    "Oxygen storage",
    "State changes with rich and lean excursions"
   ],
   [
    "Conversion window",
    "Mixture and temperature influence efficiency"
   ],
   [
    "Thermal state",
    "Light-off and protection"
   ],
   [
    "GPF coordination",
    "Soot, pressure and regeneration"
   ]
  ],
  "m": [
   "Exhaust composition",
   "Catalyst + GPF state",
   "Conversion / regeneration"
  ]
 },
 "adapt": {
  "c": "#e88de5",
  "g": "cross",
  "k": "Transient and learning",
  "t": "Transient & adaptive control",
  "x": "Improves robustness during changing conditions and hardware variation through dynamic and learned corrections.",
  "b": [
   [
    "Wall-film compensation",
    "Transient fuel transport"
   ],
   [
    "Cylinder balancing",
    "Cylinder correction"
   ],
   [
    "Long-term adaptation",
    "Persistent error learning"
   ],
   [
    "Operating transitions",
    "Start and mode changes"
   ]
  ],
  "f": [
   [
    "Model prediction",
    "Expected behavior"
   ],
   [
    "Measured response",
    "Sensor feedback"
   ],
   [
    "Filtering & learning",
    "Persistent correction"
   ],
   [
    "Updated correction",
    "Improved accuracy"
   ]
  ],
  "deep": "Learning the difference between model and system",
  "dt": "Adaptive control compares predicted behavior with measured response, filters persistent error and updates future commands.",
  "p": [
   [
    "Physical prediction",
    "Expected system behavior"
   ],
   [
    "Measured response",
    "Actual sensor feedback"
   ],
   [
    "Stable learning",
    "Separates bias from noise"
   ],
   [
    "Updated command",
    "Improves future accuracy"
   ]
  ],
  "m": [
   "Model expectation",
   "Filtered error",
   "Adaptive correction"
  ]
 }
};
const STAGES=[
 [
  "01",
  "Concept & requirements",
  "Feature intent and functional definition",
  "Translate feature concepts into operating scenarios, interfaces and measurable behavior.",
  [
   "Alignment",
   "Feasibility",
   "Control concept"
  ]
 ],
 [
  "02",
  "System design",
  "Controls requirements and decomposition",
  "Turn system objectives into traceable, implementation-ready control behavior.",
  [
   "Requirements",
   "Decomposition",
   "Traceability"
  ]
 ],
 [
  "03",
  "Model-based development",
  "Control algorithm implementation",
  "Develop production logic, state machines, physical models and calibration interfaces.",
  [
   "Simulink",
   "Stateflow",
   "Physics-based controls"
  ]
 ],
 [
  "04",
  "Software verification",
  "Model and software testing",
  "Verify boundary conditions and requirement-based behavior before integration.",
  [
   "MIL",
   "SIL",
   "PIL",
   "Unit verification"
  ]
 ],
 [
  "05",
  "Integration",
  "ECU software integration",
  "Support generated code, AUTOSAR interfaces and embedded dependencies.",
  [
   "AUTOSAR",
   "Embedded C",
   "Integration"
  ]
 ],
 [
  "06",
  "Calibration development",
  "Initial calibration and tuning support",
  "Define parameter intent, initial values and guidance for initial calibration.",
  [
   "Initial calibration",
   "Parameter strategy",
   "Data analysis"
  ]
 ],
 [
  "07",
  "System validation",
  "HIL, bench and vehicle validation",
  "Analyze behavior, reproduce issues and close the loop into design.",
  [
   "HIL",
   "Bench testing",
   "Root cause"
  ]
 ]
];
const STAGE_TOOLS=[
 {
  "tools": [
   [
    "DOORS Next",
    "Requirements"
   ],
   [
    "IBM ELM",
    "Lifecycle"
   ]
  ],
  "methods": [
   "ASPICE"
  ]
 },
 {
  "tools": [
   [
    "SystemDesk",
    "AUTOSAR architecture"
   ],
   [
    "CANdelaStudio",
    "Diagnostics"
   ]
  ],
  "methods": [
   "AUTOSAR"
  ]
 },
 {
  "tools": [
   [
    "MATLAB",
    "Numerical engineering"
   ],
   [
    "Simulink",
    "Model-based design"
   ],
   [
    "Stateflow",
    "State logic"
   ]
  ],
  "methods": [
   "C/C++",
   "Python"
  ]
 },
 {
  "tools": [
   [
    "BTC EmbeddedPlatform",
    "Test & verification"
   ]
  ],
  "methods": []
 },
 {
  "tools": [
   [
    "TeamCity",
    "CI pipelines"
   ],
   [
    "Lauterbach TRACE32",
    "Debug & trace"
   ]
  ],
  "methods": [
   "Python"
  ]
 },
 {
  "tools": [
   [
    "ETAS INCA",
    "Calibration"
   ],
   [
    "ETAS MDA",
    "Measurement analysis"
   ],
   [
    "MATLAB",
    "Data analysis"
   ]
  ],
  "methods": []
 },
 {
  "tools": [
   [
    "ControlDesk",
    "Experimentation"
   ],
   [
    "PROVEtech",
    "Test automation"
   ]
  ],
  "methods": [
   "Python"
  ]
 }
];
const TOOL_LOGOS={
 "DOORS Next": "img/doors_nobackground.png",
 "IBM ELM": "img/IBM_nobackground.png",
 "CANdelaStudio": "img/vector_nobackground.jpg",
 "SystemDesk": "img/dspace_nobackground.png",
 "ControlDesk": "img/dspace_nobackground.png",
 "MATLAB": "img/matlab_nobackground.png",
 "Simulink": "img/simulink_nobackground.png",
 "Stateflow": "img/stateflow_nobackground.png",
 "BTC EmbeddedPlatform": "img/btc_nobackground.png",
 "TeamCity": "img/teamcity_nobackground.png",
 "Lauterbach TRACE32": "img/lauterbach_nobackground.png",
 "ETAS INCA": "img/etas-logo.png",
 "ETAS MDA": "img/etas-logo.png",
 "PROVEtech": "img/provetech_nobackground.jpg"
};
const PT={"JAN 2023 – SEP 2024":"JAN 2023 – SET 2024",
"Catalyst / GPF":"Catalisador / GPF",
"Combustion Controls":"Controles de combustão",
"Technical Leadership":"Liderança técnica",
"LinkedIn profile ↗":"Perfil no LinkedIn ↗",
"SEP 2022 – JAN 2023":"SET 2022 – JAN 2023",
"SEP 2024 – PRESENT":"SET 2024 – ATUAL",
"· WORKING ON STELLANTIS PROGRAMS":"· EM PROJETOS DA STELLANTIS",
"Controls Engineer":"Engenheiro de Controles",
"Controls Engineer + Scrum Master":"Engenheiro de Controles + Scrum Master",
"Controls Engineer + Product Owner":"Engenheiro de Controles + Product Owner",
"My career has evolved from developing individual control functions to owning how complete control systems are defined, implemented, integrated and delivered.":"Minha carreira evoluiu do desenvolvimento de funções de controle individuais para a responsabilidade sobre como sistemas de controle completos são definidos, implementados, integrados e entregues.",
"Instituto Mauá de Tecnologia":"Instituto Mauá de Tecnologia",
"2025 – 2026 · Completed":"2025 – 2026 · Concluído",
"Federal University of Sergipe":"Universidade Federal de Sergipe",
"Davi Araújo · Automotive Controls Engineering Portfolio":"Davi Araújo · Portfólio de Engenharia de Controles Automotivos",
"xHEV propulsion systems · Electric machines · HV batteries · Automotive power electronics · Charging infrastructure · HV safety":"Sistemas de propulsão xHEV · Máquinas elétricas · Baterias HV · Eletrônica de potência automotiva · Infraestrutura de recarga · Segurança em HV",
"Vehicle dynamics · Brakes · Suspension & steering · Vehicle architecture · NVH · Structural analysis · Vehicle safety":"Dinâmica veicular · Freios · Suspensão e direção · Arquitetura veicular · NVH · Análise estrutural · Segurança veicular",
"HEV/EV computational modeling · Vehicle dynamics simulation · Dynamometer testing · Laboratory activities · Testing & homologation":"Modelagem computacional de HEV/EV · Simulação de dinâmica veicular · Ensaios em dinamômetro · Atividades de laboratório · Ensaios e homologação",
"On-board networks · ADAS & connectivity · Quality & reliability · Innovation project management · Design and architecture":"Redes embarcadas · ADAS e conectividade · Qualidade e confiabilidade · Gestão de projetos de inovação · Design e arquitetura",
"ICE / HV Battery":"ICE / Bateria HV",
"Power Electronics":"Eletrônica de potência",
"Base spark & MBT":"Avanço base & MBT",
"Efficiency-oriented phasing":"Fase orientada à eficiência",
"Spark corrections":"Correções de avanço",
"Operating-condition compensation":"Compensação por condição de operação",
"Ignition energy":"Energia de ignição",
"Dwell and actuation":"Dwell e atuação",
"Combustion limits":"Limites de combustão",
"Stability and protection":"Estabilidade e proteção",
"Operating state":"Estado de operação",
"Speed, load and mixture":"Rotação, carga e mistura",
"Base reference":"Referência base",
"Desired combustion phasing":"Fase de combustão desejada",
"Corrections & limits":"Correções e limites",
"Knock, thermal and torque":"Knock, térmico e torque",
"Ignition actuation":"Atuação da ignição",
"Final angle and energy":"Ângulo final e energia",
"pre-chamber → jets → distributed ignition":"pré-câmara → jatos → ignição distribuída",
"Turbulent jet ignition chamber":"Câmara de ignição por jato turbulento (TJI)",
"A pre-chamber initiates combustion and sends multiple high-energy jets into the main chamber, creating distributed ignition sites and accelerating flame development.":"Uma pré-câmara inicia a combustão e envia múltiplos jatos de alta energia para a câmara principal, criando pontos de ignição distribuídos e acelerando o desenvolvimento da chama.",
"Pre-chamber event":"Evento na pré-câmara",
"Compact ignition event above the main chamber":"Ignição compacta acima da câmara principal",
"Jet penetration":"Penetração dos jatos",
"Reactive jets emerge through the orifices":"Jatos reativos saem pelos orifícios",
"Distributed ignition":"Ignição distribuída",
"Several regions ignite nearly simultaneously":"Várias regiões entram em ignição quase ao mesmo tempo",
"Control relevance":"Relevância para o controle",
"Spark, injection and charge must be coordinated":"Ignição, injeção e carga precisam ser coordenadas",
"Pre-chamber ignition":"Ignição na pré-câmara",
"Reactive jet formation":"Formação dos jatos reativos",
"Main-charge combustion":"Combustão da carga principal",
"Fuel mass target":"Massa de combustível alvo",
"Cylinder-level demand":"Demanda por cilindro",
"Split and scheduling":"Divisão e sequenciamento",
"Closed-loop lambda":"Lambda em malha fechada",
"Oxygen feedback":"Realimentação de oxigênio",
"Fuel dynamics":"Dinâmica do combustível",
"Wall-film effects":"Efeitos de wall-film",
"Air mass + lambda target":"Massa de ar + lambda alvo",
"Desired mixture":"Mistura desejada",
"Cylinder fuel mass":"Massa de combustível por cilindro",
"Base request":"Requisição base",
"Feedback + compensation":"Realimentação + compensação",
"Adaptation and transients":"Adaptação e transientes",
"Injection scheduling":"Sequenciamento da injeção",
"Pressure, split and timing":"Pressão, divisão e timing",
"PFI air/fuel path":"Caminho ar/combustível PFI",
"DI pulses":"Pulsos DI",
"fuel target → injection strategy → lambda feedback":"alvo de combustível → estratégia de injeção → realimentação lambda",
"Fuel delivery across the combustion cycle":"Entrega de combustível ao longo do ciclo de combustão",
"Fuel control combines requested mixture, cylinder-air estimate and injection-system capability to place the required fuel mass at the right time.":"O controle de combustível combina a mistura requisitada, a estimativa de ar no cilindro e a capacidade do sistema de injeção para entregar a massa de combustível necessária no momento certo.",
"Mixture intent":"Objetivo da mistura",
"Performance, emissions and protection needs":"Necessidades de desempenho, emissões e proteção",
"Transport and evaporation effects":"Efeitos de transporte e evaporação",
"Injection strategy":"Estratégia de injeção",
"PFI, DI and multiple pulses":"PFI, DI e múltiplos pulsos",
"Feedback correction":"Correção por realimentação",
"Oxygen sensing and adaptation":"Sensoriamento de oxigênio e adaptação",
"Fuel-mass target":"Massa de combustível alvo",
"Mixture feedback":"Realimentação da mistura",
"Signal conditioning":"Condicionamento de sinal",
"Windowing and filtering":"Janelamento e filtragem",
"Background learning":"Aprendizado do ruído de fundo",
"Operating-point noise":"Ruído por ponto de operação",
"Event classification":"Classificação de eventos",
"Intensity and persistence":"Intensidade e persistência",
"Mitigation":"Mitigação",
"Retard, enrichment or derate":"Retardo, enriquecimento ou derate",
"Sensor signal":"Sinal do sensor",
"Cylinder vibration":"Vibração do cilindro",
"Noise estimation":"Estimativa de ruído",
"Learned background":"Ruído de fundo aprendido",
"Adaptive detection":"Detecção adaptativa",
"Event severity":"Severidade do evento",
"Corrective action":"Ação corretiva",
"Spark, fuel or torque":"Ignição, combustível ou torque",
"adaptive threshold":"limiar adaptativo",
"raw vibration → learned noise → filtered knock energy":"vibração bruta → ruído aprendido → energia de knock filtrada",
"Combustion signal versus background vibration":"Sinal de combustão versus vibração de fundo",
"Knock monitoring observes cylinder-related vibration in a defined window, learns expected background and reacts when energy departs from that reference.":"O monitoramento de knock observa a vibração de cada cilindro em uma janela definida, aprende o ruído de fundo esperado e reage quando a energia se afasta dessa referência.",
"Measurement window":"Janela de medição",
"Synchronized with combustion":"Sincronizada com a combustão",
"Noise reference":"Referência de ruído",
"Changes with speed and load":"Varia com rotação e carga",
"Event strength":"Intensidade do evento",
"Filtered abnormal-combustion energy":"Energia de combustão anormal filtrada",
"Progressive action":"Ação progressiva",
"Grows with severity and persistence":"Cresce com severidade e persistência",
"Vibration signal":"Sinal de vibração",
"Adaptive comparison":"Comparação adaptativa",
"Cylinder correction":"Correção por cilindro",
"IMEP estimation":"Estimativa de IMEP",
"Indicated combustion work":"Trabalho indicado da combustão",
"PMEP estimation":"Estimativa de PMEP",
"Pumping contribution":"Contribuição de bombeamento",
"NMEP capability":"Capacidade de NMEP",
"Net work on the piston":"Trabalho líquido no pistão",
"Constraint arbitration":"Arbitragem de restrições",
"System limits":"Limites do sistema",
"Combustion inputs":"Entradas da combustão",
"Air, spark and lambda":"Ar, ignição e lambda",
"Work and pumping":"Trabalho e bombeamento",
"Available output":"Saída disponível",
"Torque constraints":"Restrições de torque",
"Delivered capability":"Capacidade entregue",
"Air + Spark":"Ar + Ignição",
"indicated work":"trabalho indicado",
"pumping work":"trabalho de bombeamento",
"net capability":"capacidade líquida",
"combustion state → work estimation → torque capability":"estado da combustão → estimativa de trabalho → capacidade de torque",
"Connecting combustion work to engine output":"Conectando o trabalho da combustão à saída do motor",
"Mean-effective-pressure estimators bridge cylinder work and torque capability while pumping and system constraints determine available output.":"Estimadores de pressão média efetiva ligam o trabalho no cilindro à capacidade de torque, enquanto o bombeamento e as restrições do sistema definem a saída disponível.",
"Gas-exchange pumping contribution":"Contribuição de bombeamento na troca de gases",
"Net cylinder work":"Trabalho líquido no cilindro",
"Capability limits":"Limites de capacidade",
"Thermal and stability boundaries":"Limites térmicos e de estabilidade",
"Combustion state":"Estado da combustão",
"Work estimation":"Estimativa de trabalho",
"Torque capability":"Capacidade de torque",
"Catalyst light-off":"Light-off do catalisador",
"Conversion readiness":"Prontidão para conversão",
"Thermal coordination":"Coordenação térmica",
"Airflow, spark and mixture":"Fluxo de ar, ignição e mistura",
"GPF management":"Gerenciamento do GPF",
"Soot load and regeneration":"Carga de fuligem e regeneração",
"Protection":"Proteção",
"Temperature and pressure limits":"Limites de temperatura e pressão",
"Thermal objective":"Objetivo térmico",
"Light-off or protection":"Light-off ou proteção",
"Combustion request":"Requisição de combustão",
"Spark, mixture and airflow":"Ignição, mistura e fluxo de ar",
"Exhaust state":"Estado do escapamento",
"Heat and composition":"Calor e composição",
"Conversion and regeneration":"Conversão e regeneração",
"TWC · temperature + oxygen storage":"TWC · temperatura + O₂",
"GPF · soot + regeneration":"GPF · fuligem + regeneração",
"O₂ sensing → catalyst state → particulate-filter management":"sensor de O₂ → estado do catalisador → gestão do GPF",
"Oxygen storage, conversion and particulate control":"Armazenamento de oxigênio, conversão e controle de particulados",
"Aftertreatment control manages exhaust composition and temperature so the catalyst can store and release oxygen, convert species and support GPF regeneration.":"O controle de pós-tratamento gerencia a composição e a temperatura dos gases de escape para que o catalisador armazene e libere oxigênio, converta as espécies e viabilize a regeneração do GPF.",
"Oxygen storage":"Armazenamento de oxigênio",
"State changes with rich and lean excursions":"O estado muda com excursões ricas e pobres",
"Conversion window":"Janela de conversão",
"Mixture and temperature influence efficiency":"Mistura e temperatura influenciam a eficiência",
"Thermal state":"Estado térmico",
"Light-off and protection":"Light-off e proteção",
"GPF coordination":"Coordenação do GPF",
"Soot, pressure and regeneration":"Fuligem, pressão e regeneração",
"Exhaust composition":"Composição dos gases de escape",
"Catalyst + GPF state":"Estado do catalisador + GPF",
"Conversion / regeneration":"Conversão / regeneração",
"Wall-film compensation":"Compensação de wall-film",
"Transient fuel transport":"Transporte transiente de combustível",
"Cylinder balancing":"Balanceamento de cilindros",
"Long-term adaptation":"Adaptação de longo prazo",
"Persistent error learning":"Aprendizado de erro persistente",
"Operating transitions":"Transições de operação",
"Start and mode changes":"Partida e mudanças de modo",
"Model prediction":"Predição do modelo",
"Expected behavior":"Comportamento esperado",
"Measured response":"Resposta medida",
"Sensor feedback":"Realimentação do sensor",
"Filtering & learning":"Filtragem e aprendizado",
"Persistent correction":"Correção persistente",
"Updated correction":"Correção atualizada",
"Improved accuracy":"Maior precisão",
"measured response":"resposta medida",
"learned correction":"correção aprendida",
"prediction → measured error → filtered learning → updated target":"predição → erro medido → aprendizado filtrado → alvo atualizado",
"Learning the difference between model and system":"Aprendendo a diferença entre modelo e sistema",
"Adaptive control compares predicted behavior with measured response, filters persistent error and updates future commands.":"O controle adaptativo compara o comportamento previsto com a resposta medida, filtra o erro persistente e atualiza os comandos futuros.",
"Physical prediction":"Predição física",
"Expected system behavior":"Comportamento esperado do sistema",
"Actual sensor feedback":"Realimentação real do sensor",
"Stable learning":"Aprendizado estável",
"Separates bias from noise":"Separa o viés do ruído",
"Updated command":"Comando atualizado",
"Improves future accuracy":"Melhora a precisão futura",
"Model expectation":"Expectativa do modelo",
"Filtered error":"Erro filtrado",
"Adaptive correction":"Correção adaptativa",
"STAGE 01 / 07":"ETAPA 01 / 07",
"STAGE 02 / 07":"ETAPA 02 / 07",
"STAGE 03 / 07":"ETAPA 03 / 07",
"STAGE 04 / 07":"ETAPA 04 / 07",
"STAGE 05 / 07":"ETAPA 05 / 07",
"STAGE 06 / 07":"ETAPA 06 / 07",
"STAGE 07 / 07":"ETAPA 07 / 07",
"Skip to content":"Pular para o conteúdo",
"· Product Development Coordinator at Stellantis":"· Coordenador de Desenvolvimento de Produto na Stellantis",
"Career":"Carreira",
"Applications":"Aplicações",
"Development":"Desenvolvimento",
"Expertise":"Especialidades",
"Education":"Formação",
"Contact":"Contato",
"PROFESSIONAL PORTFOLIO":"PORTFÓLIO PROFISSIONAL",
"PHASE 01":"FASE 01",
"PHASE 02":"FASE 02",
"PHASE 03":"FASE 03",
"CURRENT":"ATUAL",
"Automotive Control Software Development Engineer":"Engenheiro de Desenvolvimento de Software de Controle Automotivo",
"From physical systems to production control software.":"Dos sistemas físicos ao software de controle em produção.",
"Mechanical engineer and technical leader specializing in combustion, engine torque and exhaust aftertreatment controls across conventional and hybrid propulsion systems.":"Engenheiro mecânico e líder técnico especializado em controles de combustão, torque do motor e pós-tratamento de gases de escape para sistemas de propulsão convencionais e híbridos.",
"Email me":"E-mail",
"Résumé ↗":"Currículo ↗",
"Professional evolution":"Evolução profissional",
"From Controls Engineer to Technical Leadership":"De Engenheiro de Controles à Liderança Técnica",
"A career path defined by increasing technical ownership while remaining actively involved in control development.":"Uma trajetória marcada pela ampliação da responsabilidade técnica, mantendo atuação direta no desenvolvimento de controles.",
"Young Talent Internship Program":"Programa de Estágio Young Talent",
"Product Engineer":"Engenheiro de Produto",
"Product Development Coordinator":"Coordenador de Desenvolvimento de Produto",
"Selected for a structured early-career engineering program focused on building a strong foundation in automotive propulsion, calibration, requirements and software development.":"Selecionado para um programa estruturado de desenvolvimento de jovens engenheiros, com foco na construção de uma base sólida em propulsão automotiva, calibração, requisitos e desenvolvimento de software.",
"Built my core technical foundation as a production controls engineer, taking responsibility for control functions across the full software-development cycle and later adding Scrum Master responsibilities without stepping away from engineering.":"Construí minha principal base técnica como engenheiro de controles de produção, assumindo responsabilidade por funções de controle ao longo de todo o ciclo de desenvolvimento de software e, posteriormente, adicionando responsabilidades de Scrum Master sem me afastar da engenharia.",
"Technical leader and Product Owner for Combustion & Aftertreatment controls, combining portfolio ownership with hands-on engineering involvement in control design, technical reviews and complex issue resolution.":"Líder técnico e Product Owner de controles de Combustão e Pós-tratamento, combinando responsabilidade pelo portfólio com atuação prática em projetos de controle, revisões técnicas e resolução de problemas complexos.",
"ICE, hybrid and electric propulsion-system fundamentals":"Fundamentos de sistemas de propulsão ICE, híbridos e elétricos",
"Engine and transmission calibration principles across AT, MT and CVT applications":"Princípios de calibração de motores e transmissões em aplicações AT, MT e CVT",
"High-level functional requirements for new feature development":"Requisitos funcionais de alto nível para o desenvolvimento de novas funções",
"MATLAB/Simulink Model-in-the-Loop simulation and controls validation":"Simulação Model-in-the-Loop e validação de controles com MATLAB/Simulink",
"Python and C++ tools supporting calibration and data-analysis workflows":"Ferramentas em Python e C++ para suporte à calibração e análise de dados",
"Calibration dataset management and development traceability with ETAS INCA":"Gerenciamento de datasets de calibração e rastreabilidade do desenvolvimento com ETAS INCA",
"Technical owner of control-system software components, through to delivery":"Responsável técnico por componentes de software do sistema de controle e por sua entrega",
"Interpretation and development support of functional and control requirements":"Interpretação e suporte ao desenvolvimento de requisitos funcionais e de controle",
"AUTOSAR software architecture and interface definition":"Arquitetura de software AUTOSAR e definição de interfaces",
"Physics-based model development in MATLAB/Simulink and embedded software integration":"Desenvolvimento de modelos físicos em MATLAB/Simulink e integração de software embarcado",
"MIL, SIL and HIL verification plus initial calibration and test-bench support":"Verificação MIL, SIL e HIL, além de calibração inicial e suporte a testes em bancada",
"Root-cause investigation across software, calibration and requirements":"Investigação de causa raiz envolvendo software, calibração e requisitos",
"Scrum Master responsibilities spanning sprint planning, execution alignment and blocker removal":"Responsabilidades de Scrum Master envolvendo planejamento de sprints, alinhamento da execução e remoção de impedimentos",
"Technical ownership and prioritization of the Combustion & Aftertreatment controls portfolio":"Responsabilidade técnica e priorização do portfólio de controles de Combustão e Pós-tratamento",
"Product Owner responsibilities for backlog priorities, program demands and production-release content":"Responsabilidades de Product Owner pelas prioridades do backlog, demandas dos programas e conteúdo de releases de produção",
"Control-design reviews and technical approvals across requirements, implementation and validation":"Revisões de projetos de controle e aprovações técnicas entre requisitos, implementação e validação",
"Technical direction for new control strategies and advanced feature development":"Direcionamento técnico de novas estratégias de controle e desenvolvimento de funções avançadas",
"Root-cause investigations with controls software, calibration, validation and AUTOSAR architecture teams and basic-software (BSW) suppliers":"Análises de causa raiz com os times de software de controle, calibração, validação e arquitetura AUTOSAR e com fornecedores de software básico (BSW)",
"Hands-on contribution to control design, technical decisions and engineering problem solving":"Contribuição prática em projeto de controles, decisões técnicas e resolução de problemas de engenharia",
"Product Applications":"Aplicações em Produto",
"Controls across diverse propulsion architectures":"Controles em diferentes arquiteturas de propulsão",
"Three engines I work on as Product Owner for combustion and aftertreatment controls.":"Três motores em que atuo como Product Owner dos controles de combustão e pós-tratamento.",
"Production applications":"Aplicações em produção",
"Advanced combustion":"Combustão avançada",
"High-output propulsion":"Propulsão de alto desempenho",
"Hybrid integration":"Integração híbrida",
"Turbocharged inline-four application involving advanced combustion, TJI, multiple-pulse PDI and particulate-filter integration.":"Aplicação de quatro cilindros em linha turboalimentada com combustão avançada, TJI, PDI com múltiplos pulsos e integração de filtro de partículas.",
"Inline-six bi-turbo applications requiring coordinated combustion, torque and thermal management.":"Aplicações de seis cilindros em linha biturbo que exigem coordenação entre combustão, torque e gerenciamento térmico.",
"PFI V6 with dual-stage valve lift integrated into a range-extended electric vehicle architecture.":"Motor V6 PFI com levantamento de válvulas em dois estágios integrado a uma arquitetura elétrica de autonomia estendida.",
"End-to-end development":"Desenvolvimento ponta a ponta",
"From concept to validated software":"Do conceito ao software validado",
"My work sits at the center of the automotive controls V-cycle, connecting requirements, control design, implementation, calibration support and system validation.":"Minha atuação percorre o centro do V-Cycle de controles automotivos, conectando requisitos, projeto de controles, implementação, suporte à calibração e validação do sistema.",
"Tools & methods":"Ferramentas e métodos",
"Concept & requirements":"Conceito e requisitos",
"System design":"Projeto de sistema",
"Model-based development":"Desenvolvimento baseado em modelos",
"Software verification":"Verificação de software",
"Integration":"Integração",
"Calibration development":"Desenvolvimento de calibração",
"System validation":"Validação do sistema",
"Feature intent and functional definition":"Intenção da função e definição funcional",
"Controls requirements and decomposition":"Requisitos de controles e decomposição",
"Control algorithm implementation":"Implementação do algoritmo de controle",
"Model and software testing":"Testes de modelo e software",
"ECU software integration":"Integração do software da ECU",
"Initial calibration and tuning support":"Calibração inicial e suporte ao ajuste",
"HIL, bench and vehicle validation":"Validação em HIL, bancada e veículo",
"Translate feature concepts into operating scenarios, interfaces and measurable behavior.":"Traduzir conceitos de novas funções em cenários operacionais, interfaces e comportamentos mensuráveis.",
"Turn system objectives into traceable, implementation-ready control behavior.":"Converter os objetivos do sistema em comportamentos de controle rastreáveis e prontos para implementação.",
"Develop production logic, state machines, physical models and calibration interfaces.":"Desenvolver lógicas de produção, máquinas de estados, modelos físicos e interfaces de calibração.",
"Verify boundary conditions and requirement-based behavior before integration.":"Verificar condições de contorno e comportamentos baseados em requisitos antes da integração.",
"Support generated code, AUTOSAR interfaces and embedded dependencies.":"Dar suporte à integração do código gerado, das interfaces AUTOSAR e das dependências do software embarcado.",
"Define parameter intent, initial values and guidance for initial calibration.":"Definir o propósito dos parâmetros, os valores iniciais e as orientações para a calibração inicial.",
"Analyze behavior, reproduce issues and close the loop into design.":"Analisar comportamentos, reproduzir problemas e retroalimentar o projeto com as conclusões.",
"Alignment":"Alinhamento",
"Feasibility":"Viabilidade",
"Control concept":"Conceito de controle",
"Requirements":"Requisitos",
"Decomposition":"Decomposição",
"Traceability":"Rastreabilidade",
"Physics-based controls":"Controles baseados em física",
"Unit verification":"Verificação unitária",
"Embedded C":"C embarcado",
"Initial calibration":"Calibração inicial",
"Parameter strategy":"Estratégia de parâmetros",
"Data analysis":"Análise de dados",
"Bench testing":"Testes em bancada",
"Root cause":"Causa raiz",
"Lifecycle":"Ciclo de vida",
"AUTOSAR architecture":"Arquitetura AUTOSAR",
"Diagnostics":"Diagnósticos",
"Numerical engineering":"Engenharia numérica",
"Model-based design":"Desenvolvimento baseado em modelos",
"State logic":"Lógica de estados",
"Test & verification":"Testes e verificação",
"CI pipelines":"Pipelines de CI",
"Debug & trace":"Depuração e rastreamento",
"Calibration":"Calibração",
"Measurement analysis":"Análise de medições",
"Experimentation":"Experimentação",
"Test automation":"Automação de testes",
"Technical expertise":"Especialidades técnicas",
"Six connected control domains":"Seis domínios de controle conectados",
"Air, fuel, combustion, torque and exhaust functions form one coordinated control system across modern gasoline powertrains.":"Ar, combustível, combustão, torque e escape formam um sistema de controle coordenado em powertrains modernos a gasolina.",
"All":"Todos",
"Combustion":"Combustão",
"Aftertreatment":"Pós-tratamento",
"Cross-functional":"Multidisciplinar",
"Explore domain ↗":"Explorar domínio ↗",
"Explore technical visual ↓":"Explorar visual técnico ↓",
"Hide technical visual ↑":"Ocultar visual técnico ↑",
"How it works":"Como funciona",
"Combustion control":"Controle de combustão",
"Combustion & ignition control":"Controle de combustão e ignição",
"Fuel and mixture control":"Controle de combustível e mistura",
"Fueling & air-fuel ratio control":"Controle de injeção e relação ar-combustível",
"Abnormal combustion":"Combustão anormal",
"Knock & pre-ignition protection":"Proteção contra knock e pré-ignição",
"Engine output estimation":"Estimativa de desempenho do motor",
"Engine torque & combustion estimation":"Estimativa de torque e combustão do motor",
"Emissions and temperature":"Emissões e temperatura",
"Aftertreatment & thermal management":"Pós-tratamento e gerenciamento térmico",
"Transient and learning":"Transientes e aprendizado",
"Transient & adaptive control":"Controle transiente e adaptativo",
"Coordinates combustion phasing, ignition energy and efficiency while respecting stability, torque and protection limits.":"Coordena o faseamento da combustão, a energia de ignição e a eficiência, respeitando limites de estabilidade, torque e proteção.",
"Calculates cylinder fuel demand and coordinates injection events, feedback corrections and mixture transitions.":"Calcula a demanda de combustível do cilindro e coordena eventos de injeção, correções por realimentação e transições de mistura.",
"Separates combustion vibration from operating background noise and coordinates progressive corrective action.":"Separa a vibração da combustão do ruído de fundo operacional e coordena ações corretivas progressivas.",
"Links charge, combustion efficiency and pumping behavior to engine capability and deliverable torque.":"Relaciona carga, eficiência da combustão e bombeamento à capacidade do motor e ao torque disponível.",
"Coordinates exhaust energy, catalyst state, particulate-filter behavior and component protection.":"Coordena a energia dos gases de escape, o estado do catalisador, o comportamento do filtro de partículas e a proteção dos componentes.",
"Improves robustness during changing conditions and hardware variation through dynamic and learned corrections.":"Melhora a robustez durante mudanças de condição e variações de hardware por meio de correções dinâmicas e aprendidas.",
"Engineering foundations for the next generation of mobility":"Fundamentos de engenharia para a próxima geração da mobilidade",
"Mechanical engineering established my foundation in physical systems and control. My recent automotive engineering specialization expanded that perspective to vehicle dynamics, electrified propulsion, high-voltage systems and complete vehicle development.":"A engenharia mecânica estabeleceu minha base em sistemas físicos e controle. Minha especialização recente em engenharia automotiva ampliou essa visão para dinâmica veicular, propulsão eletrificada, sistemas de alta tensão e desenvolvimento completo do veículo.",
"Automotive Engineering & Mobility — Hybrid and Electric Vehicles":"Engenharia Automotiva e Mobilidade — Veículos Híbridos e Elétricos",
"Completed":"Concluído",
"Postgraduate specialization spanning vehicle engineering and electrified propulsion, connecting conventional powertrain knowledge with the architecture, energy systems and validation challenges of hybrid and electric vehicles.":"Pós-graduação (especialização) em engenharia veicular e propulsão eletrificada, conectando conhecimentos de powertrain convencional à arquitetura, aos sistemas de energia e aos desafios de validação de veículos híbridos e elétricos.",
"Hybrid & Electric Propulsion":"Propulsão Híbrida e Elétrica",
"Vehicle Engineering":"Engenharia Veicular",
"Modeling, Simulation & Testing":"Modelagem, Simulação e Testes",
"Connected Vehicle Development":"Desenvolvimento de Veículos Conectados",
"B.Sc. in Mechanical Engineering":"Bacharelado em Engenharia Mecânica",
"A broad mechanical-engineering foundation in thermodynamics, heat transfer, fluid mechanics, mechanics and dynamic systems that naturally evolved toward embedded automotive control.":"Uma formação ampla em engenharia mecânica, incluindo termodinâmica, transferência de calor, mecânica dos fluidos, mecânica e sistemas dinâmicos, que evoluiu naturalmente para controles automotivos embarcados.",
"Foundation":"Fundamentos",
"Thermal & mechanical systems":"Sistemas térmicos e mecânicos",
"Engineering approach":"Abordagem de engenharia",
"Modeling · simulation · control":"Modelagem · simulação · controle",
"Automotive bridge":"Conexão automotiva",
"Combustion · fuel · emissions":"Combustão · combustível · emissões",
"Featured academic project":"Projeto acadêmico em destaque",
"Fuel Heating Control System for Automobiles":"Sistema de Controle para Aquecimento de Combustível em Automóveis",
"Published article ↗":"Artigo publicado ↗",
"Development and simulation of a Flex-Fuel heating control system using mathematical modeling, MATLAB/Simulink and PID control for pre-start and post-start operating conditions.":"Desenvolvimento e simulação de um sistema de controle de aquecimento Flex-Fuel utilizando modelagem matemática, MATLAB/Simulink e controle PID para condições de pré-partida e pós-partida.",
"Fuel temperature target":"Temperatura-alvo do combustível",
"Operating requirement":"Requisito operacional",
"PID controller":"Controlador PID",
"Temperature error":"Erro de temperatura",
"Glow-plug heating":"Aquecimento por glow plug",
"Thermal actuation":"Atuação térmica",
"Fuel temperature":"Temperatura do combustível",
"Dynamic feedback":"Realimentação dinâmica",
"Feedback":"Realimentação",
"High-level requirements → control strategy → dynamic model → virtual validation":"Requisitos de alto nível → estratégia de controle → modelo dinâmico → validação virtual",
"Electrified Propulsion Architecture":"Arquitetura de Propulsão Eletrificada",
"Energy conversion & vehicle integration":"Conversão de energia e integração veicular",
"Energy Source":"Fonte de energia",
"Energy Conversion":"Conversão de energia",
"Propulsion":"Propulsão",
"Regenerative energy path":"Fluxo de energia regenerativa",
"Vehicle Dynamics":"Dinâmica veicular",
"Kinetic Energy":"Energia cinética",
"Energy Recovery":"Recuperação de energia",
"Battery Charging":"Recarga da bateria",
"Electric Machine / Driveline":"Máquina elétrica / Trem de força",
"Let's connect":"Vamos conversar",
"Automotive controls, propulsion and technical leadership.":"Controles automotivos, propulsão e liderança técnica.",
"Reach out to discuss engineering challenges, collaboration or professional opportunities.":"Entre em contato para conversar sobre desafios de engenharia, colaboração ou oportunidades profissionais."};
