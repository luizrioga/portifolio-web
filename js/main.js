(()=>{"use strict";const R=window.matchMedia("(prefers-reduced-motion: reduce)").matches,de=window.matchMedia("(pointer: fine)").matches,Ee=window.matchMedia("(hover: hover)").matches,Z=(e,t,o)=>Math.min(o,Math.max(t,e)),yt=(e,t,o)=>e+(t-e)*o,ya=(e,t,o)=>{const a=Z((o-e)/(t-e),0,1);return a*a*(3-2*a)},ye=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||8)<=4,Pe=(e=2)=>Math.min(window.devicePixelRatio||1,ye?Math.min(e,1.25):Math.min(e,1.75)),Ut=e=>1-Math.pow(1-e,3),pe={y:window.scrollY||0,v:0,t:performance.now()};window.addEventListener("scroll",()=>{const e=performance.now(),t=window.scrollY||0,o=Math.max(1,e-pe.t);pe.v=pe.v*.55+(t-pe.y)/o*.45,pe.y=t,pe.t=e},{passive:!0});function Qt(){return performance.now()-pe.t>140?0:pe.v}function De(e){let t=null,o=0,a=!1;function i(n){const s=o?Math.min(64,n-o):16.7;o=n,t=requestAnimationFrame(i),e(s,n)}return{start(){a||(a=!0,o=0,t=requestAnimationFrame(i))},stop(){a=!1,t&&cancelAnimationFrame(t),t=null},get running(){return a}}}let at=!1;const ot=new Set;function $e(e){at!==e&&(at=e,document.documentElement.classList.toggle("is-modal-open",e),document.body.classList.toggle("is-modal-open",e),["main-content","top-bar","telemetry-rail"].forEach(t=>{const o=document.getElementById(t);o&&(o.inert=e)}),ot.forEach(t=>{try{t()}catch{}}))}function Oe(e,t,o="0px"){let a=!1;const i=()=>t(a&&!document.hidden&&!at),n=new IntersectionObserver(s=>{a=s[s.length-1].isIntersecting,i()},{rootMargin:o,threshold:0});return n.observe(e),document.addEventListener("visibilitychange",i),ot.add(i),()=>{n.disconnect(),document.removeEventListener("visibilitychange",i),ot.delete(i)}}const nt=(()=>{try{const e=document.createElement("canvas"),t=e.getContext("webgl2")||e.getContext("webgl");if(!t)return!1;const o=t.getExtension("WEBGL_lose_context");return o&&o.loseContext(),!0}catch{return!1}})(),We=e=>import(e),Kt=["https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js","https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"];let it=null;function wt(){return it||(it=(async()=>{if(!We||!nt)throw new Error("WebGL/ESM unavailable");for(const e of Kt)try{const t=await We(e);if(t&&t.WebGLRenderer)return t}catch{}throw new Error("Three.js CDN unreachable")})(),it)}function At(e){const t=e.cloneNode(!1);return e.replaceWith(t),t}const kt={bit1:{src:"assets/bit-1.webp?v=20261130b",alt:"Protótipo Bit I do Projeto Íris com Arduino Uno e shield customizado em fenolite",w:833,h:999},bit2:{src:"assets/bit-2.webp?v=20261130b",alt:"Protótipo Bit II autônomo e portátil do Projeto Íris com duas baterias, sistema de carregamento e cabos reforçados",w:1107,h:843}},Q=[{id:"iris",index:"01",accent:"#C6F135",period:"2023 · IFMG / RIW",scope:"Hardware Assistivo · Baixo Custo · Offline",roleShort:"Líder Técnico · Bitmind",resultLabel:"ENTREGA //",before:"Bit I em Arduino Uno com shield em fenolite, funcional em bancada, mas ainda preso a alimentação externa.",after:"Bit II portátil e 100% offline em Arduino Nano, com duas baterias, recarga embarcada e cabos reforçados, apresentado na final da V Olimpíada de Inovação do IFMG.",metric:"Orçamento ~4× menor · Operação offline",cardSummary:"Óculos ultrassônicos, caixa offline em Arduino e pulseiras de vibração progressiva para locomoção assistiva de baixo custo.",cardResult:"Duas gerações funcionais de hardware assistivo (Bit I apresentado na Rio Innovation Week 2023 e Bit II portátil offline levado à final da V Olimpíada de Inovação do IFMG), com orçamento cerca de 4 vezes menor que a segunda equipe mais econômica.",highlights:[{k:"EVOLUÇÃO",v:"Bit I (Uno) → Bit II (Nano)"},{k:"ORÇAMENTO",v:"Menor custo da Olimpíada (~4× menor)"},{k:"EXPOSIÇÃO",v:"Finalista V Olimpíada IFMG · RIW 2023"}],name:"Projeto Íris · Bitmind",shortTag:"Hardware Assistivo",category:"Hardware / Tecnologia Assistiva / Embarcados",summary:"Dispositivo vestível assistivo de baixo custo criado com a equipe Bitmind para ampliar a autonomia e a segurança de pessoas com deficiência visual. Inspirado na ecolocalização, combina óculos com sensores ultrassônicos, caixa de processamento offline e pulseiras de vibração direcional.",problem:"Mais de 250 milhões de pessoas convivem com deficiência visual no mundo. Alternativas como o cão-guia têm custo inacessível para a maioria, enquanto a bengala sozinha não cobre obstáculos acima da linha da cintura, reduzindo a autonomia na locomoção diária.",built:"Como líder técnico da equipe Bitmind, coordenei o desenvolvimento do hardware embarcado e do firmware em Arduino. Integrei os sensores ultrassônicos, a unidade dedicada com alimentação regulada e o acionamento direcional das pulseiras vibratórias, além de conduzir demonstrações técnicas para avaliadores e visitantes.",role:"Líder técnico da equipe Bitmind, responsável pela arquitetura do hardware, firmware embarcado, evolução Bit I → Bit II e apresentações técnicas.",stack:["Hardware","Arduino (Uno / Nano)","Ultrassônico","Feedback Háptico"],deliverables:["Protótipo Bit I (REV.01): Arduino Uno com shield customizado em fenolite para validação funcional em bancada","Protótipo Bit II (REV.02): unidade portátil e offline em Arduino Nano com duas baterias, carregamento embarcado e pulseiras direcionais para a final da V Olimpíada de Inovação do IFMG","Menor orçamento de prototipagem da V Olimpíada de Inovação do IFMG (240h), cerca de 4 vezes abaixo da segunda equipe mais econômica","Exposição ao vivo no estande do IFMG e pitch na Rio Innovation Week 2023"],learnings:["Simplicidade e baixo custo não são limitações: projetar sem excessos permitiu fazer muito com pouco e manter o dispositivo acessível.","Levar o hardware da bancada (Bit I) para a autonomia portátil com baterias (Bit II) trouxe aprendizados reais de ergonomia, energia e robustez mecânica.","Demonstrar o dispositivo ao vivo na Rio Innovation Week mostrou que explicar o valor humano do projeto pesa tanto quanto a engenharia interna."]},{id:"bigbag",index:"02",accent:"#38BDF8",period:"2026 · ACTECH",scope:"Web · Nuvem · IA · Automação",roleShort:"Processo, Web & Automação",resultLabel:"RESULTADO //",before:"Apontamentos fragmentados dificultavam a rastreabilidade de lotes, o controle de estoque, o backlog e o repasse de informações da triagem.",after:"Operação de triagem centralizada em ambiente web e nuvem, com distribuição semanal automatizada de estoque, backlog e chegadas aos interessados.",metric:null,cardSummary:"Aplicação web, Firebase, Cloudflare R2 e Gemini API centralizando a rotina de triagem e relatórios semanais.",cardResult:"Centralizou a triagem em nuvem e automatizou o envio semanal de estoque, backlog e chegadas para os interessados.",highlights:[{k:"ARQUITETURA",v:"06 Camadas Integradas"},{k:"NUVEM & IA",v:"Firebase · R2 · Gemini API"},{k:"ORQUESTRAÇÃO",v:"Apps Script + Power Automate"}],name:"Triagem de Big Bags · Ecossistema Digital",shortTag:"Web · Nuvem · IA",category:"Web / Nuvem / IA / Automação de Processos",summary:"Organização operacional em área e ecossistema digital na Actech conectando interface web, nuvem, IA e envio semanal.",problem:"Registros fragmentados limitavam a rastreabilidade de lotes, o controle de estoque e atrasavam o repasse de informações da triagem.",built:"Acompanhei a rotina diariamente em área, organizei o fluxo, escrevi o procedimento operacional, treinei o pessoal e construí aplicação web (HTML/CSS/JS) integrada a Firebase, Cloudflare R2, Gemini API, Google Apps Script e Power Automate.",role:"Acompanhamento diário em área, organização do fluxo, redação do procedimento operacional, treinamento da equipe, mobilização de recursos e desenvolvimento web, nuvem e automação de relatórios.",stack:["HTML / CSS / JS","Firebase","Cloudflare R2","Gemini API","Apps Script","Power Automate"],deliverables:["Acompanhamento diário em área, organização do fluxo e estruturação da triagem","Elaboração do procedimento operacional, treinamento de pessoal e mobilização de recursos","Aplicação web para registros diários, controle de estoque, backlog e chegadas","Centralização em nuvem (Firebase + Cloudflare R2)","Relatórios assistidos por IA (Gemini API) e disparo semanal automatizado aos interessados"],learnings:["Organizar o fluxo físico, treinar a equipe e documentar o procedimento antes de codificar evita digitalizar gargalos.","Serviços enxutos e especializados entregam robustez sem complexidade excessiva.","Fechar o ciclo com envio semanal automático garante visibilidade contínua para todos os interessados."]},{id:"fretefy",index:"03",accent:"#F59E0B",period:"2026 · ACTECH",scope:"ETL · Power Query · Excel",roleShort:"Modelagem ETL & 8 KPIs",resultLabel:"RESULTADO //",before:"Extrações brutas do Fretefy exigiam tratamento, atualizações e conferências manuais demoradas; 8 indicadores logísticos eram acompanhados apenas de forma empírica.",after:"Pipeline ETL reutilizável em Power Query consolidando o TPV mensal em menos de 5 minutos e estruturando 8 KPIs logísticos em painéis.",metric:"TPV mensal em < 5 min · 8 KPIs",cardSummary:"Pipeline ETL em Power Query gerando o TPV mensal em menos de 5 minutos e estruturando 8 KPIs logísticos.",cardResult:"Eliminou praticamente todo o processo manual, gerando o TPV mensal e 8 KPIs em menos de 5 minutos.",highlights:[{k:"PIPELINE",v:"Power Query ETL (4 Estágios)"},{k:"KPI CENTRAL",v:"TPV mensal em < 5 min"},{k:"KPIS CALCULADOS",v:"08 Indicadores Logísticos"}],name:"Automação de Dados Fretefy",shortTag:"ETL & Indicadores",category:"Análise de Dados / ETL / Logística",summary:"Fluxo ETL em Excel e Power Query transformando extrações brutas do Fretefy em visões logísticas com 8 KPIs automatizados.",problem:"As extrações brutas do Fretefy exigiam tratamento, atualizações e conferências manuais demoradas, sem um caminho simples de automação, enquanto vários KPIs logísticos eram acompanhados apenas na base empírica.",built:"Estruturei um pipeline ETL reutilizável em Excel e Power Query conectado a tabelas dinâmicas e dashboards para automatizar o fechamento do TPV mensal e consolidar 8 KPIs por histórico, dia da semana, turno, frota e capacidade.",role:"Modelagem ETL no Power Query, automação do cálculo de TPV e estruturação de 8 KPIs e visões analíticas.",stack:["Excel","Power Query","ETL","Tabelas Dinâmicas","8 KPIs","Dashboards"],deliverables:["Pipeline ETL reproduzível reduzindo tratamento, atualizações e conferências manuais","Fechamento do TPV mensal (Tempo de Permanência de Veículos) em menos de 5 minutos","Estruturação de 8 KPIs logísticos antes acompanhados apenas de forma empírica","Painéis por histórico, turno, dia da semana, tipo de veículo e capacidade"],learnings:["A confiabilidade do indicador nasce na consistência da etapa de tratamento de dados.","Transformar percepções empíricas do pátio em 8 KPIs estruturados revela gargalos invisíveis em médias gerais.","Automatizar na ferramenta que a equipe já usa acelera o entendimento e a adoção na rotina."]}],It={agrobit:{id:"agrobit",index:"48H",isConcept:!0,badgeLabel:"HACKATHON · 48H",accent:"#34D399",period:"2026 · NASA SPACE APPS",scope:"Hackathon 48h · APIs Abertas · Web · FastAPI",roleShort:"Ideação em equipe · Front-end & Solo",resultLabel:"CONCEITO & PROTÓTIPO 48H //",repoUrl:"https://github.com/batmit/Nasa-Space-Apps",before:"Informações fragmentadas entre portais técnicos e falta de dados precisos sobre o próprio terreno.",after:"Centralizar a consulta em uma única interface web, somada ao protótipo de coleta de solo em campo para gerar recomendações práticas sob medida.",metric:null,cardSummary:"Participação de 48h no NASA Space Apps com a equipe Bitmindop em uma proposta AgTech com dados abertos e protótipo de solo.",cardResult:"Uma plataforma web centralizada onde o produtor informa dados do solo (ou usa o protótipo de coleta local para medições mais precisas), a cultura desejada, objetivos e restrições. Como retorno, recebe recomendações de manejo, rotação e consórcio de culturas, um índice estimado de sucesso e o histórico regional de chuvas, secas, temperatura e radiação solar.",highlights:[{k:"APIS UTILIZADAS",v:"Gemini · Embrapa · NASA POWER · OSM"},{k:"FRONT-END & SOLO",v:"HTML · CSS · JS · Protótipo de Solo"},{k:"BACK-END (EQUIPE)",v:"Python · FastAPI"}],name:"AGROBIT · NASA Space Apps",shortTag:"Hackathon · 48h",category:"Maratona Global / Ideação / Arquitetura & APIs",summary:"Participação no hackathon global NASA Space Apps Challenge com a equipe Bitmindop, no desafio “Mudança de rumo: Adaptando fazendas com dados da NASA”. Em 48 horas, estruturamos a ideia e o protótipo conceitual de uma ferramenta de apoio ao pequeno produtor.",problem:"Pequenos produtores lidam com dados geográficos, climáticos e agronômicos espalhados em fontes complexas. O cenário piora quando não existe uma análise recente do solo, o que dificulta planejar o plantio com segurança.",built:"Atuei na concepção da plataforma centralizada, no conceito do protótipo de coleta de solo e no front-end em HTML, CSS e JavaScript. Outros integrantes da equipe desenvolveram o back-end em Python com FastAPI responsável por conectar as quatro APIs.",role:"Ideação do produto, desenho do fluxo entre plataforma e protótipo de solo, apoio ao front-end e estruturação do pitch.",stack:["HTML / CSS / JS","Python & FastAPI (Equipe)","Git & GitHub","Conceito IoT (Solo)","Gemini API","API Embrapa","API NASA POWER","API OpenStreetMap"],deliverables:["Desenho do fluxo completo da plataforma web centralizada e defesa no pitch final","Concepção do protótipo de medição local de solo para produtores sem laudo técnico","Integração do front-end (HTML/CSS/JS) ao back-end em Python e FastAPI desenvolvido pela equipe","Versionamento colaborativo em Git e GitHub com código aberto da maratona"],learnings:["Unir dados de satélite a uma proposta de medição local do solo torna a recomendação muito mais útil para quem trabalha no campo sem laudo prévio.","Em 48 horas, dividir bem front-end, back-end, conceito de hardware e pitch vale mais do que tentar abraçar um escopo grande demais."]}},je=[{index:"01",discipline:"FÍSICA",theme:"CURIOSIDADE",accent:"#38BDF8",quote:"“Eu não tenho talentos especiais, sou apenas apaixonadamente curioso.”",author:"Albert Einstein",role:"Físico Teórico · Relatividade",note:"Curiosidade prática desmonta a caixa preta, do gargalo no pátio à arquitetura de uma nova API."},{index:"02",discipline:"ESTOICISMO",theme:"AÇÃO",accent:"#F59E0B",quote:"“O impedimento à ação faz avançar a ação. O que está no caminho torna-se o caminho.”",author:"Marco Aurélio",role:"Filósofo Estoico · Meditações",note:"Restrições de bancada, dados brutos e limitações de campo definem o desenho real da solução."},{index:"03",discipline:"ENGENHARIA",theme:"EXPERIMENTAÇÃO",accent:"#C6F135",quote:"“No mínimo, estou comprometido a falhar de uma nova maneira.”",author:"Elon Musk",role:"Engenheiro-Chefe · SpaceX",note:"Do Bit I ao Bit II e da planilha manual ao fluxo em nuvem: iterar cedo elimina falhas estruturais."},{index:"04",discipline:"FÍSICA",theme:"COMPREENSÃO",accent:"#38BDF8",quote:"“O que eu não consigo criar, eu não compreendo.”",author:"Richard Feynman",role:"Físico · Eletrodinâmica Quântica",note:"Construir o circuito, o ETL e a aplicação força entendimento real, muito além da teoria no papel."},{index:"05",discipline:"ESTOICISMO",theme:"PREPARO",accent:"#F59E0B",quote:"“Sorte é o que acontece quando a preparação encontra a oportunidade.”",author:"Sêneca",role:"Filósofo Estoico · Cartas a Lucílio",note:"Formação técnica, cronoanálise disciplinada e base sólida transformam demandas em entregas concretas."},{index:"06",discipline:"ENGENHARIA",theme:"INFORMAÇÃO",accent:"#C6F135",quote:"“A informação é a resolução da incerteza.”",author:"Claude Shannon",role:"Engenheiro & Matemático · Teoria da Informação",note:"Modelar dados de expedição e estruturar KPIs substitui achismo operacional por decisão objetiva."},{index:"07",discipline:"MATEMÁTICA",theme:"RIGOR",accent:"#A78BFA",quote:"“Não é o conhecimento, mas o ato de aprender; não a posse, mas o ato de chegar lá, que concede a maior satisfação.”",author:"Carl Friedrich Gauss",role:"Matemático & Físico · Príncipe da Matemática",note:"Dominar uma nova ferramenta, do microcontrolador à nuvem, nasce do gosto pelo processo de investigação."},{index:"08",discipline:"ESTOICISMO",theme:"CONTROLE",accent:"#F59E0B",quote:"“Não são os eventos que perturbam as pessoas, mas os julgamentos que fazem sobre eles.”",author:"Epicteto",role:"Filósofo Estoico · Enquirídio",note:"Sob pressão em palco, fábrica ou prazo apertado, clareza analítica supera reação impulsiva."},{index:"09",discipline:"ENGENHARIA",theme:"VISÃO",accent:"#C6F135",quote:"“O presente é deles; o futuro, pelo qual realmente trabalhei, é meu.”",author:"Nikola Tesla",role:"Engenheiro Eletricista & Inventor",note:"Investir hoje em engenharia, automação e sistemas sólidos constrói base técnica de longo prazo."},{index:"10",discipline:"MATEMÁTICA",theme:"HORIZONTE",accent:"#A78BFA",quote:"“Só podemos ver um pouco do futuro, mas o suficiente para perceber que há muito a fazer.”",author:"Alan Turing",role:"Matemático & Pai da Computação",note:"Cada solução construída revela o próximo nível de automação, dados e integração possível."}],oe=[{id:"data",label:"DADOS & ANÁLISE",code:"MOD.01",tools:[{name:"Excel",tier:"core",projects:["fretefy"],context:"Modelagem analítica, cálculos automatizados e painéis operacionais na rotina industrial."},{name:"Power Query",tier:"core",projects:["fretefy"],context:"Pipeline ETL reproduzível sobre bases logísticas do Fretefy."},{name:"Análise de dados",tier:"core",projects:["fretefy","bigbag"],context:"Leitura de padrões, gargalos operacionais e indicadores logísticos."},{name:"ETL",tier:"project",projects:["fretefy"],context:"Limpeza e modelagem de dados brutos em bases confiáveis."},{name:"KPIs",tier:"core",projects:["fretefy","bigbag"],context:"Estruturação de indicadores como TPV, estoque, backlog e eficiência."},{name:"Dashboards",tier:"project",projects:["fretefy"],context:"Visões interativas por turno, dia da semana e tipo de veículo."}]},{id:"dev",label:"DESENVOLVIMENTO",code:"MOD.02",tools:[{name:"HTML",tier:"core",projects:["bigbag"],context:"Estrutura semântica para aplicações web operacionais."},{name:"CSS",tier:"core",projects:["bigbag"],context:"Interfaces responsivas orientadas à clareza de uso."},{name:"JavaScript",tier:"core",projects:["bigbag"],context:"Regras interativas, validações e consumo de APIs."},{name:"Aplicações web",tier:"core",projects:["bigbag"],context:"Interfaces web sob medida para centralizar rotinas reais."},{name:"Git & VS Code",tier:"core",projects:["bigbag"],context:"Versionamento e fluxo diário de desenvolvimento."}]},{id:"cloud",label:"NUVEM & INFRA",code:"MOD.03",tools:[{name:"Firebase",tier:"core",projects:["bigbag"],context:"Centralização em nuvem dos registros da triagem de Big Bags."},{name:"Cloudflare R2",tier:"project",projects:["bigbag"],context:"Armazenamento de objetos integrado ao fluxo digital da operação."}]},{id:"ai",label:"IA APLICADA",code:"MOD.04",tools:[{name:"Gemini",tier:"core",projects:["bigbag"],context:"Síntese assistida de relatórios executivos semanais na triagem de Big Bags."},{name:"APIs de IA",tier:"core",projects:["bigbag"],context:"Integração da Gemini API no fluxo automatizado de Big Bags."},{name:"Prototipação com IA",tier:"core",projects:["bigbag"],context:"Aceleração de protótipos e automações com revisão técnica humana."},{name:"Engenharia de prompts",tier:"project",projects:["bigbag"],context:"Instruções estruturadas para síntese técnica e consistência documental."}]},{id:"automation",label:"AUTOMAÇÃO",code:"MOD.05",tools:[{name:"Apps Script",tier:"project",projects:["bigbag"],context:"Automação de processamento e ponte entre serviços."},{name:"Power Automate",tier:"project",projects:["bigbag"],context:"Orquestração e disparo semanal de relatórios."},{name:"Automação de fluxos",tier:"core",projects:["fretefy","bigbag"],context:"Redução de etapas manuais da coleta ao envio de informações."}]},{id:"eng",label:"ENGENHARIA & HARDWARE",code:"MOD.06",tools:[{name:"Automação industrial",tier:"core",projects:["iris","bigbag"],context:"Formação técnica no IFMG e graduação em Eng. de Controle e Automação (UFOP)."},{name:"Arduino",tier:"core",projects:["iris"],context:"Processamento embarcado, leitura de sensores e feedback háptico no Projeto Íris."},{name:"Microeletrônica",tier:"project",projects:["iris"],context:"Circuitos, regulação de tensão e evolução Bit I → Bit II."},{name:"Otimização de processos",tier:"core",projects:["fretefy","bigbag"],context:"Mapeamento de gargalos e melhoria contínua industrial."},{name:"Cronoanálise & controles",tier:"core",projects:["fretefy","bigbag"],context:"Medição de tempos, listas de verificação, Qualyteam e rastreabilidade."}]}],Bt=[{code:"CERT.01",featured:!0,accent:"#C6F135",badge:"IA & DADOS",year:"2026",title:"Google AI Professional",sub:"Coursera · 8 cursos",src:"assets/certs/cert-01-google-ai.webp?v=20261130b",w:840,h:649},{code:"CERT.02",featured:!0,accent:"#38BDF8",badge:"ENGENHARIA & GEO",year:"2026",title:"NASA Space Apps Challenge",sub:"Desafio Global · NASA",src:"assets/certs/cert-02-nasa-space-apps.webp?v=20261130b",w:840,h:649},{code:"CERT.03",featured:!1,year:"ACTECH",title:"ACTECH Explica: IA em Foco",sub:"Palestra · 2 h",src:"assets/certs/cert-03-actech-ia.webp?v=20261130b",w:840,h:594},{code:"CERT.04",featured:!1,year:"2025",title:"Aprendizagem Profissional",sub:"Rede Cidadã · 1.280 h",src:"assets/certs/cert-04-jovem-aprendiz.webp?v=20261130b",w:840,h:648},{code:"CERT.05",featured:!1,year:"2025",title:"II Workshop de IA",sub:"IFMG Ouro Preto · 4 h",src:"assets/certs/cert-05-workshop-ia.webp?v=20261130b",w:840,h:594},{code:"CERT.06",featured:!1,year:"2024",title:"Técnico em Automação Industrial",sub:"IFMG Ouro Preto · Diploma",src:"assets/certs/cert-06-tecnico-automacao.webp?v=20261130b",w:840,h:568},{code:"CERT.07",featured:!1,year:"2024",title:"Encontro de Saberes",sub:"UFOP · 2024",src:"assets/certs/cert-07-encontro-saberes.webp?v=20261130b",w:840,h:594},{code:"CERT.08",featured:!1,year:"2024",title:"Oficina CustomGPTs",sub:"IFMG Ouro Preto · 3 h",src:"assets/certs/cert-08-customgpts.webp?v=20261130b",w:840,h:594},{code:"CERT.09",featured:!1,year:"2024",title:"Projetos de Automação",sub:"IFMG Itabirito · Palestrante · 3 h",src:"assets/certs/cert-09-automacao-itabirito.webp?v=20261130b",w:840,h:613},{code:"CERT.10",featured:!0,accent:"#F59E0B",badge:"MÉRITO ACADÊMICO",year:"2023",title:"Estudante Destaque IFMG",sub:"Reitoria IFMG · Mérito Acadêmico",src:"assets/certs/cert-10-estudante-destaque.webp?v=20261130b",w:840,h:587},{code:"CERT.11",featured:!1,year:"2023",title:"V Olimpíada de Inovação",sub:"IFMG · Bitmind · 240 h",src:"assets/certs/cert-11-olimpiada-inovacao.webp?v=20261130b",w:840,h:594},{code:"CERT.12",featured:!1,year:"2023",title:"Rio Innovation Week",sub:"Participação · 3ª ed.",src:"assets/certs/cert-12-riw.webp?v=20261130b",w:840,h:594},{code:"CERT.13",featured:!1,year:"2023",title:"Oficina: Lixo Eletrônico",sub:"IFMG OP · Ministrante · 2 h",src:"assets/certs/cert-13-lixo-eletronico.webp?v=20261130b",w:840,h:682},{code:"CERT.14",featured:!1,year:"2019",title:"Menção Honrosa · OBMEP",sub:"IMPA · MEC · 2019",src:"assets/certs/cert-14-obmep-2019.webp?v=20261130b",w:840,h:600},{code:"CERT.15",featured:!1,year:"2017",title:"Menção Honrosa · OBMEP",sub:"IMPA · 13ª OBMEP · 2017",src:"assets/certs/cert-15-obmep-2017.webp?v=20261130b",w:840,h:587}];(function(){const e=Q.length,t=String(e).padStart(2,"0");document.querySelectorAll("[data-projects-count]").forEach(s=>{s.hasAttribute("data-count-to")&&s.setAttribute("data-count-to",String(e)),s.textContent=t});const o=Bt.length,a=String(o).padStart(2,"0");document.querySelectorAll("[data-certs-count]").forEach(s=>{s.hasAttribute("data-count-to")&&s.setAttribute("data-count-to",String(o)),s.textContent=a});const i=oe.reduce((s,d)=>s+d.tools.length,0),n=document.getElementById("toolbox-mobile-expand-btn");n&&n.getAttribute("aria-expanded")!=="true"&&(n.textContent=`Ver todas (${i}) ↓`)})();const Re=document.getElementById("system-toast"),$t=document.getElementById("system-toast-text");let Ct=null;function xe(e){!Re||!$t||($t.textContent=e,Re.classList.remove("opacity-0","translate-y-4"),Re.classList.add("opacity-100","translate-y-0"),clearTimeout(Ct),Ct=setTimeout(()=>{Re.classList.add("opacity-0","translate-y-4"),Re.classList.remove("opacity-100","translate-y-0")},2600))}const Ft=document.getElementById("top-bar"),Tt=document.getElementById("scroll-progress"),St=document.getElementById("mobile-module-badge"),Ue=document.getElementById("desktop-nav-rail"),Ce=document.getElementById("nav-pill-slider"),Lt=document.querySelectorAll(".nav-link"),Yt=document.querySelectorAll("section[data-module]");let we=null;function Qe(e,t=!1){if(!Ce||!Ue)return;if(!e){Ce.classList.remove("is-visible","is-hovering");return}const o=Ue.getBoundingClientRect(),a=e.getBoundingClientRect();if(o.width===0||a.width===0)return;const i=a.left-o.left;Ce.style.width=`${a.width.toFixed(1)}px`,Ce.style.transform=`translate3d(${i.toFixed(1)}px, 0, 0)`,Ce.classList.add("is-visible"),Ce.classList.toggle("is-hovering",t)}Ue&&de&&Ee&&(Lt.forEach(e=>{e.addEventListener("pointerenter",()=>Qe(e,e!==we))}),Ue.addEventListener("pointerleave",()=>Qe(we,!1))),window.addEventListener("resize",()=>{we&&Qe(we,!1)},{passive:!0});let st=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);function Mt(){st=Math.max(0,document.documentElement.scrollHeight-window.innerHeight),rt()}window.addEventListener("resize",Mt,{passive:!0}),typeof ResizeObserver=="function"&&new ResizeObserver(Mt).observe(document.body);function rt(){const e=window.scrollY||document.documentElement.scrollTop,t=st>0?Math.min(1,Math.max(0,e/st)):0;Tt&&(Tt.style.transform=`scaleX(${t})`),Ft&&Ft.classList.toggle("is-scrolled",e>24)}window.addEventListener("scroll",rt,{passive:!0}),rt();const Xt=document.querySelectorAll("[data-mobile-nav]"),Pt=document.getElementById("telemetry-rail"),Jt=document.querySelectorAll("[data-rail-nav]"),Zt={intro:"00 · INÍCIO",thinking:"01 · SOBRE",works:"02 · PROJETOS",experience:"03 · ACTECH",academic:"04 · FORMAÇÃO",toolbox:"05 · STACK",principles:"06 · PRINCÍPIOS",outside:"07 · CAMPO",connect:"08 · CONTATO"};let Ke=0;const ea=new IntersectionObserver(e=>{e.forEach(t=>{if(!t.isIntersecting)return;const o=t.target.getAttribute("data-module"),a=t.target.id;St&&(St.textContent=Zt[a]||(o?o.replace(" // "," · "):"00")),we=null,Lt.forEach(i=>{const n=i.getAttribute("data-nav")===a;n&&(we=i),i.classList.toggle("text-limeTech",n),i.classList.toggle("text-muted",!n),n?i.setAttribute("aria-current","location"):i.removeAttribute("aria-current")}),Xt.forEach(i=>{const n=i.getAttribute("data-mobile-nav")===a;i.setAttribute("data-active",String(n)),n?i.setAttribute("aria-current","location"):i.removeAttribute("aria-current")}),Jt.forEach(i=>{const n=i.getAttribute("data-rail-nav")===a;i.setAttribute("data-active",String(n)),n?i.setAttribute("aria-current","location"):i.removeAttribute("aria-current")}),Pt&&Pt.classList.toggle("is-over-light",a==="outside"),Ke&&cancelAnimationFrame(Ke),Ke=requestAnimationFrame(()=>{Ke=0,Qe(we,!1)})})},{rootMargin:"-32% 0px -56% 0px",threshold:0});Yt.forEach(e=>ea.observe(e));function ta(e=document){const t=e.querySelectorAll(".reveal:not(.is-visible)");if(R){t.forEach(a=>a.classList.add("is-visible"));return}const o=new IntersectionObserver((a,i)=>{a.forEach(n=>{n.isIntersecting&&(n.target.classList.add("is-visible"),i.unobserve(n.target))})},{threshold:.08,rootMargin:"0px 0px -24px 0px"});t.forEach(a=>o.observe(a))}ta(),(function(){const e=document.getElementById("mission-metrics");if(!e)return;const t=Array.from(e.querySelectorAll("[data-count-to]"));if(!t.length)return;function o(a,i,n){return(i?String(Math.round(a)).padStart(i,"0"):String(Math.round(a)))+(n||"")}if(R){t.forEach(a=>{a.textContent=o(Number(a.getAttribute("data-count-to")),Number(a.getAttribute("data-count-pad"))||0,a.getAttribute("data-count-suffix")||"")});return}new IntersectionObserver((a,i)=>{if(!a[0].isIntersecting)return;i.disconnect();const n=performance.now(),s=900;function d(g){const y=Z((g-n)/s,0,1),T=Ut(y);t.forEach(A=>{const B=Number(A.getAttribute("data-count-to"))||0,M=Number(A.getAttribute("data-count-pad"))||0,q=A.getAttribute("data-count-suffix")||"";A.textContent=o(B*T,M,q)}),y<1&&requestAnimationFrame(d)}requestAnimationFrame(d)},{threshold:.2}).observe(e)})();const qe=document.getElementById("mobile-menu-btn"),ze=document.getElementById("mobile-drawer"),Dt=document.getElementById("icon-menu-open"),Ot=document.getElementById("icon-menu-close");function dt(e){!ze||!qe||(qe.setAttribute("aria-expanded",String(e)),ze.setAttribute("data-open",String(e)),ze.setAttribute("aria-hidden",String(!e)),Dt&&Dt.classList.toggle("hidden",e),Ot&&Ot.classList.toggle("hidden",!e),document.body.style.overflow=e?"hidden":"")}qe&&qe.addEventListener("click",()=>{dt(qe.getAttribute("aria-expanded")!=="true")}),document.querySelectorAll(".mobile-nav-link").forEach(e=>e.addEventListener("click",()=>dt(!1))),(function(){const e=document.getElementById("portrait-img"),t=document.getElementById("portrait-placeholder");!e||!t||e.addEventListener("error",()=>{e.classList.add("hidden"),t.classList.remove("hidden")})})();function aa(e=document){R||!de||!Ee||e.querySelectorAll(".spatial-tilt:not([data-tilt-bound])").forEach(t=>{t.setAttribute("data-tilt-bound","true");const o=Number(t.getAttribute("data-tilt-max"))||5,a=.075,i=.24,n={rx:0,ry:0,vx:0,vy:0,lift:0,vl:0,shx:50,shy:50},s={rx:0,ry:0,lift:0,shx:50,shy:50};let d=null,g=!1;function y(){g||(g=!0,t.style.transitionProperty="opacity, color, background-color, border-color, box-shadow",t.classList.add("is-tilting"))}function T(){g=!1,t.style.transform="",t.style.transitionProperty="",t.classList.remove("is-tilting")}function A(){if(n.vx+=(s.rx-n.rx)*a,n.vx*=1-i,n.rx+=n.vx,n.vy+=(s.ry-n.ry)*a,n.vy*=1-i,n.ry+=n.vy,n.vl+=(s.lift-n.lift)*a,n.vl*=1-i,n.lift+=n.vl,n.shx=yt(n.shx,s.shx,.18),n.shy=yt(n.shy,s.shy,.18),t.style.transform=`perspective(1000px) rotateX(${n.rx.toFixed(3)}deg) rotateY(${n.ry.toFixed(3)}deg) translateZ(${n.lift.toFixed(2)}px)`,t.style.setProperty("--sheen-x",`${n.shx.toFixed(1)}%`),t.style.setProperty("--sheen-y",`${n.shy.toFixed(1)}%`),Math.abs(s.rx-n.rx)<.01&&Math.abs(s.ry-n.ry)<.01&&Math.abs(n.vx)<.005&&Math.abs(n.vy)<.005&&Math.abs(s.lift-n.lift)<.02&&Math.abs(n.vl)<.01){s.rx===0&&s.ry===0&&s.lift===0&&(n.rx=n.ry=n.vx=n.vy=n.lift=n.vl=0,T()),d=null;return}d=requestAnimationFrame(A)}function B(){d||(d=requestAnimationFrame(A))}t.addEventListener("pointerenter",M=>{M.pointerType==="mouse"&&(y(),s.lift=6,t.style.setProperty("--sheen-o","1"),B())}),t.addEventListener("pointermove",M=>{if(M.pointerType!=="mouse")return;y();const q=t.getBoundingClientRect(),r=Z((M.clientX-q.left)/q.width,0,1),x=Z((M.clientY-q.top)/q.height,0,1);s.rx=-(x-.5)*o*2,s.ry=(r-.5)*o*2,s.lift=6,s.shx=r*100,s.shy=x*100,t.style.setProperty("--sheen-o","1"),B()}),t.addEventListener("pointerleave",()=>{s.rx=0,s.ry=0,s.lift=0,t.style.setProperty("--sheen-o","0"),B()})})}aa(),window.SpaceComputeJourney&&typeof window.SpaceComputeJourney.init=="function"&&window.SpaceComputeJourney.init({loadThree:wt,createLoop:De,bindVisibility:Oe,capDPR:Pe,freshCanvas:At,webglSupported:nt,dynImport:We,prefersReducedMotion:R,isFinePointer:de});function oa(e,t,o){if(!e||!t||!o)return;const a=e.getContext("2d");if(!a)return;t.classList.add("is-ready");let i=0,n=0,s=Pe(2),d=.5,g=.5,y=!1;function T(r=!1){if(!y&&!r)return;const x=o.getBoundingClientRect(),I=window.innerHeight||1;d=Z((I-x.top)/(I+x.height),0,1)}window.addEventListener("scroll",()=>T(!1),{passive:!0}),T(!0),g=d;function A(r,x,I){const k=Math.sin(r*4.4+x*2.6+I*.85)*46,C=Math.cos(r*8.6-x*4.2-I*.55)*23,z=Math.sin(r*3.1-x*5.2+Math.cos(r*2.4+I*.4)*1.4)*26,S=(1-Math.abs(Math.sin(r*2.9+x*3.5+I*.35)))*34;return(k+C+z+S)*(.42+x*.68)}function B(){const r=t.getBoundingClientRect();i=Math.max(300,r.width),n=Math.max(400,r.height),s=Pe(2),e.width=Math.floor(i*s),e.height=Math.floor(n*s),a.setTransform(s,0,0,s,0,0),M(0,16.7)}function M(r,x){a.clearRect(0,0,i,n);const I=1-Math.exp(-x*.006);g+=(d-g)*I;const k=i<768,C=k?16:24,z=k?24:38,S=R?.6:r*32e-5,U=.58+(g-.5)*.42,W=580,J=i*.5,H=n*(.64-(g-.5)*.08),w=i*1.44,F=1040,O=[];for(let v=0;v<C;v++){const m=[],f=v/(C-1),$=120+f*F;for(let P=0;P<z;P++){const D=P/(z-1)-.5,N=D*w,l=A(D,f,S),b=148-l,E=b*Math.cos(U)-$*Math.sin(U)*.19,c=$+b*Math.sin(U)*.16,u=W/Math.max(120,W+c);m.push({sx:J+N*u,sy:H+E*u,elev:l})}O.push(m)}for(let v=0;v<C;v++){const m=v%4===0,f=1-v/C,$=(m?.065:.035)+f*(m?.11:.075);a.strokeStyle=`rgba(16, 18, 16, ${$.toFixed(3)})`,a.lineWidth=m?1.25:.85,a.beginPath();const P=O[v];a.moveTo(P[0].sx,P[0].sy);for(let D=1;D<z-1;D++){const N=(P[D].sx+P[D+1].sx)*.5,l=(P[D].sy+P[D+1].sy)*.5;a.quadraticCurveTo(P[D].sx,P[D].sy,N,l)}a.lineTo(P[z-1].sx,P[z-1].sy),a.stroke()}a.lineWidth=.75;for(let v=0;v<z;v+=3){a.strokeStyle="rgba(16, 18, 16, 0.042)",a.beginPath(),a.moveTo(O[0][v].sx,O[0][v].sy);for(let m=1;m<C-1;m++){const f=(O[m][v].sx+O[m+1][v].sx)*.5,$=(O[m][v].sy+O[m+1][v].sy)*.5;a.quadraticCurveTo(O[m][v].sx,O[m][v].sy,f,$)}a.lineTo(O[C-1][v].sx,O[C-1][v].sy),a.stroke()}}const q=De((r,x)=>M(x,r));R?M(0,16.7):Oe(o,r=>{y=r,r?(T(!0),q.start()):q.stop()},"60px"),new ResizeObserver(B).observe(t),B()}const na=`
    uniform float uTime;
    varying vec2 vUv;
    varying float vElev;
    varying float vDepth;

    // 2D Simplex Noise (Ashima Arts)
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

    float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
      vec2 i = floor(v + dot(v, C.yy));
      vec2 x0 = v - i + dot(i, C.xx);
      vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i);
      vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
      vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
      m = m * m;
      m = m * m;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
      vec3 g;
      g.x = a0.x * x0.x + h.x * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    float fbmTerrain(vec2 p, float t) {
      // Gentle domain warp for organic Serra do Espinhaço contours
      vec2 warp = vec2(
        snoise(p * 0.48 + vec2(t * 0.16, -t * 0.11)),
        snoise(p * 0.48 + vec2(-t * 0.12 + 4.2, t * 0.14 + 1.7))
      );
      vec2 q = p + warp * 0.42;

      float h = 0.0;
      float amp = 0.55;
      float freq = 1.0;
      for (int i = 0; i < 4; i++) {
        float n = snoise(q * freq + vec2(t * 0.08 * float(i + 1), -t * 0.05));
        float ridged = 1.0 - abs(n);
        h += mix(n * 0.5 + 0.5, ridged * ridged, 0.46) * amp;
        freq *= 2.04;
        amp *= 0.48;
      }
      return h;
    }

    void main() {
      vUv = uv;
      vec3 pos = position;
      vec2 p = pos.xz * 0.165;
      float elev = fbmTerrain(p, uTime);
      // Taper ridges smoothly near outer edges
      float edgeMask = smoothstep(0.0, 0.16, uv.x) * smoothstep(1.0, 0.84, uv.x)
                     * smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.82, uv.y);
      pos.y += (elev - 0.52) * 3.15 * (0.35 + 0.65 * edgeMask);
      vElev = pos.y;
      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      vDepth = -mv.z;
      gl_Position = projectionMatrix * mv;
    }
  `,ia=`
    uniform vec3 uInk;
    uniform vec3 uPaper;
    uniform vec2 uGridFreq;
    varying vec2 vUv;
    varying float vElev;
    varying float vDepth;

    float aaLine(float coord, float widthPx) {
      float f = abs(fract(coord - 0.5) - 0.5);
      float df = max(fwidth(coord), 1e-4);
      return 1.0 - smoothstep(0.0, df * widthPx, f);
    }

    void main() {
      // Organic elevation contour lines (fine + every 4th index contour)
      float minorContour = aaLine(vElev * 3.8, 1.05);
      float majorContour = aaLine(vElev * 0.95, 1.55);

      // Architectural topographic wireframe grid
      float gx = aaLine(vUv.x * uGridFreq.x, 0.9);
      float gy = aaLine(vUv.y * uGridFreq.y, 0.9);
      float wire = max(gx, gy);

      // Subtle atmospheric distance fade + soft archival margin vignette
      float depthFade = 1.0 - smoothstep(8.0, 26.0, vDepth);
      float edgeFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x)
                     * smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.72, vUv.y);

      // Combine ink layers delicately over #EAE8E1
      float alpha = (wire * 0.068 + minorContour * 0.105 + majorContour * 0.175) * depthFade * edgeFade;
      // Subtle relief tint on higher ridges (still understated editorial ink)
      float ridgeTint = smoothstep(-0.2, 1.6, vElev) * 0.025 * depthFade * edgeFade;
      float finalAlpha = clamp(alpha + ridgeTint, 0.0, 0.34);

      if (finalAlpha < 0.004) discard;
      gl_FragColor = vec4(uInk, finalAlpha);
    }
  `;function sa(e,t,o,a){const i=o.clientWidth<768||!de,n=i||ye,s=new e.WebGLRenderer({canvas:t,antialias:!ye,alpha:!0,powerPreference:ye?"default":"high-performance"});s.setClearColor(15395041,0),s.setPixelRatio(Pe(ye?1.25:i?1.5:1.75));const d=new e.Scene,g=new e.PerspectiveCamera(42,1,.1,60),y=n?48:88,T=n?34:58,A=new e.PlaneGeometry(24,18,y,T);A.rotateX(-Math.PI/2);const B={uTime:{value:R?1.2:0},uInk:{value:new e.Color(1053200)},uPaper:{value:new e.Color(15395041)},uGridFreq:{value:new e.Vector2(n?22:34,n?16:24)}},M=new e.ShaderMaterial({uniforms:B,vertexShader:na,fragmentShader:ia,transparent:!0,depthWrite:!1,side:e.DoubleSide,extensions:{derivatives:!0}}),q=new e.Mesh(A,M);q.position.set(0,-1.55,0),d.add(q);let r=.5,x=.5,I=!1;const k={x:0,y:0,sx:0,sy:0};function C(w=!1){if(!I&&!w)return;const F=a.getBoundingClientRect(),O=window.innerHeight||1;r=Z((O-F.top)/(O+F.height),0,1)}window.addEventListener("scroll",()=>C(!1),{passive:!0}),C(!0),x=r;function z(){const w=Math.max(300,o.clientWidth),F=Math.max(400,o.clientHeight);s.setSize(w,F,!1),g.aspect=w/F,g.updateProjectionMatrix()}function S(w){const F=w-.5,O=6.2-F*2.4+k.sy*.45,v=10.6+F*2.2,m=k.sx*1.1+F*.9;g.position.set(m,O,v),g.lookAt(k.sx*.25,-.55-F*.85,-1.6)}function U(w){const F=1-Math.exp(-w*.0055);x+=(r-x)*F,k.sx+=(k.x-k.sx)*F,k.sy+=(k.y-k.sy)*F,R||(B.uTime.value+=w*28e-5),S(x),s.render(d,g)}de&&!R&&(a.addEventListener("pointermove",w=>{if(w.pointerType!=="mouse")return;const F=a.getBoundingClientRect();k.x=((w.clientX-F.left)/Math.max(1,F.width)-.5)*2,k.y=((w.clientY-F.top)/Math.max(1,F.height)-.5)*2},{passive:!0}),a.addEventListener("pointerleave",()=>{k.x=0,k.y=0})),z();let W=0;const J=ye?32:0,H=De(w=>{if(J){if(W+=w,W<J)return;const F=W;W=0,U(F);return}U(w)});R?(S(.5),s.render(d,g)):Oe(a,w=>{I=w,w?(C(!0),H.start()):H.stop()},"80px"),new ResizeObserver(()=>{z(),(R||!H.running)&&(S(x),s.render(d,g))}).observe(o),t.addEventListener("webglcontextlost",w=>{w.preventDefault(),H.stop()}),requestAnimationFrame(()=>o.classList.add("is-ready","is-webgl"))}(function(){const e=document.getElementById("topo-3d-canvas"),t=document.getElementById("topo-3d-wrap"),o=document.getElementById("outside");if(!e||!t||!o)return;let a=!1;function i(){if(a)return;a=!0;let n=!1;const s=g=>{n||(n=!0,oa(g||e,t,o))};if(!nt||!We){s();return}const d=setTimeout(()=>s(),8e3);wt().then(g=>{if(!n){clearTimeout(d),n=!0;try{sa(g,e,t,o)}catch(y){console.warn("[topo] WebGL init failed — Canvas 2D fallback.",y),n=!1,s(At(e))}}}).catch(()=>{clearTimeout(d),s()})}"IntersectionObserver"in window?new IntersectionObserver((n,s)=>{n[0].isIntersecting&&(s.disconnect(),i())},{rootMargin:"450px 0px"}).observe(o):i()})();function jt(e,t,o,a,i,n){if(!t||!e)return;e._swapTimer&&(clearTimeout(e._swapTimer),e._swapTimer=null);const s=e._swapSeq=(e._swapSeq||0)+1;if(R||t.getAttribute("src")===o){t.src=o,t.alt=a,i&&n&&(t.width=i,t.height=n),t.classList.remove("is-swapping");return}t.classList.add("is-swapping"),e._swapTimer=setTimeout(()=>{e._swapSeq===s&&(e._swapTimer=null,t.src=o,t.alt=a,i&&n&&(t.width=i,t.height=n),requestAnimationFrame(()=>{e._swapSeq===s&&t.classList.remove("is-swapping")}))},150)}(function(){const e=document.getElementById("academic-record");if(!e)return;const t=Array.from(e.querySelectorAll("[data-acad-card]"));function o(i,n){i.setAttribute("data-expanded",String(n));const s=i.querySelector("[data-acad-toggle]"),d=i.querySelector(".acad-toggle-label");s&&s.setAttribute("aria-expanded",String(n)),d&&(d.textContent=n?"Recolher −":"Detalhes +")}t.forEach(i=>{const n=i.querySelector("[data-acad-toggle]");n&&n.addEventListener("click",()=>{const s=i.getAttribute("data-expanded")!=="true";o(i,s)})});const a=e.querySelector(".acad-semesters");a&&(R?a.classList.add("is-lit"):new IntersectionObserver((i,n)=>{i[0].isIntersecting&&(a.classList.add("is-lit"),n.disconnect())},{threshold:.25}).observe(a))})();const ue=document.getElementById("case-modal"),Ae=document.getElementById("modal-scroll-body"),Rt=document.getElementById("modal-project-index"),ra=document.getElementById("modal-project-category"),lt=document.getElementById("modal-prev-btn"),ct=document.getElementById("modal-next-btn"),qt=document.getElementById("modal-close-btn");let me=0,Ye=null;const pt={bigbag:{accent:"#38BDF8",border:"rgba(56, 189, 248, 0.45)",glow:"rgba(56, 189, 248, 0.22)",badgeBg:"rgba(56, 189, 248, 0.10)"},fretefy:{accent:"#F59E0B",border:"rgba(245, 158, 11, 0.45)",glow:"rgba(245, 158, 11, 0.22)",badgeBg:"rgba(245, 158, 11, 0.10)"},agrobit:{accent:"#34D399",border:"rgba(52, 211, 153, 0.45)",glow:"rgba(52, 211, 153, 0.22)",badgeBg:"rgba(52, 211, 153, 0.10)"},iris:{accent:"#C6F135",border:"rgba(198, 241, 53, 0.48)",glow:"rgba(198, 241, 53, 0.22)",badgeBg:"rgba(198, 241, 53, 0.09)"}};(function(){const e=document.getElementById("works-carousel"),t=document.getElementById("works-carousel-viewport"),o=document.getElementById("works-carousel-track"),a=document.getElementById("works-carousel-dots"),i=document.getElementById("works-carousel-prev"),n=document.getElementById("works-carousel-next"),s=document.getElementById("works-carousel-status");if(!e||!t||!o||!a||!Q.length)return;function d(l,b){const E=(l.period||"").split(" · ")[0];let c="";return l.id==="iris"?c=`
          <div class="relative w-full h-[154px] rounded-[14px] overflow-hidden border border-limeTech/35 bg-[#EEEDE7] flex items-center justify-center p-2">
            <img src="assets/bit-2.webp?v=20261130b" alt="Protótipo Bit II do Projeto Íris" width="1107" height="843" loading="lazy" decoding="async" draggable="false" class="max-h-full max-w-full object-contain mix-blend-multiply select-none" />
          </div>`:l.id==="bigbag"?c=`
          <div class="relative w-full h-[154px] rounded-[14px] overflow-hidden border border-[#38BDF8]/35 bg-[#081310] p-1.5 flex flex-col">
            <div class="w-full h-full rounded-[9px] overflow-hidden border border-white/15 bg-[#0C1915] flex flex-col shadow-lg">
              <div class="h-4 px-2 bg-[#0C1915] border-b border-white/10 flex items-center justify-between shrink-0">
                <div class="flex items-center gap-1" aria-hidden="true">
                  <span class="w-1.5 h-1.5 rounded-full bg-white/25"></span>
                  <span class="w-1.5 h-1.5 rounded-full bg-white/25"></span>
                  <span class="w-1.5 h-1.5 rounded-full bg-white/25"></span>
                </div>
                <span class="font-mono text-[7.5px] text-white/55 tracking-wider">visao-executiva</span>
                <span class="font-mono text-[7px] text-[#34D399]">● REAL</span>
              </div>
              <div class="flex-1 overflow-hidden bg-white">
                <img src="assets/bigbag-real.webp?v=20261130b" alt="Print real da aplicação web de Triagem de Big Bags com dados sensíveis anonimizados" width="914" height="508" loading="lazy" decoding="async" draggable="false" class="w-full h-full object-cover object-left-top select-none" />
              </div>
            </div>
          </div>`:c=`
          <div class="relative w-full h-[154px] rounded-[14px] overflow-hidden border border-[#F59E0B]/35 bg-[#100D08] p-1.5 flex flex-col">
            <div class="w-full h-full rounded-[9px] overflow-hidden border border-white/15 bg-[#131C24] flex flex-col shadow-lg">
              <div class="h-4 px-2 bg-[#131C24] border-b border-white/10 flex items-center justify-between shrink-0">
                <div class="flex items-center gap-1" aria-hidden="true">
                  <span class="w-1.5 h-1.5 rounded-full bg-white/25"></span>
                  <span class="w-1.5 h-1.5 rounded-full bg-white/25"></span>
                  <span class="w-1.5 h-1.5 rounded-full bg-white/25"></span>
                </div>
                <span class="font-mono text-[7.5px] text-white/55 tracking-wider">painel-carregamento</span>
                <span class="font-mono text-[7px] text-[#F59E0B]">● REAL</span>
              </div>
              <div class="flex-1 overflow-hidden bg-white">
                <img src="assets/fretefy-real.webp?v=20261130b" alt="Print real do painel operacional de carregamento Fretefy com dados confidenciais anonimizados" width="1024" height="668" loading="lazy" decoding="async" draggable="false" class="w-full h-full object-cover object-top select-none" />
              </div>
            </div>
          </div>`,`
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-wider">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="px-1.5 py-0.5 rounded font-semibold text-[#050606] leading-none shrink-0" style="background:${b.accent};">${l.index}</span>
              <span class="font-semibold truncate" style="color:${b.accent};">${l.shortTag}</span>
            </div>
            <span class="text-muted shrink-0">${E}</span>
          </div>
          ${c}
        </div>`}function g(l){return l.id==="iris"?`
          <div class="h-full flex flex-col gap-3">
            <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest">
              <span class="text-limeTech flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-limeTech acad-node-pulse"></span>LABORATÓRIO HARDWARE · BIT I ↔ BIT II</span>
              <span data-deck-iris-tag class="text-muted">PORTÁTIL · 2 BATERIAS</span>
            </div>
            <div data-deck-iris-stage data-current-bit="bit2" class="specimen-stage relative rounded-2xl border border-limeTech/35 flex-1 min-h-[320px] w-full flex items-center justify-center p-3 pb-12">
              <div class="spec-grid-overlay absolute inset-0"></div>
              <span class="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 reticle-tl"></span>
              <span class="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 reticle-tr"></span>
              <span class="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 reticle-bl"></span>
              <span class="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 reticle-br"></span>
              <div class="w-full h-full flex items-center justify-center">
                <img data-deck-iris-img src="assets/bit-2.webp?v=20261130b" alt="Protótipo Bit II do Projeto Íris" width="1107" height="843" loading="lazy" decoding="async" draggable="false" class="specimen-img max-h-[310px] max-w-[92%] object-contain select-none" />
              </div>
              <div class="absolute bottom-2.5 left-3 z-20 inline-flex p-0.5 rounded-lg bg-carbon/95 border hairline-dark font-mono text-[10px]">
                <button type="button" data-deck-bit="bit1" class="px-2.5 py-1 rounded-md text-muted hover:text-ink transition-colors cursor-pointer">Bit I · REV.01</button>
                <button type="button" data-deck-bit="bit2" class="px-2.5 py-1 rounded-md bg-limeTech text-inkDark font-semibold transition-colors cursor-pointer">Bit II · REV.02</button>
              </div>
            </div>
            <div data-deck-iris-caption class="px-3.5 py-2.5 rounded-xl bg-carbon border hairline-dark font-mono text-[10.5px] text-ink/85 flex items-center justify-between gap-2">
              <span>REV.02 · Portátil e offline com Arduino Nano, 2 baterias e recarga embarcada</span>
              <span class="text-limeTech shrink-0">V OLIMPÍADA IFMG</span>
            </div>
          </div>`:l.id==="bigbag"?`
          <div class="h-full flex flex-col justify-between gap-3 rounded-2xl bg-[#070A0D] border border-[#38BDF8]/30 p-3.5 lg:p-4">
            <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest">
              <span class="text-[#38BDF8] flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-[#38BDF8] acad-node-pulse"></span>APLICAÇÃO REAL · BIG BAGS</span>
              <span class="text-muted">EM PRODUÇÃO · 2026</span>
            </div>

            <div class="flex-1 flex items-center justify-center group/bb">
              <div class="w-full rounded-xl overflow-hidden border border-white/15 bg-[#0C1915] shadow-[0_20px_44px_-16px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover/bb:scale-[1.01]">
                <div class="h-6 px-3 bg-[#0C1915] border-b border-white/10 flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1.5" aria-hidden="true">
                    <span class="w-2 h-2 rounded-full bg-white/20"></span>
                    <span class="w-2 h-2 rounded-full bg-white/20"></span>
                    <span class="w-2 h-2 rounded-full bg-white/20"></span>
                  </div>
                  <span class="font-mono text-[8.5px] tracking-wider text-white/55 truncate">big-bags · visao-executiva</span>
                  <span class="font-mono text-[8px] text-[#34D399] uppercase tracking-wider shrink-0">● EM PRODUÇÃO</span>
                </div>
                <img
                  src="assets/bigbag-real.webp?v=20261130b"
                  alt="Print real da aplicação web de Triagem de Big Bags com dados confidenciais anonimizados"
                  width="914"
                  height="508"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  class="w-full h-auto block select-none"
                />
              </div>
            </div>

            <div class="px-3.5 py-2.5 rounded-xl bg-carbon border hairline-dark font-mono text-[10px] text-ink/80 flex items-center justify-between gap-2">
              <span class="truncate">Print real em operação · dados confidenciais anonimizados</span>
              <span class="text-[#38BDF8] shrink-0">FIREBASE · R2 · IA</span>
            </div>
          </div>`:`
        <div class="h-full flex flex-col justify-between gap-3 rounded-2xl bg-[#0B0907] border border-[#F59E0B]/30 p-3.5 lg:p-4">
          <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest">
            <span class="text-[#F59E0B] flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B] acad-node-pulse"></span>PAINEL REAL · FRETEFY</span>
            <span class="text-muted">EXCEL · POWER QUERY</span>
          </div>

          <div class="flex-1 flex items-center justify-center group/fr">
            <div class="w-full rounded-xl overflow-hidden border border-white/15 bg-[#131C24] shadow-[0_20px_44px_-16px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover/fr:scale-[1.01]">
              <div class="h-6 px-3 bg-[#131C24] border-b border-white/10 flex items-center justify-between gap-2">
                <div class="flex items-center gap-1.5" aria-hidden="true">
                  <span class="w-2 h-2 rounded-full bg-white/20"></span>
                  <span class="w-2 h-2 rounded-full bg-white/20"></span>
                  <span class="w-2 h-2 rounded-full bg-white/20"></span>
                </div>
                <span class="font-mono text-[8.5px] tracking-wider text-white/55 truncate">fretefy · painel-carregamento</span>
                <span class="font-mono text-[8px] text-[#F59E0B] uppercase tracking-wider shrink-0">● POWER QUERY</span>
              </div>
              <img
                src="assets/fretefy-real.webp?v=20261130b"
                alt="Print real do painel operacional de carregamento Fretefy gerado em Excel e Power Query com dados confidenciais anonimizados"
                width="1024"
                height="668"
                loading="lazy"
                decoding="async"
                draggable="false"
                class="w-full max-h-[385px] object-contain bg-white block select-none"
              />
            </div>
          </div>

          <div class="px-3.5 py-2.5 rounded-xl bg-carbon border hairline-dark font-mono text-[10px] text-ink/80 flex items-center justify-between gap-2">
            <span class="truncate">Print real em operação · dados confidenciais anonimizados</span>
            <span class="text-limeTech font-semibold shrink-0">TPV &lt; 5 MIN</span>
          </div>
        </div>`}function y(l,b){if(b.id==="iris"){const E=l.querySelector("[data-deck-iris-stage]"),c=l.querySelector("[data-deck-iris-img]"),u=l.querySelector("[data-deck-iris-caption]"),L=l.querySelector("[data-deck-iris-tag]"),j=l.querySelectorAll("[data-deck-bit]");j.forEach(K=>{K.addEventListener("click",()=>{const ee=K.getAttribute("data-deck-bit"),ne=kt[ee];!ne||!E||!c||(E.setAttribute("data-current-bit",ee),jt(E,c,ne.src,ne.alt,ne.w,ne.h),L&&(L.textContent=ee==="bit1"?"ALIMENTAÇÃO EXTERNA":"PORTÁTIL · 2 BATERIAS"),u&&(u.innerHTML=ee==="bit1"?'<span>REV.01 · Processamento dedicado em Arduino Uno + shield em fenolite com alimentação externa</span><span class="text-limeTech shrink-0">IFMG OP</span>':'<span>REV.02 · Portátil e offline com Arduino Nano, 2 baterias e recarga embarcada</span><span class="text-limeTech shrink-0">V OLIMPÍADA IFMG</span>'),j.forEach(re=>{const ae=re.getAttribute("data-deck-bit")===ee;re.className=ae?"px-2.5 py-1 rounded-md bg-limeTech text-inkDark font-semibold transition-colors cursor-pointer":"px-2.5 py-1 rounded-md text-muted hover:text-ink transition-colors cursor-pointer"}))})})}}function T(l,b,E){const c=Q[l],u=pt[c.id]||{accent:"#C6F135",border:"rgba(198, 241, 53, 0.48)",glow:"rgba(198, 241, 53, 0.22)",badgeBg:"rgba(198, 241, 53, 0.09)"},L=String(Q.length).padStart(2,"0"),j=b===1;return`
        <article
          class="works-slide"
          data-track-idx="${b}"
          data-real-idx="${l}"
          data-clone="${E}"
          data-active="${j}"
          ${E?'aria-hidden="true"':`role="tabpanel" aria-label="Projeto ${c.index} de ${L}: ${c.name}"`}
          style="--case-accent:${u.accent}; --stage-border:${u.border}; --stage-glow:${u.glow};"
        >
          <div class="works-slide-card">
            <!-- Camada clicável nos slides laterais ("peek") para centralizá-los ao clicar -->
            <button
              type="button"
              class="works-slide-peek-shield"
              data-peek-track-idx="${b}"
              tabindex="${j?"-1":"0"}"
              aria-label="Centralizar projeto ${c.name}"
            ></button>

            <!-- MOBILE (<768px): Card vertical compacto cabendo em 1 tela com Expanding Pill Dots -->
            <div class="md:hidden flex flex-col justify-between h-full p-3.5 gap-2.5">
              <div class="space-y-2.5">
                ${d(c,u)}

                <div class="space-y-1">
                  <h3 class="font-display text-[1.08rem] font-extrabold text-ink tracking-tight leading-snug">${c.name}</h3>
                  <p class="text-[12px] text-ink/80 leading-snug">${c.cardSummary}</p>
                </div>

                <div class="p-2.5 rounded-r-xl border-l-2 space-y-0.5" style="background:${u.badgeBg}; border-left-color:${u.accent};">
                  <div class="font-mono text-[9px] font-semibold uppercase tracking-widest" style="color:${u.accent};">${c.resultLabel}</div>
                  <p class="text-[11.5px] text-ink/95 leading-snug">${c.cardResult}</p>
                </div>
              </div>

              <div class="pt-2.5 border-t hairline-dark space-y-2.5">
                <div class="flex flex-wrap gap-1 font-mono text-[9px] text-ink/80">
                  ${c.stack.slice(0,3).map(K=>`<span class="px-2 py-0.5 rounded bg-white/[0.06]">${K}</span>`).join("")}
                </div>
                <button
                  type="button"
                  data-open-project="${l}"
                  class="min-h-[42px] w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-mono text-[10px] font-semibold uppercase tracking-wider text-[#050606] cursor-pointer"
                  style="background:${u.accent};"
                >
                  <span>Abrir dossiê completo</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>

            <!-- DESKTOP/TABLET (>=768px): Palco rico 12 colunas com micro-lab vivo (~80% largura + peek lateral) -->
            <div class="hidden md:grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 p-5 lg:p-7 items-stretch h-full">
              <div class="lg:col-span-7 flex flex-col">
                ${g(c)}
              </div>

              <div class="lg:col-span-5 flex flex-col justify-between gap-4">
                <div class="space-y-3.5">
                  <div class="flex items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-widest">
                    <div class="flex items-center gap-2 min-w-0">
                      <span class="px-2 py-0.5 rounded font-semibold text-[#050606] shrink-0" style="background:${u.accent};">CASE ${c.index} / ${L}</span>
                      <span class="text-muted truncate">${c.period}</span>
                    </div>
                    <span class="font-mono text-[9.5px] uppercase tracking-wider shrink-0" style="color:${u.accent};">${c.shortTag}</span>
                  </div>

                  <div class="space-y-1.5">
                    <h3 class="font-display text-2xl lg:text-[1.92rem] font-extrabold text-ink tracking-tight leading-[1.06]">${c.name}</h3>
                    <p class="text-[13.5px] text-ink/80 leading-relaxed">${c.summary}</p>
                  </div>

                  <div class="grid grid-cols-3 divide-x divide-white/10 border-y hairline-dark py-2.5">
                    ${(c.highlights||[]).map((K,ee)=>`
                      <div class="${ee===0?"pr-3":ee===2?"pl-3":"px-3"} space-y-0.5 min-w-0">
                        <div class="font-mono text-[9px] uppercase tracking-wider text-muted truncate">${K.k}</div>
                        <div class="font-sans text-xs font-bold text-ink leading-snug">${K.v}</div>
                      </div>`).join("")}
                  </div>

                  <div class="space-y-2.5">
                    <div class="pl-3 border-l border-white/15 space-y-0.5">
                      <div class="font-mono text-[9px] uppercase tracking-widest text-muted">ANTES</div>
                      <p class="text-xs text-ink/[0.72] leading-relaxed">${c.before}</p>
                    </div>
                    <div class="p-3 rounded-r-xl border-l-2 space-y-1" style="background:${u.badgeBg}; border-left-color:${u.accent};">
                      <div class="font-mono text-[9.5px] font-semibold uppercase tracking-widest" style="color:${u.accent};">DEPOIS // ${c.resultLabel.replace(" //","")}</div>
                      <p class="text-xs text-ink/95 leading-relaxed">${c.after}</p>
                    </div>
                  </div>
                </div>

                <div class="pt-3.5 border-t hairline-dark space-y-3">
                  <div class="flex flex-wrap gap-1.5 font-mono text-[10px] text-ink/80">
                    ${c.stack.map(K=>`<span class="px-2 py-0.5 rounded bg-white/[0.05]">${K}</span>`).join("")}
                  </div>

                  <div class="flex flex-wrap items-center justify-between gap-3">
                    <span class="font-mono text-[10px] uppercase tracking-wider text-muted">${c.roleShort}</span>
                    <button
                      type="button"
                      data-open-project="${l}"
                      class="min-h-[42px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-[11px] font-semibold uppercase tracking-wider text-[#050606] transition-transform hover:-translate-y-0.5 cursor-pointer"
                      style="background:${u.accent};"
                    >
                      <span>Abrir dossiê completo</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>`}const A=Q.length,B=[{realIdx:A-1,isClone:!0},...Q.map((l,b)=>({realIdx:b,isClone:!1})),{realIdx:0,isClone:!0}];o.innerHTML=B.map((l,b)=>T(l.realIdx,b,l.isClone)).join("");const M=Array.from(o.querySelectorAll(".works-slide"));M.forEach((l,b)=>{y(l,Q[B[b].realIdx])}),a.innerHTML=Q.map((l,b)=>{const E=pt[l.id]||{accent:"#C6F135",glow:"rgba(198,241,53,0.35)"};return`
        <button
          type="button"
          role="tab"
          aria-selected="${b===0}"
          aria-label="Ir para projeto ${l.index}: ${l.name}"
          data-pill-idx="${b}"
          class="works-pill-dot"
          style="--pill-accent:${E.accent}; --pill-glow:${E.glow};"
        >
          <span class="works-pill-dot-bar" aria-hidden="true"></span>
        </button>`}).join("");const q=Array.from(a.querySelectorAll("[data-pill-idx]"));let r=1,x=null,I=!1;function k(l){return l<=0?A-1:l>=A+1?0:l-1}function C(l){const b=t.clientWidth,E=M[l];return!E||!b?0:(b-E.offsetWidth)/2-E.offsetLeft}function z(l){const b=Q[l],E=pt[b.id]||{accent:"#C6F135",glow:"rgba(198,241,53,0.22)"};if(e.style.setProperty("--active-accent",E.accent),e.style.setProperty("--active-glow",E.glow),q.forEach((c,u)=>{c.setAttribute("aria-selected",String(u===l))}),s){const c=String(A).padStart(2,"0");s.textContent=`${b.index} / ${c} · ${b.name.toUpperCase()}`}}function S(l,b=!1){M.forEach((E,c)=>{const u=c===l;b&&E.classList.add("is-jumping"),E.setAttribute("data-active",String(u));const L=E.querySelector(".works-slide-peek-shield");L&&L.setAttribute("tabindex",u?"-1":"0")}),b&&(o.offsetWidth,M.forEach(E=>E.classList.remove("is-jumping")))}function U(){if(r!==0&&r!==A+1)return!1;const l=r===0?A:1;return o.classList.add("is-jumping"),r=l,S(r,!0),o.style.transform=`translate3d(${C(r)}px, 0, 0)`,o.offsetWidth,o.classList.remove("is-jumping"),!0}function W(l,b=!0){x&&(clearTimeout(x),x=null),r=Math.max(0,Math.min(A+1,l));const E=k(r);if(!b||R){o.classList.add("is-jumping"),S(r,!0),o.style.transform=`translate3d(${C(r)}px, 0, 0)`,o.offsetWidth,o.classList.remove("is-jumping"),z(E),U();return}S(r,!1),z(E),o.style.transform=`translate3d(${C(r)}px, 0, 0)`,(r===0||r===A+1)&&(x=setTimeout(()=>{x=null,U()},650))}function J(l){(r===0||r===A+1)&&U(),W(r+l,!0)}o.addEventListener("transitionend",l=>{l.target!==o||l.propertyName!=="transform"||(r===0||r===A+1)&&(x&&(clearTimeout(x),x=null),U())}),o.addEventListener("click",l=>{const b=l.target.closest("[data-peek-track-idx]");if(!b)return;if(I){l.preventDefault();return}const E=Number(b.getAttribute("data-peek-track-idx"));!Number.isNaN(E)&&E!==r&&W(E,!0)}),q.forEach(l=>{l.addEventListener("click",()=>{const b=Number(l.getAttribute("data-pill-idx"));(r===0||r===A+1)&&U(),W(b+1,!0)})}),i?.addEventListener("click",()=>J(-1)),n?.addEventListener("click",()=>J(1));function H(l){if(l.key!=="ArrowLeft"&&l.key!=="ArrowRight"||document.body.classList.contains("is-modal-open"))return;const b=l.target&&l.target.tagName||"";if(b==="INPUT"||b==="TEXTAREA"||b==="SELECT"||l.target&&l.target.closest&&(l.target.closest("#experience")||l.target.closest("#academic")||l.target.closest("#toolbox")))return;const E=e.contains(document.activeElement),c=e.getBoundingClientRect(),u=c.top<window.innerHeight*.68&&c.bottom>window.innerHeight*.32;!E&&!u||(l.preventDefault(),J(l.key==="ArrowRight"?1:-1))}document.addEventListener("keydown",H);let w=!1,F=!1,O=null,v=0,m=0,f=0,$=0,P=0;t.addEventListener("pointerdown",l=>{l.pointerType==="mouse"&&l.button!==0||l.pointerType==="mouse"&&l.target.closest("button:not(.works-slide-peek-shield), a")||(l.pointerType==="mouse"&&l.preventDefault(),(r===0||r===A+1)&&U(),w=!0,F=!1,O=l.pointerId,v=l.clientX,m=l.clientY,f=0,$=performance.now(),P=C(r))}),t.addEventListener("pointermove",l=>{if(!w||l.pointerId!==O)return;const b=l.clientX-v,E=l.clientY-m;if(!F){if(Math.abs(E)>10&&Math.abs(E)>Math.abs(b)){w=!1,O=null;return}if(Math.abs(b)>8&&Math.abs(b)>Math.abs(E)*1.1){F=!0,t.classList.add("is-dragging"),o.classList.add("is-dragging");try{window.getSelection?.()?.removeAllRanges?.()}catch{}try{t.setPointerCapture(l.pointerId)}catch{}}else return}f=b,o.style.transform=`translate3d(${P+b}px, 0, 0)`});function D(l){if(!w||O!==null&&l.pointerId!==O)return;const b=F,E=f,c=Math.max(1,performance.now()-$);w=!1,F=!1,O=null,t.classList.remove("is-dragging"),o.classList.remove("is-dragging");try{t.releasePointerCapture(l.pointerId)}catch{}if(!b)return;I=!0,setTimeout(()=>{I=!1},160);const u=(M[r]?.offsetWidth||320)*.14,L=Math.abs(E)/c;E<-u||E<-28&&L>.35?W(r+1,!0):E>u||E>28&&L>.35?W(r-1,!0):W(r,!0)}t.addEventListener("pointerup",D),t.addEventListener("pointercancel",D);const N=()=>{(r===0||r===A+1)&&U(),o.classList.add("is-jumping"),o.style.transform=`translate3d(${C(r)}px, 0, 0)`,o.offsetWidth,o.classList.remove("is-jumping")};"ResizeObserver"in window?new ResizeObserver(()=>N()).observe(t):window.addEventListener("resize",N,{passive:!0}),"IntersectionObserver"in window&&new IntersectionObserver(l=>{l.some(b=>b.isIntersecting)&&N()},{rootMargin:"250px 0px"}).observe(e),z(0),requestAnimationFrame(()=>N())})(),(function(){const e=document.getElementById("experience"),t=document.getElementById("actech-scroll-track"),o=document.getElementById("actech-sticky-stage"),a=document.getElementById("actech-path-active"),i=document.getElementById("actech-path-bloom"),n=document.getElementById("actech-travel-spark"),s=document.getElementById("actech-nodes-layer"),d=document.getElementById("actech-dock-steps"),g=document.getElementById("actech-dock-meta"),y=document.getElementById("actech-dock-cases"),T=document.getElementById("actech-progress-readout"),A=document.getElementById("actech-mobile-timeline"),B=document.getElementById("actech-mobile-nodes"),M=document.getElementById("actech-mob-beam"),q=document.getElementById("actech-mob-spark"),r=document.getElementById("actech-modal"),x=r?r.querySelector(".actech-modal-panel"):null,I=document.getElementById("actech-modal-badge"),k=document.getElementById("actech-modal-period"),C=document.getElementById("actech-modal-body"),z=document.getElementById("actech-modal-close"),S=document.getElementById("actech-modal-prev"),U=document.getElementById("actech-modal-next");if(!e||!s&&!B)return;const W=1200,J=520,H=1e3,w=[{id:"aprendiz",num:"01",status:"CONCLUÍDA",period:"JUN/2024 – DEZ/2025",shortLabel:"01 · Aprendiz",role:"Jovem Aprendiz",area:"Actech · Operação & Processos Industriais",desc:"Base prática no chão de fábrica: cronoanálises em campo, controle de estoque e checklists, padronização no Qualyteam e diagnóstico de gargalos.",modalSummary:"Primeiro ciclo em ambiente industrial, construindo base sólida diretamente no chão de fábrica: medição de tempos reais, controle de estoque e embalagens, padronização documental e mapeamento de gargalos que abriram caminho para a digitalização.",frentes:[{num:"01",title:"Cronoanálises & indicadores em campo",detail:"Medi tempos diretamente no chão de fábrica com cronoanálises e levantei KPIs de desempenho de operadores e equipamentos na rotina produtiva."},{num:"02",title:"Estoque, embalagens & checklists",detail:"Acompanhei controle de estoque, organização de embalagens e listas de verificação de carregamento no fluxo diário da planta."},{num:"03",title:"Padronização documental no Qualyteam",detail:"Padronizei procedimentos operacionais e apoiei a organização e controle de documentos da área dentro do sistema Qualyteam."},{num:"04",title:"Mapeamento de gargalos & rastreabilidade",detail:"Mapeei gargalos reais da rotina física e apoiei iniciativas iniciais de rastreabilidade que prepararam a transição para o estágio."}],tags:["Cronoanálises","Qualyteam","Estoque & Checklists","KPIs"],projects:[],accent:"#F59E0B",t:.004,reachAt:.04,scrollTarget:.14,align:"left",isFuture:!1},{id:"estagio",num:"02",status:"ATUAL",period:"FEV/2026 – ATUAL",shortLabel:"02 · Estágio",role:"Estagiário de Embalagem & Expedição",area:"Actech · Processos, Dados & Digitalização",desc:"Evolução interna para a expedição: ETL do Fretefy (TPV < 5 min e 8 KPIs), sistema web de Triagem de Big Bags em nuvem, procedimentos e treinamento em área.",modalSummary:"Evolução interna para a área de Embalagem & Expedição, estruturando dados logísticos, automatizando planilhas e envios recorrentes e construindo aplicação web em nuvem para eliminar conferências manuais e dar visibilidade à operação.",frentes:[{num:"01",title:"Bases de carregamento & 8 KPIs (Fretefy)",detail:"Estruturei bases de carregamento do Fretefy em Power Query, gerando o TPV mensal em menos de 5 minutos e consolidando 8 indicadores operacionais."},{num:"02",title:"Sistema web de Triagem de Big Bags",detail:"Construí aplicação web em nuvem (HTML/CSS/JS, Firebase, Cloudflare R2 e Gemini API) centralizando apontamentos diários, evidências e rastreabilidade."},{num:"03",title:"Automação de planilhas & envios semanais",detail:"Automatizei tratamentos recorrentes e o disparo semanal de estoque, backlog e chegadas aos interessados via Power Automate e Apps Script."},{num:"04",title:"Rotina em área, padrões & treinamento",detail:"Acompanhei a rotina diretamente em área, redigi procedimentos operacionais claros e apoiei o treinamento da equipe na adoção dos fluxos digitais."}],tags:["Power Query","Firebase","Cloudflare R2","Gemini API","8 KPIs"],projects:[{id:"fretefy",index:"03",title:"Automação Fretefy",sub:"Power Query · TPV < 5 min · 8 KPIs",accent:"#F59E0B",icon:"etl"},{id:"bigbag",index:"02",title:"Triagem de Big Bags",sub:"Web · Firebase · R2 · Gemini API",accent:"#38BDF8",icon:"layers"}],accent:"#38BDF8",t:.305,reachAt:.305,scrollTarget:.4,align:"left",isFuture:!1},{id:"analista",num:"03",status:"EFETIVAÇÃO",period:"PRÓXIMO CICLO · EFETIVAÇÃO",shortLabel:"03 · Analista de Processos",role:"Analista de Processos",area:"Actech · Engenharia de Processos & Melhoria Contínua",desc:"Contratação na Actech como Analista de Processos, consolidando desenho de processos, melhoria contínua, indicadores e automação ponta a ponta.",modalSummary:"Próximo passo na Actech com efetivação como Analista de Processos, unindo vivência de chão de fábrica, domínio de dados e desenvolvimento de ferramentas digitais para estruturar e evoluir processos industriais ponta a ponta.",frentes:[{num:"01",title:"Desenho & padronização de processos",detail:"Mapeamento estruturado dos fluxos operacionais e logísticos, definindo padrões claros, enxutos e auditáveis para a planta."},{num:"02",title:"Melhoria contínua & redução de gargalos",detail:"Análise de tempos, perdas e variabilidade em campo para sustentar ganhos recorrentes de produtividade e confiabilidade."},{num:"03",title:"Governança de indicadores & dados",detail:"Consolidação de KPIs operacionais e rotinas automatizadas de tratamento de dados para acelerar decisões da gestão."},{num:"04",title:"Digitalização & automação em escala",detail:"Expansão de ferramentas web, integrações e fluxos automatizados conectando o chão de fábrica aos controles gerenciais."}],tags:["Efetivação","Processos","Melhoria Contínua","Indicadores"],projects:[],accent:"#C6F135",t:.785,reachAt:.785,scrollTarget:.9,align:"right",isFuture:!0}],F=[{id:"fretefy",label:"Case Fretefy ↗",accent:"#F59E0B",milestoneIdx:1},{id:"bigbag",label:"Case Big Bags ↗",accent:"#38BDF8",milestoneIdx:1}];let O=0,v=R?1:.14,m=v,f=0,$=null,P=0,D=null,N=null,l=!0;const b=[],E=[],c=[],u=[];function L(p){if(!C)return;P=(p%w.length+w.length)%w.length;const h=w[P];x&&x.style.setProperty("--stage-accent",h.accent),I&&(I.textContent=`${h.num} / 0${w.length}`,I.style.background=h.accent),k&&(k.textContent=h.period);const Y=h.projects.length?`
          <div class="space-y-2.5 pt-3.5 border-t hairline-dark">
            <div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
              <span class="text-muted">DOSSIÊS TÉCNICOS DESTA ETAPA</span>
              <span style="color:${h.accent};">ABRIR CASE COMPLETO</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${h.projects.map(_=>`
                <button
                  type="button"
                  data-actech-open-case="${_.id}"
                  class="group text-left p-2.5 rounded-xl bg-graphite border border-white/15 hover:border-white/35 flex items-center gap-3 transition-all cursor-pointer"
                >
                  <div class="w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105" style="background:${_.accent}14; border-color:${_.accent}45; color:${_.accent};">
                    ${_.icon==="etl"?`<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h5v5H4V6zm11 0h5v5h-5V6zM9.5 15h5v5h-5v-5z" />
                          <path stroke-linecap="round" stroke-linejoin="round" d="M9 8.5h6M12 8.5V15" />
                        </svg>`:`<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4L3.5 8.5 12 13l8.5-4.5L12 4z" />
                          <path stroke-linecap="round" stroke-linejoin="round" d="M3.5 12.5L12 17l8.5-4.5" />
                          <path stroke-linecap="round" stroke-linejoin="round" d="M3.5 16.5L12 21l8.5-4.5" />
                        </svg>`}
                  </div>
                  <div class="min-w-0 flex-1 space-y-0.5">
                    <div class="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-wider">
                      <span class="px-1.5 py-0.5 rounded font-semibold text-[#050606] leading-none" style="background:${_.accent};">${_.index}</span>
                      <span class="text-muted truncate">DOSSIÊ</span>
                    </div>
                    <div class="font-display text-sm font-bold text-ink truncate group-hover:text-limeTech transition-colors">${_.title}</div>
                    <div class="font-mono text-[9.5px] text-muted truncate">${_.sub}</div>
                  </div>
                  <span class="font-mono text-xs font-semibold shrink-0" style="color:${_.accent};">↗</span>
                </button>
              `).join("")}
            </div>
          </div>`:"";C.innerHTML=`
        <div class="space-y-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold uppercase tracking-wider border" style="color:${h.accent}; border-color:${h.accent}66; background:${h.accent}18;">
              ${h.isFuture?'<span class="w-1.5 h-1.5 rounded-full bg-limeTech acad-node-pulse"></span>':""}
              <span>${h.status}</span>
            </span>
            <span class="font-mono text-[11px] text-muted">${h.area}</span>
          </div>
          <h3 id="actech-modal-title" class="font-display text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-tight">${h.role}</h3>
          <p class="text-[13.5px] sm:text-sm text-ink/85 leading-relaxed">${h.modalSummary}</p>
        </div>

        <div class="space-y-2.5">
          <div class="font-mono text-[10px] uppercase tracking-[0.14em]" style="color:${h.accent};">
            FRENTES DE ATUAÇÃO &amp; ENTREGAS
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${h.frentes.map(_=>`
              <article class="p-3.5 rounded-xl bg-graphite/90 border border-white/10 space-y-1.5">
                <div class="flex items-center gap-2">
                  <span class="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded text-[#050606] leading-none" style="background:${h.accent};">${_.num}</span>
                  <h4 class="font-display text-[13.5px] font-bold text-ink leading-snug">${_.title}</h4>
                </div>
                <p class="text-xs text-ink/[0.78] leading-relaxed">${_.detail}</p>
              </article>
            `).join("")}
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          ${h.tags.map(_=>`<span class="px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/10 font-mono text-[10px] text-ink/85">${_}</span>`).join("")}
        </div>

        ${Y}
      `,C.scrollTop=0,C.querySelectorAll("[data-actech-open-case]").forEach(_=>{_.addEventListener("click",()=>{const X=_.getAttribute("data-actech-open-case"),te=Q.findIndex(le=>le.id===X);te>=0&&(K(!0),Se(te))})})}function j(p){r&&(D=document.activeElement,$e(!0),L(p),r.setAttribute("data-open","true"),r.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",setTimeout(()=>z&&z.focus(),50))}function K(p=!1){!r||r.getAttribute("data-open")!=="true"||(r.setAttribute("data-open","false"),r.setAttribute("aria-hidden","true"),p||(document.body.style.overflow="",$e(!1),D&&typeof D.focus=="function"&&D.focus()))}r&&(z?.addEventListener("click",()=>K(!1)),S?.addEventListener("click",()=>L(P-1)),U?.addEventListener("click",()=>L(P+1)),r.addEventListener("click",p=>{p.target===r&&K(!1)}),document.addEventListener("keydown",p=>{r.getAttribute("data-open")==="true"&&(p.key==="Escape"?(p.preventDefault(),K(!1)):p.key==="ArrowRight"?(p.preventDefault(),L(P+1)):p.key==="ArrowLeft"&&(p.preventDefault(),L(P-1)))}));function ee(){if(!a)return!1;if(O>0)return!0;try{const p=a.getTotalLength();if(p>10)return O=p,ne(),!0}catch{}return!1}function ne(){!a||O<=0||w.forEach((p,h)=>{const Y=b[h];if(!Y)return;const _=a.getPointAtLength(p.t*O);Y.style.setProperty("--node-x",`${_.x/W*100}%`),Y.style.setProperty("--node-y",`${_.y/J*100}%`)})}function re(p){const h=w[p];if(!h||!t)return;if($=null,R||window.innerWidth<1024){f=p,ie(p,1);return}const Y=56,_=window.scrollY+t.getBoundingClientRect().top,X=window.innerHeight||900,te=Math.max(1,t.offsetHeight-(X-Y)),le=Math.max(0,Math.min(1,(h.scrollTarget-.14)/.86)),ve=_-Y+le*te;window.scrollTo({top:Math.max(0,ve),behavior:"smooth"})}function ae(){s&&(s.innerHTML=w.map((p,h)=>`
        <div
          class="actech-node actech-node--align-${p.align}"
          data-actech-node="${h}"
          data-reached="${h===0||R?"true":"false"}"
          data-active="${h===0?"true":"false"}"
          data-future="${p.isFuture?"true":"false"}"
          style="--node-accent:${p.accent};"
        >
          <span class="actech-node-stem" aria-hidden="true"></span>
          <button
            type="button"
            class="actech-node-dot-btn"
            data-actech-open-stage="${h}"
            aria-label="Abrir detalhes da etapa ${p.num}: ${p.role}"
          >
            <span class="actech-node-dot-halo" aria-hidden="true"></span>
            <span class="actech-node-dot-core" aria-hidden="true"></span>
          </button>
          <div
            class="actech-node-callout"
            role="button"
            tabindex="0"
            data-actech-open-stage="${h}"
            aria-label="Ler detalhes completos de ${p.role}"
          >
            <div class="actech-callout-period">
              ${p.isFuture?`<span class="inline-flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-limeTech acad-node-pulse"></span><span>${p.period}</span></span>`:`<span>${p.period}</span>`}
            </div>
            <h3 class="actech-callout-role">${p.role}</h3>
            <p class="actech-callout-desc">${p.desc}</p>
            <span class="actech-callout-more">
              <span>Ler detalhes</span>
              <span class="actech-callout-more-arrow" aria-hidden="true">↗</span>
            </span>
          </div>
        </div>
      `).join(""),b.length=0,s.querySelectorAll("[data-actech-node]").forEach((p,h)=>{b.push(p),p.addEventListener("mouseenter",()=>{$=h,ie(h,v)}),p.addEventListener("mouseleave",()=>{$=null,ie(f,v)})}),s.querySelectorAll("[data-actech-open-stage]").forEach(p=>{p.addEventListener("click",()=>{j(Number(p.getAttribute("data-actech-open-stage")))}),p.addEventListener("keydown",h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),j(Number(p.getAttribute("data-actech-open-stage"))))})}),d&&(d.innerHTML=w.map((p,h)=>`
          <button
            type="button"
            role="tab"
            aria-selected="${h===0?"true":"false"}"
            data-actech-dock-step="${h}"
            class="actech-dock-pill"
            style="--pill-accent:${p.accent};"
          >
            <span class="w-1.5 h-1.5 rounded-full" style="background:${p.accent};"></span>
            <span>${p.shortLabel}</span>
          </button>
        `).join(""),E.length=0,d.querySelectorAll("[data-actech-dock-step]").forEach(p=>{E.push(p),p.addEventListener("click",()=>{const h=Number(p.getAttribute("data-actech-dock-step"));h===f?j(h):re(h)})})),y&&(y.innerHTML=`
          <button
            type="button"
            id="actech-dock-read-btn"
            class="actech-dock-case-btn"
            data-highlighted="true"
            style="--case-accent:#C6F135;"
          >
            <span>Ler etapa ↗</span>
          </button>
          ${F.map(p=>`
            <button
              type="button"
              data-open-project-by-id="${p.id}"
              data-actech-case-idx="${p.milestoneIdx}"
              data-highlighted="false"
              class="actech-dock-case-btn"
              style="--case-accent:${p.accent};"
            >
              <span>${p.label}</span>
            </button>
          `).join("")}
        `,document.getElementById("actech-dock-read-btn")?.addEventListener("click",()=>{j($!==null?$:f)}),c.length=0,y.querySelectorAll("[data-actech-case-idx]").forEach(p=>{c.push(p)})))}function Ie(){B&&(B.innerHTML=w.map((p,h)=>`
        <article
          class="actech-mob-item"
          data-actech-mob-item="${h}"
          data-reached="${h===0||R?"true":"false"}"
          style="--node-accent:${p.accent};"
        >
          <span class="actech-mob-dot" aria-hidden="true"></span>
          <span class="actech-mob-tick" aria-hidden="true"></span>

          <div
            class="actech-mob-card-trigger space-y-1.5"
            role="button"
            tabindex="0"
            data-actech-mob-open="${h}"
            aria-label="Abrir detalhes completos de ${p.role}"
          >
            <div class="inline-flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.13em] font-semibold" style="color:${p.accent};">
              ${p.isFuture?'<span class="w-1.5 h-1.5 rounded-full bg-limeTech acad-node-pulse"></span>':""}
              <span>${p.num} // ${p.period}</span>
            </div>
            <h3 class="font-display text-lg sm:text-xl font-bold text-ink leading-snug">${p.role}</h3>
            <p class="text-[13px] sm:text-sm text-ink/[0.78] leading-relaxed">${p.desc}</p>
            <div class="flex flex-wrap items-center gap-1.5 pt-1">
              ${p.tags.slice(0,4).map(Y=>`<span class="px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 font-mono text-[9.5px] text-ink/80">${Y}</span>`).join("")}
              <span class="actech-callout-more !mt-0 ml-0.5" style="--node-accent:${p.accent}; color:${p.accent}; border-color:${p.accent}66;">
                <span>Ler detalhes</span>
                <span aria-hidden="true">↗</span>
              </span>
            </div>
          </div>
        </article>
      `).join(""),u.length=0,B.querySelectorAll("[data-actech-mob-item]").forEach(p=>u.push(p)),B.querySelectorAll("[data-actech-mob-open]").forEach(p=>{p.addEventListener("click",()=>{j(Number(p.getAttribute("data-actech-mob-open")))}),p.addEventListener("keydown",h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),j(Number(p.getAttribute("data-actech-mob-open"))))})}))}function ie(p,h){const Y=w[p]||w[0];b.forEach((X,te)=>{const le=R||h>=w[te].reachAt-.005;X.setAttribute("data-reached",le?"true":"false"),X.setAttribute("data-active",te===p?"true":"false")}),E.forEach((X,te)=>{X.setAttribute("aria-selected",te===p?"true":"false")}),g&&(g.innerHTML=Y.tags.slice(0,4).map(X=>`<span class="px-2 py-0.5 rounded bg-white/[0.045] border border-white/10 font-mono text-[9.5px] text-ink/80 whitespace-nowrap">${X}</span>`).join(""));const _=document.getElementById("actech-dock-read-btn");_&&_.style.setProperty("--case-accent",Y.accent),c.forEach(X=>{const te=Number(X.getAttribute("data-actech-case-idx"));X.setAttribute("data-highlighted",te===p?"true":"false")}),T&&(T.textContent=`ETAPA ${Y.num} / 0${w.length}`)}function he(p){if(!a||!i||!ee())return;const h=Math.max(.008,Math.min(1,p)),Y=H*(1-h);a.style.strokeDashoffset=String(Y),i.style.strokeDashoffset=String(Y);const _=a.getPointAtLength(h*O),X=_.x/W*100,te=_.y/J*100;n&&(n.style.left=`${X}%`,n.style.top=`${te}%`,n.setAttribute("data-visible",h>.015?"true":"false")),o&&(o.style.setProperty("--beam-x",`${X}%`),o.style.setProperty("--beam-y",`${te}%`));let le=0;for(let ve=w.length-1;ve>=0;ve--)if(h>=w[ve].reachAt-.005){le=ve;break}f=le,ie($!==null?$:f,h)}function Be(){if(!A||!M)return;if(R){M.style.transform="scaleY(1)",q&&(q.style.top="100%"),u.forEach(X=>X.setAttribute("data-reached","true"));return}const p=A.getBoundingClientRect(),h=(window.innerHeight||800)*.62,Y=(h-p.top)/Math.max(1,p.height),_=Math.max(.06,Math.min(1,Y));M.style.transform=`scaleY(${_})`,q&&(q.style.top=`${_*100}%`),u.forEach((X,te)=>{const le=X.getBoundingClientRect(),ve=te===0||le.top<=h+26||_>=.96;X.setAttribute("data-reached",ve?"true":"false")})}function _e(){if(R)return 1;if(!t)return .14;const p=t.getBoundingClientRect(),h=window.innerHeight||900,Y=56,_=Math.max(1,p.height-(h-Y));if(p.top>Y){const te=h*.72;return .03+Math.max(0,Math.min(1,(te-p.top)/Math.max(1,te-Y)))*.11}const X=Y-p.top;return .14+Math.max(0,Math.min(1,X/_))*.86}function Ve(){if(N=null,!document.body.classList.contains("is-modal-open"))if(window.innerWidth>=1024){m=_e();const p=m-v;Math.abs(p)<5e-4||R?(v=m,he(v)):(v+=p*.16,he(v),N=requestAnimationFrame(Ve))}else Be()}function V(){!l&&window.innerWidth>=1024||N||(N=requestAnimationFrame(Ve))}ae(),Ie(),"IntersectionObserver"in window&&new IntersectionObserver(p=>{l=p.some(h=>h.isIntersecting),l&&(ee(),V())},{rootMargin:"260px 0px"}).observe(e),window.addEventListener("scroll",V,{passive:!0}),window.addEventListener("resize",()=>{O=0,ee(),V()},{passive:!0}),requestAnimationFrame(()=>{ee(),window.innerWidth>=1024?(v=_e(),m=v,he(v)):Be()})})(),document.addEventListener("click",e=>{const t=e.target.closest("[data-open-project]");if(t){Se(Number(t.getAttribute("data-open-project")));return}const o=e.target.closest("[data-open-project-by-id]");if(o){const a=o.getAttribute("data-open-project-by-id"),i=Q.findIndex(n=>n.id===a);i>=0?Se(i):It[a]&&Se(It[a])}});let Xe=[];function zt(){Xe.forEach(e=>{try{e()}catch{}}),Xe=[]}function Je(e,t,o,a,i=""){const n=a.accent||"#C6F135",s=!!a.isConcept,d=s?"01 // DESAFIO DO HACKATHON":"01 // PROBLEMA",g=s?"02 // ATUAÇÃO NA IDEAÇÃO":a.id==="iris"?"02 // ATUAÇÃO NA SOLUÇÃO":"02 // O QUE CONSTRUÍ",y=s?"03 // CONCEITO PROPOSTO":a.resultLabel==="RESULTADO //"?"03 // RESULTADO (ANTES / DEPOIS)":"03 // ENTREGA (ANTES / DEPOIS)",T=s?"Cenário":"Antes",A=s?"Proposta":"Depois",B=a.metric?`<div class="pt-1.5"><span class="inline-flex items-center px-2.5 py-1 rounded-md bg-graphite border hairline-dark font-mono text-[10px] font-semibold" style="color:${n};">${a.metric}</span></div>`:"";return`
      <div class="rounded-2xl bg-graphite border hairline-dark p-4 sm:p-7 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b hairline-dark pb-4">
          <div>
            <div class="font-mono text-[10.5px] uppercase tracking-[0.14em] font-semibold" style="color:${n};">${t}</div>
            <h4 class="font-display text-lg sm:text-xl font-bold text-ink mt-1">${o}</h4>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            ${i}
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <!-- Esquerda: Torre 3D interativa em camadas -->
          <div class="lg:col-span-6 flex">
            <div id="${e}-iso-stage" class="iso-stage w-full">
              <div class="iso-stage__grid" aria-hidden="true"></div>
              <div class="iso-stage__hud">
                <div class="flex items-center gap-2">
                  <span id="${e}-counter" class="px-2 py-0.5 rounded bg-carbon/90 border border-limeTech/40 font-mono text-[9.5px] font-semibold text-limeTech tabular-nums">01/04</span>
                  <span class="font-mono text-[9.5px] uppercase tracking-widest text-muted hidden sm:inline">FLUXO 3D · ARRASTE</span>
                </div>
                <div class="iso-live-pill" aria-hidden="true">
                  <span class="iso-live-dot acad-node-pulse"></span>
                  <span>Auto-Fluxo</span>
                </div>
              </div>

              <div id="${e}-iso-stack" class="iso-stack" role="region" aria-label="${o}"></div>

              <div id="${e}-live-note" class="iso-stage__readout">
                <span class="text-limeTech font-semibold truncate">01</span>
                <span class="truncate">Carregando fluxo...</span>
              </div>

              <div class="iso-stage__progress" aria-hidden="true">
                <div id="${e}-progress-bar" class="iso-stage__progress-fill"></div>
              </div>
            </div>
          </div>

          <!-- Direita: Narrativa Problema → O que construí → Resultado (Antes / Depois) -->
          <div class="lg:col-span-6 flex flex-col justify-between gap-3">
            <article class="dossier-narrative-card p-4 sm:p-5 rounded-xl bg-carbon border hairline-dark border-l-2 border-l-[#F59E0B]/85 space-y-1.5 flex-1 flex flex-col justify-center">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-[10px] uppercase tracking-widest text-[#F59E0B] font-semibold">${d}</span>
                <svg class="w-3.5 h-3.5 text-[#F59E0B]/85 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.3 3.8L2.8 17a2 2 0 001.7 3h15a2 2 0 001.7-3L13.7 3.8a2 2 0 00-3.4 0z" />
                </svg>
              </div>
              <p class="text-xs sm:text-[13.5px] text-ink/85 leading-relaxed">${a.problem}</p>
            </article>

            <article class="dossier-narrative-card p-4 sm:p-5 rounded-xl bg-carbon border hairline-dark border-l-2 border-l-[#38BDF8]/85 space-y-1.5 flex-1 flex flex-col justify-center">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8] font-semibold">${g}</span>
                <svg class="w-3.5 h-3.5 text-[#38BDF8]/85 shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 9l-4 3 4 3m8-6l4 3-4 3M14 5l-4 14" />
                </svg>
              </div>
              <p class="text-xs sm:text-[13.5px] text-ink/90 leading-relaxed">${a.built}</p>
            </article>

            <article class="dossier-narrative-card p-4 sm:p-5 rounded-xl bg-carbon border hairline-dark border-l-2 space-y-2.5 flex-1 flex flex-col justify-center" style="border-left-color:${n};">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-[10px] uppercase tracking-widest font-semibold" style="color:${n};">${y}</span>
                <svg class="w-3.5 h-3.5 shrink-0" style="color:${n};" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs leading-relaxed">
                <div class="p-2.5 rounded-lg bg-graphite/80 border hairline-dark space-y-1">
                  <div class="font-mono text-[9.5px] uppercase tracking-wider text-muted">${T}</div>
                  <p class="text-ink/80">${a.before}</p>
                </div>
                <div class="p-2.5 rounded-lg bg-graphite/80 border space-y-1" style="border-color:color-mix(in srgb, ${n} 38%, transparent);">
                  <div class="font-mono text-[9.5px] uppercase tracking-wider font-semibold" style="color:${n};">${A}</div>
                  <p class="text-ink/95">${a.after}</p>
                </div>
              </div>
              ${B}
            </article>
          </div>
        </div>
      </div>
    `}function Ze(e,t,o){const a=document.getElementById(`${e}-iso-stage`),i=document.getElementById(`${e}-iso-stack`),n=a?a.querySelector(".iso-stage__grid"):null,s=document.getElementById(`${e}-counter`),d=document.getElementById(`${e}-live-note`),g=document.getElementById(`${e}-progress-bar`);if(!a||!i)return;const y=3200,T=t;let A=0,B=null,M=[],q=[],r=null,x=null,I=0;function k(){const H=T.length,w=H>4,F=w?74:84;return{total:H,dense:w,stepY:F,spanH:(H-1)*F}}function C(){g&&(g.classList.remove("is-running"),g.style.animationDuration=`${y}ms`,!R&&(g.offsetWidth,g.classList.add("is-running")))}function z(){B&&(clearInterval(B),B=null),!R&&(C(),B=setInterval(()=>{document.hidden||U(A+1)},y))}function S(){const{total:H,dense:w,stepY:F,spanH:O}=k();a.setAttribute("data-dense",String(w));const v=T.map((m,f)=>`<span class="iso-spine__tick" data-tick-idx="${f}" style="top:${f*F}px;"></span>`).join("");i.innerHTML=`<div class="iso-spine" style="height:${O}px;" aria-hidden="true"><div class="iso-spine__pulse"></div>`+v+'<div class="iso-spine__sync"></div><div class="iso-spine__beacon"></div></div>'+T.map((m,f)=>`
            <button
              type="button"
              data-iso-idx="${f}"
              data-active="false"
              class="iso-plate"
            >
              <span class="iso-plate__link" aria-hidden="true"></span>
              <span class="iso-plate__side iso-plate__side--bottom" aria-hidden="true"></span>
              <span class="iso-plate__side iso-plate__side--left" aria-hidden="true"></span>
              <span class="iso-plate__side iso-plate__side--right" aria-hidden="true"></span>
              <span class="iso-plate__specular" aria-hidden="true"></span>
              <div class="iso-plate__content">
                <div class="iso-plate__left">
                  <span class="iso-plate__badge">${m.code}</span>
                  <div class="iso-plate__titles">
                    <span class="iso-plate__name">${m.name}</span>
                    <span class="iso-plate__tech">${m.tech}</span>
                  </div>
                </div>
                <div class="iso-plate__right">
                  <span class="iso-plate__code">${o}</span>
                  <span class="iso-plate__dot" aria-hidden="true"></span>
                </div>
              </div>
            </button>`).join(""),M=Array.from(i.querySelectorAll(".iso-plate")),q=Array.from(i.querySelectorAll(".iso-spine__tick")),r=i.querySelector(".iso-spine__beacon"),x=i.querySelector(".iso-spine__sync"),M.forEach(m=>{m.addEventListener("click",f=>{if(performance.now()<I){f.preventDefault(),f.stopPropagation();return}U(Number(m.getAttribute("data-iso-idx"))),z()})}),s&&(s.textContent=`01/${String(H).padStart(2,"0")}`)}function U(H){A=(H+T.length)%T.length;const{total:w,stepY:F}=k(),O=(w-1)/2;M.forEach((f,$)=>{const P=$===A,D=($-O)*F;let N=0,l=D,b=0,E=.975,c=.84;P?(N=14,l=D,b=18,E=1,c=1):$<A?(l=D-5,b=-4,c=.74):(l=D+5,b=-4,c=.74),f.setAttribute("data-active",String(P)),f.style.setProperty("--plate-x",`${N}px`),f.style.setProperty("--plate-y",`${l.toFixed(1)}px`),f.style.setProperty("--plate-z",`${b}px`),f.style.setProperty("--plate-s",String(E)),f.style.setProperty("--plate-op",String(c)),f.style.zIndex=String(P?30:10+$)});const v=A*F;q.forEach((f,$)=>{f.classList.toggle("is-active",$===A),f.classList.toggle("is-passed",$<A)}),r&&(r.style.transform=`translate3d(-50%, ${v.toFixed(1)}px, 0)`),x&&!R&&(x.style.setProperty("--sync-y",`${v.toFixed(1)}px`),x.classList.remove("is-firing"),x.offsetWidth,x.classList.add("is-firing")),s&&(s.textContent=`${String(A+1).padStart(2,"0")}/${String(w).padStart(2,"0")}`);const m=T[A];d&&m&&(d.innerHTML=`
          <span class="text-limeTech font-semibold shrink-0">${o} ${m.code}</span>
          <span class="text-ink/85 truncate">${m.io}</span>
        `),C()}let W=null;const J=[];if(!R){let H=function(){i.style.transform=`rotateX(${l.toFixed(2)}deg) rotateY(${b.toFixed(2)}deg)`,n&&(n.style.transform=`rotateX(${(62+(l-v.rx)*.4).toFixed(2)}deg) rotateZ(${(-14+(b-v.ry)*.35).toFixed(2)}deg) translateZ(-130px)`);const V=Z(50+(b-v.ry)*1.6,10,90);i.style.setProperty("--iso-spec-pos",`${V.toFixed(1)}%`)},w=function(){!E&&(Math.abs(D)>.015||Math.abs(N)>.015)&&(m=Z(m+D,-16-v.rx,24-v.rx),f=Z(f+N,-32-v.ry,16-v.ry),D*=.88,N*=.88);const V=Z(v.rx+m+$,-16,24),p=Z(v.ry+f+P,-32,16),h=E?.24:.1;l+=(V-l)*h,b+=(p-b)*h,H(),E||Math.abs(V-l)>.02||Math.abs(p-b)>.02||Math.abs(D)>.015||Math.abs(N)>.015?W=requestAnimationFrame(w):(l=V,b=p,D=N=0,H(),W=null)},F=function(){W||(W=requestAnimationFrame(w))};const O=()=>{const V=window.innerWidth<=640;return{rx:V?4:6,ry:V?-6:-10}};let v=O(),m=0,f=0,$=0,P=0,D=0,N=0,l=v.rx,b=v.ry,E=!1,c=null,u=!1,L=0,j=0,K=0,ee=0;const ne=V=>{V.button&&V.button!==0||(E=!0,c=V.pointerId,u=!1,L=K=V.clientX,j=ee=V.clientY,D=N=0)},re=V=>{if(E&&V.pointerId===c){const p=V.clientX-K,h=V.clientY-ee;if(K=V.clientX,ee=V.clientY,!u&&Math.hypot(V.clientX-L,V.clientY-j)>5){u=!0,a.classList.add("is-dragging");try{a.setPointerCapture(V.pointerId)}catch{}}if(u){const Y=p*.25,_=-h*.2;f=Z(f+Y,-32-v.ry,16-v.ry),m=Z(m+_,-16-v.rx,24-v.rx),N=Y*.45,D=_*.45,F()}return}if(de&&Ee&&V.pointerType==="mouse"&&!E&&!ye){ae||(ae=a.getBoundingClientRect());const p=Z((V.clientX-ae.left)/ae.width-.5,-.5,.5);$=-Z((V.clientY-ae.top)/ae.height-.5,-.5,.5)*5,P=p*7,F()}};let ae=null;const Ie=()=>{ae=a.getBoundingClientRect()},ie=V=>{if(!(!E||V&&V.pointerId!==c)&&(E=!1,c=null,u)){I=performance.now()+240,a.classList.remove("is-dragging");try{V&&a.hasPointerCapture(V.pointerId)&&a.releasePointerCapture(V.pointerId)}catch{}F()}},he=()=>{ae=null,$=0,P=0,E||F()},Be=()=>{m=f=D=N=0,F()},_e=()=>{ae=null,v=O(),F()},Ve=V=>{E&&re(V)};a.addEventListener("pointerenter",Ie,{passive:!0}),a.addEventListener("pointerdown",ne),a.addEventListener("pointermove",re,{passive:!0}),a.addEventListener("pointerleave",he),a.addEventListener("dblclick",Be),window.addEventListener("pointermove",Ve,{passive:!0}),window.addEventListener("pointerup",ie),window.addEventListener("pointercancel",ie),window.addEventListener("resize",_e),J.push(()=>{a.removeEventListener("pointerenter",Ie),a.removeEventListener("pointerdown",ne),a.removeEventListener("pointermove",re),a.removeEventListener("pointerleave",he),a.removeEventListener("dblclick",Be),window.removeEventListener("pointermove",Ve),window.removeEventListener("pointerup",ie),window.removeEventListener("pointercancel",ie),window.removeEventListener("resize",_e)}),H()}Xe.push(()=>{B&&clearInterval(B),W&&cancelAnimationFrame(W),J.forEach(H=>{try{H()}catch{}})}),S(),U(0),z()}function da(e){return`
      <div class="space-y-6">
        <div class="rounded-2xl bg-graphite border hairline-dark p-4 sm:p-7 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b hairline-dark pb-4">
            <div>
              <div class="font-mono text-[11px] text-limeTech uppercase tracking-widest">ESTÁGIO DE PROTÓTIPOS · BIT I ↔ BIT II</div>
              <h4 class="font-display text-lg sm:text-xl font-bold text-ink mt-1">Protótipos &amp; Rio Innovation Week 2023</h4>
            </div>
            <div class="inline-flex p-1 rounded-lg bg-carbon border hairline-dark font-mono text-xs">
              <button type="button" data-modal-bit="bit1" class="modal-bit-btn px-3 py-1.5 rounded-md text-muted hover:text-ink">Bit I · REV.01</button>
              <button type="button" data-modal-bit="bit2" class="modal-bit-btn px-3 py-1.5 rounded-md bg-limeTech text-inkDark font-semibold">Bit II · REV.02</button>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div class="lg:col-span-7 flex flex-col gap-3">
              <div id="modal-specimen-stage" data-spec-grid="true" data-current-bit="bit2" class="specimen-stage rounded-xl border border-black/20 aspect-[4/3] w-full flex items-center justify-center p-2.5 sm:p-3 cursor-default">
                <div class="specimen-tilt-layer relative w-full h-full flex items-center justify-center">
                  <div class="spec-grid-overlay specimen-layer-grid absolute inset-0"></div>
                  <div class="specimen-shadow" aria-hidden="true"></div>
                  <span class="pointer-events-none absolute top-2 left-2 w-3.5 h-3.5 reticle-tl specimen-layer-reticle"></span>
                  <span class="pointer-events-none absolute top-2 right-2 w-3.5 h-3.5 reticle-tr specimen-layer-reticle"></span>
                  <span class="pointer-events-none absolute bottom-2 left-2 w-3.5 h-3.5 reticle-bl specimen-layer-reticle"></span>
                  <span class="pointer-events-none absolute bottom-2 right-2 w-3.5 h-3.5 reticle-br specimen-layer-reticle"></span>
                  <div class="specimen-layer-proto relative w-full h-full flex items-center justify-center">
                    <img id="modal-specimen-img" src="assets/bit-2.webp?v=20261130b" alt="Protótipo Bit II do Projeto Íris" width="1107" height="843" decoding="async" class="specimen-img max-h-[94%] max-w-[94%] object-contain select-none" />
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <button type="button" data-modal-bit="bit1" data-modal-bit-card="bit1" data-active="false" class="bit-spec-card p-3 rounded-xl bg-carbon border hairline-dark hover:border-limeTech text-left flex items-center gap-3 transition-colors">
                  <img src="assets/bit-1.webp?v=20261130b" alt="Protótipo Bit I" width="833" height="999" decoding="async" class="w-11 h-11 rounded-lg object-contain bg-[#F4F3EF] p-0.5 shrink-0" />
                  <div class="min-w-0">
                    <div class="font-mono text-[10px] text-limeTech">REV.01 · ALIM. EXTERNA</div>
                    <div class="font-display text-xs sm:text-sm font-bold text-ink truncate">Bit I · Arduino + Shield</div>
                  </div>
                </button>
                <button type="button" data-modal-bit="bit2" data-modal-bit-card="bit2" data-active="true" class="bit-spec-card p-3 rounded-xl bg-carbon border hairline-dark hover:border-limeTech text-left flex items-center gap-3 transition-colors">
                  <img src="assets/bit-2.webp?v=20261130b" alt="Protótipo Bit II" width="1107" height="843" decoding="async" class="w-11 h-11 rounded-lg object-contain bg-[#F4F3EF] p-0.5 shrink-0" />
                  <div class="min-w-0">
                    <div class="font-mono text-[10px] text-limeTech">REV.02 · AUTÔNOMO</div>
                    <div class="font-display text-xs sm:text-sm font-bold text-ink truncate">Bit II · Portátil</div>
                  </div>
                </button>
              </div>
            </div>

            <div class="lg:col-span-5 flex flex-col justify-between gap-4">
              <div class="editorial-photo-frame block w-full rounded-xl overflow-hidden border hairline-dark bg-carbon">
                <div class="relative aspect-[16/10] w-full overflow-hidden">
                  <img src="assets/bitmind-riw.webp?v=20261130b" alt="Equipe Bitmind na Rio Innovation Week 2023" width="1080" height="720" loading="lazy" decoding="async" class="editorial-photo-img w-full h-full object-cover" />
                </div>
                <div class="px-3.5 py-2.5 bg-carbon border-t hairline-dark font-mono text-[10px] text-muted flex justify-between">
                  <span>RIO INNOVATION WEEK 2023</span>
                  <span class="text-limeTech">PÍER MAUÁ · RJ</span>
                </div>
              </div>

              <div class="p-4 rounded-xl bg-carbon border hairline-dark space-y-2.5 flex-1">
                <div class="font-mono text-[10px] uppercase tracking-widest text-limeTech">EVOLUÇÃO BIT I → BIT II</div>
                <ul class="space-y-2.5 text-xs text-ink/85 leading-relaxed">
                  <li><strong class="text-ink">Bit I (REV.01):</strong> Arduino Uno com shield personalizado em fenolite para validar a leitura ultrassônica e a lógica de vibração, ainda dependente de alimentação externa, exposto na Rio Innovation Week 2023.</li>
                  <li><strong class="text-ink">Bit II (REV.02 · Offline):</strong> versão portátil com Arduino Nano, duas baterias, carregamento embarcado e cabos reforçados, operando de forma independente por horas e apresentada na final da V Olimpíada de Inovação do IFMG.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        ${Je("iris-arch","ARQUITETURA EMBARCADA · 04 CAMADAS","Sensoriamento → Processamento → Feedback Háptico",e)}
      </div>
    `}function la(){const e=document.getElementById("modal-specimen-stage"),t=document.getElementById("modal-specimen-img"),o=Ae.querySelectorAll("[data-modal-bit]");if(e&&t){let a=function(i,n=!0){const s=kt[i];if(!s)return;const d=e.getAttribute("data-current-bit")||"bit2";e.setAttribute("data-current-bit",i),n&&d!==i?jt(e,t,s.src,s.alt,s.w,s.h):(t.src=s.src,t.alt=s.alt,s.w&&s.h&&(t.width=s.w,t.height=s.h)),Ae.querySelectorAll(".modal-bit-btn").forEach(g=>{const y=g.getAttribute("data-modal-bit")===i;g.className=y?"modal-bit-btn px-3 py-1.5 rounded-md bg-limeTech text-inkDark font-semibold":"modal-bit-btn px-3 py-1.5 rounded-md text-muted hover:text-ink"}),Ae.querySelectorAll("[data-modal-bit-card]").forEach(g=>{g.setAttribute("data-active",String(g.getAttribute("data-modal-bit-card")===i))})};e.setAttribute("data-spec-grid","true"),Xe.push(()=>{e._swapTimer&&(clearTimeout(e._swapTimer),e._swapTimer=null)}),o.forEach(i=>i.addEventListener("click",()=>a(i.getAttribute("data-modal-bit"),!0))),a("bit2",!1)}Ze("iris-arch",[{code:"01",name:"Óculos Ultrassônicos",tech:"Ecolocalização",desc:"Sensores acoplados aos óculos emitem ondas ultrassônicas para detectar obstáculos à frente e nas laterais, medindo a distância em tempo real.",io:"Ambiente → Distância medida"},{code:"02",name:"Caixa Bit I / Bit II",tech:"Arduino Uno → Nano",desc:"Unidade dedicada que evoluiu para formato portátil com Arduino Nano, duas baterias e operação 100% independente e offline.",io:"Sensores → Processamento offline"},{code:"03",name:"Lógica Progressiva",tech:"Firmware Embarcado",desc:"Converte as leituras em pulsos proporcionais à distância (como sensores de ré automotivos), mantendo livre a audição do usuário.",io:"Proximidade → Frequência tátil"},{code:"04",name:"Pulseiras Direcionais",tech:"Feedback Háptico",desc:"Vibração espaçada para objetos distantes e mais rápida ao aproximar (direita, esquerda ou ambas sincronizadas para obstáculos à frente).",io:"Alerta direcional imediato"}],"MÓDULO")}function ca(e){return`
      <div class="space-y-5">
        <div class="rounded-2xl bg-graphite border border-[#38BDF8]/30 p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-widest">
            <span class="text-[#38BDF8]">APLICAÇÃO REAL // VISÃO EXECUTIVA</span>
            <span class="text-muted">DADOS CONFIDENCIAIS ANONIMIZADOS</span>
          </div>
          <div class="rounded-xl overflow-hidden border border-white/15 bg-[#0C1915] shadow-[0_20px_44px_-16px_rgba(0,0,0,0.8)]">
            <div class="h-6 px-3 bg-[#0C1915] border-b border-white/10 flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <span class="w-2 h-2 rounded-full bg-white/20"></span>
                <span class="w-2 h-2 rounded-full bg-white/20"></span>
                <span class="w-2 h-2 rounded-full bg-white/20"></span>
              </div>
              <span class="font-mono text-[9px] tracking-wider text-white/55 truncate">big-bags · visao-executiva</span>
              <span class="font-mono text-[8.5px] text-[#34D399] uppercase tracking-wider shrink-0">● EM PRODUÇÃO</span>
            </div>
            <img src="assets/bigbag-real.webp?v=20261130b" alt="Print real da tela Visão Executiva do sistema web de Triagem de Big Bags com dados confidenciais anonimizados" width="914" height="508" loading="lazy" decoding="async" class="w-full h-auto block" />
          </div>
        </div>
        ${Je("bigbag","ECOSSISTEMA DIGITAL · 06 CAMADAS","Operação → Nuvem → IA → Distribuição semanal",e)}
      </div>`}function pa(){Ze("bigbag",[{code:"01",name:"Interface Web",tech:"HTML · CSS · JS",desc:"Registro diário da triagem de Big Bags, estoque, backlog e chegadas na rotina.",io:"Operação → Dados estruturados"},{code:"02",name:"Firebase",tech:"Banco em Nuvem",desc:"Centralização em nuvem dos apontamentos e saldos de estoque.",io:"Sistema Web → Base unificada"},{code:"03",name:"Cloudflare R2",tech:"Armazenamento de Objetos",desc:"Armazenamento em nuvem para arquivos e registros vinculados à operação.",io:"Arquivos → Armazenamento integrado"},{code:"04",name:"Gemini API",tech:"IA Aplicada",desc:"Síntese assistida dos registros consolidados em relatórios técnicos.",io:"Base consolidada → Relatório IA"},{code:"05",name:"Apps Script & Automate",tech:"Orquestração",desc:"Automação de processamento e gatilhos semanais sem trabalho manual.",io:"Relatório + agenda → Disparo automático"},{code:"06",name:"Distribuição Semanal",tech:"Visibilidade",desc:"Envio semanal de estoque, backlog e chegadas para os interessados da empresa.",io:"Visibilidade semanal para a equipe"}],"CAMADA")}function xa(e){return`
      <div class="space-y-5">
        <div class="rounded-2xl bg-graphite border border-[#F59E0B]/30 p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-widest">
            <span class="text-[#F59E0B]">PAINEL REAL // CARREGAMENTO &amp; TPV</span>
            <span class="text-muted">DADOS CONFIDENCIAIS ANONIMIZADOS</span>
          </div>
          <div class="rounded-xl overflow-hidden border border-white/15 bg-[#131C24] shadow-[0_20px_44px_-16px_rgba(0,0,0,0.8)]">
            <div class="h-6 px-3 bg-[#131C24] border-b border-white/10 flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <span class="w-2 h-2 rounded-full bg-white/20"></span>
                <span class="w-2 h-2 rounded-full bg-white/20"></span>
                <span class="w-2 h-2 rounded-full bg-white/20"></span>
              </div>
              <span class="font-mono text-[9px] tracking-wider text-white/55 truncate">fretefy · painel-carregamento</span>
              <span class="font-mono text-[8.5px] text-[#F59E0B] uppercase tracking-wider shrink-0">● POWER QUERY</span>
            </div>
            <img src="assets/fretefy-real.webp?v=20261130b" alt="Print real do painel de operações de carregamento automatizado em Excel e Power Query com dados confidenciais anonimizados" width="1024" height="668" loading="lazy" decoding="async" class="w-full h-auto block" />
          </div>
        </div>
        ${Je("fretefy-etl","FRETEFY ETL · 04 ESTÁGIOS 3D","Pipeline Power Query → TPV & 8 KPIs",e)}

        <div class="rounded-2xl bg-graphite border border-[#F59E0B]/35 p-5 sm:p-6">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div class="lg:col-span-8 space-y-2">
              <div class="inline-flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F59E0B] font-semibold">
                <span class="w-1.5 h-1.5 rounded-full bg-[#F59E0B] acad-node-pulse"></span>
                <span>ALÉM DO TPV // DO EMPÍRICO AOS DADOS ESTRUTURADOS</span>
              </div>
              <h4 class="font-display text-lg sm:text-xl font-bold text-ink leading-snug">
                8 KPIs logísticos estruturados a partir da mesma base.
              </h4>
              <p class="text-xs sm:text-sm text-ink/85 leading-relaxed">
                Além de gerar o TPV mensal em menos de 5 minutos, a modelagem ETL trouxe dados estruturados para <strong class="text-ink font-semibold">8 indicadores operacionais</strong> que antes eram acompanhados apenas na base empírica, substituindo percepções soltas por leitura objetiva de desempenho, capacidade e gargalos.
              </p>
            </div>
            <div class="lg:col-span-4 grid grid-cols-2 gap-3">
              <div class="p-3.5 rounded-xl bg-carbon border border-[#F59E0B]/30 text-center space-y-1">
                <div class="font-sans text-2xl sm:text-3xl font-extrabold text-[#F59E0B] tabular-nums">08</div>
                <div class="font-mono text-[9.5px] uppercase tracking-widest text-muted">KPIs calculados</div>
              </div>
              <div class="p-3.5 rounded-xl bg-carbon border border-limeTech/30 text-center space-y-1">
                <div class="font-sans text-2xl sm:text-3xl font-extrabold text-limeTech tabular-nums">&lt;5m</div>
                <div class="font-mono text-[9.5px] uppercase tracking-widest text-muted">TPV mensal</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}function ua(){Ze("fretefy-etl",[{code:"01",name:"Ingestão Fretefy",tech:"Power Query",desc:"Importação estruturada das extrações logísticas em fluxo repetível.",io:"Exportação Fretefy → Base pronta"},{code:"02",name:"Pipeline ETL",tech:"Transformação Auto",desc:"Tipagem, limpeza temporal e classificação automática sem conferências manuais.",io:"Atualização padronizada em 1 clique"},{code:"03",name:"TPV & 8 KPIs",tech:"Empírico → Dados",desc:"Geração do TPV mensal em menos de 5 minutos e estruturação de 8 KPIs.",io:"8 KPIs confiáveis em < 5 min"},{code:"04",name:"Painel em Excel",tech:"Tabelas Dinâmicas",desc:"Visões interativas por histórico, dia da semana, turno, frota e capacidade operacional.",io:"Leitura objetiva de gargalos"}],"ETL")}function ma(e){return Je("agrobit","ARQUITETURA DO PROJETO · HACKATHON 48H","Plataforma Web + Protótipo de Solo + FastAPI (equipe) + 4 APIs",e)}function ga(){return`
      <div class="rounded-2xl bg-graphite border hairline-dark p-4 sm:p-6 space-y-3">
        <div class="flex items-center justify-between font-mono text-[11px]">
          <span class="text-limeTech uppercase tracking-widest">EQUIPE BITMINDOP · NASA SPACE APPS</span>
          <span class="text-muted">MARATONA DE 48 HORAS</span>
        </div>
        <div class="editorial-photo-frame block w-full rounded-xl overflow-hidden border hairline-dark bg-carbon">
          <div class="relative aspect-[16/10] w-full overflow-hidden">
            <img src="assets/agrobit-team.webp?v=20261130b" alt="Equipe Bitmindop durante o NASA Space Apps Challenge" width="1280" height="960" loading="lazy" decoding="async" style="object-position: 50% 62%;" class="editorial-photo-img w-full h-full object-cover" />
          </div>
          <div class="px-4 py-2.5 bg-carbon border-t hairline-dark font-mono text-[10px] text-muted flex justify-between">
            <span class="text-ink">EQUIPE BITMINDOP · AGROBIT</span>
            <span class="text-limeTech">WEB · PROTÓTIPO SOLO · 4 APIS</span>
          </div>
        </div>
      </div>
    `}function ba(){Ze("agrobit",[{code:"01",name:"Plataforma Web",tech:"HTML · CSS · JS",desc:"Interface centralizada onde o produtor marca a área, informa metas e restrições e acompanha o plano gerado.",io:"Produtor → Consulta web"},{code:"02",name:"Protótipo de Solo",tech:"Conceito IoT",desc:"Dispositivo conceitual para medir parâmetros do solo direto no terreno, evitando estimativas vagas quando não há análise prévia.",io:"Solo local → Medição precisa"},{code:"03",name:"OSM & NASA POWER",tech:"Geo & Clima",desc:"O OpenStreetMap fornece latitude e longitude do lote, enquanto a NASA POWER retorna o histórico de chuvas, secas, temperatura e radiação.",io:"Coordenadas → Clima regional"},{code:"04",name:"API da Embrapa",tech:"Base Agronômica",desc:"Consulta a referências técnicas oficiais de solo e cultivo para embasar o manejo, a rotação e o consórcio de culturas.",io:"Região → Base agronômica"},{code:"05",name:"Python & FastAPI",tech:"Back-End · Equipe",desc:"Serviço desenvolvido por outros integrantes do grupo para receber as entradas do front-end e orquestrar as chamadas às APIs.",io:"Front-end → APIs integradas"},{code:"06",name:"Gemini API",tech:"Síntese & Índice",desc:"Cruza os dados coletados para montar recomendações claras de manejo e calcular o índice estimado de sucesso.",io:"Dados cruzados → Plano & índice"}],"CAMADA")}let Fe=!1;function Te(e){zt();const t=typeof e=="object"&&e!==null;Fe=t;let o,a=0,i=0,n=null,s=null;t?o=e:(me=(e+Q.length)%Q.length,o=Q[me],a=(me-1+Q.length)%Q.length,i=(me+1)%Q.length,n=Q[a],s=Q[i]),lt&&lt.classList.toggle("hidden",t),ct&&ct.classList.toggle("hidden",t);const d=o.accent||"#C6F135",g=String(Q.length).padStart(2,"0"),y=o.badgeLabel||`CASE ${o.index} / ${g}`;Rt.textContent=o.index,Rt.style.backgroundColor=d,ra.textContent=`${o.period} · ${o.category}`;let T="";o.id==="iris"?T=da(o):o.id==="bigbag"?T=ca(o):o.id==="fretefy"?T=xa(o):T=ma(o);const A=o.id==="agrobit"?ga():"",B=(o.highlights||[]).map(x=>`
          <div class="p-3.5 rounded-xl bg-carbon/90 border hairline-dark space-y-1">
            <div class="font-mono text-[9.5px] uppercase tracking-widest text-muted">${x.k}</div>
            <div class="font-sans text-sm sm:text-[15px] font-bold text-ink leading-snug tabular-nums">${x.v}</div>
          </div>`).join(""),M=o.metric?`<div class="mt-2 inline-flex items-center px-2.5 py-1 rounded-md bg-carbon/85 border hairline-dark font-mono text-[10px] font-semibold" style="color:${d};">${o.metric}</div>`:"",q=o.repoUrl?`<a href="${o.repoUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-carbon border hover:bg-white/[0.04] font-mono text-[10.5px] font-semibold uppercase tracking-wider transition-colors shrink-0" style="border-color:color-mix(in srgb, ${d} 55%, transparent); color:${d};">
          <svg class="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
          <span>Repositório GitHub</span>
          <span aria-hidden="true">↗</span>
        </a>`:"",r=t?`
        <div class="pt-2 border-t hairline-dark">
          <button type="button" data-modal-jump="0" class="w-full group text-left p-4 rounded-xl bg-graphite border hairline-dark hover:border-limeTech/50 transition-all flex items-center justify-between gap-3 cursor-pointer">
            <div class="min-w-0">
              <div class="font-mono text-[9.5px] uppercase tracking-widest text-limeTech">EXPLORAR CASES CONCRETOS · 01 / ${g}</div>
              <div class="font-display text-sm sm:text-base font-bold text-ink group-hover:text-limeTech transition-colors truncate mt-0.5">Ver os ${Q.length} projetos em produção &amp; hardware →</div>
            </div>
            <span class="w-2 h-2 rounded-full bg-limeTech shrink-0"></span>
          </button>
        </div>`:`
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t hairline-dark">
          <button type="button" data-modal-jump="${a}" class="group text-left p-4 rounded-xl bg-graphite border hairline-dark hover:border-white/30 transition-all flex items-center justify-between gap-3">
            <div class="min-w-0">
              <div class="font-mono text-[9.5px] uppercase tracking-widest text-muted">← CASE ANTERIOR · ${n.index}</div>
              <div class="font-display text-sm sm:text-base font-bold text-ink group-hover:text-limeTech transition-colors truncate mt-0.5">${n.name}</div>
            </div>
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${n.accent||"#C6F135"};"></span>
          </button>
          <button type="button" data-modal-jump="${i}" class="group text-left sm:text-right p-4 rounded-xl bg-graphite border hairline-dark hover:border-white/30 transition-all flex items-center justify-between sm:flex-row-reverse gap-3">
            <div class="min-w-0">
              <div class="font-mono text-[9.5px] uppercase tracking-widest text-muted">PRÓXIMO CASE · ${s.index} →</div>
              <div class="font-display text-sm sm:text-base font-bold text-ink group-hover:text-limeTech transition-colors truncate mt-0.5">${s.name}</div>
            </div>
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${s.accent||"#C6F135"};"></span>
          </button>
        </div>`;Ae.innerHTML=`
      <!-- Cabeçalho do dossiê -->
      <div class="relative rounded-2xl bg-graphite border hairline-dark overflow-hidden p-5 sm:p-7 space-y-5">
        <div class="absolute inset-x-0 top-0 h-[2px]" style="background:linear-gradient(90deg, ${d} 0%, transparent 78%);" aria-hidden="true"></div>

        <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-0.5 rounded font-semibold text-[#050606]" style="background:${d};">${y}</span>
            <span style="color:${d};">${o.scope}</span>
          </div>
          <span class="text-muted">${o.period}</span>
        </div>

        <div class="space-y-2.5">
          <h3 id="modal-project-title" class="font-display text-2xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-ink tracking-tight leading-[1.04]">
            ${o.name}
          </h3>
          <p class="text-sm sm:text-base text-ink/85 max-w-3xl leading-relaxed">${o.summary}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          ${B}
        </div>

        <div class="p-3.5 sm:p-4 rounded-xl border space-y-1.5" style="background:color-mix(in srgb, ${d} 10%, #0B0C0B); border-color:color-mix(in srgb, ${d} 42%, transparent);">
          <div class="font-mono text-[10px] font-semibold uppercase tracking-widest" style="color:${d};">${o.resultLabel}</div>
          <p class="text-xs sm:text-sm text-ink/90 leading-relaxed">${o.cardResult}</p>
          ${M}
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-mono text-[9.5px] uppercase tracking-widest text-muted mr-1">TECNOLOGIAS:</span>
            ${o.stack.map(x=>`<span class="px-2.5 py-1 rounded-md bg-carbon border hairline-dark font-mono text-[10.5px] text-ink/90">${x}</span>`).join("")}
          </div>
          ${q}
        </div>
      </div>

      <!-- Bloco interativo 3D + Problema → O que construí → Resultado (Antes / Depois) -->
      <div>${T}</div>

      <!-- Participação & entregas + Aprendizados -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-graphite border hairline-dark flex flex-col justify-between gap-4">
          <div class="space-y-3.5">
            <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest">
              <span style="color:${d};" class="font-semibold">04 // PARTICIPAÇÃO &amp; ENTREGAS</span>
              <span class="text-muted">${o.deliverables.length} ITENS</span>
            </div>
            <div class="p-3.5 rounded-xl bg-carbon border hairline-dark space-y-1">
              <div class="font-mono text-[9.5px] uppercase tracking-widest text-muted">ATUAÇÃO</div>
              <p class="text-xs sm:text-sm text-ink/90 leading-relaxed">${o.role}</p>
            </div>
            <ul class="space-y-2 text-xs sm:text-sm text-ink/85 pt-1">
              ${o.deliverables.map(x=>`
                  <li class="flex items-start gap-2.5 p-2.5 rounded-lg bg-carbon/65 border hairline-dark">
                    <span class="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style="background:${d};"></span>
                    <span class="leading-relaxed">${x}</span>
                  </li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-graphite border hairline-dark space-y-3.5">
          <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest">
            <span style="color:${d};" class="font-semibold">05 // APRENDIZADOS</span>
            <span class="text-muted">${t?"HACKATHON 48H":"CAMPO → SISTEMAS"}</span>
          </div>
          <ul class="space-y-3">
            ${o.learnings.map((x,I)=>`
                <li class="p-4 rounded-xl bg-carbon border hairline-dark flex items-start gap-3.5">
                  <span class="w-7 h-7 rounded-lg bg-graphite border hairline-dark font-mono text-[11px] font-semibold flex items-center justify-center shrink-0" style="color:${d};">0${I+1}</span>
                  <span class="text-xs sm:text-sm text-ink/[0.88] leading-relaxed pt-0.5">${x}</span>
                </li>`).join("")}
          </ul>
        </div>
      </div>

      ${A}

      <!-- Navegação entre cases -->
      ${r}
    `,Ae.querySelectorAll("[data-modal-jump]").forEach(x=>{x.addEventListener("click",()=>Te(Number(x.getAttribute("data-modal-jump"))))}),o.id==="iris"?la():o.id==="bigbag"?pa():o.id==="fretefy"?ua():ba(),R||Array.from(Ae.children).forEach((x,I)=>{x.classList.add("modal-block-enter"),x.style.setProperty("--modal-delay",`${I*55}ms`)}),Ae.scrollTop=0,window.dispatchEvent(new CustomEvent("portfolio:case-opened",{detail:{id:o.id}}))}function Se(e){Ye=document.activeElement,$e(!0),Te(e),ue.setAttribute("data-open","true"),ue.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",setTimeout(()=>qt.focus(),50)}function xt(){zt(),Fe=!1,ue.setAttribute("data-open","false"),ue.setAttribute("aria-hidden","true"),document.body.style.overflow="",$e(!1),Ye&&typeof Ye.focus=="function"&&Ye.focus()}lt.addEventListener("click",()=>{Fe||Te(me-1)}),ct.addEventListener("click",()=>{Fe||Te(me+1)}),qt.addEventListener("click",xt),ue.addEventListener("click",e=>{e.target===ue&&xt()}),document.addEventListener("keydown",e=>{if(ue&&ue.getAttribute("data-open")==="true"){e.key==="Escape"?xt():!Fe&&e.key==="ArrowRight"?Te(me+1):!Fe&&e.key==="ArrowLeft"&&Te(me-1);return}e.key==="Escape"&&ze&&ze.getAttribute("data-open")==="true"&&dt(!1)});const ut=document.getElementById("toolbox-filters"),et=document.getElementById("toolbox-matrix"),Le=document.getElementById("toolbox-mobile-domains"),Ne=document.getElementById("toolbox-mobile-stage"),ke=document.getElementById("toolbox-mobile-expand-btn"),Ge=document.getElementById("toolbox-inspector-body"),mt=document.getElementById("toolbox-reset-btn"),ge={data:{sub:"ETL, KPIs logísticos & visualização gerencial",short:"DADOS",color:"#F59E0B",icon:'<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 19h16M7 16v-5m5 5V7m5 9v-8"/></svg>'},dev:{sub:"Aplicações web operacionais & interfaces",short:"DEV",color:"#38BDF8",icon:'<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 9l-4 3 4 3m8-6l4 3-4 3M14 5l-4 14"/></svg>'},cloud:{sub:"Banco em nuvem, armazenamento R2 & APIs geoespaciais",short:"NUVEM",color:"#60A5FA",icon:'<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6.5 19h11a4 4 0 00.9-7.9A5.5 5.5 0 007.8 9.2 3.8 3.8 0 006.5 19z"/></svg>'},ai:{sub:"Síntese técnica, Gemini API & fluxos assistidos",short:"IA",color:"#A78BFA",icon:'<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/></svg>'},automation:{sub:"Orquestração de fluxos & disparo periódico",short:"AUTO",color:"#C6F135",icon:'<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 3L4 14h7l-1 7 9-11h-7l1-7z"/></svg>'},eng:{sub:"Controle, embarcados, microeletrônica & chão de fábrica",short:"ENG/HW",color:"#34D399",icon:'<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path stroke-linecap="round" d="M9 4v3m6-3v3M9 17v3m6-3v3M4 9h3m-3 6h3m10-6h3m-3 6h3"/></svg>'}},be=oe.flatMap(e=>e.tools.map(t=>({...t,categoryId:e.id,categoryLabel:e.label,categoryCode:e.code})));let se="all",G=null;function gt(e){if(!e)return new Set;const t=new Set;return be.forEach(o=>{o.name!==e.name&&o.projects.some(a=>e.projects.includes(a))&&t.add(o.name)}),t}function fa(){const e=Math.max(...oe.map(d=>d.tools.length)),t=oe.length,o=[.33,.66,1].map(d=>`<polygon points="${oe.map((g,y)=>{const T=y/t*Math.PI*2-Math.PI/2;return`${(110+Math.cos(T)*64*d).toFixed(1)},${(98+Math.sin(T)*64*d).toFixed(1)}`}).join(" ")}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>`).join(""),a=oe.map((d,g)=>{const y=g/t*Math.PI*2-Math.PI/2;return`<line x1="110" y1="98" x2="${(110+Math.cos(y)*64).toFixed(1)}" y2="${(98+Math.sin(y)*64).toFixed(1)}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>`}).join(""),i=oe.map((d,g)=>{const y=g/t*Math.PI*2-Math.PI/2,T=.42+d.tools.length/e*.58;return{x:110+Math.cos(y)*64*T,y:98+Math.sin(y)*64*T,lx:110+Math.cos(y)*85,ly:98+Math.sin(y)*82,cat:d}}),n=i.map(d=>`${d.x.toFixed(1)},${d.y.toFixed(1)}`).join(" "),s=i.map(d=>{const g=se===d.cat.id,y=ge[d.cat.id]&&ge[d.cat.id].short||d.cat.id;return`
        <g class="toolbox-radar-node cursor-pointer" data-radar-cat="${d.cat.id}">
          <line x1="${d.x.toFixed(1)}" y1="${d.y.toFixed(1)}" x2="${d.lx.toFixed(1)}" y2="${d.ly.toFixed(1)}" stroke="transparent" stroke-width="22" stroke-linecap="round" pointer-events="all"/>
          <circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${g?5:3.5}" fill="${g?"#C6F135":"#F3F4F0"}" stroke="#0B0C0B" stroke-width="1.5"/>
          <text x="${d.lx.toFixed(1)}" y="${(d.ly+3).toFixed(1)}" text-anchor="middle" fill="${g?"#C6F135":"#9EA59B"}" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="${g?"600":"500"}">${y}</text>
        </g>`}).join("");return`
      <div class="p-3 rounded-xl bg-carbon/65 border border-white/[0.07]">
        <div class="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-widest text-muted mb-1">
          <span>COBERTURA MULTIDISCIPLINAR</span>
          <span class="text-limeTech">CLIQUE NO EIXO</span>
        </div>
        <svg viewBox="0 0 220 196" class="w-full max-w-[230px] mx-auto block" role="img" aria-label="Radar de domínios técnicos">
          ${o}
          ${a}
          <polygon points="${n}" fill="rgba(198,241,53,0.14)" stroke="#C6F135" stroke-width="1.5"/>
          ${s}
        </svg>
      </div>`}function bt(){ut.querySelectorAll("[data-cat-filter]").forEach(e=>{const t=e.getAttribute("data-cat-filter")===se;e.setAttribute("aria-pressed",String(t)),e.className=`toolbox-filter-btn min-h-[38px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-[11px] tracking-wider uppercase border ${t?"bg-limeTech text-inkDark border-limeTech font-semibold":"bg-graphite/70 text-muted border-white/10 hover:text-ink hover:border-white/30"}`})}let ft=oe[0].id,ce=!1;const ha={data:"Dados",dev:"Dev",cloud:"Nuvem",ai:"IA",automation:"Automação",eng:"Eng/HW"};function Nt(e){if(!e)return`
        <div class="pt-3 border-t border-white/[0.08] font-mono text-[10px] text-muted/85">
          Toque em uma ferramenta acima para ver contexto e cases vinculados.
        </div>`;const t=e.projects.map(a=>{const i=Q.findIndex(n=>n.id===a);return i>=0?{idx:i,project:Q[i]}:null}).filter(Boolean),o=e.tier==="core"?"Uso recorrente":"Frente específica";return`
      <div id="toolbox-mobile-detail" class="pt-3.5 border-t border-white/10 space-y-2.5">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0 space-y-1">
            <div class="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
              <span class="font-semibold text-limeTech">${e.name}</span>
              <span class="text-muted">· ${o}</span>
            </div>
            <p class="text-[13px] text-ink/85 leading-relaxed">${e.context}</p>
          </div>
          <button type="button" data-mob-tool-clear aria-label="Fechar detalhes" class="min-w-[30px] min-h-[30px] rounded-full text-muted hover:text-ink inline-flex items-center justify-center shrink-0 font-mono text-sm">×</button>
        </div>
        ${t.length?`
          <div class="flex flex-wrap gap-2 pt-0.5">
            ${t.map(({idx:a,project:i})=>`
              <button
                type="button"
                data-mobile-open-case="${a}"
                class="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-limeTech/[0.08] border border-limeTech/40 font-mono text-[10px] text-ink hover:border-limeTech"
              >
                <span class="text-limeTech font-semibold">${i.index}</span>
                <span>${i.name.split(" · ")[0]}</span>
                <span class="text-limeTech" aria-hidden="true">↗</span>
              </button>`).join("")}
          </div>`:""}
      </div>`}function fe(){if(!Le||!Ne)return;Le.innerHTML=oe.map(t=>{const o=ge[t.id]||{color:"#C6F135",icon:""},a=!ce&&t.id===ft,i=ha[t.id]||t.label;return`
        <button
          type="button"
          role="tab"
          aria-selected="${a}"
          data-mob-cat="${t.id}"
          class="toolbox-mob-tab inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider"
          style="--tab-accent:${o.color};"
        >
          <span class="w-1.5 h-1.5 rounded-full shrink-0 transition-transform" style="background:${a?o.color:"rgba(255,255,255,0.22)"};"></span>
          <span class="${a?"font-semibold text-ink":"text-muted"}">${i}</span>
          <span class="text-[9.5px] tabular-nums opacity-60">${t.tools.length}</span>
        </button>`}).join(""),Le.querySelectorAll("[data-mob-cat]").forEach(t=>{t.addEventListener("click",()=>{const o=t.getAttribute("data-mob-cat");ce=!1,ft=o,G&&G.categoryId!==o&&(G=null),ke&&(ke.setAttribute("aria-expanded","false"),ke.textContent=`Ver todas (${be.length}) ↓`),fe();const a=Le.querySelector(`[data-mob-cat="${o}"]`);if(a){const i=a.offsetLeft-(Le.clientWidth-a.offsetWidth)/2;Le.scrollTo({left:Math.max(0,i),behavior:R?"auto":"smooth"})}})});const e=(ce?oe:oe.filter(t=>t.id===ft)).map((t,o)=>{const a=ge[t.id]||{color:"#C6F135",sub:"",icon:""},i=new Set(t.tools.flatMap(d=>d.projects)).size,n=!ce,s=G&&G.categoryId===t.id?G:null;return`
        <div class="${o>0?"pt-4 border-t border-white/[0.08] ":""}space-y-3">
          <div class="flex items-baseline justify-between gap-2">
            <div class="min-w-0">
              <div class="font-mono text-[10.5px] font-semibold tracking-[0.12em] uppercase" style="color:${a.color};">${t.label}</div>
              <p class="text-[12px] text-ink/70 mt-0.5">${a.sub}</p>
            </div>
            <span class="font-mono text-[9.5px] text-muted shrink-0">${i} ${i===1?"CASE":"CASES"}</span>
          </div>

          <div class="flex flex-wrap gap-2">
            ${t.tools.map(d=>{const g=!!(G&&G.name===d.name),y=d.tier==="core";return`
                <button
                  type="button"
                  data-mob-tool-cat="${t.id}"
                  data-mob-tool-name="${d.name}"
                  data-selected="${g}"
                  style="--cat-accent:${a.color};"
                  class="toolbox-mob-pill min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] text-ink/90 cursor-pointer"
                >
                  <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background:${g?a.color:y?"#C6F135":"rgba(255,255,255,0.28)"};" aria-hidden="true"></span>
                  <span>${d.name}</span>
                </button>`}).join("")}
          </div>

          ${n?Nt(s):""}
        </div>`}).join("");Ne.innerHTML=ce?`${G?`<div class="mb-4 pb-1">${Nt(G)}</div>`:""}<div class="space-y-4">${e}</div>`:e,Ne.querySelectorAll("[data-mob-tool-name]").forEach(t=>{t.addEventListener("click",()=>{const o=be.find(a=>a.categoryId===t.getAttribute("data-mob-tool-cat")&&a.name===t.getAttribute("data-mob-tool-name"));o&&(G=G&&G.name===o.name?null:o,G?ht(G):Me(!1),He(),fe())})}),Ne.querySelectorAll("[data-mob-tool-clear]").forEach(t=>{t.addEventListener("click",()=>{G=null,Me(!1),He(),fe()})}),Ne.querySelectorAll("[data-mobile-open-case]").forEach(t=>{t.addEventListener("click",()=>Se(Number(t.getAttribute("data-mobile-open-case"))))})}ke&&ke.addEventListener("click",()=>{ce=!ce,ke.setAttribute("aria-expanded",String(ce)),ke.textContent=ce?"Compactar ↑":`Ver todas (${be.length}) ↓`,fe()});function Gt(e){e!==se&&(se=e,bt(),vt(!0),G||Me(!1))}function va(){const e=[{id:"all",label:"TODOS",count:be.length,icon:""},...oe.map(t=>({id:t.id,label:t.label,count:t.tools.length,icon:ge[t.id]&&ge[t.id].icon||""}))];ut.innerHTML=e.map(t=>`
        <button type="button" data-cat-filter="${t.id}" aria-pressed="${t.id===se}">
          ${t.icon?`<span class="opacity-80 shrink-0" aria-hidden="true">${t.icon}</span>`:""}
          <span>${t.label}</span>
          <span class="toolbox-filter-count text-[9.5px] opacity-70 tabular-nums">[${String(t.count).padStart(2,"0")}]</span>
        </button>`).join(""),bt(),ut.querySelectorAll("[data-cat-filter]").forEach(t=>{t.addEventListener("click",()=>Gt(t.getAttribute("data-cat-filter")))})}function Me(e=!1){mt.classList.add("hidden");const t=be.length;Ge.innerHTML=`
      <div class="${e&&!R?"iso-detail-enter ":""}space-y-4">
        <div class="space-y-1">
          <div class="font-display text-lg font-bold text-ink">Mapa de Relações</div>
          <p class="text-xs text-muted leading-relaxed">Clique em qualquer ferramenta ao lado para inspecionar seu contexto, ver conexões e abrir os cases vinculados.</p>
        </div>
        <div class="hidden sm:block">
          ${fa()}
        </div>
        <div class="grid grid-cols-3 divide-x divide-white/10 border-t hairline-dark pt-4 font-mono text-center">
          <div class="pr-2">
            <div class="font-display text-lg font-bold text-ink">06</div>
            <div class="text-[9.5px] text-muted uppercase">Domínios</div>
          </div>
          <div class="px-2">
            <div class="font-display text-lg font-bold text-ink">${t}</div>
            <div class="text-[9.5px] text-muted uppercase">Ferramentas</div>
          </div>
          <div class="pl-2">
            <div class="font-display text-lg font-bold text-limeTech">${String(Q.length).padStart(2,"0")}</div>
            <div class="text-[9.5px] text-muted uppercase">Cases</div>
          </div>
        </div>
      </div>`,Ge.querySelectorAll("[data-radar-cat]").forEach(o=>{o.addEventListener("click",()=>{const a=o.getAttribute("data-radar-cat");Gt(se===a?"all":a)})})}function ht(e){mt.classList.remove("hidden");const t=e.projects.map(s=>{const d=Q.findIndex(g=>g.id===s);return d>=0?{idx:d,project:Q[d]}:null}).filter(Boolean),o=Array.from(gt(e)).slice(0,6),a=ge[e.categoryId]||{icon:""},i=String(Q.length).padStart(2,"0"),n=e.tier==="core"?"Uso recorrente":"Frente específica";Ge.innerHTML=`
      <div class="${R?"":"iso-detail-enter "}space-y-4">
        <div class="flex items-start justify-between gap-3">
          <div class="space-y-1 min-w-0">
            <div class="font-mono text-[10px] text-muted uppercase">${e.categoryCode} · ${e.categoryLabel}</div>
            <div class="font-display text-2xl font-bold text-limeTech leading-tight">${e.name}</div>
          </div>
          <span class="w-9 h-9 rounded-lg bg-limeTech/10 text-limeTech flex items-center justify-center shrink-0" aria-hidden="true">${a.icon}</span>
        </div>

        <p class="text-sm text-ink/90 leading-relaxed">${e.context}</p>

        <div class="py-2.5 border-y hairline-dark flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
          <span class="inline-flex items-center gap-1.5 text-ink/80">
            <span class="w-1.5 h-1.5 rounded-full ${e.tier==="core"?"bg-limeTech":"bg-white/35"}"></span>
            <span>${n}</span>
          </span>
          <span class="text-limeTech font-semibold tabular-nums">${String(t.length).padStart(2,"0")} / ${i} CASES</span>
        </div>

        ${o.length?`
          <div class="space-y-2">
            <div class="font-mono text-[10px] uppercase tracking-widest text-muted">TRABALHA EM CONJUNTO COM</div>
            <div class="flex flex-wrap gap-1.5">
              ${o.map(s=>`
                <button type="button" data-jump-tool="${s}" class="min-h-[32px] px-2.5 py-1 rounded-md bg-white/[0.05] hover:bg-limeTech/15 text-[10.5px] font-mono text-ink/85 hover:text-limeTech transition-colors">
                  ${s}
                </button>`).join("")}
            </div>
          </div>`:""}

        <div class="pt-3 border-t hairline-dark space-y-2">
          <div class="font-mono text-[10px] uppercase tracking-widest text-muted">CASES VINCULADOS</div>
          ${t.map(({idx:s,project:d})=>`
            <button type="button" data-inspector-open-case="${s}" class="w-full text-left p-3 rounded-xl bg-carbon border hairline-dark hover:border-limeTech transition-colors flex items-center justify-between gap-3 group">
              <div>
                <div class="font-mono text-[10px] text-limeTech">CASE ${d.index} · ${d.shortTag}</div>
                <div class="font-display text-sm font-bold text-ink group-hover:text-limeTech transition-colors">${d.name}</div>
              </div>
              <span class="font-mono text-xs text-muted group-hover:text-limeTech group-hover:translate-x-0.5 transition-all">↗</span>
            </button>`).join("")}
        </div>
      </div>`,Ge.querySelectorAll("[data-inspector-open-case]").forEach(s=>{s.addEventListener("click",()=>Se(Number(s.getAttribute("data-inspector-open-case"))))}),Ge.querySelectorAll("[data-jump-tool]").forEach(s=>{s.addEventListener("click",()=>{const d=be.find(g=>g.name===s.getAttribute("data-jump-tool"));d&&(G=d,se!=="all"&&se!==d.categoryId&&(se="all",bt(),vt(!1)),ht(G),fe(),He())})})}function He(){const e=gt(G);et.querySelectorAll("[data-tool-name]").forEach(t=>{const o=t.getAttribute("data-tool-name"),a=!!(G&&G.name===o),i=!!(G&&!a&&e.has(o)),n=!!(G&&!a&&!i);t.setAttribute("data-selected",String(a)),t.setAttribute("data-related",String(i)),t.setAttribute("data-dimmed",String(n))}),et.querySelectorAll("[data-module-card]").forEach(t=>{const o=t.getAttribute("data-module-card"),a=!!(G&&G.categoryId===o);t.setAttribute("data-module-active",String(a))})}function vt(e=!1){const t=se==="all"?oe:oe.filter(a=>a.id===se),o=gt(G);et.innerHTML=t.map((a,i)=>{const n=ge[a.id]||{sub:"",icon:""},s=!!(G&&G.categoryId===a.id),d=new Set(a.tools.flatMap(g=>g.projects)).size;return`
        <div
          data-module-card="${a.id}"
          data-module-active="${s}"
          class="toolbox-module-card rounded-xl md:rounded-2xl bg-graphite/55 border border-white/[0.07] p-3.5 md:p-5 flex flex-col justify-between gap-3 md:gap-4 ${e&&!R?"filter-card-enter":""}"
          style="--filter-delay: ${i*45}ms; border-top: 2px solid ${n.color||"#C6F135"}66;"
        >
          <div class="space-y-3 md:space-y-3.5">
            <div class="flex items-center md:items-start justify-between gap-2.5 md:gap-3 border-b border-white/[0.08] pb-2.5 md:pb-3">
              <div class="flex items-center md:items-start gap-2.5 md:gap-3 min-w-0">
                <span class="toolbox-mod-icon w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center shrink-0" style="color:${n.color||"#C6F135"}; background:${n.color||"#C6F135"}16;" aria-hidden="true">
                  ${n.icon}
                </span>
                <div class="min-w-0">
                  <div class="flex items-center gap-2 font-mono text-[10.5px] md:text-[11px]">
                    <span class="text-ink font-semibold tracking-wider truncate">${a.label}</span>
                  </div>
                  <p class="hidden md:block text-[11px] text-muted mt-0.5 leading-snug">${n.sub}</p>
                </div>
              </div>
              <div class="flex flex-col items-end gap-1 shrink-0 font-mono">
                <span class="text-[9.5px] md:text-[10px] font-semibold" style="color:${n.color||"#C6F135"};">${a.code}</span>
                <span class="hidden md:block toolbox-mod-led w-1.5 h-1.5 rounded-full"></span>
              </div>
            </div>

            <div class="flex flex-wrap gap-2">
              ${a.tools.map(g=>{const y=!!(G&&G.name===g.name),T=!!(G&&!y&&o.has(g.name)),A=!!(G&&!y&&!T),B=g.tier==="core";return`
                  <button
                    type="button"
                    data-tool-cat="${a.id}"
                    data-tool-name="${g.name}"
                    data-selected="${y}"
                    data-related="${T}"
                    data-dimmed="${A}"
                    class="tool-chip min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-carbon/90 border ${B?"border-white/15":"border-white/[0.08]"} font-mono text-[11px] md:text-xs text-ink hover:border-limeTech/70"
                  >
                    <span class="tool-chip__dot w-1.5 h-1.5 rounded-full shrink-0 ${B?"bg-limeTech":"bg-white/30"}" aria-hidden="true"></span>
                    <span>${g.name}</span>
                    <span class="hidden md:inline tool-chip__count text-[9.5px] opacity-55 tabular-nums">·${g.projects.length}</span>
                  </button>`}).join("")}
            </div>
          </div>

          <div class="hidden md:flex pt-2.5 border-t border-white/[0.07] items-center justify-between font-mono text-[9.5px] text-muted uppercase tracking-wider">
            <span>${String(a.tools.length).padStart(2,"0")} ITENS</span>
            <span class="text-ink/80">${d} ${d===1?"CASE":"CASES"}</span>
          </div>
        </div>`}).join(""),et.querySelectorAll("[data-tool-name]").forEach(a=>{a.addEventListener("click",()=>{const i=be.find(n=>n.categoryId===a.getAttribute("data-tool-cat")&&n.name===a.getAttribute("data-tool-name"));i&&(G&&G.name===i.name?(G=null,Me(!0)):(G=i,ht(G)),fe(),He())})})}mt.addEventListener("click",()=>{G=null,Me(!0),fe(),He()}),va(),Me(!1),vt(!1),fe(),(function(){const e=document.getElementById("diff-matrix-shell"),t=document.getElementById("diff-matrix-grid"),o=document.getElementById("diff-matrix-eyebrow"),a=document.getElementById("diff-matrix-tag"),i=document.getElementById("diff-matrix-progress");if(!e||!t)return;const n=Array.from(e.querySelectorAll("[data-diff-mode]")),s=["cursos","certs","atividades"],d=5500,g={cursos:{eyebrow:"FORMAÇÃO // CURSOS",tag:"CONCLUÍDOS",items:[{cat:"GOOGLE · 2026",title:"Google AI Professional",desc:"Formação em 8 módulos pela Coursera focada em fundamentos, produtividade e aplicação prática de inteligência artificial.",sub:"Coursera · 8 módulos",status:"Concluído",color:"#C6F135",pulse:!1}]},certs:{eyebrow:"TRILHA // CERTIFICAÇÕES",tag:"EM PREPARO",items:[{cat:"GITHUB · PROVA OFICIAL",title:"GitHub Foundations",desc:"Preparação para a certificação oficial de Git, versionamento, fluxos colaborativos e boas práticas no GitHub.",sub:"Git · Fluxo · Colaboração",status:"Em preparo",color:"#38BDF8",pulse:!0}]},atividades:{eyebrow:"COMPLEMENTARES // ATIVIDADES",tag:"EXTENSÃO & EVENTOS",items:[{cat:"2023 · 2024",title:"Palestras & Oficinas",sub:"IFMG Itabirito · Oficina OP",color:"#C6F135",pulse:!1},{cat:"EXPOSIÇÃO · 2023",title:"Rio Innovation Week",sub:"Equipe Bitmind · Píer Mauá",color:"#38BDF8",pulse:!1},{cat:"FINALISTA · 2023",title:"V Olimpíada Inovação",sub:"IFMG · Projeto Íris · 240h",color:"#F59E0B",pulse:!1},{cat:"HACKATHON · 2026",title:"NASA Space Apps",sub:"Maratona Global · Bitmindop",color:"#A78BFA",pulse:!1}]}};let y=0,T=0,A=!1,B=!1,M=!1;function q(){if(!i)return;if(R){i.style.transform="scaleX(1)";return}const I=Z(T/d,0,1);i.style.transform=`scaleX(${I.toFixed(4)})`}function r(I,k=!0){const C=g[I];if(!C)return;y=s.indexOf(I),T=0,o&&(o.textContent=C.eyebrow),a&&(a.textContent=C.tag),n.forEach(S=>{const U=S.getAttribute("data-diff-mode")===I;S.setAttribute("data-active",String(U)),S.setAttribute("aria-selected",String(U))});const z=C.items.length===1;t.innerHTML=C.items.map((S,U)=>z?`
              <div
                class="diff-tile ${k&&!R?"is-entering ":""}sm:col-span-2 h-full min-h-[180px] sm:min-h-[202px] flex flex-col justify-between gap-3 p-4 rounded-xl bg-carbon border hairline-dark"
                style="border-top:2px solid ${S.color}; --diff-delay:0ms;"
              >
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-wider" style="color:${S.color};">
                    <span class="font-semibold">${S.cat}</span>
                    <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border font-semibold text-[8.5px]" style="border-color:${S.color}55; background:${S.color}14;">
                      <span class="w-1.5 h-1.5 rounded-full ${S.pulse?"acad-node-pulse":""}" style="background:${S.color};"></span>
                      <span>${S.status||S.cat}</span>
                    </span>
                  </div>
                  <div class="font-display text-base sm:text-[17px] font-extrabold text-ink leading-snug">${S.title}</div>
                  ${S.desc?`<p class="text-xs text-ink/75 leading-relaxed">${S.desc}</p>`:""}
                </div>
                <div class="pt-2.5 border-t hairline-dark flex items-center justify-between gap-1.5 sm:gap-2 font-mono text-[9px] min-[360px]:text-[9.5px] text-muted">
                  <span class="truncate">${S.sub}</span>
                  <span class="shrink-0 uppercase tracking-wider" style="color:${S.color};">${S.pulse?"EM ANDAMENTO":"NO ACERVO"}</span>
                </div>
              </div>`:`
            <div
              class="diff-tile ${k&&!R?"is-entering ":""}h-full min-h-[84px] sm:min-h-[96px] flex flex-col justify-between gap-2 p-3 rounded-lg bg-carbon border hairline-dark"
              style="border-top:2px solid ${S.color}; --diff-delay:${U*55}ms;"
            >
              <div class="space-y-1">
                <div class="flex items-center justify-between gap-1 font-mono text-[9px] uppercase tracking-wider" style="color:${S.color};">
                  <span class="truncate font-semibold">${S.cat}</span>
                  <span class="w-1.5 h-1.5 rounded-full shrink-0 ${S.pulse?"acad-node-pulse":""}" style="background:${S.color};"></span>
                </div>
                <div class="font-display text-[12.5px] font-bold text-ink leading-snug">${S.title}</div>
              </div>
              <div class="font-mono text-[9.5px] text-muted truncate">${S.sub}</div>
            </div>`).join(""),q()}const x=De(I=>{if(!(R||!B||document.hidden||A))if(T+=I,T>=d){const k=s[(y+1)%s.length];r(k,!0)}else q()});n.forEach(I=>{I.addEventListener("click",k=>{k.detail>0&&I.blur(),A=!1,r(I.getAttribute("data-diff-mode"),!0),!R&&B&&!x.running&&x.start()})}),de&&Ee&&(e.addEventListener("pointerenter",I=>{I.pointerType==="mouse"&&(A=!0)}),e.addEventListener("pointerleave",()=>{A=!1})),Oe(e,I=>{B=I,I?(A=!1,T=0,M?q():(M=!0,r(s[y],!0)),R||x.start()):x.stop()},"0px"),r(s[0],!1)})(),(function(){const e=document.getElementById("principles-editorial-reader"),t=document.getElementById("principles-author-rail"),o=document.getElementById("principles-progress-dots"),a=document.getElementById("principles-ambient-wash"),i=document.getElementById("principles-live-counter"),n=document.getElementById("principles-prev-btn"),s=document.getElementById("principles-next-btn");if(!e||!je.length)return;const d=je.length,g=String(d).padStart(2,"0");let y=0;t&&(t.innerHTML=je.map((r,x)=>`
          <button
            type="button"
            role="tab"
            aria-selected="${x===0}"
            data-principle-pill="${x}"
            data-active="${x===0}"
            style="--pill-accent:${r.accent};"
            class="principle-row-btn shrink-0 lg:shrink text-left flex items-center justify-between gap-3 whitespace-nowrap"
          >
            <span class="inline-flex items-center gap-2.5 min-w-0">
              <span class="principle-row-dot shrink-0" aria-hidden="true"></span>
              <span class="hidden lg:inline font-mono text-[10px] text-muted/70 tabular-nums shrink-0">${r.index}</span>
              <span class="principle-row-name font-display text-[13px] lg:text-[14px] font-semibold tracking-tight truncate">
                <span class="lg:hidden">${r.author.split(" ").length>2?r.author.split(" ").slice(-1)[0]:r.author}</span>
                <span class="hidden lg:inline">${r.author}</span>
              </span>
            </span>
            <span class="hidden lg:inline font-mono text-[9px] uppercase tracking-[0.14em] text-muted/65 shrink-0">${r.discipline}</span>
          </button>`).join("")),o&&(o.innerHTML=je.map((r,x)=>`
          <button
            type="button"
            data-principle-seg="${x}"
            data-active="${x===0}"
            style="--seg-accent:${r.accent};"
            class="principle-seg-btn"
            aria-label="Ir para ${r.author}"
          >
            <span class="principle-seg-bar"></span>
          </button>`).join(""));const T=t?Array.from(t.querySelectorAll("[data-principle-pill]")):[],A=o?Array.from(o.querySelectorAll("[data-principle-seg]")):[];function B(r,x=!0,I=!1){y=(r+d)%d;const k=je[y];if(a&&a.style.setProperty("--p-accent",k.accent),i&&(i.textContent=`${k.index} / ${g}`,i.style.color=k.accent),e.innerHTML=`
        <article
          class="principle-open-stage ${x&&!R?"principle-open-enter ":""}space-y-6 sm:space-y-7 py-1"
          style="--p-accent:${k.accent};"
        >
          <div class="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em]">
            <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background:${k.accent}; box-shadow: 0 0 10px ${k.accent};"></span>
            <span class="font-semibold" style="color:${k.accent};">${k.discipline} · ${k.theme}</span>
            <span class="h-[1px] flex-1 bg-white/[0.08]" aria-hidden="true"></span>
            <span class="text-muted/75 tabular-nums shrink-0">${k.index}</span>
          </div>

          <blockquote class="space-y-4 sm:space-y-5">
            <p class="font-display text-[1.45rem] sm:text-[1.85rem] lg:text-[2.25rem] font-bold text-ink leading-[1.24] tracking-[-0.025em]">
              ${k.quote}
            </p>
            <footer class="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-1">
              <span class="font-mono text-xs sm:text-[13px] tracking-[0.12em] uppercase font-semibold" style="color:${k.accent};">
                ${k.author}
              </span>
              <span class="font-mono text-[10px] text-muted/75 uppercase tracking-[0.12em]">
                ${k.role}
              </span>
            </footer>
          </blockquote>

          <div class="pt-5 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline">
            <div class="sm:col-span-3 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted/75">
              NOTA // LR
            </div>
            <p class="sm:col-span-9 text-[13px] sm:text-[14px] text-ink/80 leading-relaxed">
              ${k.note}
            </p>
          </div>
        </article>`,T.forEach((C,z)=>{const S=z===y;C.setAttribute("data-active",String(S)),C.setAttribute("aria-selected",String(S))}),A.forEach((C,z)=>{C.setAttribute("data-active",String(z===y))}),I&&t&&window.innerWidth<1024){const C=T[y];if(C){const z=C.offsetLeft-(t.clientWidth-C.offsetWidth)/2;t.scrollTo({left:Math.max(0,z),behavior:R?"auto":"smooth"})}}}T.forEach(r=>{r.addEventListener("click",()=>{const x=Number(r.getAttribute("data-principle-pill"));x!==y&&B(x,!0,!0)})}),A.forEach(r=>{r.addEventListener("click",()=>{const x=Number(r.getAttribute("data-principle-seg"));x!==y&&B(x,!0,!0)})}),n&&n.addEventListener("click",()=>B(y-1,!0,!0)),s&&s.addEventListener("click",()=>B(y+1,!0,!0));let M=0,q=0;e.addEventListener("touchstart",r=>{r.touches.length&&(M=r.touches[0].clientX,q=r.touches[0].clientY)},{passive:!0}),e.addEventListener("touchend",r=>{if(!r.changedTouches.length)return;const x=r.changedTouches[0].clientX-M,I=r.changedTouches[0].clientY-q;Math.abs(x)>42&&Math.abs(x)>Math.abs(I)*1.2&&B(y+(x<0?1:-1),!0,!0)},{passive:!0}),B(0,!1,!1)})();function Ht(e){if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(e).then(()=>!0).catch(()=>!1);try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const o=document.execCommand("copy");return document.body.removeChild(t),Promise.resolve(o)}catch{return Promise.resolve(!1)}}function _t(e,t="Copiar e-mail"){Ht("contato@luizrioga.com").then(o=>{o?(e&&(e.textContent="Copiado ✓"),xe("contato@luizrioga.com copiado."),setTimeout(()=>{e&&(e.textContent=t)},2200)):xe("contato@luizrioga.com")})}const Vt=document.getElementById("copy-email-btn"),Ea=document.getElementById("copy-email-label");Vt&&Vt.addEventListener("click",()=>_t(Ea,"Copiar e-mail"));const Et=document.getElementById("mobile-copy-email-btn");Et&&Et.addEventListener("click",()=>_t(Et,"Copiar e-mail"));const Wt=document.getElementById("copy-summary-btn"),tt=document.getElementById("copy-summary-label");if(Wt){const e=Q.map(o=>`${o.index}) ${o.name}`).join("; "),t=["LUIZ RIOGA · Engenharia de Controle e Automação (UFOP · Escola de Minas: 4 de 10 períodos concluídos · 5º em curso) | Técnico em Automação Industrial (IFMG · Estudante Destaque 2023)","Experiência: 2+ anos na Actech: Jovem Aprendiz (Jun/2024–Dez/2025), Estagiário de Embalagem & Expedição (Fev/2026) e efetivação como Analista de Processos.",`Cases documentados (${String(Q.length).padStart(2,"0")}): ${e}.`,"Disponibilidade: aberto a novos projetos, estágios e propostas (remoto ou híbrido a partir de Ouro Preto/MG).","Portfólio: https://luizrioga.com | Contato: contato@luizrioga.com | LinkedIn: https://www.linkedin.com/in/luiz-rioga/ | GitHub: https://github.com/luizrioga"].join(`
`);Wt.addEventListener("click",()=>{Ht(t).then(o=>{o?(tt&&(tt.textContent="Resumo copiado ✓"),xe("Resumo técnico e contatos copiados."),setTimeout(()=>{tt&&(tt.textContent="Copiar Resumo")},2400)):xe("contato@luizrioga.com")})})}(function(){const e=document.getElementById("certs-3d-viewport"),t=document.getElementById("certs-3d-plane"),o=document.getElementById("certs-track-top"),a=document.getElementById("certs-track-bottom"),i=document.getElementById("certs-play-toggle"),n=document.getElementById("certs-play-label"),s=document.getElementById("certs-play-dot");if(!e||!t||!o||!a)return;function d(c,u){return`
        <article
          class="cert-card"
          ${u?'aria-hidden="true"':""}
        >
          <div class="cert-card__meta">
            <span class="cert-card__code">${c.code}</span>
            <span class="cert-card__year">${c.year}</span>
          </div>
          <div class="cert-card__thumb">
            <img src="${c.src}" alt="Certificado ${c.title}" width="${c.w}" height="${c.h}" loading="lazy" decoding="async" />
          </div>
          <div class="cert-card__body">
            <h4 class="cert-card__title">${c.title}</h4>
            <p class="cert-card__sub">${c.sub}</p>
          </div>
        </article>`}function g(c,u){return u.length?R?(c.innerHTML=u.map(L=>d(L,!1)).join(""),0):(c.innerHTML=u.map(L=>d(L,!1)).join("")+u.map(L=>d(L,!0)).join("")+u.map(L=>d(L,!0)).join(""),u.length):0}let y=0,T=0;function A(c){if(!Array.isArray(c)||!c.length)return;const u=Math.ceil(c.length/2),L=c.slice(0,u),j=c.length>1?c.slice(u):L;y=g(o,L),T=g(a,j)}A(Bt);let B=!1;i&&i.addEventListener("click",()=>{B=e.getAttribute("data-paused")!=="true",e.setAttribute("data-paused",String(B)),i.setAttribute("aria-pressed",String(B)),n&&(n.textContent=B?"Retomar 3D":"Pausar 3D"),s&&(s.classList.toggle("bg-limeTech",!B),s.classList.toggle("bg-muted",B))});let M=null;function q(c){M!==c&&(M&&M.classList.remove("is-cert-active"),M=c,M?(M.classList.add("is-cert-active"),e.classList.add("is-card-focused")):e.classList.remove("is-card-focused"))}if(de&&Ee&&(e.addEventListener("pointerover",c=>{if(c.pointerType!=="mouse")return;const u=c.target.closest(".cert-card");u&&q(u)}),e.addEventListener("pointerout",c=>{if(c.pointerType!=="mouse")return;const u=c.relatedTarget,L=u&&u.closest?u.closest(".cert-card"):null;(!L||!e.contains(L))&&q(null)})),e.addEventListener("focusin",c=>{const u=c.target.closest(".cert-card");u&&q(u)}),e.addEventListener("focusout",c=>{const u=c.relatedTarget,L=u&&u.closest?u.closest(".cert-card"):null;(!L||!e.contains(L))&&q(null)}),R)return;e.classList.add("is-js-driven");const r=o.parentElement,x=a.parentElement;let I=1800,k=1500,C=0,z=-k*.5;function S(){const c=o.children[0],u=o.children[y];if(c&&u){const K=u.offsetLeft-c.offsetLeft;K>100&&(I=K)}const L=a.children[0],j=a.children[T];if(L&&j){const K=j.offsetLeft-L.offsetLeft;K>100&&(k=K)}C=(C%I-I)%I,z=(z%k-k)%k}let U=!1,W=!1;de&&Ee&&(r&&(r.addEventListener("pointerenter",c=>{c.pointerType==="mouse"&&(U=!0)}),r.addEventListener("pointerleave",()=>{U=!1})),x&&(x.addEventListener("pointerenter",c=>{c.pointerType==="mouse"&&(W=!0)}),x.addEventListener("pointerleave",()=>{W=!1})));const J=()=>window.innerWidth<=768?{rx:5.5,ry:-6,rz:-1.4,sc:1.02}:{rx:9,ry:-11,rz:-2.2,sc:1.04};let H=J(),w=0,F=0,O=H.rx,v=H.ry;de&&Ee&&(e.addEventListener("pointermove",c=>{if(c.pointerType!=="mouse")return;const u=e.getBoundingClientRect(),L=Z((c.clientX-u.left)/u.width-.5,-.5,.5);w=-Z((c.clientY-u.top)/u.height-.5,-.5,.5)*6.5,F=L*8}),e.addEventListener("pointerleave",()=>{w=0,F=0}));const m=34,f=30;let $=0,P=0,D=1,N=1,l=1;const b=De(c=>{const u=c/1e3,L=Qt(),j=Z(Math.abs(L)*2.15,0,3.8),K=j>$?.018:.0042;$+=(j-$)*(1-Math.exp(-c*K));const ee=Z(L*1.45,-2.4,2.4);P+=(ee-P)*(1-Math.exp(-c*.007));const ne=1-Math.exp(-c*.009);D+=((B?0:1)-D)*ne,N+=((U?0:1)-N)*ne,l+=((W?0:1)-l)*ne;const re=(1+$)*D,ae=m*re*N*u,Ie=f*re*l*u;ae>.001&&(C-=ae,C<=-I&&(C+=I),o.style.transform=`translate3d(${C.toFixed(2)}px, 0, 0)`),Ie>.001&&(z+=Ie,z>=0&&(z-=k),a.style.transform=`translate3d(${z.toFixed(2)}px, 0, 0)`);const ie=1-Math.exp(-c*.0065),he=H.rx+w+P,Be=H.ry+F;O+=(he-O)*ie,v+=(Be-v)*ie,t.style.transform=`rotateX(${O.toFixed(2)}deg) rotateY(${v.toFixed(2)}deg) rotateZ(${H.rz}deg) scale(${H.sc})`}),E=()=>{H=J(),S()};new ResizeObserver(E).observe(e),S(),o.style.transform=`translate3d(${C.toFixed(2)}px, 0, 0)`,a.style.transform=`translate3d(${z.toFixed(2)}px, 0, 0)`,Oe(e,c=>c?b.start():b.stop(),"80px")})(),(function(){const e=document.getElementById("explorer-reward-btn"),t=document.getElementById("explorer-pill-label"),o=document.getElementById("explorer-modal"),a=document.getElementById("explorer-modal-body"),i=document.getElementById("explorer-modal-close"),n=document.getElementById("top-brand-link"),s=document.getElementById("outside-coords-trigger"),d=document.getElementById("blueprint-hud-chip"),g=document.getElementById("blueprint-hud-readout"),y=document.getElementById("blueprint-hud-off");if(!e||!o||!a)return;const T=Date.now(),A=new Set(["intro"]),B=new Set,M={blueprint:!1,orbit:!1,serra:!1};let q=!1,r=!1;function x(){return Object.values(M).filter(Boolean).length}function I(){const m=x();t&&(t.textContent=m===3?"ACESSO MÁXIMO · 3/3 ★":`SINAL DECODIFICADO · ${m}/3`),e.classList.toggle("is-unlocked",q||m>0)}function k(m=window.innerWidth*.5,f=window.innerHeight*.45){if(R)return;const $=document.createElement("canvas");$.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:120;";const P=Pe(2);$.width=Math.floor(window.innerWidth*P),$.height=Math.floor(window.innerHeight*P),document.body.appendChild($);const D=$.getContext("2d");D.scale(P,P);const N=["#C6F135","#38BDF8","#F59E0B","#F3F4F0"],l=Array.from({length:48},(c,u)=>{const L=Math.PI*2*u/48+(Math.random()-.5)*.25,j=120+Math.random()*260;return{x:m,y:f,vx:Math.cos(L)*j,vy:Math.sin(L)*j-45,size:2+Math.random()*2.8,color:N[u%N.length],life:0,max:.9+Math.random()*.55}});let b=performance.now();function E(c){const u=Math.min(.05,(c-b)/1e3);b=c,D.clearRect(0,0,window.innerWidth,window.innerHeight);let L=0;l.forEach(j=>{if(j.life+=u,j.life>=j.max)return;L++,j.x+=j.vx*u,j.y+=j.vy*u,j.vy+=240*u,j.vx*=.98;const K=1-j.life/j.max;D.globalAlpha=K,D.fillStyle=j.color,D.fillRect(j.x,j.y,j.size,j.size)}),L>0?requestAnimationFrame(E):$.remove()}requestAnimationFrame(E)}function C(){if(!r||!g)return;const m=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),f=Math.round(window.scrollY/m*100);g.textContent=`MODO PLANTA · ${window.innerWidth}×${window.innerHeight} · ${f}%`}function z(m){r=!!m,document.body.classList.toggle("blueprint-mode",r),d&&d.classList.toggle("hidden",!r),r&&(M.blueprint=!0,C(),I())}window.addEventListener("scroll",C,{passive:!0}),window.addEventListener("resize",C,{passive:!0}),y&&y.addEventListener("click",()=>{z(!1),xe("Modo Planta desativado.")});function S(m,f,$,P){const D=!M[m];return M[m]=!0,I(),xe(f),k($,P),o.getAttribute("data-open")==="true"&&F(),D}const U=["intro","thinking","works","experience","academic","toolbox","principles","outside","connect"];if("IntersectionObserver"in window){const m=new IntersectionObserver(f=>{f.forEach($=>{if(!$.isIntersecting)return;const P=$.target.id;P&&A.add(P),P==="connect"&&!q&&(q=!0,I())})},{threshold:.25});U.forEach(f=>{const $=document.getElementById(f);$&&m.observe($)})}if(window.addEventListener("portfolio:case-opened",m=>{m.detail&&m.detail.id&&B.add(m.detail.id)}),n){let m=0,f=null;n.addEventListener("click",$=>{m++,clearTimeout(f),f=setTimeout(()=>{m=0},1400),m>=5&&($.preventDefault(),m=0,z(!r),S("blueprint",r?"SEGREDO 1/3 · Modo Planta ativado!":"Modo Planta desativado.",120,40))})}let W="";const J=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];let H=0;window.addEventListener("keydown",m=>{if(m.target&&/^(INPUT|TEXTAREA|SELECT)$/.test(m.target.tagName))return;const f=m.key;if(f===J[H]||f.toLowerCase()===J[H]){if(H++,H===J.length){H=0,S("orbit","SEGREDO 2/3 · Transmissão orbital desbloqueada!");return}}else H=f===J[0]?1:0;f.length===1&&/[a-z]/i.test(f)&&(W=(W+f.toLowerCase()).slice(-8),(W.endsWith("orbit")||W.endsWith("iris"))&&(W="",S("orbit","SEGREDO 2/3 · Código Bitmind decodificado!")))}),s&&s.addEventListener("click",m=>{const f=s.getBoundingClientRect();S("serra",`SEGREDO 3/3 · 20°23'08"S 43°30'13"W · Ouro Preto validado!`,f.left+f.width*.5,f.top)});function w(){const m=Math.max(1,Math.floor((Date.now()-T)/1e3)),f=String(Math.floor(m/60)).padStart(2,"0"),$=String(m%60).padStart(2,"0");return`${f}:${$}`}function F(){const m=Math.min(8,Math.max(1,A.size-(A.has("intro")?1:0))),f=x(),$=String(Q.length).padStart(2,"0"),P=f===3?"Explorador Completo · Nível Máximo":q?"Leitura Completa · Fim da Jornada":"Explorador em Rota",D=[{ok:M.blueprint,code:"SEG.01",title:"Modo Planta (Grade Técnica)",hint:'Clique 5× rápido em "LUIZ RIOGA" no topo.'},{ok:M.orbit,code:"SEG.02",title:"Transmissão Orbital",hint:"Digite IRIS no teclado (ou use a sequência de setas)."},{ok:M.serra,code:"SEG.03",title:"Coordenadas da Serra",hint:"Clique na altitude de Ouro Preto na seção 07.CAMPO."}];a.innerHTML=`
        <div class="space-y-2">
          <div class="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8]">OBRIGADO POR EXPLORAR COM ATENÇÃO</div>
          <h3 id="explorer-modal-title" class="font-display text-2xl sm:text-3xl font-extrabold text-ink leading-tight">${P}</h3>
          <p class="text-xs sm:text-sm text-ink/80 leading-relaxed">
            Pouca gente rola até o rodapé e observa os detalhes de construção. Obrigado por explorar o portfólio até o final.
          </p>
        </div>

        <div class="grid grid-cols-3 gap-2.5 font-mono text-center">
          <div class="p-3 rounded-xl bg-graphite border hairline-dark">
            <div class="font-display text-xl font-bold text-limeTech tabular-nums">${String(m).padStart(2,"0")}/08</div>
            <div class="text-[9px] text-muted uppercase mt-0.5">Seções</div>
          </div>
          <div class="p-3 rounded-xl bg-graphite border hairline-dark">
            <div class="font-display text-xl font-bold text-[#38BDF8] tabular-nums">${String(B.size).padStart(2,"0")}/${$}</div>
            <div class="text-[9px] text-muted uppercase mt-0.5">Dossiês</div>
          </div>
          <div class="p-3 rounded-xl bg-graphite border hairline-dark">
            <div class="font-display text-xl font-bold text-[#F59E0B] tabular-nums">${w()}</div>
            <div class="text-[9px] text-muted uppercase mt-0.5">Tempo</div>
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
            <span>SEGREDOS INTERATIVOS</span>
            <span class="text-limeTech font-semibold">${f} / 03 DESBLOQUEADOS</span>
          </div>
          <div class="space-y-2">
            ${D.map(N=>`
              <div class="p-3 rounded-xl bg-graphite border ${N.ok?"border-limeTech/45":"hairline-dark"} flex items-start justify-between gap-3">
                <div class="space-y-0.5 min-w-0">
                  <div class="flex items-center gap-2 font-mono text-[10px]">
                    <span class="${N.ok?"text-limeTech":"text-muted"} font-semibold">${N.code}</span>
                    <span class="text-ink font-semibold">${N.title}</span>
                  </div>
                  <p class="text-[11px] text-muted leading-snug">${N.ok?"Desbloqueado nesta sessão ✓":"Pista: "+N.hint}</p>
                </div>
                <span class="font-mono text-xs ${N.ok?"text-limeTech":"text-muted/50"} shrink-0">${N.ok?"★":"○"}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <button id="explorer-toggle-blueprint" type="button" class="min-h-[42px] px-4 py-2 rounded-xl bg-limeTech text-inkDark font-mono text-[11px] font-semibold uppercase tracking-wider hover:bg-[#d5ff4d] transition-colors">
            ${r?"Desativar Modo Planta":"Ativar Modo Planta ⚡"}
          </button>
          <button id="explorer-fire-burst" type="button" class="min-h-[42px] px-4 py-2 rounded-xl bg-graphite border hairline-dark hover:border-[#38BDF8] text-ink hover:text-[#38BDF8] font-mono text-[11px] uppercase tracking-wider transition-colors">
            Disparar Pulso Orbital ✨
          </button>
        </div>
      `,a.querySelector("#explorer-toggle-blueprint")?.addEventListener("click",()=>{z(!r),xe(r?"Modo Planta ativado!":"Modo Planta desativado."),F()}),a.querySelector("#explorer-fire-burst")?.addEventListener("click",()=>{k(),xe("Pulso de telemetria disparado!")})}function O(){F(),$e(!0),o.setAttribute("data-open","true"),o.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",k()}function v(){o.setAttribute("data-open","false"),o.setAttribute("aria-hidden","true"),document.body.style.overflow="",$e(!1)}e.addEventListener("click",O),i&&i.addEventListener("click",v),o.addEventListener("click",m=>{m.target===o&&v()}),window.addEventListener("keydown",m=>{m.key==="Escape"&&o.getAttribute("data-open")==="true"&&v()})})()})();
