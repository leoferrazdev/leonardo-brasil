export interface GoogleAdsNicheFAQ {
  q: string;
  a: string;
}

export interface GoogleAdsNicheConfig {
  slug: string;
  nome: string;
  badge: string;
  headline: string;
  subheadline: string;
  campaignFocus: string;
  typicalIntent: string;
  bottomFunnelKeywords: string[];
  negativeKeywords: string[];
  deliverables: string[];
  regulatoryNote?: string;
  faqs: GoogleAdsNicheFAQ[];
  waMessage: string;
}

export const GOOGLE_ADS_NICHES: Record<string, GoogleAdsNicheConfig> = {  "blindagem-automotiva": {
    "slug": "blindagem-automotiva",
    "nome": "Blindadoras de Veículos e Manutenção de Blindados",
    "badge": "Google Ads · Blindagem Automotiva",
    "headline": "Google Ads e Maps para Blindadoras Automotivas e Manutenção de Veículos Blindados",
    "subheadline": "Capte proprietários e frotas executivas buscando blindagem nível III-A certificada, recuperação de vidros delaminados, revisão de suspensão e regularização documental.",
    "campaignFocus": "Blindagem automotiva nível III-A + Manutenção e troca de vidros blindados + Revisão periódica",
    "typicalIntent": "Proprietários de SUVs e sedãs de alto padrão buscando segurança certificada, prazo previsível e pós-venda",
    "bottomFunnelKeywords": [
      "blindadora de veículos nível 3a perto de mim",
      "blindagem automotiva certificada orçamento",
      "manutenção e revisão carro blindado",
      "troca de vidro blindado delaminado especialista",
      "empresa blindagem veículos suv e executivos"
    ],
    "negativeKeywords": [
      "película antivandalismo barata",
      "carro blindado usado olx",
      "vaga montador blindagem",
      "como blindar em casa",
      "tabela fipe blindado"
    ],
    "deliverables": [
      "Campanhas separadas para blindagem completa nível III-A e serviços de pós-venda (delaminação de vidros, revisão de maçanetas e suspensão)",
      "Negativação agressiva de película antivandalismo comum, compra de usados e vagas operacionais",
      "Presença de autoridade no Google Maps com fotos técnicas de oficina limpa, certificações e área de cobertura",
      "Fluxo de WhatsApp qualificando modelo do carro, ano e tipo de serviço desejado antes da cotação"
    ],
    "faqs": [
      {
        "q": "Como evitar contatos procurando película antivandalismo barata achando que é blindagem balística?",
        "a": "Negativamos termos como 'película', 'insulfilm', 'antivandalismo' e 'adesivo', mantendo o leilão focado em blindagem balística nível III-A e manutenção de blindados."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuamos com blindagem automotiva e queremos gerar mais orçamentos qualificados pelo Google."
  },
  "cambio-automatico-e-transmissao": {
    "slug": "cambio-automatico-e-transmissao",
    "nome": "Oficinas Especializadas em Câmbio Automático e Transmissão",
    "badge": "Google Ads · Câmbio Automático",
    "headline": "Google Ads e Google Meu Negócio para Oficinas Especializadas em Câmbio Automático",
    "subheadline": "Atraia proprietários de veículos automáticos e premium buscando diagnóstico de mecatrônica, troca completa de fluido por diálise e reparo de câmbio DSG, CVT e AL4.",
    "campaignFocus": "Reparo de câmbio automático e mecatrônica + Troca de fluido por diálise + Diagnóstico eletrônico",
    "typicalIntent": "Motoristas com tranco, patinação ou luz de anomalia no câmbio buscando oficina especialista confiável",
    "bottomFunnelKeywords": [
      "oficina especializada em câmbio automático perto de mim",
      "conserto câmbio automático dsg e cvt especialista",
      "troca de óleo câmbio automático por diálise",
      "manutenção mecatrônica câmbio automático",
      "diagnóstico módulo transmissão automática"
    ],
    "negativeKeywords": [
      "curso mecânica câmbio",
      "câmbio usado ferro velho",
      "vaga mecânico",
      "preço óleo litro mercado livre",
      "peça paralela barata"
    ],
    "deliverables": [
      "Campanhas segmentadas para serviços de alto ticket (reparo de transmissão, mecatrônica e troca completa de fluido com máquina)",
      "Negativação de compra de óleo avulso, sucata/ferro-velho e cursos automotivos",
      "Otimização do Google Meu Negócio destacando equipamentos de diagnóstico, garantia e avaliações reais de motoristas",
      "Triagem rápida no WhatsApp coletando modelo/ano do veículo e sintoma apresentado para agendamento no pátio"
    ],
    "faqs": [
      {
        "q": "Por que oficinas de câmbio automático precisam separar manutenção preventiva de reparo corretivo no Google Ads?",
        "a": "Porque quem busca troca preventiva de óleo por máquina tem intenção e urgência diferentes de quem está com o carro travado em modo de emergência — cada grupo exige copy e atendimento próprios."
      }
    ],
    "waMessage": "Olá, Leonardo! Temos oficina especializada em câmbio automático e queremos aumentar os agendamentos qualificados pelo Google."
  },
  "auditoria-contabil-e-tributaria": {
    "slug": "auditoria-contabil-e-tributaria",
    "nome": "Empresas de Auditoria Contábil e Revisão Tributária B2B",
    "badge": "Google Ads · Auditoria & Revisão Fiscal",
    "headline": "Google Ads e Maps para Auditoria Contábil Independente e Revisão Tributária B2B",
    "subheadline": "Feche contratos corporativos de auditoria de demonstrações contábeis, due diligence financeira, compliance fiscal e revisão tributária para médias e grandes empresas.",
    "campaignFocus": "Auditoria contábil independente + Due diligence M&A + Revisão fiscal e compliance B2B",
    "typicalIntent": "Diretores financeiros (CFOs), sócios e conselhos buscando auditoria externa confiável ou revisão tributária segura",
    "bottomFunnelKeywords": [
      "empresa de auditoria contábil independente",
      "serviço de revisão tributária empresarial b2b",
      "auditoria financeira e due diligence empresa",
      "consultoria auditoria fiscal lucro real",
      "empresa auditoria demonstrações contábeis"
    ],
    "negativeKeywords": [
      "vaga auditor júnior",
      "salário auditor contábil",
      "curso auditoria grátis",
      "planilha revisão fiscal download",
      "prova crc"
    ],
    "deliverables": [
      "Campanhas B2B separadas por frente (auditoria independente, due diligence e revisão tributária corporativa)",
      "Negativação severa de vagas de carreira contábil, provas do CRC e planilhas gratuitas",
      "Perfil no Google Maps voltado a polos empresariais destacando certificações e governança",
      "Triagem comercial via WhatsApp coletando regime tributário (Lucro Real/Presumido), setor e escopo"
    ],
    "faqs": [
      {
        "q": "Como direcionar os anúncios apenas para empresas no Lucro Real ou médio/grande porte?",
        "a": "Usamos termos técnicos de governança ('auditoria independente', 'due diligence', 'revisão fiscal lucro real') e textos de anúncio que deixam claro o atendimento corporativo."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuamos com auditoria contábil e revisão tributária e queremos fechar novos contratos B2B pelo Google."
  },
  "direito-startups-e-contratos-tech": {
    "slug": "direito-startups-e-contratos-tech",
    "nome": "Advogados para Startups, SaaS e Contratos de Tecnologia",
    "badge": "Google Ads · Direito para Startups",
    "headline": "Google Ads e Google Maps para Advocacia de Startups, SaaS e Contratos Tech",
    "subheadline": "Posicione seu escritório para founders e empresas de tecnologia que precisam de acordo de sócios, vesting, mútuo conversível, contratos SaaS e adequação jurídica.",
    "campaignFocus": "Acordo de sócios e vesting + Contratos SaaS/licenciamento + Estruturação societária para startups",
    "typicalIntent": "Fundadores e CEOs de tecnologia buscando assessoria jurídica especializada antes de captar investimento ou escalar vendas B2B",
    "bottomFunnelKeywords": [
      "advogado especialista em startups e tecnologia",
      "acordo de sócios e contrato de vesting advogado",
      "assessoria jurídica mútuo conversível startup",
      "advogado elaboração contrato saas e termos de uso",
      "escritório advocacia direito empresarial tech"
    ],
    "negativeKeywords": [
      "modelo contrato vesting grátis",
      "minuta mútuo conversível word",
      "vaga advogado júnior",
      "como criar startup do zero",
      "curso direito digital grátis"
    ],
    "deliverables": [
      "Campanhas B2B orientadas para fundadores e empresas digitais buscando segurança societária e contratual",
      "Negativação rigorosa de modelos prontos gratuitos, minutas em Word e vagas de emprego",
      "Comunicação jurídica sóbria e informativa em conformidade com o Provimento 205/2021 do CFOAB",
      "Canal de WhatsApp corporativo preparado para triagem inicial de estágio da startup e demanda jurídica"
    ],
    "regulatoryNote": "Conforme o Provimento 205/2021 do CFOAB: atuação informativa, sem mercantilização ou captação abusiva.",
    "faqs": [
      {
        "q": "Como evitar estudantes ou curiosos baixando minutas gratuitas de vesting e acordo de sócios?",
        "a": "Excluímos termos como 'modelo', 'minuta', 'word', 'pdf' e 'grátis', concentrando o orçamento em buscas por assessoria jurídica e escritório especializado."
      }
    ],
    "waMessage": "Olá, Leonardo! Nosso escritório atua com Direito para Startups e Tecnologia e queremos gerar demandas B2B pelo Google."
  },
  "dtm-e-dor-orofacial": {
    "slug": "dtm-e-dor-orofacial",
    "nome": "Especialistas em DTM, Bruxismo e Dor Orofacial",
    "badge": "Google Ads · DTM & Dor Orofacial",
    "headline": "Google Ads e Maps para Dentistas Especialistas em DTM, Bruxismo e Dor Orofacial",
    "subheadline": "Capte pacientes particulares sofrendo com dor na ATM, estalos mandibulares, travamento e bruxismo severo que buscam tratamento odontológico especializado.",
    "campaignFocus": "Tratamento de disfunção temporomandibular (DTM) + Bruxismo + Placa estabilizadora personalizada",
    "typicalIntent": "Pacientes com dor crônica na mandíbula, ouvido ou cabeça buscando especialista em ATM/DTM",
    "bottomFunnelKeywords": [
      "dentista especialista em dtm e atm perto de mim",
      "tratamento bruxismo e dor na mandíbula",
      "placa miorrelaxante personalizada dentista",
      "especialista dor orofacial consulta particular",
      "clínica tratamento estalo na atm"
    ],
    "negativeKeywords": [
      "placa bruxismo farmácia barata",
      "protetor bucal silicone mercado livre",
      "convênio odontológico",
      "sus gratuito",
      "exercício caseiro atm"
    ],
    "deliverables": [
      "Campanhas separadas para sintomas de dor na ATM/mandíbula e atendimento de bruxismo especializado",
      "Negativação severa de plaquinhas genéricas de farmácia, e-commerce e buscas por convênio",
      "Google Meu Negócio estruturado com categoria específica e depoimentos sobre alívio e acolhimento",
      "Script de recepção no WhatsApp conduzindo o paciente para avaliação diagnóstica presencial"
    ],
    "regulatoryNote": "Em conformidade com o Código de Ética Odontológica (CFO): comunicação informativa sem divulgação de preços ou promessa de resultado.",
    "faqs": [
      {
        "q": "Como filtrar pacientes que querem apenas comprar uma placa barata pela internet?",
        "a": "Negativamos termos como 'mercado livre', 'shopee', 'silicone', 'farmácia' e 'moldável', destacando nos anúncios a avaliação clínica e o diagnóstico da DTM."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou especialista em DTM e Dor Orofacial e quero atrair mais pacientes particulares pelo Google."
  },
  "medicina-hiperbarica": {
    "slug": "medicina-hiperbarica",
    "nome": "Clínicas de Oxigenoterapia Hiperbárica",
    "badge": "Google Ads · Medicina Hiperbárica",
    "headline": "Google Ads e Google Meu Negócio para Clínicas de Oxigenoterapia Hiperbárica",
    "subheadline": "Atraia pacientes particulares e indicações pós-cirúrgicas buscando câmara hiperbárica para cicatrização de feridas complexas, pé diabético e recuperação tecidual.",
    "campaignFocus": "Tratamento de feridas complexas + Pé diabético + Pós-operatório assistido em câmara hiperbárica",
    "typicalIntent": "Pacientes e familiares com encaminhamento médico ou necessidade urgente de suporte à cicatrização",
    "bottomFunnelKeywords": [
      "clínica de oxigenoterapia hiperbárica perto de mim",
      "sessão câmara hiperbárica particular preço",
      "tratamento hiperbárica pé diabético e feridas",
      "médico hiperbarista avaliação clínica",
      "câmara hiperbárica pós operatório clínica"
    ],
    "negativeKeywords": [
      "comprar câmara usada",
      "sus gratuito",
      "mergulho curso",
      "pomada cicatrizante barata",
      "vaga enfermeiro"
    ],
    "deliverables": [
      "Campanhas segmentadas por indicação clínica (feridas vasculares/pé diabético, osteomielite e pós-operatório)",
      "Negativação de venda de equipamentos, mergulho recreativo e curativos caseiros",
      "Otimização no Google Maps com fotos reais das câmaras, acessibilidade e avaliações de pacientes",
      "Atendimento ágil via WhatsApp para conferência de pedido médico e agendamento da avaliação inicial"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023: publicidade médica informativa e sem promessas de cura.",
    "faqs": [
      {
        "q": "Como evitar cliques de pessoas procurando comprar câmaras portáteis ou fazer cursos de mergulho?",
        "a": "Isolamos palavras-chave clínicas ('clínica de medicina hiperbárica', 'sessão oxigenoterapia hiperbárica') e negativamos termos comerciais de venda e mergulho."
      }
    ],
    "waMessage": "Olá, Leonardo! Administramos uma clínica de medicina hiperbárica e queremos ampliar nossos atendimentos particulares no Google."
  },
  "radiologia-intervencionista": {
    "slug": "radiologia-intervencionista",
    "nome": "Radiologistas Intervencionistas e Procedimentos Minimamente Invasivos",
    "badge": "Google Ads · Radiologia Intervencionista",
    "headline": "Google Ads e Maps para Radiologia Intervencionista e Embolizações Minimamente Invasivas",
    "subheadline": "Posicione sua prática para pacientes particulares buscando embolização de miomas, embolização prostática, ablação tumoral e biópsias guiadas por imagem.",
    "campaignFocus": "Embolização uterina e prostática + Ablação percutânea + Biópsias guiadas por imagem",
    "typicalIntent": "Pacientes com indicação prévia buscando alternativa minimamente invasiva à cirurgia aberta",
    "bottomFunnelKeywords": [
      "radiologista intervencionista particular perto de mim",
      "embolização de miomas uterinos médico especialista",
      "embolização da próstata consulta especialista",
      "biópsia guiada por tomografia agendamento particular",
      "ablação de nódulos por radiofrequência médico"
    ],
    "negativeKeywords": [
      "curso técnico radiologia",
      "vaga tecnólogo",
      "sus gratuito",
      "tabela preço exame simples",
      "apostila raio x"
    ],
    "deliverables": [
      "Grupos de anúncios dedicados por procedimento de alta complexidade (embolizações, ablações e biópsias guiadas)",
      "Negativação de cursos técnicos de radiologia, vagas hospitalares e exames diagnósticos simples",
      "Perfil no Google Maps reforçando atuação hospitalar, credenciais RQE e atendimento particular",
      "Fluxo de WhatsApp estruturado para recepção de laudos e exames de imagem antes da consulta"
    ],
    "regulatoryNote": "Em conformidade com a Resolução CFM nº 2.336/2023: divulgação estritamente informativa e ética dos procedimentos médicos.",
    "faqs": [
      {
        "q": "É possível captar pacientes específicos para embolização de miomas ou próstata via Google Ads?",
        "a": "Sim. Pacientes frequentemente pesquisam alternativas menos invasivas após recomendação cirúrgica e encontram nos anúncios de pesquisa a consulta informativa com o especialista."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou radiologista intervencionista e quero atrair pacientes particulares qualificados pelo Google."
  },
  "neuropediatria": {
    "slug": "neuropediatria",
    "nome": "Neuropediatras e Clínicas de Neurodesenvolvimento",
    "badge": "Google Ads · Neuropediatria",
    "headline": "Google Ads e Google Meu Negócio para Neuropediatras e Neurodesenvolvimento Infantil",
    "subheadline": "Atraia famílias buscando avaliação médica particular especializada em TEA, TDAH, atrasos do neurodesenvolvimento e epilepsia infantil, com estrita observância ética do CFM.",
    "campaignFocus": "Consultas neuropediátricas particulares + Avaliação diagnóstica infantil + Google Maps Local",
    "typicalIntent": "Pais e responsáveis buscando diagnóstico preciso, acolhimento e agilidade no atendimento particular",
    "bottomFunnelKeywords": [
      "neuropediatra particular perto de mim",
      "médico neuropediatra especialista tea e tdah",
      "consulta neuropediatra avaliação infantil",
      "clínica de neurodesenvolvimento infantil particular",
      "neuropediatra epilepsia infantil consulta"
    ],
    "negativeKeywords": [
      "sus gratuito",
      "fila prefeitura",
      "laudo grátis",
      "vaga fonoaudiólogo",
      "curso autismo pdf"
    ],
    "deliverables": [
      "Campanhas éticas segmentadas por demanda clínica (avaliação do neurodesenvolvimento, TDAH, TEA e cefaleias/epilepsia infantil)",
      "Negativação rigorosa de filas públicas, apostilas gratuitas e vagas de emprego multidisciplinar",
      "Otimização do Perfil da Empresa no Google Maps destacando RQE, ambiente acolhedor e localização",
      "Atendimento consultivo via WhatsApp para orientar pais sobre documentos e exames prévios antes da consulta"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023: comunicação médica informativa, sóbria e sem promessas terapêuticas.",
    "faqs": [
      {
        "q": "Como posicionar um consultório de neuropediatria no Google sem atrair buscas de atendimento gratuito?",
        "a": "Combinamos palavras-chave de intenção particular com listas negativas para termos públicos e anúncios claros sobre o formato de consulta privada e registro profissional."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou neuropediatra e quero estruturar minha captação ética de consultas particulares no Google."
  },

  "automacao-industrial-e-paineis": {
    "slug": "automacao-industrial-e-paineis",
    "nome": "Empresas de Automação Industrial, CLPs e Painéis Elétricos",
    "badge": "Google Ads · Automação Industrial",
    "headline": "Google Ads e Maps para Empresas de Automação Industrial e Montagem de Painéis Elétricos",
    "subheadline": "Feche contratos B2B com indústrias para montagem de painéis elétricos, programação de CLP/IHM, adequação NR-10/NR-12 e retrofitting de linhas produtivas.",
    "campaignFocus": "Montagem de painéis elétricos + Programação CLP/IHM + Adequação NR-12 e retrofitting",
    "typicalIntent": "Gerentes industriais e engenheiros de manutenção buscando integrador confiável para modernizar máquinas e linhas",
    "bottomFunnelKeywords": [
      "empresa montagem de painéis elétricos industriais",
      "integrador automação industrial clp e ihm",
      "adequação nr12 máquinas industriais empresa",
      "retrofitting e modernização máquinas industriais",
      "projeto quadro de comando elétrico industrial"
    ],
    "negativeKeywords": [
      "curso clp grátis",
      "simulador clp download",
      "eletricista residencial tomada",
      "vaga programador clp",
      "esquema elétrico pdf"
    ],
    "deliverables": [
      "Campanhas B2B para projetos de quadros de comando, automação de processos e segurança de máquinas NR-12",
      "Negativação severa de eletricista residencial, estudantes de automação e downloads gratuitos de software",
      "Presença no Google Maps voltada a distritos industriais e polos fabris regionais",
      "Triagem técnica no WhatsApp coletando escopo do projeto (painel, CLP ou NR-12), segmento e cidade da fábrica"
    ],
    "faqs": [
      {
        "q": "Como evitar contatos pedindo troca de disjuntor ou instalação elétrica residencial?",
        "a": "Bloqueamos termos domésticos ('residencial', 'chuveiro', 'tomada', 'apartamento') e utilizamos termos estritamente industriais como 'painel TTA/PTTA', 'CLP', 'IHM' e 'NR-12'."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuamos com automação industrial e painéis elétricos e queremos captar mais projetos fabris pelo Google."
  },
  "aluguel-de-equipamentos-obras": {
    "slug": "aluguel-de-equipamentos-obras",
    "nome": "Locadoras de Máquinas, Plataformas e Equipamentos para Obras",
    "badge": "Google Ads · Locação de Equipamentos",
    "headline": "Google Ads e Google Meu Negócio para Locadoras de Equipamentos e Plataformas para Obras",
    "subheadline": "Gere pedidos de locação de construtoras, indústrias e empreiteiras para plataformas elevatórias, miniescavadeiras, andaimes, compactadores e torres de iluminação.",
    "campaignFocus": "Plataformas elevatórias (PTA) + Linha amarela compacta + Locação corporativa de obras",
    "typicalIntent": "Compradores de obra, engenheiros e mestres de obra com necessidade imediata de entrega no canteiro",
    "bottomFunnelKeywords": [
      "locação plataforma elevatória tesoura perto de mim",
      "aluguel de equipamentos para construção civil empresa",
      "locação miniescavadeira e bobcat orçamento",
      "aluguel de andaimes e escoramentos obra",
      "locadora de máquinas pesadas e ferramentas b2b"
    ],
    "negativeKeywords": [
      "comprar usada olx",
      "conserto furadeira casa",
      "vaga operador máquina",
      "curso operador empilhadeira",
      "manual operador pdf"
    ],
    "deliverables": [
      "Campanhas segmentadas por família de equipamento de maior margem (plataformas tesoura/articulada, miniescavadeiras, andaimes)",
      "Segmentação geográfica precisa respeitando o raio econômico de frete da sua frota",
      "Google Maps otimizado destacando disponibilidade de frota, entrega rápida e revisões em dia",
      "Qualificação ágil no WhatsApp coletando equipamento, altura/capacidade, período de locação e endereço da obra"
    ],
    "faqs": [
      {
        "q": "Como limitar os anúncios apenas para cidades onde o frete do equipamento é viável?",
        "a": "Configuramos segmentação por raio e lista explícita de municípios atendidos, evitando pedidos fora da área de logística da locadora."
      }
    ],
    "waMessage": "Olá, Leonardo! Administramos uma locadora de equipamentos para obras e queremos gerar mais cotações B2B pelo Google."
  },
  "consultoria-seguranca-do-trabalho-esocial": {
    "slug": "consultoria-seguranca-do-trabalho-esocial",
    "nome": "Consultorias de Segurança do Trabalho (PGR, LTCAT e eSocial)",
    "badge": "Google Ads · Segurança do Trabalho & eSocial",
    "headline": "Google Ads e Maps para Consultorias de Segurança do Trabalho (PGR, LTCAT e eSocial)",
    "subheadline": "Feche contratos recorrentes B2B de elaboração de PGR, LTCAT, PCMSO, laudos de insalubridade e envio mensal dos eventos de SST ao eSocial.",
    "campaignFocus": "Elaboração de PGR e LTCAT + Gestão SST no eSocial + Contratos empresariais recorrentes",
    "typicalIntent": "Empresários, RH e contadores precisando regularizar SST com urgência para evitar multas trabalhistas",
    "bottomFunnelKeywords": [
      "empresa consultoria pgr e ltcat orçamento",
      "assessoria segurança do trabalho esocial sst",
      "laudo insalubridade e periculosidade empresa",
      "empresa medicina e segurança do trabalho b2b",
      "renovação pgr e pcmso contrato mensal"
    ],
    "negativeKeywords": [
      "vaga técnico segurança trabalho",
      "curso nr35 grátis",
      "modelo pgr word grátis",
      "salário engenheiro segurança",
      "apostila sst"
    ],
    "deliverables": [
      "Campanhas B2B separadas por necessidade (PGR/PCMSO, LTCAT/eSocial, treinamentos de NRs in company)",
      "Negativação rigorosa de vagas de técnico de segurança, cursos gratuitos e modelos editáveis",
      "Google Meu Negócio otimizado para captar empresas da região metropolitana e polos industriais",
      "Triagem no WhatsApp solicitando CNPJ/ramo, número de colaboradores e cidade da empresa"
    ],
    "faqs": [
      {
        "q": "Por que consultorias de SST atraem tantos cliques de pessoas procurando emprego no Google Ads?",
        "a": "Sem negativação rigorosa de 'vaga', 'currículo', 'salário' e 'técnico de segurança emprego', grande parte da verba é gasta por profissionais procurando recolocação."
      }
    ],
    "waMessage": "Olá, Leonardo! Temos uma consultoria de Segurança do Trabalho e queremos fechar mais contratos de PGR, LTCAT e eSocial."
  },
  "direito-franquias-e-varejo": {
    "slug": "direito-franquias-e-varejo",
    "nome": "Advogados de Franquias, COF e Expansão Comercial",
    "badge": "Google Ads · Direito de Franquias",
    "headline": "Google Ads e Google Maps para Advocacia em Franquias (COF) e Varejo",
    "subheadline": "Posicione seu escritório para atender marcas em expansão e investidores que buscam elaboração de Circular de Oferta de Franquia (COF), contratos e resolução de conflitos.",
    "campaignFocus": "Formatação jurídica de franquias (COF) + Contratos de franquia + Contencioso franqueado/franqueador",
    "typicalIntent": "Empresários querendo formatar sua rede ou resolver disputas contratuais sob a Lei 13.966/2019",
    "bottomFunnelKeywords": [
      "advogado especialista em franquias e cof",
      "escritório advocacia formatação jurídica franquia",
      "revisão contrato de franquia e cof advogado",
      "advogado rescisão contrato franquia empresarial",
      "assessoria jurídica expansão rede de varejo"
    ],
    "negativeKeywords": [
      "franquia barata até 5 mil",
      "melhores franquias para investir",
      "como abrir franquia correios",
      "modelo contrato grátis",
      "pdf lei franquia"
    ],
    "deliverables": [
      "Campanhas B2B focadas em empresários que desejam franquear negócios ou revisar contratos de adesão",
      "Negativação pesada de buscas por compra de franquias baratas e rankings de investimento",
      "Comunicação jurídica sóbria e informativa em total conformidade com o Provimento 205/2021 da OAB",
      "Direcionamento para contato via WhatsApp corporativo do escritório"
    ],
    "regulatoryNote": "Conforme o Provimento 205/2021 do CFOAB: publicidade informativa, sóbria e sem mercantilização.",
    "faqs": [
      {
        "q": "Como evitar pessoas querendo apenas comprar uma franquia barata em vez de contratar um advogado?",
        "a": "Negativamos termos como 'franquia barata', 'investir', 'lucrativa' e 'top franquias', mantendo os anúncios restritos a assessoria jurídica, COF e contratos."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuamos com Direito de Franquias e Expansão Comercial e queremos captar demandas empresariais no Google."
  },
  "clinica-de-hemodialise-e-infusao": {
    "slug": "clinica-de-hemodialise-e-infusao",
    "nome": "Clínicas de Infusão de Imunobiológicos e Terapias Assistidas",
    "badge": "Google Ads · Clínica de Infusão",
    "headline": "Google Ads e Maps para Clínicas de Infusão de Imunobiológicos e Terapia Assistida",
    "subheadline": "Atraia pacientes com prescrição médica buscando centro de infusão seguro e confortável para imunobiológicos, ferro endovenoso e terapias especiais.",
    "campaignFocus": "Infusão de imunobiológicos + Ferro endovenoso + Terapia assistida ambulatorial",
    "typicalIntent": "Pacientes reumatológicos, dermatológicos, gastrointestinais ou oncológicos buscando estrutura segura para aplicação",
    "bottomFunnelKeywords": [
      "clínica de infusão de imunobiológicos perto de mim",
      "aplicação ferro endovenoso clínica particular",
      "centro de terapia assistida infusão médica",
      "clínica aplicação medicamento biológico",
      "agendar infusão ambulatorial com supervisão médica"
    ],
    "negativeKeywords": [
      "comprar remédio barato",
      "bula medicamento",
      "sus farmácia alto custo",
      "efeito colateral fórum",
      "vaga enfermeiro"
    ],
    "deliverables": [
      "Campanhas segmentadas para busca ativa de aplicação assistida e infusões ambulatoriais com supervisão médica",
      "Negativação de buscas por compra direta de medicamentos em farmácia, bulas e fóruns",
      "Otimização no Google Maps com foco em conforto das poltronas, protocolos de segurança e acessibilidade",
      "Canal de WhatsApp preparado para recepção da prescrição médica e orientação de agendamento"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023: comunicação ética e exclusivamente informativa.",
    "faqs": [
      {
        "q": "Como o Google Ads ajuda clínicas de infusão a receberem pacientes já com receita médica?",
        "a": "Anunciamos termos de aplicação assistida e centro de infusão, filtrando quem apenas pesquisa preços de medicamentos sem prescrição."
      }
    ],
    "waMessage": "Olá, Leonardo! Administramos uma clínica de terapia infusional e queremos estruturar nossa visibilidade no Google."
  },
  "home-care-e-enfermagem": {
    "slug": "home-care-e-enfermagem",
    "nome": "Empresas de Home Care e Internação Domiciliar",
    "badge": "Google Ads · Home Care & Enfermagem",
    "headline": "Google Ads e Google Meu Negócio para Empresas de Home Care e Assistência Domiciliar",
    "subheadline": "Conecte sua equipe a famílias que precisam de internação domiciliar particular, técnicos de enfermagem 24h, pós-operatório assistido e reabilitação em casa.",
    "campaignFocus": "Internação domiciliar particular + Enfermagem 24h + Cuidados pós-operatórios e idosos",
    "typicalIntent": "Familiares em alta hospitalar buscando suporte imediato, seguro e regularizado no domicílio",
    "bottomFunnelKeywords": [
      "empresa de home care particular perto de mim",
      "técnico de enfermagem domiciliar 24 horas",
      "internação domiciliar pós operatório empresa",
      "cuidador e enfermagem para idosos acamados",
      "orçamento assistência domiciliar home care"
    ],
    "negativeKeywords": [
      "vaga técnico enfermagem",
      "salário cuidador",
      "curso cuidador grátis",
      "sus melhor em casa",
      "estágio enfermagem"
    ],
    "deliverables": [
      "Campanhas orientadas para famílias em transição hospitalar com necessidade imediata de equipe domiciliar",
      "Negativação rigorosa de vagas de emprego, cursos de cuidador e programas públicos gratuitos",
      "Google Meu Negócio destacando cobertura 24h, supervisão de enfermagem e avaliações de familiares",
      "Triagem ágil via WhatsApp coletando cidade, nível de complexidade assistencial e carga horária (12h/24h)"
    ],
    "faqs": [
      {
        "q": "Como evitar que candidatos buscando vaga de técnico de enfermagem ou cuidador cliquem nos anúncios?",
        "a": "Aplicamos listas negativas extensas para termos de RH ('vaga', 'currículo', 'salário', 'trabalhe conosco', 'curso') e copy direcionada exclusivamente a familiares contratantes."
      }
    ],
    "waMessage": "Olá, Leonardo! Temos uma empresa de Home Care e queremos gerar mais solicitações particulares pelo Google."
  },
  "cirurgia-do-aparelho-digestivo": {
    "slug": "cirurgia-do-aparelho-digestivo",
    "nome": "Cirurgiões do Aparelho Digestivo",
    "badge": "Google Ads · Aparelho Digestivo",
    "headline": "Google Ads e Maps para Cirurgiões do Aparelho Digestivo e Videolaparoscopia",
    "subheadline": "Posicione seu consultório para pacientes particulares que buscam cirurgia de vesícula, hérnia inguinal/umbilical, refluxo e procedimentos digestivos por videolaparoscopia.",
    "campaignFocus": "Cirurgia de vesícula (colecistectomia) + Hérnias abdominais + Cirurgia do refluxo",
    "typicalIntent": "Pacientes com cálculo biliar ou hérnia diagnosticada procurando cirurgia rápida e segura com especialista",
    "bottomFunnelKeywords": [
      "cirurgião aparelho digestivo particular perto de mim",
      "cirurgia pedra na vesícula videolaparoscopia",
      "médico especialista cirurgia hérnia inguinal",
      "cirurgia refluxo gastroesofágico particular",
      "consulta cirurgião digestivo avaliação"
    ],
    "negativeKeywords": [
      "sus fila",
      "chá para pedra na vesícula",
      "remédio caseiro azia",
      "cinta para hérnia barata",
      "dieta refluxo grátis"
    ],
    "deliverables": [
      "Campanhas segmentadas por procedimento cirúrgico (vesícula biliar, hérnias abdominais e hiato/refluxo)",
      "Negativação agressiva de receitas caseiras, chás e buscas por filas públicas",
      "Perfil no Google Maps otimizado destacando técnica laparoscópica/robótica e credenciais do médico",
      "Fluxo de WhatsApp para agendamento rápido de avaliação cirúrgica com exames"
    ],
    "regulatoryNote": "Conforme a Resolução CFM nº 2.336/2023: comunicação médica objetiva, ética e sem sensacionalismo.",
    "faqs": [
      {
        "q": "Quais procedimentos geram maior volume de busca particular na cirurgia digestiva?",
        "a": "Colecistectomia por videolaparoscopia (pedra na vesícula) e correção de hérnias inguinais e umbilicais concentram alta intenção de agendamento."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou cirurgião do aparelho digestivo e quero atrair mais consultas cirúrgicas particulares no Google."
  },
  "cirurgia-toracica": {
    "slug": "cirurgia-toracica",
    "nome": "Cirurgiões Torácicos e Clínicas de Tórax",
    "badge": "Google Ads · Cirurgia Torácica",
    "headline": "Google Ads e Google Meu Negócio para Cirurgiões Torácicos",
    "subheadline": "Atraia pacientes particulares para avaliação especializada de nódulos pulmonares, hiperidrose, deformidades torácicas e cirurgia torácica minimamente invasiva/robótica.",
    "campaignFocus": "Cirurgia torácica minimamente invasiva + Nódulos pulmonares + Simpatectomia para hiperidrose",
    "typicalIntent": "Pacientes com achado em tomografia ou hiperidrose severa buscando cirurgião torácico experiente",
    "bottomFunnelKeywords": [
      "cirurgião torácico particular perto de mim",
      "médico especialista nódulo pulmonar consulta",
      "cirurgia hiperidrose simpatectomia especialista",
      "cirurgia torácica robótica e videotoracoscopia",
      "avaliação especialista cirurgia do tórax"
    ],
    "negativeKeywords": [
      "sus",
      "xarope tosse",
      "dor nas costas remédio",
      "desodorante hiperidrose",
      "vaga médico"
    ],
    "deliverables": [
      "Campanhas éticas separadas para investigação de nódulos/mediastino e tratamento de hiperidrose",
      "Negativação de produtos de farmácia, desodorantes e receitas caseiras",
      "Google Meu Negócio otimizado com RQE, hospitais de atuação e canal de agendamento particular",
      "Atendimento consultivo via WhatsApp para organização de tomografias antes da consulta"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023: publicidade médica informativa e ética.",
    "faqs": [
      {
        "q": "Como separar buscas de pacientes buscando cirurgia para hiperidrose de quem busca apenas cremes?",
        "a": "Segmentamos palavras-chave de intenção cirúrgica ('simpatectomia torácica', 'cirurgião torácico hiperidrose') e negativamos termos cosméticos e farmacêuticos."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou cirurgião torácico e quero estruturar minha presença ética e particular no Google."
  },
  "refrigeracao-industrial-camaras-frias": {
    "slug": "refrigeracao-industrial-camaras-frias",
    "nome": "Empresas de Refrigeração Industrial e Câmaras Frias",
    "badge": "Google Ads · Refrigeração Industrial",
    "headline": "Google Ads e Maps para Refrigeração Industrial, Câmaras Frias e Chillers",
    "subheadline": "Feche contratos de projeto, montagem e manutenção preventiva/corretiva de câmaras frigoríficas, túneis de congelamento e chillers para indústrias e varejo alimentar.",
    "campaignFocus": "Câmaras frias sob medida + Manutenção de chillers e racks + Contratos PMOC industriais",
    "typicalIntent": "Indústrias de alimentos, centros de distribuição, supermercados e farmácias com expansão ou urgência térmica",
    "bottomFunnelKeywords": [
      "empresa montagem câmara fria industrial orçamento",
      "manutenção refrigeração industrial chiller perto de mim",
      "fabricante de câmara frigorífica sob medida",
      "túnel de congelamento rápido projeto empresa",
      "contrato manutenção preventiva refrigeração comercial"
    ],
    "negativeKeywords": [
      "geladeira consul assistência",
      "freezer horizontal usado",
      "conserto frigobar",
      "ar condicionado portátil",
      "vaga mecânico"
    ],
    "deliverables": [
      "Campanhas segmentadas entre novos projetos (câmaras frias e túneis) e contratos de manutenção industrial",
      "Negativação absoluta de linha branca doméstica (geladeiras, freezers residenciais, micro-ondas)",
      "Presença no Google Maps destacando atendimento técnico ágil, cobertura regional e engenharia térmica",
      "Triagem no WhatsApp coletando dimensões/temperatura desejada (resfriados ou congelados) e cidade da obra"
    ],
    "faqs": [
      {
        "q": "Como impedir que donos de casa ligando para consertar geladeira consumam nosso orçamento?",
        "a": "Negativamos marcas e termos de linha branca doméstica ('geladeira', 'duplex', 'frost free', 'frigobar') e focamos o leilão em 'câmara fria', 'chiller' e 'refrigeração industrial'."
      }
    ],
    "waMessage": "Olá, Leonardo! Trabalhamos com refrigeração industrial e câmaras frias e queremos gerar mais orçamentos B2B no Google."
  },
  "tratamento-de-agua-e-efluentes": {
    "slug": "tratamento-de-agua-e-efluentes",
    "nome": "Empresas de Tratamento de Água, ETA e Efluentes (ETE)",
    "badge": "Google Ads · Tratamento de Água & Efluentes",
    "headline": "Google Ads e Google Meu Negócio para Empresas de Tratamento de Água e Efluentes",
    "subheadline": "Gere orçamentos B2B de indústrias, condomínios, hospitais e agronegócio para projeto, implantação e operação de ETA, ETE e sistemas de reuso de água.",
    "campaignFocus": "Estação de tratamento de efluentes (ETE) + ETA industrial + Reuso e adequação ambiental",
    "typicalIntent": "Gestores industriais, engenheiros ambientais e síndicos com exigência de órgão ambiental ou redução de custo hídrico",
    "bottomFunnelKeywords": [
      "empresa estação de tratamento de efluentes ete",
      "projeto e implantação eta industrial orçamento",
      "manutenção e operação de ete e eta terceirizada",
      "sistema de reuso de água industrial empresa",
      "tratamento de efluentes industriais licenciamento"
    ],
    "negativeKeywords": [
      "filtro de barro",
      "purificador residencial",
      "limpeza caixa d'água casa",
      "cloro piscina preço",
      "curso tratamento água"
    ],
    "deliverables": [
      "Campanhas B2B focadas em indústrias, frigoríficos, shoppings, condomínios logísticos e hospitais",
      "Negativação rigorosa de purificadores domésticos, filtros de cozinha e limpeza de caixa d'água residencial",
      "Google Meu Negócio com portfólio técnico de estações compactas e serviços de operação assistida",
      "Qualificação prévia no WhatsApp solicitando segmento da planta, vazão estimada (m³/dia) e município"
    ],
    "faqs": [
      {
        "q": "Como filtrar pedidos domésticos de filtro residencial e limpeza de caixa d'água?",
        "a": "Usamos palavras-chave técnicas B2B (ETE, ETA, efluentes industriais) e negativamos termos residenciais como 'purificador', 'torneira', 'piscina' e 'residencial'."
      }
    ],
    "waMessage": "Olá, Leonardo! Nossa empresa projeta e opera sistemas de tratamento de água e efluentes e queremos captar mais contratos B2B."
  },
  "pericia-contabil-e-financeira": {
    "slug": "pericia-contabil-e-financeira",
    "nome": "Peritos Contábeis, Auditoria e Valuation Empresarial",
    "badge": "Google Ads · Perícia Contábil & Valuation",
    "headline": "Google Ads e Maps para Peritos Contábeis, Assistência Técnica e Valuation",
    "subheadline": "Conecte seu escritório a advogados, sócios e diretorias financeiras que buscam perícia contábil judicial/extrajudicial, apuração de haveres e avaliação de empresas.",
    "campaignFocus": "Assistência técnica pericial + Apuração de haveres societários + Valuation e perícia bancária",
    "typicalIntent": "Advogados e empresários em litígio societário, trabalhista ou contratual precisando de laudo técnico robusto",
    "bottomFunnelKeywords": [
      "perito contábil assistente técnico empresa",
      "escritório perícia contábil judicial e extrajudicial",
      "laudo apuração de haveres dissolução societária",
      "consultoria valuation avaliação de empresas",
      "perícia financeira cálculos trabalhistas e bancários"
    ],
    "negativeKeywords": [
      "curso perito contábil grátis",
      "concurso perito criminal",
      "planilha grátis",
      "vaga estágio contábil",
      "o que faz um perito"
    ],
    "deliverables": [
      "Campanhas B2B separadas entre assistência técnica para escritórios de advocacia e valuation empresarial",
      "Negativação de concursos públicos de perito criminal, cursos e buscas por planilhas gratuitas",
      "Presença no Google Maps destacando registro no CRC/CNPC e experiência em laudos complexos",
      "Triagem consultiva no WhatsApp coletando tipo de demanda (judicial, societária ou M&A) e prazo processual"
    ],
    "faqs": [
      {
        "q": "Vale a pena anunciar assistência técnica contábil para outros escritórios de advocacia?",
        "a": "Sim. Advogados empresariais, trabalhistas e cíveis buscam constantemente assistentes técnicos confiáveis para formular quesitos e impugnar laudos."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuamos com Perícia Contábil e Valuation e queremos gerar mais demandas corporativas pelo Google."
  },
  "direito-licitacoes-e-contratos": {
    "slug": "direito-licitacoes-e-contratos",
    "nome": "Advogados de Licitações e Contratos Públicos",
    "badge": "Google Ads · Direito de Licitações",
    "headline": "Google Ads e Google Maps para Advocacia em Licitações e Contratos Administrativos",
    "subheadline": "Atraia empresas fornecedoras do setor público que necessitam de impugnação de editais, recursos administrativos, mandados de segurança e reequilíbrio contratual.",
    "campaignFocus": "Nova Lei de Licitações (14.133/2021) + Impugnações e Recursos + Reequilíbrio econômico-financeiro",
    "typicalIntent": "Empresas licitantes com prazos curtos de edital ou retenção de pagamentos buscando assessoria jurídica ágil",
    "bottomFunnelKeywords": [
      "advogado especialista em licitações e contratos públicos",
      "assessoria jurídica impugnação de edital licitação",
      "advogado recurso administrativo pregão eletrônico",
      "reequilíbrio econômico financeiro contrato público",
      "defesa empresa inidoneidade licitação advogado"
    ],
    "negativeKeywords": [
      "edital concurso público",
      "comprasnet login grátis",
      "curso pregoeiro gratuito",
      "vaga auxiliar licitação",
      "modelo recurso grátis"
    ],
    "deliverables": [
      "Campanhas B2B segmentadas para empresas participantes de pregões eletrônicos e obras públicas",
      "Negativação severa de concursos públicos, portais de compras governamentais e modelos gratuitos",
      "Comunicação jurídica sóbria e informativa conforme o Provimento 205/2021 da OAB",
      "Canal direto de WhatsApp corporativo para análise rápida de prazos de edital"
    ],
    "regulatoryNote": "Em estrita observância ao Provimento 205/2021 do CFOAB: publicidade estritamente informativa e sem mercantilização.",
    "faqs": [
      {
        "q": "Como evitar cliques de concursandos ou pessoas procurando portais de compras públicas?",
        "a": "Negativamos termos de concursos e acessos ao Comprasnet/PNCP e focamos em termos de assessoria jurídica empresarial para licitantes."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuamos com Direito de Licitações e Contratos Públicos e queremos estruturar nossa captação B2B no Google."
  },
  "medicina-fetal-obstetricia": {
    "slug": "medicina-fetal-obstetricia",
    "nome": "Clínicas de Medicina Fetal e Obstetrícia de Alto Risco",
    "badge": "Google Ads · Medicina Fetal",
    "headline": "Google Ads e Maps para Clínicas de Medicina Fetal e Pré-Natal de Alto Risco",
    "subheadline": "Posicione sua clínica no topo das buscas de gestantes que procuram ultrassom morfológico de alta resolução, ecocardiografia fetal e acompanhamento obstétrico particular.",
    "campaignFocus": "Ultrassom morfológico 1º e 2º trimestre + Ecocardiografia fetal + Obstetrícia de alto risco",
    "typicalIntent": "Gestantes com pedido médico buscando precisão diagnóstica, equipamentos modernos e acolhimento",
    "bottomFunnelKeywords": [
      "clínica de medicina fetal perto de mim",
      "ultrassom morfológico particular especialista",
      "ecocardiografia fetal consulta e exame",
      "obstetra alto risco acompanhamento particular",
      "exame doppler obstétrico medicina fetal"
    ],
    "negativeKeywords": [
      "sus posto saúde",
      "ultrassom gratuito",
      "teste gravidez farmácia",
      "tabela chinesa",
      "curso obstetrícia"
    ],
    "deliverables": [
      "Campanhas específicas por exame fetal (morfológico com translucência nucal, ecocardiografia, perfil biofísico)",
      "Otimização no Google Maps com fotos das salas de exame, estacionamento e avaliações de gestantes",
      "Negativação de termos curiosos e buscas por atendimentos gratuitos na rede pública",
      "Atendimento ágil via WhatsApp respeitando a janela ideal de semanas gestacionais para agendamento"
    ],
    "regulatoryNote": "Conforme a Resolução CFM nº 2.336/2023: comunicação informativa, acolhedora e ética.",
    "faqs": [
      {
        "q": "Por que a velocidade de resposta no WhatsApp é crítica para Medicina Fetal?",
        "a": "Exames como o morfológico de 1º trimestre possuem janela gestacional curta; responder rápido com disponibilidade de agenda garante o agendamento na clínica."
      }
    ],
    "waMessage": "Olá, Leonardo! Administramos uma clínica de medicina fetal e queremos ampliar nossos agendamentos particulares pelo Google."
  },
  "neurocirurgia-coluna": {
    "slug": "neurocirurgia-coluna",
    "nome": "Neurocirurgiões e Clínicas de Coluna Vertebral",
    "badge": "Google Ads · Neurocirurgia & Coluna",
    "headline": "Google Ads e Google Meu Negócio para Neurocirurgiões e Especialistas em Coluna",
    "subheadline": "Atraia pacientes particulares para avaliação de hérnia de disco, estenose do canal lombar, cirurgia minimamente invasiva e bloqueios da coluna dentro das normas do CFM.",
    "campaignFocus": "Cirurgia minimamente invasiva de coluna + Hérnia de disco + Neurocirurgia particular",
    "typicalIntent": "Pacientes com dor irradiada ou indicação cirúrgica buscando segunda opinião e técnica segura",
    "bottomFunnelKeywords": [
      "neurocirurgião especialista em coluna perto de mim",
      "cirurgia hérnia de disco minimamente invasiva particular",
      "médico especialista coluna vertebral consulta",
      "avaliação estenose lombar neurocirurgião",
      "endoscopia de coluna consulta especialista"
    ],
    "negativeKeywords": [
      "sus",
      "exercício caseiro coluna",
      "colchão ortopédico",
      "cadeira ergonômica",
      "massagem barata"
    ],
    "deliverables": [
      "Segmentação por patologias de alta complexidade (hérnia cervical/lombar, estenose, espondilolistese, tumores)",
      "Negativação de produtos comerciais (colchões, cintas, cadeiras) e buscas por exercícios caseiros",
      "Posicionamento no Top 3 do Google Maps com foco em autoridade clínica e localização do consultório",
      "Fluxo de WhatsApp estruturado para pré-agendamento de consultas com ressonância magnética"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023: sobriedade médica e ausência de promessas de cura.",
    "faqs": [
      {
        "q": "É possível captar pacientes que buscam segunda opinião cirúrgica para coluna?",
        "a": "Sim. Campanhas bem segmentadas para avaliação com neurocirurgião alcançam pacientes com exame em mãos que valorizam técnicas minimamente invasivas e segurança."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou neurocirurgião especialista em coluna e quero estruturar nossa captação particular no Google."
  },
  "cirurgia-de-cabeca-e-pescoco": {
    "slug": "cirurgia-de-cabeca-e-pescoco",
    "nome": "Cirurgiões de Cabeça e Pescoço",
    "badge": "Google Ads · Cabeça e Pescoço",
    "headline": "Google Ads e Maps para Cirurgiões de Cabeça e Pescoço (Tireoide e Paratireoide)",
    "subheadline": "Conecte seu consultório a pacientes particulares com diagnóstico ou investigação de nódulos de tireoide, paratireoide, glândulas salivares e cirurgias cervicais.",
    "campaignFocus": "Cirurgia de tireoide e paratireoide + Nódulos cervicais + Glândulas salivares",
    "typicalIntent": "Pacientes recém-diagnosticados com nódulo ou encaminhamento buscando segurança cirúrgica e preservação vocal",
    "bottomFunnelKeywords": [
      "cirurgião de cabeça e pescoço particular perto de mim",
      "especialista cirurgia de tireoide consulta",
      "médico especialista nódulo tireoide particular",
      "cirurgia paratireoide e glândulas salivares",
      "avaliação cirurgião cabeça e pescoço"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "dor de garganta remédio",
      "torcicolo caseiro",
      "vaga residência"
    ],
    "deliverables": [
      "Campanhas de Rede de Pesquisa orientadas para investigação cirúrgica de tireoide, paratireoide e lesões cervicais",
      "Exclusão de buscas por sintomas gripais simples, dores musculares e atendimento gratuito",
      "Presença no Google Maps transmitindo autoridade técnica, CRM/RQE e acolhimento ao paciente",
      "Atendimento organizado via WhatsApp para recepção de ultrassons e PAAF antes da consulta"
    ],
    "regulatoryNote": "Conforme a Resolução CFM nº 2.336/2023: comunicação ética, técnica e estritamente informativa.",
    "faqs": [
      {
        "q": "Como evitar cliques de pessoas buscando apenas tratamento para dor de garganta comum?",
        "a": "Focamos as palavras-chave em 'cirurgião de cabeça e pescoço', 'nódulo de tireoide' e 'tireoidectomia', negativando termos genéricos de sintomas virais."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou cirurgião de cabeça e pescoço e quero atrair pacientes particulares qualificados no Google."
  },
  "cirurgia-da-mao": {
    "slug": "cirurgia-da-mao",
    "nome": "Cirurgiões da Mão e Clínicas de Microcirurgia",
    "badge": "Google Ads · Cirurgia da Mão",
    "headline": "Google Ads e Google Meu Negócio para Cirurgiões da Mão e Microcirurgia",
    "subheadline": "Atraia pacientes particulares para tratamento da síndrome do túnel do carpo, lesões de tendões e nervos, fraturas complexas de punho e artroscopia da mão em conformidade com o CFM.",
    "campaignFocus": "Microcirurgia de mão e punho + Síndrome do túnel do carpo + Consultas particulares de alta complexidade",
    "typicalIntent": "Pacientes com dor crônica, compressão nervosa ou trauma recente buscando especialista dedicado",
    "bottomFunnelKeywords": [
      "cirurgião da mão especialista perto de mim",
      "médico especialista túnel do carpo consulta",
      "cirurgia de mão e punho particular",
      "ortopedista especialista em mão e microcirurgia",
      "tratamento lesão tendão e nervo da mão"
    ],
    "negativeKeywords": [
      "sus",
      "fisioterapia gratuita",
      "curso anatomia",
      "atestado médico",
      "remédio caseiro"
    ],
    "deliverables": [
      "Campanhas segmentadas para patologias de alta demanda (túnel do carpo, dedo em gatilho, cistos, fraturas)",
      "Negativação de buscas por pronto-socorro público, receitas caseiras e fisioterapia genérica",
      "Otimização do Google Maps destacando RQE em Cirurgia da Mão e facilidade de agendamento particular",
      "Triagem consultiva no WhatsApp para agilizar encaminhamento com exames de imagem prévios"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023: publicidade médica informativa, ética e sem promessas de resultado.",
    "faqs": [
      {
        "q": "Como diferenciar meu consultório de ortopedistas generalistas no Google?",
        "a": "Estruturamos os anúncios e a ficha no Maps com termos específicos de subespecialidade (microcirurgia, túnel do carpo, artroscopia de punho) e exibição do RQE do cirurgião."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou cirurgião da mão e quero estruturar a captação de pacientes particulares pelo Google."
  },
  "topografia-e-georreferenciamento": {
    "slug": "topografia-e-georreferenciamento",
    "nome": "Empresas de Topografia, Drone e Georreferenciamento",
    "badge": "Google Ads · Topografia & Georreferenciamento",
    "headline": "Google Ads e Maps para Empresas de Topografia, Aerofotogrametria com Drone e Georreferenciamento",
    "subheadline": "Feche contratos com construtoras, loteadoras, produtores rurais e cartórios para levantamento planialtimétrico, georreferenciamento INCRA e mapeamento com LiDAR/drone.",
    "campaignFocus": "Georreferenciamento de imóveis rurais e urbanos + Levantamento planialtimétrico + Mapeamento com drone",
    "typicalIntent": "Engenheiros, proprietários rurais e incorporadoras com prazos cartoriais ou início de obra",
    "bottomFunnelKeywords": [
      "empresa de topografia e georreferenciamento perto de mim",
      "orçamento levantamento planialtimétrico terreno",
      "georreferenciamento incra imóvel rural empresa",
      "mapeamento com drone aerofotogrametria orçamento",
      "topógrafo para loteamento e usucapião"
    ],
    "negativeKeywords": [
      "curso de topografia grátis",
      "vaga topógrafo",
      "aparelho estação total usado",
      "o que é topografia definição",
      "drone brinquedo"
    ],
    "deliverables": [
      "Campanhas separadas entre topografia urbana/obras (planialtimétrico, locação, usucapião) e georreferenciamento rural/INCRA",
      "Negativação de cursos técnicos, vagas de trabalho e venda de drones recreativos",
      "Otimização do Perfil da Empresa no Google Maps com foco em cobertura regional e equipamentos de precisão (RTK/LiDAR)",
      "Qualificação rápida no WhatsApp coletando município, área em m² ou hectares e finalidade do levantamento"
    ],
    "faqs": [
      {
        "q": "É possível separar demandas de lotes urbanos pequenos de grandes áreas rurais e loteamentos?",
        "a": "Sim. Criamos grupos específicos para georreferenciamento rural, obras civis e aerofotogrametria, ajustando a segmentação geográfica para as regiões onde sua equipe atua."
      }
    ],
    "waMessage": "Olá, Leonardo! Temos empresa de topografia e georreferenciamento e queremos captar mais contratos pelo Google."
  },
  "pisos-industriais-epoxi": {
    "slug": "pisos-industriais-epoxi",
    "nome": "Empresas de Pisos Industriais, Epóxi e Uretano",
    "badge": "Google Ads · Pisos Industriais & Epóxi",
    "headline": "Google Ads e Google Meu Negócio para Empresas de Pisos Industriais e Revestimentos Epóxi",
    "subheadline": "Gere orçamentos B2B de galpões logísticos, indústrias alimentícias, farmacêuticas e estacionamentos que precisam de piso epóxi, uretano argamassado ou lapidação de concreto.",
    "campaignFocus": "Revestimentos epóxi e PU uretano + Lapidação e recuperação de pisos industriais de alta metragem",
    "typicalIntent": "Engenheiros de obra, compradores industriais e gerentes de planta buscando empresa executora qualificada",
    "bottomFunnelKeywords": [
      "empresa aplicação piso epóxi industrial perto de mim",
      "piso uretano argamassado indústria alimentícia orçamento",
      "lapidação e polimento de piso industrial concreto",
      "recuperação de piso de galpão logístico",
      "empresa piso industrial alto desempenho b2b"
    ],
    "negativeKeywords": [
      "tinta epóxi lata leroy",
      "porcelanato líquido residencial barato",
      "como pintar chão sala",
      "vaga pedreiro",
      "tinta banheiro"
    ],
    "deliverables": [
      "Campanhas B2B focadas em grandes metragens (indústrias, centros de distribuição, hospitais e garagens)",
      "Negativação rigorosa de tinta epóxi em lata de varejo e pequenas reformas domésticas de banheiro ou cozinha",
      "Google Meu Negócio com portfólio de obras industriais, equipamentos de fresagem e regiões atendidas",
      "Triagem no WhatsApp solicitando metragem em m², tipo de tráfego e cidade da planta industrial"
    ],
    "faqs": [
      {
        "q": "Como evitar leads pedindo orçamento para pintar apenas um banheiro ou cozinha residencial?",
        "a": "Negativamos termos domésticos ('banheiro', 'cozinha', 'box', 'tinta em lata') e estruturamos os anúncios explicitando atendimento para galpões, indústrias e grandes áreas."
      }
    ],
    "waMessage": "Olá, Leonardo! Executamos pisos industriais e revestimentos epóxi e queremos gerar mais orçamentos B2B no Google."
  },
  "direito-maritimo-portuario": {
    "slug": "direito-maritimo-portuario",
    "nome": "Advogados de Direito Marítimo e Portuário",
    "badge": "Google Ads · Direito Marítimo",
    "headline": "Google Ads e Google Maps para Escritórios de Direito Marítimo, Portuário e Aduaneiro",
    "subheadline": "Atraia importadores, exportadores, operadores portuários e empresas de logística que necessitam de assessoria jurídica especializada em comércio marítimo e cargas.",
    "campaignFocus": "Demurrage de contêineres + Contratos marítimos e portuários + Sinistros de carga",
    "typicalIntent": "Empresas de logística, armadores e importadores com demandas urgentes e de alto valor econômico",
    "bottomFunnelKeywords": [
      "advogado direito marítimo e portuário especialista",
      "escritório advocacia demurrage de contêiner",
      "assessoria jurídica logística portuária e cargas",
      "advogado sinistro marítimo e seguro carga",
      "consultoria jurídica contratos afretamento marítimo"
    ],
    "negativeKeywords": [
      "concurso marinha do brasil",
      "vaga aquaviário",
      "curso direito marítimo pdf",
      "tabela maré",
      "porto turístico"
    ],
    "deliverables": [
      "Segmentação estratégica para polos portuários, zonas industriais e centros logísticos do Brasil",
      "Campanhas por frente técnica: demurrage/detention, regulação portuária e contencioso de transporte marítimo",
      "Negativação de concursos da Marinha, vagas operacionais e conteúdos acadêmicos",
      "Direcionamento sóbrio para contato direto da diretoria jurídica no WhatsApp"
    ],
    "regulatoryNote": "Conforme o Provimento 205/2021 do CFOAB: publicidade estritamente informativa e técnica.",
    "faqs": [
      {
        "q": "Funciona segmentar apenas para cidades portuárias ou para importadores em todo o Brasil?",
        "a": "Combinamos presença local nos principais complexos portuários com segmentação para polos industriais importadores e exportadores que operam via porto."
      }
    ],
    "waMessage": "Olá, Leonardo! Nosso escritório atua com Direito Marítimo e Portuário e queremos captar demandas corporativas pelo Google."
  },
  "direito-compliance-corporativo": {
    "slug": "direito-compliance-corporativo",
    "nome": "Advogados de Compliance Corporativo e LGPD",
    "badge": "Google Ads · Compliance Corporativo",
    "headline": "Google Ads e Maps para Escritórios de Compliance Corporativo, Governança e LGPD",
    "subheadline": "Posicione seu escritório para atender diretorias, conselhos e departamentos jurídicos em programas de integridade, adequação à LGPD e investigações internas.",
    "campaignFocus": "Programas de Compliance + Adequação LGPD empresarial + Due Diligence corporativa",
    "typicalIntent": "Empresas médias e grandes buscando consultoria jurídica especializada com sobriedade técnica",
    "bottomFunnelKeywords": [
      "consultoria jurídica compliance corporativo empresa",
      "advogado especialista em lgpd adequação empresarial",
      "escritório implantação programa de integridade",
      "auditoria jurídica due diligence corporativa",
      "assessoria jurídica canal de denúncias empresa"
    ],
    "negativeKeywords": [
      "curso compliance gratuito",
      "modelo política privacidade grátis",
      "vaga analista lgpd",
      "pdf lei lgpd",
      "certificado grátis"
    ],
    "deliverables": [
      "Campanhas B2B focadas em projetos de integridade, Lei Anticorrupção, LGPD e due diligence de fornecedores",
      "Negativação de estudantes, vagas corporativas e buscas por modelos gratuitos de política de privacidade",
      "Copy institucional sóbria e informativa em total conformidade com o Provimento 205/2021 da OAB",
      "Canal direto para agendamento de reunião executiva via WhatsApp corporativo"
    ],
    "regulatoryNote": "Em estrita observância ao Provimento 205/2021 do CFOAB: comunicação jurídica informativa, sóbria e sem mercantilização.",
    "faqs": [
      {
        "q": "Como filtrar empresas reais e evitar estudantes buscando material sobre LGPD?",
        "a": "Utilizamos palavras-chave de contratação B2B ('consultoria empresarial', 'escritório especialista') e excluímos termos acadêmicos como 'pdf', 'resumo', 'curso' e 'tcc'."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo com Compliance e LGPD para empresas e quero estruturar nossa presença no Google dentro das regras da OAB."
  },
  "veterinaria-hospital-24h": {
    "slug": "veterinaria-hospital-24h",
    "nome": "Hospitais Veterinários 24h e Clínicas Especializadas",
    "badge": "Google Ads · Hospital Veterinário 24h",
    "headline": "Google Ads e Google Maps para Hospitais Veterinários 24h e Especialidades",
    "subheadline": "Esteja no topo do Google no exato segundo em que tutores buscam pronto atendimento 24 horas, cirurgias veterinárias, internação e exames de imagem.",
    "campaignFocus": "Pronto-socorro veterinário 24h + Especialidades e cirurgias + Google Maps Local",
    "typicalIntent": "Urgência imediata com necessidade de rota rápida, telefone ativo e plantão confirmado",
    "bottomFunnelKeywords": [
      "hospital veterinário 24 horas perto de mim",
      "pronto socorro veterinário aberto agora",
      "clínica veterinária internação e cirurgia",
      "ortopedista e cardiologista veterinário consulta",
      "ultrassom e raio x veterinário atendimento"
    ],
    "negativeKeywords": [
      "hospital veterinário público gratuito",
      "ong adoção grátis",
      "banho e tosa barato",
      "ração promoção",
      "vaga auxiliar"
    ],
    "deliverables": [
      "Campanhas de alta urgência com programação horária para plantão noturno, fins de semana e feriados",
      "Extensões de chamada e local no Google Maps para acelerar rota de GPS e ligação direta",
      "Negativação rigorosa de hospitais públicos gratuitos, ONGs e buscas por ração ou banho e tosa",
      "Atendimento ágil via WhatsApp e telefone para triagem imediata do quadro do pet"
    ],
    "faqs": [
      {
        "q": "Vale a pena anunciar em horários de madrugada para pronto-socorro veterinário?",
        "a": "Sim. Durante a madrugada a concorrência diminui e o tutor com emergência decide imediatamente pelo hospital que aparece no topo com telefone e endereço claros."
      }
    ],
    "waMessage": "Olá, Leonardo! Temos um hospital veterinário e queremos captar mais atendimentos e cirurgias pelo Google."
  },
  "laboratorio-analises-clinicas": {
    "slug": "laboratorio-analises-clinicas",
    "nome": "Laboratórios de Análises Clínicas e Exames",
    "badge": "Google Ads · Análises Clínicas",
    "headline": "Google Ads e Google Meu Negócio para Laboratórios de Análises Clínicas",
    "subheadline": "Aumente o fluxo de coletas particulares, check-ups laboratoriais, exames toxicológicos e atendimento domiciliar dominando o Top 3 do Google Maps na sua cidade.",
    "campaignFocus": "Google Maps por bairro e unidade + Pesquisa de exames particulares e coleta domiciliar",
    "typicalIntent": "Pacientes com pedido médico buscando laboratório confiável, próximo e com entrega rápida de laudos",
    "bottomFunnelKeywords": [
      "laboratório de análises clínicas perto de mim",
      "exame de sangue particular resultado rápido",
      "coleta domiciliar laboratório exames",
      "exame toxicológico cnh laboratório credenciado",
      "check-up exames laboratoriais particular"
    ],
    "negativeKeywords": [
      "posto de saúde gratuito",
      "sus",
      "vaga técnico laboratório",
      "resultado exame login",
      "curso biomedicina"
    ],
    "deliverables": [
      "Otimização multiunidade no Google Maps com horários de coleta, estacionamento e diferenciais de atendimento",
      "Campanhas de Google Ads separadas para coleta domiciliar, painéis de check-up e exames toxicológicos",
      "Negativação de buscas por portais de resultados de concorrentes e vagas de emprego",
      "Botão direto de WhatsApp para envio do pedido médico e orçamento imediato"
    ],
    "faqs": [
      {
        "q": "Como evitar que pacientes que já fizeram exame cliquem no anúncio apenas para baixar o resultado?",
        "a": "Negativamos termos como 'resultado', 'login', 'portal do paciente' e 'laudo online', direcionando a verba para quem quer agendar ou cotar uma nova coleta."
      }
    ],
    "waMessage": "Olá, Leonardo! Administro um laboratório de análises clínicas e quero ampliar nossas coletas particulares pelo Google."
  },
  "genetica-medica": {
    "slug": "genetica-medica",
    "nome": "Médicos Geneticistas e Clínicas de Genética Médica",
    "badge": "Google Ads · Genética Médica",
    "headline": "Google Ads e Maps para Médicos Geneticistas e Aconselhamento Genético",
    "subheadline": "Conecte seu consultório a pacientes, famílias e médicos solicitantes que buscam avaliação genética clínica, oncogenética e painéis moleculares particulares.",
    "campaignFocus": "Aconselhamento genético + Oncogenética + Doenças raras e medicina de precisão",
    "typicalIntent": "Pacientes com histórico familiar ou encaminhamento buscando médico geneticista qualificado",
    "bottomFunnelKeywords": [
      "médico geneticista particular perto de mim",
      "clínica de aconselhamento genético consulta",
      "especialista em oncogenética consulta médica",
      "médico genética clínica avaliação doenças raras",
      "consulta geneticista reprodutiva particular"
    ],
    "negativeKeywords": [
      "teste ancestralidade barato",
      "dna paternidade gratuito",
      "sus",
      "curso biologia genética",
      "apostila"
    ],
    "deliverables": [
      "Segmentação por frentes clínicas: oncogenética, genética reprodutiva, pediátrica e doenças raras",
      "Exclusão de buscas por testes recreativos de ancestralidade e exames populares de paternidade",
      "Presença no Google Maps transmitindo rigor científico e facilidade de agendamento presencial ou telemedicina",
      "Triagem consultiva no WhatsApp para organizar laudos prévios antes da consulta médica"
    ],
    "regulatoryNote": "Conforme a Resolução CFM nº 2.336/2023: comunicação técnica, informativa e sem promessas diagnósticas.",
    "faqs": [
      {
        "q": "Como evitar cliques de pessoas buscando apenas testes recreativos de DNA?",
        "a": "Aplicamos palavras-chave específicas de consulta médica e aconselhamento genético clínico, negativando termos de testes comerciais de ancestralidade e kits populares."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou médico geneticista e quero estruturar o Google Ads e Maps para meu consultório."
  },
  "cirurgia-bariatrica": {
    "slug": "cirurgia-bariatrica",
    "nome": "Cirurgiões Bariátricos e Clínicas Metabólicas",
    "badge": "Google Ads · Cirurgia Bariátrica",
    "headline": "Google Ads e Google Meu Negócio para Cirurgiões Bariátricos e Equipes Multidisciplinares",
    "subheadline": "Atraia pacientes particulares e de alta consideração para avaliação pré-operatória de cirurgia bariátrica, metabólica e acompanhamento clínico com total conformidade ao CFM.",
    "campaignFocus": "Consultas de avaliação bariátrica e metabólica + Rede de Pesquisa por procedimento + Google Maps Local",
    "typicalIntent": "Pacientes pesquisando segurança cirúrgica, equipe multidisciplinar e avaliação médica particular",
    "bottomFunnelKeywords": [
      "cirurgião bariátrico especialista perto de mim",
      "clínica de cirurgia bariátrica particular",
      "consulta avaliação cirurgia metabólica médico",
      "cirurgia bariátrica por videolaparoscopia especialista",
      "equipe multidisciplinar cirurgia bariátrica"
    ],
    "negativeKeywords": [
      "sus fila",
      "gratuito",
      "remédio para emagrecer sem receita",
      "chá emagrecedor",
      "dieta milagrosa"
    ],
    "deliverables": [
      "Campanhas segmentadas para avaliação cirúrgica bariátrica e metabólica com rigor ético médico",
      "Negativação agressiva de termos sobre fórmulas caseiras, suplementos e atendimentos gratuitos",
      "Otimização do Perfil da Empresa no Google Maps destacando corpo clínico, RQE e infraestrutura hospitalar",
      "Fluxo de atendimento no WhatsApp para triagem inicial e agendamento de consulta presencial"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023: publicidade médica informativa, ética e sem promessas de resultado estético ou perda de peso garantida.",
    "faqs": [
      {
        "q": "Como posicionar uma clínica de cirurgia bariátrica no Google mantendo conformidade com o CFM?",
        "a": "Os anúncios e a página de destino apresentam informações objetivas sobre a especialidade, formação médica (CRM/RQE) e etapas da avaliação multidisciplinar, sem sensacionalismo."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo com cirurgia bariátrica e quero estruturar a captação ética de pacientes no Google."
  },
  "pocos-artesianos": {
    "slug": "pocos-artesianos",
    "nome": "Empresas de Perfuração e Manutenção de Poços Artesianos",
    "badge": "Google Ads · Poços Artesianos",
    "headline": "Google Ads e Maps para Perfuração, Manutenção e Outorga de Poços Artesianos",
    "subheadline": "Gere orçamentos qualificados de propriedades rurais, condomínios, indústrias e hotéis que buscam segurança hídrica com perfuração técnica e regularização ambiental.",
    "campaignFocus": "Perfuração de poço artesiano e semiartesiano + Outorga e manutenção de bombas submersas",
    "typicalIntent": "Produtores rurais, síndicos e gestores industriais buscando viabilidade técnica e orçamento por região",
    "bottomFunnelKeywords": [
      "empresa de perfuração de poço artesiano perto de mim",
      "orçamento poço artesiano fazenda e indústria",
      "manutenção e limpeza de poço artesiano",
      "outorga e regularização de poço artesiano",
      "perfuração poço semiartesiano empresa especializada"
    ],
    "negativeKeywords": [
      "bomba de aquário",
      "poço dos desejos",
      "como cavar poço manual",
      "motor usado barato",
      "vaga ajudante"
    ],
    "deliverables": [
      "Segmentação geográfica alinhada ao raio operacional da perfuratriz para preservar margem de deslocamento",
      "Campanhas separadas para perfuração nova, manutenção/pescaria de bomba e regularização/outorga",
      "Google Meu Negócio com fotos reais de sondas em operação e municípios atendidos",
      "Qualificação rápida no WhatsApp coletando município da propriedade, profundidade estimada e finalidade da água"
    ],
    "faqs": [
      {
        "q": "Como evitar pedidos de cidades muito distantes onde o transporte da sonda não compensa?",
        "a": "Delimitamos as campanhas exatamente para os municípios e microrregiões onde sua empresa opera com logística viável e retorno financeiro."
      }
    ],
    "waMessage": "Olá, Leonardo! Temos empresa de poços artesianos e queremos gerar mais orçamentos qualificados pelo Google."
  },
  "sistemas-de-incendio-avcb": {
    "slug": "sistemas-de-incendio-avcb",
    "nome": "Empresas de Engenharia Contra Incêndio, AVCB e CLCB",
    "badge": "Google Ads · Incêndio & AVCB",
    "headline": "Google Ads e Google Meu Negócio para Engenharia Contra Incêndio, AVCB e CLCB",
    "subheadline": "Feche contratos B2B com indústrias, galpões, condomínios e estabelecimentos comerciais para projeto, instalação de sistemas preventivos e emissão ou renovação de AVCB.",
    "campaignFocus": "Projetos PPCI / AVCB / CLCB + Instalações de hidrantes, sprinklers e alarme de incêndio",
    "typicalIntent": "Síndicos, engenheiros de segurança e empresários com exigência legal imediata de regularização",
    "bottomFunnelKeywords": [
      "empresa de engenharia contra incêndio avcb perto de mim",
      "renovação avcb e clcb orçamento empresa",
      "projeto ppci combate a incêndio galpão",
      "instalação rede de hidrantes e sprinklers",
      "laudo técnico corpo de bombeiros empresa"
    ],
    "negativeKeywords": [
      "concurso bombeiro militar",
      "telefone 193",
      "extintor carro pequeno",
      "curso bombeiro civil",
      "mangueira jardim"
    ],
    "deliverables": [
      "Campanhas B2B separadas entre regularização documental (AVCB/CLCB/PPCI) e execução de obras hidráulicas e elétricas de incêndio",
      "Negativação de concursos públicos, cursos de brigadista e extintores automotivos de varejo",
      "Otimização do Google Meu Negócio destacando área de atendimento regional e portfólio de obras prediais e industriais",
      "Fluxo de WhatsApp qualificado solicitando metragem da edificação, cidade e situação atual da vistoria"
    ],
    "faqs": [
      {
        "q": "Como captar indústrias e condomínios em vez de clientes pedindo apenas recarga de um extintor?",
        "a": "Estruturamos grupos de anúncios para AVCB, projeto técnico e sistemas de hidrantes/sprinklers, negativando termos de recarga unitária ou automotiva."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuamos com engenharia contra incêndio e AVCB e queremos fechar mais contratos B2B pelo Google."
  },
  "direito-de-transito": {
    "slug": "direito-de-transito",
    "nome": "Advogados Especialistas em Direito de Trânsito",
    "badge": "Google Ads · Direito de Trânsito",
    "headline": "Google Ads e Maps para Advogados de Direito de Trânsito e Defesa de CNH",
    "subheadline": "Posicione seu escritório para atender motoristas profissionais, frotistas e condutores que necessitam de assessoria jurídica em processos de suspensão ou cassação da CNH.",
    "campaignFocus": "Assessoria jurídica em trânsito + Processos administrativos e judiciais de CNH",
    "typicalIntent": "Condutores e motoristas profissionais que dependem da habilitação para trabalhar e buscam orientação jurídica técnica",
    "bottomFunnelKeywords": [
      "advogado especialista em direito de trânsito perto de mim",
      "advogado defesa suspensão cnh escritório",
      "assessoria jurídica processo cassação cnh",
      "advogado recurso multa lei seca consulta",
      "escritório advocacia direito de trânsito"
    ],
    "negativeKeywords": [
      "consultar pontuação detran grátis",
      "ipva boleto",
      "crlv baixar",
      "simulado detran",
      "agendar prova cnh"
    ],
    "deliverables": [
      "Segmentação por demandas jurídicas reais (defesa administrativa e judicial, motorista profissional, frotas)",
      "Negativação de serviços gratuitos do Detran, emissão de boletos e simulados de autoescola",
      "Comunicação informativa alinhada ao Provimento 205/2021 do CFOAB sem promessas de êxito",
      "Direcionamento para triagem inicial no WhatsApp com solicitação do auto ou notificação"
    ],
    "regulatoryNote": "Conforme o Provimento 205/2021 do CFOAB: conteúdo estritamente informativo, sem garantias de deferimento ou anulação.",
    "faqs": [
      {
        "q": "Como evitar cliques de motoristas querendo apenas consultar pontos ou emitir guia do Detran?",
        "a": "Aplicamos exclusão contínua de termos operacionais do Detran (boletos, agendamentos, consultas gratuitas) e direcionamos os anúncios para quem busca advogado especialista."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo com Direito de Trânsito e quero captar clientes qualificados no Google dentro das regras da OAB."
  },
  "direito-civil-e-contratos": {
    "slug": "direito-civil-e-contratos",
    "nome": "Advogados Cíveis e Especialistas em Contratos",
    "badge": "Google Ads · Direito Civil & Contratos",
    "headline": "Google Ads e Google Maps para Escritórios de Direito Civil e Elaboração de Contratos",
    "subheadline": "Atraia empresas e clientes particulares que precisam de revisão contratual, cobrança judicial, responsabilidade civil e assessoria preventiva.",
    "campaignFocus": "Contratos empresariais e cíveis + Contencioso estratégico + Presença local no Google Maps",
    "typicalIntent": "Empresários e pessoas físicas buscando segurança jurídica antes de assinar ou rescindir contratos",
    "bottomFunnelKeywords": [
      "advogado especialista em contratos perto de mim",
      "escritório advocacia direito civil consulta",
      "revisão de contrato empresarial advogado",
      "advogado para cobrança judicial e execução",
      "assessoria jurídica cível preventiva"
    ],
    "negativeKeywords": [
      "modelo contrato grátis",
      "word contrato simples",
      "defensoria pública",
      "justiça gratuita",
      "petição pronto"
    ],
    "deliverables": [
      "Campanhas voltadas para revisão de contratos, distrato comercial e contencioso cível de maior complexidade",
      "Bloqueio rigoroso de buscas por modelos prontos em Word/PDF e assistência gratuita",
      "Comunicação sóbria e informativa em conformidade com o Provimento 205/2021 do CFOAB",
      "Rastreamento de contatos qualificados enviados ao WhatsApp do escritório"
    ],
    "regulatoryNote": "Em estrita observância ao Provimento 205/2021 do CFOAB: publicidade informativa, discreta e sem mercantilização da advocacia.",
    "faqs": [
      {
        "q": "Como filtrar pessoas que querem apenas baixar modelos de contrato gratuitos na internet?",
        "a": "Negativamos termos como 'modelo', 'pdf', 'word', 'pronto' e 'grátis', focando as campanhas em assessoria jurídica e revisão contratual com advogado."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou advogado cível e quero posicionar meu escritório no Google para demandas contratuais e empresariais."
  },
  "diagnostico-por-imagem": {
    "slug": "diagnostico-por-imagem",
    "nome": "Clínicas de Diagnóstico por Imagem e Ultrassonografia",
    "badge": "Google Ads · Diagnóstico por Imagem",
    "headline": "Google Ads e Maps para Clínicas de Diagnóstico por Imagem, Ressonância e Ultrassom",
    "subheadline": "Capte pacientes particulares com pedido médico em mãos buscando agilidade no agendamento de ressonância magnética, tomografia e ultrassonografia.",
    "campaignFocus": "Agendamento rápido de exames particulares + Top 3 no Google Maps Local",
    "typicalIntent": "Urgência prática de pacientes com pedido médico que não querem esperar meses por fila",
    "bottomFunnelKeywords": [
      "clínica de ultrassonografia particular perto de mim",
      "ressonância magnética particular agendamento rápido",
      "tomografia computadorizada clínica particular",
      "exame de imagem resultado rápido clínica",
      "ultrassom morfológico consulta particular"
    ],
    "negativeKeywords": [
      "sus gratuito",
      "vaga técnico radiologia",
      "curso ultrassonografia",
      "apostila anatomia",
      "tabela sus"
    ],
    "deliverables": [
      "Campanhas estruturadas por modalidade de exame (ressonância, tomografia, ultrassom, densitometria)",
      "Destaque no Google Maps enfatizando estacionamento, entrega rápida de laudos e horários estendidos",
      "Negativação de buscas por vagas de técnico, cursos de radiologia e guias gratuitos do SUS",
      "Integração direta com o WhatsApp da central de agendamentos para envio de foto do pedido médico"
    ],
    "regulatoryNote": "Conforme a Resolução CFM nº 2.336/2023: comunicação objetiva sobre serviços diagnósticos e corpo clínico responsável.",
    "faqs": [
      {
        "q": "Como aumentar os agendamentos particulares de pacientes que já têm pedido médico?",
        "a": "Posicionamos sua clínica nas buscas locais por modalidade de exame com extensão de local e acesso direto ao WhatsApp para confirmação imediata de horário."
      }
    ],
    "waMessage": "Olá, Leonardo! Administro uma clínica de diagnóstico por imagem e quero aumentar nossos agendamentos particulares no Google."
  },
  "medicina-do-sono": {
    "slug": "medicina-do-sono",
    "nome": "Clínicas do Sono e Polissonografia",
    "badge": "Google Ads · Medicina do Sono",
    "headline": "Google Ads e Google Meu Negócio para Clínicas do Sono e Exames de Polissonografia",
    "subheadline": "Posicione sua clínica para pacientes que buscam diagnóstico médico de apneia do sono, insônia crônica e agendamento de polissonografia particular.",
    "campaignFocus": "Consultas em medicina do sono + Exame de polissonografia + Google Maps Local",
    "typicalIntent": "Pacientes com indicação médica de exame ou buscando investigação para ronco, apneia e distúrbios do sono",
    "bottomFunnelKeywords": [
      "clínica do sono perto de mim",
      "exame de polissonografia particular preço",
      "médico especialista em medicina do sono",
      "tratamento apneia do sono consulta médica",
      "polissonografia domiciliar agendamento"
    ],
    "negativeKeywords": [
      "música para dormir",
      "som de chuva",
      "chá para insônia",
      "aplicativo sono grátis",
      "sus fila"
    ],
    "deliverables": [
      "Grupos de anúncios separados entre consultas em medicina do sono e exame de polissonografia",
      "Negativação imediata de áudios relaxantes, aplicativos gratuitos e chás caseiros para insônia",
      "Otimização do Google Meu Negócio destacando conforto das suítes de exame e facilidade de agendamento",
      "Botão direto para WhatsApp permitindo envio rápido do pedido médico ou agendamento de consulta"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023 sobre publicidade médica ética e informativa.",
    "faqs": [
      {
        "q": "Como evitar cliques de pessoas procurando músicas ou dicas gratuitas para dormir?",
        "a": "Aplicamos uma lista negativa específica desde o início da campanha e utilizamos termos de intenção clínica como 'exame de polissonografia' e 'médico especialista em sono'."
      }
    ],
    "waMessage": "Olá, Leonardo! Administro uma clínica do sono e quero ampliar os agendamentos particulares de consultas e polissonografia pelo Google."
  },
  "medicina-da-dor": {
    "slug": "medicina-da-dor",
    "nome": "Médicos Especialistas em Dor e Clínicas de Tratamento da Dor",
    "badge": "Google Ads · Medicina da Dor",
    "headline": "Google Ads e Maps para Médicos Especialistas em Dor e Clínicas de Dor Crônica",
    "subheadline": "Atraia pacientes particulares que sofrem com dores crônicas na coluna, neuropatias e dores articulares em busca de avaliação médica especializada.",
    "campaignFocus": "Consultas para dor crônica + Procedimentos intervencionistas da dor + Top 3 no Google Maps",
    "typicalIntent": "Pacientes cansados de paliativos buscando diagnóstico médico preciso e acompanhamento contínuo",
    "bottomFunnelKeywords": [
      "médico especialista em dor perto de mim",
      "clínica de tratamento da dor crônica",
      "médico da dor coluna consulta particular",
      "especialista em dor neuropática avaliação",
      "bloqueio da dor consulta médica particular"
    ],
    "negativeKeywords": [
      "remédio sem receita",
      "pomada barata",
      "sus gratuito",
      "massagem erótica",
      "curso fisioterapia"
    ],
    "deliverables": [
      "Campanhas segmentadas por quadros de dor crônica (coluna, fibromialgia, dor neuropática e articular)",
      "Filtro negativo contra buscas por automedicação, receitas caseiras e medicamentos de balcão",
      "Presença de destaque no Google Maps com foco em autoridade médica e avaliações legítimas de pacientes",
      "Roteiro de atendimento no WhatsApp para agilizar o agendamento da primeira consulta médica"
    ],
    "regulatoryNote": "Em conformidade com a Resolução CFM nº 2.336/2023: divulgação informativa da área de atuação médica, sem promessas de resultado.",
    "faqs": [
      {
        "q": "É possível atrair pacientes específicos para tratamento intervencionista da dor?",
        "a": "Sim. Segmentamos palavras-chave de pacientes que pesquisam por médico especialista em dor crônica e avaliação médica, filtrando buscas por remédios genéricos."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou médico especialista em dor e quero atrair pacientes particulares qualificados pelo Google."
  },
  "oncologia-clinica": {
    "slug": "oncologia-clinica",
    "nome": "Oncologistas e Clínicas de Oncologia",
    "badge": "Google Ads · Oncologia Clínica",
    "headline": "Google Ads e Google Meu Negócio para Clínicas de Oncologia e Consultórios Oncológicos",
    "subheadline": "Posicione sua clínica oncológica para pacientes e familiares que buscam avaliação médica especializada, segunda opinião e acompanhamento integrado com rigor ético do CFM.",
    "campaignFocus": "Consultas oncológicas particulares + Centro de infusão e acompanhamento + Google Maps Local",
    "typicalIntent": "Pacientes e familiares buscando acolhimento, credibilidade médica e agilidade no agendamento de consulta",
    "bottomFunnelKeywords": [
      "médico oncologista particular perto de mim",
      "clínica de oncologia consulta especializada",
      "oncologista clínico segunda opinião consulta",
      "centro de oncologia atendimento particular",
      "consulta oncológica avaliação médica"
    ],
    "negativeKeywords": [
      "sus gratuito",
      "vaga técnico enfermagem",
      "estágio hospital",
      "tratamento gratuito",
      "remédio caseiro câncer"
    ],
    "deliverables": [
      "Estruturação de campanhas informativas por área de atuação oncológica e consulta de segunda opinião",
      "Negativação rigorosa de receitas caseiras, termos assistenciais gratuitos e vagas de emprego",
      "Otimização do Perfil da Empresa no Google Maps destacando acessibilidade, corpo clínico e localização",
      "Direcionamento para WhatsApp com orientação de triagem humanizada e acolhedora pela recepção"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023: comunicação médica informativa, sóbria e sem promessas de cura ou resultados garantidos.",
    "faqs": [
      {
        "q": "Como divulgar serviços de oncologia no Google respeitando a ética médica?",
        "a": "Utilizamos textos exclusivamente informativos sobre o corpo clínico, especialidade e estrutura de atendimento, sem apelos sensacionalistas ou promessas terapêuticas."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em uma clínica de oncologia e quero estruturar nossa presença ética no Google Ads e Google Maps."
  },
  "terraplenagem-e-fundacoes": {
    "slug": "terraplenagem-e-fundacoes",
    "nome": "Empresas de Terraplenagem, Escavação e Fundações",
    "badge": "Google Ads · Terraplenagem & Obras",
    "headline": "Google Ads e Maps para Empresas de Terraplenagem, Escavação e Infraestrutura de Obras",
    "subheadline": "Receba pedidos de orçamento de construtoras, incorporadoras, loteamentos e obras industriais buscando movimentação de terra, drenagem e fundações.",
    "campaignFocus": "Obras comerciais, industriais e loteamentos + Locação de linha amarela com operador",
    "typicalIntent": "Engenheiros de obra, construtoras e proprietários de terrenos buscando orçamento por hora ou m³",
    "bottomFunnelKeywords": [
      "empresa de terraplenagem perto de mim",
      "serviço de terraplenagem e escavação orçamento",
      "limpeza e nivelamento de terreno obra industrial",
      "locação de escavadeira com operador obra",
      "execução de fundação e estaqueamento empresa"
    ],
    "negativeKeywords": [
      "caminhão brinquedo",
      "vaga operador máquina",
      "curso retroescavadeira",
      "peça trator usada",
      "terra grátis doação"
    ],
    "deliverables": [
      "Segmentação por raio operacional de logística da frota (reduzindo deslocamentos inviáveis)",
      "Negativação de vagas de operador, cursos de máquinas e compra/venda de equipamentos usados",
      "Google Meu Negócio com fotos reais de frota pesada em obra e área de cobertura regional",
      "Qualificação rápida no WhatsApp pedindo localização do terreno, metragem e prazo da obra"
    ],
    "faqs": [
      {
        "q": "Como evitar pedidos de cidades muito distantes onde o frete da prancha inviabiliza a obra?",
        "a": "Configuramos a segmentação geográfica do Google Ads exatamente para o raio ou microrregiões onde sua frota atua com margem saudável."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuamos com terraplenagem e fundações e queremos gerar mais orçamentos de obras pelo Google."
  },
  "manutencao-de-elevadores": {
    "slug": "manutencao-de-elevadores",
    "nome": "Empresas de Manutenção e Modernização de Elevadores",
    "badge": "Google Ads · Elevadores & Manutenção",
    "headline": "Google Ads e Google Meu Negócio para Empresas de Manutenção e Modernização de Elevadores",
    "subheadline": "Feche contratos mensais recorrentes com condomínios residenciais, prédios comerciais, hospitais e hotéis que precisam de assistência técnica ágil e modernização.",
    "campaignFocus": "Contratos mensais para condomínios + Modernização técnica e estética + Plantão emergencial",
    "typicalIntent": "Síndicos, administradoras e gestores prediais avaliando troca de conservadora ou modernização de frota",
    "bottomFunnelKeywords": [
      "empresa de manutenção de elevadores para condomínio",
      "modernização de elevadores orçamento síndico",
      "assistência técnica elevadores perto de mim",
      "empresa conservadora de elevadores contrato mensal",
      "laudo técnico e adequação elevador comercial"
    ],
    "negativeKeywords": [
      "elevador automotivo oficina",
      "curso técnico elevador",
      "vaga técnico elevador",
      "elevador residencial barato usado"
    ],
    "deliverables": [
      "Campanhas separadas para contratos de manutenção preventiva predial e projetos de modernização de comando/cabine",
      "Negativação de elevadores automotivos de oficina mecânica, peças avulsas e vagas de emprego",
      "Perfil no Google Maps reforçando tempo de atendimento, cobertura regional e avaliações de síndicos",
      "WhatsApp comercial preparado para solicitar bairro, número de paradas e marca do equipamento"
    ],
    "faqs": [
      {
        "q": "Como não gastar verba com oficinas procurando elevador automotivo?",
        "a": "Aplicamos uma lista negativa específica bloqueando 'automotivo', 'oficina', 'carro', '2 colunas' e 'pórtico mecânico' desde o lançamento."
      }
    ],
    "waMessage": "Olá, Leonardo! Temos empresa de manutenção de elevadores e queremos fechar mais contratos com condomínios pelo Google."
  },
  "direito-recuperacao-judicial": {
    "slug": "direito-recuperacao-judicial",
    "nome": "Advogados de Recuperação Judicial e Reestruturação Empresarial",
    "badge": "Google Ads · Recuperação Judicial",
    "headline": "Google Ads e Maps para Advocacia de Recuperação Judicial e Passivo Empresarial",
    "subheadline": "Posicione seu escritório para sócios, CFOs e empresários que buscam reestruturação de dívidas corporativas, mediação com credores e recuperação judicial.",
    "campaignFocus": "Recuperação judicial e extrajudicial + Reestruturação de passivos B2B",
    "typicalIntent": "Decisão jurídica estratégica e urgente de alta complexidade empresarial",
    "bottomFunnelKeywords": [
      "advogado recuperação judicial de empresas",
      "escritório especialista em reestruturação de dívidas empresariais",
      "advogado recuperação extrajudicial empresa",
      "consultoria jurídica passivo bancário empresarial",
      "advocacia empresarial crise financeira"
    ],
    "negativeKeywords": [
      "limpar nome cpf",
      "serasa grátis",
      "empréstimo negativado",
      "modelo ação",
      "vaga advogado"
    ],
    "deliverables": [
      "Segmentação restrita a termos corporativos (CNPJ, passivo bancário empresarial, recuperação judicial e extrajudicial)",
      "Negativação massiva de dívidas de pessoa física, cartão de crédito pessoal e serviços de limpa-nome",
      "Comunicação sóbria e técnica alinhada ao Provimento 205/2021 do CFOAB",
      "Fluxo discreto no WhatsApp para agendamento de reunião confidencial com sócio especialista"
    ],
    "regulatoryNote": "Em estrita conformidade com o Provimento 205/2021 do CFOAB: publicidade informativa, discreta e sem promessa de resultado.",
    "faqs": [
      {
        "q": "Como evitar contatos de pessoa física com dívidas pessoais?",
        "a": "Utilizamos palavras-chave estritamente empresariais e negativamos termos como 'CPF', 'cartão de crédito', 'Serasa' e 'empréstimo pessoal'."
      }
    ],
    "waMessage": "Olá, Leonardo! Nosso escritório atua com recuperação judicial e reestruturação empresarial e quer posicionar no Google."
  },
  "propriedade-intelectual": {
    "slug": "propriedade-intelectual",
    "nome": "Escritórios de Propriedade Intelectual, Marcas e Patentes",
    "badge": "Google Ads · Marcas & Patentes",
    "headline": "Google Ads e Google Meu Negócio para Advocacia e Consultoria em Marcas e Patentes",
    "subheadline": "Capte empresários, indústrias e startups que precisam registrar marca no INPI, proteger patentes, softwares e agir contra concorrência desleal.",
    "campaignFocus": "Registro de marca INPI + Patentes e Direito Autoral + Contencioso de Propriedade Intelectual",
    "typicalIntent": "Empresários em fase de expansão, lançamento de marca ou notificação extrajudicial por uso indevido",
    "bottomFunnelKeywords": [
      "escritório registro de marca inpi especialista",
      "advogado propriedade intelectual perto de mim",
      "registro de patente empresa consultoria",
      "defesa oposição registro de marca inpi",
      "assessoria jurídica proteção de marca"
    ],
    "negativeKeywords": [
      "consulta inpi grátis",
      "site oficial inpi",
      "telefone inpi",
      "modelo petição inpi",
      "curso propriedade intelectual"
    ],
    "deliverables": [
      "Campanhas B2B focadas em registro empresarial, busca de anterioridade jurídica e defesas administrativas/judiciais",
      "Negativação de pessoas buscando apenas o portal gratuito do INPI ou taxas avulsas sem assessoria",
      "Posicionamento institucional no Google Maps com foco em credibilidade e atendimento empresarial",
      "Triagem no WhatsApp solicitando ramo de atividade e nome da empresa para análise inicial"
    ],
    "regulatoryNote": "Quando prestado por sociedade de advogados, comunicação em estrita observância ao Provimento 205/2021 do CFOAB.",
    "faqs": [
      {
        "q": "Como filtrar curiosos que só querem entrar no site do INPI?",
        "a": "Excluímos termos de acesso ao portal ('login inpi', 'gru grátis', 'telefone inpi') e focamos em buscas por assessoria especializada e defesa de marca."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuamos com propriedade intelectual, marcas e patentes e queremos captar empresas qualificadas no Google."
  },
  "clinica-de-vacinas": {
    "slug": "clinica-de-vacinas",
    "nome": "Clínicas de Vacinação Particular e Imunização",
    "badge": "Google Ads · Clínica de Vacinas",
    "headline": "Google Ads e Maps para Clínicas de Vacinação Particular e Imunização Corporativa",
    "subheadline": "Aumente os agendamentos de vacinas particulares (infantis, adultos, gestantes, viajantes e idosos) e campanhas de vacinação in company para empresas.",
    "campaignFocus": "Imunização particular familiar + Vacinação domiciliar + Campanhas B2B para empresas",
    "typicalIntent": "Busca imediata por disponibilidade de vacina específica, segurança da rede de frio e atendimento rápido",
    "bottomFunnelKeywords": [
      "clínica de vacinas particular perto de mim",
      "vacina herpes zoster clínica particular",
      "vacinação infantil particular agendamento",
      "vacinação em domicílio clínica especializada",
      "campanha vacinação gripe para empresas"
    ],
    "negativeKeywords": [
      "posto de saúde sus",
      "ubs horário",
      "vacina gratuita prefeitura",
      "carteira vacinação pdf",
      "vaga enfermagem"
    ],
    "deliverables": [
      "Campanhas por vacinas de maior demanda particular e atendimento domiciliar",
      "Grupo de anúncios B2B dedicado a empresas e RHs contratando campanhas sazonais",
      "Google Meu Negócio atualizado com estoque, horários estendidos e facilidade de estacionamento",
      "Botão direto para WhatsApp com confirmação ágil de disponibilidade e agendamento da dose"
    ],
    "regulatoryNote": "Atuação alinhada às exigências da ANVISA, SBIm e normas sanitárias aplicáveis a serviços privados de imunização.",
    "faqs": [
      {
        "q": "Como evitar pessoas procurando postos gratuitos da prefeitura?",
        "a": "Negativamos termos como 'posto de saúde', 'UBS', 'SUS' e 'grátis', deixando explícito no título do anúncio que se trata de clínica particular com agendamento."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho clínica de vacinas particular e quero aumentar agendamentos e contratos empresariais via Google."
  },
  "audiologia-e-aparelhos": {
    "slug": "audiologia-e-aparelhos",
    "nome": "Centros Auditivos e Clínicas de Aparelhos Auditivos",
    "badge": "Google Ads · Centros Auditivos",
    "headline": "Google Ads e Google Meu Negócio para Centros Auditivos e Aparelhos Auditivos",
    "subheadline": "Capture buscas locais de pacientes e familiares procurando teste auditivo, adaptação de aparelhos auditivos digitais e acompanhamento fonoaudiológico especializado.",
    "campaignFocus": "Avaliação auditiva + Adaptação de aparelhos digitais + Top 3 no Google Maps",
    "typicalIntent": "Decisão familiar de médio/alto ticket com forte preferência por atendimento próximo e pós-venda confiável",
    "bottomFunnelKeywords": [
      "centro auditivo perto de mim",
      "loja de aparelho auditivo avaliação",
      "teste de aparelho auditivo fonoaudióloga",
      "clínica de audiologia particular",
      "manutenção e adaptação aparelho auditivo"
    ],
    "negativeKeywords": [
      "sus gratuito",
      "doação aparelho auditivo",
      "amplificador barato shopee",
      "pilha barata",
      "vaga fonoaudióloga"
    ],
    "deliverables": [
      "Campanhas locais voltadas para agendamento de avaliação e experiência auditiva assistida",
      "Negativação de amplificadores genéricos de marketplace e buscas por fornecimento gratuito",
      "Perfil no Google Maps otimizado para facilitar rotas presenciais de pacientes idosos e familiares",
      "WhatsApp estruturado para atendimento acolhedor a filhos e acompanhantes que agendam a consulta"
    ],
    "faqs": [
      {
        "q": "Por que o Google Maps é decisivo para centros auditivos?",
        "a": "Como a adaptação exige visitas de ajuste e acompanhamento recorrente, pacientes e familiares escolhem o centro auditivo mais bem avaliado e próximo no mapa."
      }
    ],
    "waMessage": "Olá, Leonardo! Administro um centro auditivo e quero gerar mais agendamentos qualificados no Google."
  },
  "tricologia-medica": {
    "slug": "tricologia-medica",
    "nome": "Médicos Tricologistas e Clínicas de Transplante Capilar",
    "badge": "Google Ads · Tricologia & Transplante Capilar",
    "headline": "Google Ads e Maps para Tricologia Médica e Clínicas de Transplante Capilar",
    "subheadline": "Atraia pacientes particulares qualificados para diagnóstico de alopecia, tratamentos clínicos capilares e avaliação presencial para transplante capilar FUE.",
    "campaignFocus": "Avaliação médica capilar + Transplante FUE particular + Google Maps Local",
    "typicalIntent": "Pacientes buscando médico especialista com RQE e estrutura cirúrgica segura em vez de soluções genéricas",
    "bottomFunnelKeywords": [
      "médico tricologista especialista perto de mim",
      "clínica de transplante capilar médica avaliação",
      "tratamento queda de cabelo dermatologista tricologista",
      "transplante capilar fue consulta presencial",
      "clínica capilar médica particular"
    ],
    "negativeKeywords": [
      "shampoo antiqueda",
      "tônico barato",
      "peruca",
      "prótese capilar barata",
      "curso cabeleireiro",
      "minoxidil preço"
    ],
    "deliverables": [
      "Separação estratégica entre campanhas de tricologia clínica (alopecias) e avaliação cirúrgica de transplante capilar",
      "Negativação pesada de cosméticos de farmácia, receitas caseiras e próteses não médicas",
      "Otimização do Google Meu Negócio destacando consultório médico, CRM/RQE e localização privilegiada",
      "Roteiro de pré-triagem no WhatsApp para agendamento de avaliação presencial médica"
    ],
    "regulatoryNote": "Conforme a Resolução CFM nº 2.336/2023: divulgação médica ética e informativa, sem garantias de resultado estético.",
    "faqs": [
      {
        "q": "Como evitar leads que querem apenas comprar loções ou saber preço por mensagem?",
        "a": "Segmentamos palavras-chave de consulta e avaliação médica presencial e bloqueamos nomes de produtos avulsos de farmácia desde o início."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho clínica de tricologia médica e quero atrair pacientes qualificados pelo Google Ads e Maps."
  },
  "medicina-reprodutiva": {
    "slug": "medicina-reprodutiva",
    "nome": "Clínicas de Reprodução Humana e Medicina Reprodutiva",
    "badge": "Google Ads · Medicina Reprodutiva",
    "headline": "Google Ads e Google Meu Negócio para Clínicas de Reprodução Humana e Fertilidade",
    "subheadline": "Posicione sua clínica para casais e pacientes que buscam avaliação em fertilidade, FIV, congelamento de óvulos e reprodução assistida com acolhimento e rigor ético do CFM.",
    "campaignFocus": "Consultas de fertilidade + Reprodução assistida particular + Top 3 no Google Maps",
    "typicalIntent": "Alta consideração, busca por credibilidade médica, equipe especializada e atendimento discreto",
    "bottomFunnelKeywords": [
      "clínica de reprodução humana perto de mim",
      "médico especialista em fertilidade consulta particular",
      "congelamento de óvulos clínica especializada",
      "consulta fertilização in vitro avaliação médica",
      "centro de medicina reprodutiva particular"
    ],
    "negativeKeywords": [
      "sus gratuito",
      "fila sus",
      "remédio caseiro engravidar",
      "chá fertilidade",
      "vaga embriologista"
    ],
    "deliverables": [
      "Campanhas segmentadas por jornada clínica (investigação de fertilidade, preservação reprodutiva e alta complexidade)",
      "Negativação rigorosa de receitas caseiras, buscas por atendimento gratuito no SUS e conteúdos informativos sem intenção de consulta",
      "Otimização do Perfil da Empresa no Google Maps com foco em acolhimento, infraestrutura laboratorial e avaliações autênticas",
      "Direcionamento para WhatsApp com protocolo de atendimento humanizado e sigiloso para agendamento"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023 e normas éticas de reprodução assistida: comunicação sóbria, informativa e sem promessa de êxito.",
    "faqs": [
      {
        "q": "Como anunciar medicina reprodutiva no Google sem ferir as regras do CFM?",
        "a": "Redigimos anúncios informativos focados na especialidade médica, corpo clínico e avaliação diagnóstica presencial, sem prometer taxas de sucesso ou resultados garantidos."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em uma clínica de medicina reprodutiva e quero estruturar a captação de consultas particulares no Google."
  },
  "estruturas-metalicas": {
    "slug": "estruturas-metalicas",
    "nome": "Empresas de Estruturas Metálicas e Galpões Industriais",
    "badge": "Google Ads · Estruturas Metálicas",
    "headline": "Google Ads e Maps para Fabricantes e Montadoras de Estruturas Metálicas e Galpões",
    "subheadline": "Capte orçamentos B2B de alto valor para construção de galpões industriais, mezaninos comerciais, coberturas de grande vão e reforços estruturais em aço.",
    "campaignFocus": "Galpões industriais e logísticos + Mezaninos corporativos + Coberturas de grande vão",
    "typicalIntent": "Empresários, engenheiros de obra e construtoras buscando orçamento técnico por m² ou tonelada",
    "bottomFunnelKeywords": [
      "empresa de estrutura metálica industrial perto de mim",
      "construção de galpão metálico orçamento m2",
      "fabricante de mezanino metálico comercial",
      "cobertura metálica grande vão empresa engenharia",
      "projeto e montagem estrutura metálica para indústria"
    ],
    "negativeKeywords": [
      "portão residencial barato",
      "serralheiro pequeno reparo",
      "sucata ferro comprar",
      "grade janela",
      "vaga soldador"
    ],
    "deliverables": [
      "Campanhas B2B focadas em galpões, mezaninos corporativos, centros logísticos e coberturas industriais",
      "Negativação severa de pequenos serviços de serralheria doméstica (portões, grades, corrimãos simples)",
      "Google Meu Negócio otimizado com fotos reais de montagens, capacidade fabril e cobertura estadual/regional",
      "Qualificação direta no WhatsApp por metragem (m²), cidade da obra e existência de projeto estrutural"
    ],
    "faqs": [
      {
        "q": "Como evitar ligações pedindo portão ou grade residencial?",
        "a": "Aplicamos listas extensas de negativação para serralheria doméstica e segmentamos apenas termos industriais e comerciais como 'galpão metálico', 'mezanino' e 'grande vão'."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuamos com estruturas metálicas e galpões e queremos gerar mais orçamentos B2B pelo Google."
  },
  "energia-a-gas-e-aquecimento": {
    "slug": "energia-a-gas-e-aquecimento",
    "nome": "Empresas de Aquecedores a Gás e Aquecimento Central",
    "badge": "Google Ads · Aquecimento a Gás & Solar",
    "headline": "Google Ads e Google Maps para Aquecedores a Gás, Caldeiras e Aquecimento Central",
    "subheadline": "Receba pedidos diários de manutenção preventiva, instalação de aquecedores digitais, bombas de calor para piscinas e sistemas centrais em condomínios e hotéis.",
    "campaignFocus": "Manutenção e instalação de aquecedores + Sistemas centrais para condomínios e hotéis + Maps",
    "typicalIntent": "Urgência residencial de alto padrão ou contrato de manutenção predial/hoteleira",
    "bottomFunnelKeywords": [
      "assistência técnica aquecedor a gás perto de mim",
      "instalação de aquecedor a gás digital orçamento",
      "manutenção de aquecimento central condomínio",
      "empresa de trocador de calor para piscina",
      "conversão e manutenção aquecedor rinnai lorenzetti"
    ],
    "negativeKeywords": [
      "comprar peça usada",
      "resistência chuveiro elétrico",
      "botijão gás entrega",
      "vaga ajudante",
      "olx"
    ],
    "deliverables": [
      "Campanhas separadas entre atendimento residencial imediato e contratos B2B para condomínios e hotéis",
      "Negativação de entrega de botijão de gás, chuveiros elétricos comuns e peças avulsas",
      "Perfil no Google Maps destacando certificações, atendimento por bairro nobre e avaliações de confiança",
      "WhatsApp preparado para identificar marca/modelo do equipamento e agendar visita técnica"
    ],
    "faqs": [
      {
        "q": "Como captar condomínios e hotéis além de residências?",
        "a": "Criamos grupos de anúncios dedicados para 'caldeira condomínio', 'aquecimento central hotel' e 'trocador de calor grande porte', direcionando para orçamento técnico."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho empresa de aquecimento a gás e sistemas centrais e quero gerar mais chamadas qualificadas no Google."
  },
  "direito-securitario": {
    "slug": "direito-securitario",
    "nome": "Advogados de Direito Securitário e Planos de Saúde",
    "badge": "Google Ads · Direito Securitário",
    "headline": "Google Ads e Google Maps para Advogados de Direito Securitário e Saúde",
    "subheadline": "Conecte seu escritório a segurados e empresas enfrentando negativa de sinistro, cancelamento indevido de apólice, negativa de cirurgia ou home care.",
    "campaignFocus": "Negativa de cobertura em plano de saúde + Sinistros securitários empresariais e de vida",
    "typicalIntent": "Urgência médica ou prejuízo financeiro relevante exigindo orientação jurídica especializada rápida",
    "bottomFunnelKeywords": [
      "advogado especialista em direito securitário",
      "advogado negativa de cobertura plano de saúde",
      "advogado especialista em sinistro seguro empresarial",
      "escritório advocacia liminar plano de saúde cirurgia",
      "assessoria jurídica seguro de vida negado"
    ],
    "negativeKeywords": [
      "telefone susep",
      "cotar seguro barato",
      "corretor seguro auto",
      "ans 0800",
      "modelo petição"
    ],
    "deliverables": [
      "Campanhas estruturadas por urgência jurídica (negativa de cirurgia, medicamentos de alto custo, home care e sinistros)",
      "Negativação rigorosa de cotações de seguro auto, telefones da ANS/SUSEP e buscas por corretores",
      "Presença institucional no Google Maps e rede de pesquisa dentro do Provimento 205/2021 da OAB",
      "Canal ágil de WhatsApp para recebimento inicial do caso e agendamento de consulta jurídica"
    ],
    "regulatoryNote": "Conforme o Provimento 205/2021 do CFOAB: comunicação exclusivamente informativa, sóbria e técnica.",
    "faqs": [
      {
        "q": "Como evitar cliques de pessoas querendo cotar seguro novo?",
        "a": "Negativamos 'cotação', 'simulador', 'corretora' e 'mais barato', segmentando apenas termos de negativa de sinistro, cobertura e assistência jurídica."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou advogado especialista em Direito Securitário e quero posicionar meu escritório no Google."
  },
  "direito-internacional": {
    "slug": "direito-internacional",
    "nome": "Advogados de Direito Internacional, Vistos e Cidadania",
    "badge": "Google Ads · Direito Internacional",
    "headline": "Google Ads e SEO Local para Advogados de Direito Internacional e Imigração",
    "subheadline": "Posicione seu escritório para clientes buscando cidadania europeia, homologação de sentença estrangeira, contratos internacionais e assessoria migratória.",
    "campaignFocus": "Homologação no STJ + Cidadania e vistos + Contratos e sucessão internacional",
    "typicalIntent": "Famílias e empresas com patrimônio ou demandas transfronteiriças buscando segurança jurídica técnica",
    "bottomFunnelKeywords": [
      "advogado especialista em direito internacional",
      "homologação de sentença estrangeira stj advogado",
      "assessoria jurídica cidadania italiana judicial",
      "advogado divórcio internacional e bens no exterior",
      "consultoria jurídica contratos internacionais"
    ],
    "negativeKeywords": [
      "agendamento consulado grátis",
      "passaporte polícia federal",
      "vaga emprego exterior",
      "tradutor juramentado barato"
    ],
    "deliverables": [
      "Campanhas segmentadas por demanda jurídica de alto valor (homologação STJ, cidadania judicial, inventário no exterior)",
      "Bloqueio de buscas por agendamento gratuito de passaporte, formulários consulares e vagas no exterior",
      "Comunicação sóbria e informativa em total conformidade com o Provimento 205/2021 do CFOAB",
      "Qualificação discreta via WhatsApp para agendamento de reunião online ou presencial"
    ],
    "regulatoryNote": "Em estrita observância ao Provimento 205/2021 do CFOAB: publicidade informativa, ética e sem promessas de resultado.",
    "faqs": [
      {
        "q": "Como filtrar curiosos sobre passaporte e atrair casos jurídicos reais?",
        "a": "Focamos em termos técnicos como 'homologação de sentença estrangeira', 'cidadania judicial' e 'contratos internacionais', negativando termos de turismo e emissão simples de passaporte."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Internacional e quero atrair clientes qualificados pelo Google dentro das normas da OAB."
  },
  "podologia-clinica": {
    "slug": "podologia-clinica",
    "nome": "Clínicas de Podologia Especializada e Pé Diabético",
    "badge": "Google Ads · Podologia Clínica",
    "headline": "Google Ads e Google Meu Negócio para Clínicas de Podologia Especializada",
    "subheadline": "Lote a agenda com pacientes particulares buscando tratamento seguro para unha encravada, micose a laser, órteses e cuidados especializados para pé diabético.",
    "campaignFocus": "Podologia clínica resolutiva + Pé diabético + Laserterapia + Top 3 no Google Maps",
    "typicalIntent": "Dor aguda ou desconforto persistente exigindo atendimento clínico esterilizado e imediato na cidade",
    "bottomFunnelKeywords": [
      "clínica de podologia perto de mim",
      "podólogo especialista unha encravada atendimento hoje",
      "tratamento para pé diabético podologia clínica",
      "laserterapia para micose de unha podólogo",
      "consulta podologia clínica particular"
    ],
    "negativeKeywords": [
      "salão manicure barato",
      "pedicure esmaltação",
      "curso podologia grátis",
      "alicate comprar",
      "vaga"
    ],
    "deliverables": [
      "Campanhas separadas por urgência (unha encravada inflamada, espícula, laserterapia e pé diabético)",
      "Negativação completa de manicure estética, pedicure de salão e venda de insumos caseiros",
      "Perfil no Google Maps reforçando biossegurança, autoclave, localização e avaliações reais de alívio",
      "Agendamento ágil via WhatsApp para encaixes de urgência e protocolos de tratamento contínuo"
    ],
    "faqs": [
      {
        "q": "Como evitar contatos de quem procura apenas pedicure estética barata?",
        "a": "Negativamos termos de salão de beleza e esmaltação e focamos os anúncios em podologia clínica, biossegurança e alívio de dor."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho clínica de Podologia Especializada e quero gerar mais agendamentos particulares pelo Google."
  },
  "radiologia-odontologica": {
    "slug": "radiologia-odontologica",
    "nome": "Centros de Radiologia Odontológica e Diagnóstico",
    "badge": "Google Ads · Radiologia Odontológica",
    "headline": "Google Ads e Google Maps para Clínicas de Radiologia Odontológica e Tomografia",
    "subheadline": "Aumente o fluxo diário de exames particulares como tomografia cone beam, radiografia panorâmica e documentação ortodôntica digital na sua região.",
    "campaignFocus": "Tomografia Cone Beam + Documentação Ortodôntica Digital + Top 3 no Google Maps",
    "typicalIntent": "Pacientes com pedido do dentista buscando centro de imagem próximo, rápido e com entrega digital",
    "bottomFunnelKeywords": [
      "clínica de radiologia odontológica perto de mim",
      "tomografia computadorizada odontológica particular",
      "radiografia panorâmica dental orçamento rápido",
      "documentação ortodôntica completa clínica",
      "escaneamento intraoral odontológico exame"
    ],
    "negativeKeywords": [
      "sus",
      "exame gratuito",
      "vaga técnico radiologia",
      "curso",
      "raio x médico hospital"
    ],
    "deliverables": [
      "Campanhas geolocalizadas por bairro e cidade para exames de imagem odontológica com agendamento imediato",
      "Negativação de exames médicos hospitalares e buscas por atendimento gratuito na rede pública",
      "Google Meu Negócio otimizado com horários estendidos, facilidade de estacionamento e link direto para agendar",
      "WhatsApp estruturado para receber a foto do pedido do dentista e confirmar o horário na hora"
    ],
    "regulatoryNote": "Em conformidade com as normas do CFO para divulgação informativa de serviços de diagnóstico odontológico.",
    "faqs": [
      {
        "q": "Por que o Google Maps é tão decisivo para clínicas de radiologia odontológica?",
        "a": "Pacientes com pedido de exame escolhem a clínica mais bem avaliada e próxima ao consultório do dentista ou de sua casa, com atendimento rápido e entrega online."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho centro de Radiologia Odontológica e quero aumentar os agendamentos diários pelo Google."
  },
  "medicina-do-trabalho": {
    "slug": "medicina-do-trabalho",
    "nome": "Clínicas de Medicina e Segurança do Trabalho",
    "badge": "Google Ads · Medicina do Trabalho",
    "headline": "Google Ads e Maps para Clínicas de Medicina do Trabalho, ASO, PCMSO e PGR",
    "subheadline": "Feche contratos recorrentes com empresas, indústrias e RHs que precisam de eSocial SST, PCMSO, PGR, exames admissionais e periódicos com agilidade.",
    "campaignFocus": "Contratos corporativos B2B (PCMSO, PGR, eSocial) + Exames ocupacionais + Google Maps Local",
    "typicalIntent": "Gestores de RH, contadores e empresários buscando clínica ocupacional ágil e próxima para compliance legal",
    "bottomFunnelKeywords": [
      "clínica de medicina do trabalho para empresas",
      "elaboração de pcmso e pgr orçamento empresa",
      "empresa de medicina ocupacional e esocial sst",
      "exame admissional e periódico contrato empresarial",
      "assessoria segurança do trabalho e laudo ltcat"
    ],
    "negativeKeywords": [
      "vaga médico trabalho",
      "curso técnico segurança",
      "resultado exame grátis",
      "inss perícia",
      "sus"
    ],
    "deliverables": [
      "Campanhas B2B separadas para pacotes anuais (PCMSO, PGR, LTCAT, eSocial) e exames ocupacionais empresariais",
      "Negativação de candidatos buscando emprego em RH/SST e atendimentos isolados de baixíssimo valor",
      "Perfil no Google Maps otimizado para facilitar rotas de colaboradores e destacar agilidade no atendimento",
      "Fluxo direto no WhatsApp comercial para envio de quantidade de vidas/funcionários e proposta rápida"
    ],
    "regulatoryNote": "Em conformidade com as Normas Regulamentadoras do MTE (NR-1, NR-7) e diretrizes éticas aplicáveis à medicina ocupacional.",
    "faqs": [
      {
        "q": "Como atrair contratos recorrentes de empresas em vez de apenas ASO avulso?",
        "a": "Estruturamos campanhas específicas para 'PGR e PCMSO', 'gestão de SST eSocial' e 'convênio medicina do trabalho', qualificando o contato pelo número de colaboradores."
      }
    ],
    "waMessage": "Olá, Leonardo! Administro uma clínica de Medicina do Trabalho e quero fechar mais contratos empresariais pelo Google."
  },
  "nutrologia": {
    "slug": "nutrologia",
    "nome": "Nutrólogos e Clínicas de Nutrologia Médica",
    "badge": "Google Ads · Nutrologia Médica",
    "headline": "Google Ads e Google Meu Negócio para Nutrólogos e Clínicas de Nutrologia",
    "subheadline": "Atraia pacientes particulares buscando acompanhamento médico metabólico, controle de peso saudável, reposição nutricional e longevidade, em total conformidade com o CFM.",
    "campaignFocus": "Consultas médicas particulares + Saúde metabólica e longevidade + Top 3 no Google Maps",
    "typicalIntent": "Pacientes de médio e alto padrão buscando avaliação médica individualizada baseada em exames",
    "bottomFunnelKeywords": [
      "médico nutrólogo particular perto de mim",
      "clínica de nutrologia médica consulta",
      "nutrólogo especialista em metabolismo e longevidade",
      "consulta nutrólogo particular avaliação exames",
      "médico nutrólogo tratamento obesidade"
    ],
    "negativeKeywords": [
      "sus",
      "nutricionista grátis",
      "dieta pronta pdf",
      "remédio emagrecer barato",
      "curso",
      "vaga"
    ],
    "deliverables": [
      "Campanhas segmentadas por demanda clínica (saúde metabólica, deficiências nutricionais, performance e longevidade)",
      "Negativação rigorosa de termos ligados a fórmulas milagrosas, dietas gratuitas e busca por medicamentos sem consulta",
      "Otimização do Perfil da Empresa no Google Maps destacando RQE/CRM, estrutura e avaliações autênticas",
      "Triagem consultiva no WhatsApp para explicar o formato de consulta particular e agendar avaliação"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023: comunicação médica ética, informativa e sem promessas de resultado estético ou emagrecimento garantido.",
    "faqs": [
      {
        "q": "Como diferenciar nutrólogo médico de buscas genéricas por dieta na internet?",
        "a": "Segmentamos palavras-chave de consulta médica particular e avaliação metabólica, negativando receitas caseiras, PDFs gratuitos e termos de baixa intenção."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou médico nutrólogo e quero estruturar o Google Ads e Maps para atrair mais pacientes particulares."
  },
  "reformas-corporativas": {
    "slug": "reformas-corporativas",
    "nome": "Construtoras de Reformas Corporativas e Turnkey",
    "badge": "Google Ads · Reformas Corporativas",
    "headline": "Google Ads e Google Maps para Reformas Corporativas, Escritórios e Lojas Turnkey",
    "subheadline": "Capte projetos comerciais de médio e alto padrão para implantação de escritórios, clínicas, franquias e galpões corporativos com entrega chave na mão.",
    "campaignFocus": "Obras corporativas turnkey + Implantação de escritórios e clínicas + Retrofit comercial",
    "typicalIntent": "Diretores de operações, franqueados e gestores de facilities buscando construtora confiável e prazo garantido",
    "bottomFunnelKeywords": [
      "empresa de reforma corporativa perto de mim",
      "construtora para reforma de escritório turnkey",
      "implantação de clínicas e lojas obra comercial",
      "retrofit de escritório empresa especializada",
      "orçamento obra comercial alto padrão"
    ],
    "negativeKeywords": [
      "pedreiro diária",
      "reforma apartamento pequeno barato",
      "casa minha vida",
      "vaga servente",
      "olx"
    ],
    "deliverables": [
      "Campanhas segmentadas para obras corporativas, clínicas médicas, varejo de shopping e escritórios",
      "Negativação severa de pequenas reformas domésticas, mão de obra avulsa e diárias de pedreiro",
      "Perfil no Google Maps fortalecido com portfólio de obras comerciais entregues e avaliações corporativas",
      "Qualificação ágil no WhatsApp por metragem (m²), cidade e prazo de implantação"
    ],
    "faqs": [
      {
        "q": "Como filtrar pequenas reformas residenciais e atrair apenas projetos corporativos?",
        "a": "Segmentamos por termos corporativos ('turnkey', 'obra comercial', 'implantação escritório', 'retrofit') e deixamos claro no anúncio o foco empresarial e comercial."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho construtora focada em reformas corporativas e quero captar obras comerciais de maior porte pelo Google."
  },
  "energia-e-subestacoes": {
    "slug": "energia-e-subestacoes",
    "nome": "Empresas de Engenharia Elétrica e Subestações",
    "badge": "Google Ads · Subestações de Energia",
    "headline": "Google Ads e Maps para Engenharia Elétrica, Subestações e Média Tensão",
    "subheadline": "Gere orçamentos B2B de alto valor para projetos, montagem, comissionamento e manutenção preventiva de cabines primárias e subestações industriais.",
    "campaignFocus": "Cabines primárias e média tensão + Laudos NR-10/SPDA + Contratos de manutenção industrial",
    "typicalIntent": "Engenheiros de planta, indústrias e grandes condomínios com exigência normativa e técnica imediata",
    "bottomFunnelKeywords": [
      "empresa de manutenção de subestação elétrica",
      "projeto e montagem de cabine primária média tensão",
      "comissionamento de subestação empresa engenharia",
      "manutenção preventiva cabine primária orçamento",
      "laudo spda e aterramento industrial nr10"
    ],
    "negativeKeywords": [
      "eletricista residencial barato",
      "trocar chuveiro",
      "concurso cemig",
      "cpfl telefone",
      "vaga auxiliar"
    ],
    "deliverables": [
      "Campanhas B2B separadas por escopo (cabine primária, subestação industrial, manutenção preventiva e laudos)",
      "Negativação completa de serviços elétricos residenciais simples e contatos de concessionárias",
      "Google Meu Negócio otimizado com foco em certificações, atendimento industrial e cobertura regional",
      "Integração com WhatsApp técnico/comercial para recebimento de especificações e visita em planta"
    ],
    "faqs": [
      {
        "q": "Como evitar chamadas de reparos elétricos residenciais simples?",
        "a": "Usamos palavras-chave exclusivamente técnicas ('cabine primária', 'média tensão', '13.8 kV', 'subestação', 'comissionamento') e negativamos termos residenciais."
      }
    ],
    "waMessage": "Olá, Leonardo! Minha empresa atua com engenharia elétrica e subestações e queremos gerar mais contratos B2B no Google."
  },
  "direito-societario": {
    "slug": "direito-societario",
    "nome": "Advogados de Direito Societário e M&A",
    "badge": "Google Ads · Direito Societário",
    "headline": "Google Ads e Google Meu Negócio para Advogados de Direito Societário e Contratos",
    "subheadline": "Posicione seu escritório para sócios e empresários buscando acordo de sócios, reestruturação societária, compra e venda de empresas (M&A) e governança.",
    "campaignFocus": "Acordo de sócios e governança + Reestruturação e M&A + Dissolução societária",
    "typicalIntent": "Empresários e executivos buscando banca jurídica estratégica para proteção patrimonial e societária",
    "bottomFunnelKeywords": [
      "advogado especialista em direito societário",
      "escritório advocacia acordo de sócios e holding",
      "assessoria jurídica compra e venda de empresas m&a",
      "advogado dissolução societária e apuração de haveres",
      "consultoria jurídica reestruturação societária"
    ],
    "negativeKeywords": [
      "abrir mei grátis",
      "modelo contrato social",
      "junta comercial telefone",
      "concurso",
      "estágio direito"
    ],
    "deliverables": [
      "Campanhas segmentadas por demanda corporativa (acordo de sócios, M&A, saída de sócio e governança)",
      "Bloqueio de buscas por abertura gratuita de MEI, modelos prontos de contrato e suporte da Junta Comercial",
      "Posicionamento de autoridade no Google Maps e rede de pesquisa dentro do Provimento 205/2021",
      "Fluxo reservado no WhatsApp para qualificação inicial e agendamento de reunião com os sócios"
    ],
    "regulatoryNote": "Em estrita observância ao Provimento 205/2021 do CFOAB: caráter informativo, discreto e técnico.",
    "faqs": [
      {
        "q": "Empresários realmente procuram advogados societários no Google?",
        "a": "Sim. Em momentos decisivos como entrada ou saída de sócios, conflitos societários ou negociação de empresas, a busca discreta por bancas especializadas no Google é imediata."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Societário e quero atrair mais demandas empresariais qualificadas pelo Google."
  },
  "direito-aduaneiro": {
    "slug": "direito-aduaneiro",
    "nome": "Advogados de Direito Aduaneiro e Comércio Exterior",
    "badge": "Google Ads · Direito Aduaneiro",
    "headline": "Google Ads e SEO Local para Advogados de Direito Aduaneiro e Comércio Exterior",
    "subheadline": "Conecte seu escritório a importadores, exportadores e tradings que precisam de liberação de mercadorias, defesa em autos de infração e assessoria aduaneira.",
    "campaignFocus": "Liberação aduaneira e canal cinza + Defesas na Receita Federal + Contratos internacionais",
    "typicalIntent": "Empresas de comércio exterior com urgência operacional ou passivo alfandegário relevante",
    "bottomFunnelKeywords": [
      "advogado especialista em direito aduaneiro",
      "escritório advocacia comércio exterior e aduana",
      "advogado liberação mercadoria retida receita federal",
      "defesa auto de infração aduaneira advogado",
      "assessoria jurídica importação e exportação"
    ],
    "negativeKeywords": [
      "concurso receita federal",
      "curso comex",
      "vaga despachante",
      "tabela siscomex",
      "rastrear encomenda correios"
    ],
    "deliverables": [
      "Campanhas orientadas para demandas B2B urgentes (apreensão de carga, canal cinza, valoração e multas)",
      "Negativação severa de consumidores buscando encomendas dos Correios, concursos e vagas em comex",
      "Presença institucional no Google Maps em polos portuários, aeroportuários e centros empresariais",
      "Atendimento ágil via WhatsApp corporativo para agendamento de reunião técnica"
    ],
    "regulatoryNote": "Conforme o Provimento 205/2021 do CFOAB: comunicação exclusivamente informativa, sóbria e sem promessa de resultado.",
    "faqs": [
      {
        "q": "Como evitar cliques de pessoas físicas procurando encomenda internacional barrada?",
        "a": "Negativamos termos como 'correios', 'shein', 'aliexpress', 'shopee' e 'taxa importação celular', focando os anúncios em CNPJ, carga, container, Siscomex e contencioso aduaneiro."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Aduaneiro e quero posicionar meu escritório para empresas de comércio exterior no Google."
  },
  "acupuntura-medica": {
    "slug": "acupuntura-medica",
    "nome": "Clínicas de Acupuntura Médica e Dor",
    "badge": "Google Ads · Acupuntura Médica",
    "headline": "Google Ads e Maps para Clínicas de Acupuntura Médica e Controle da Dor",
    "subheadline": "Posicione seu consultório para pacientes particulares buscando alívio de dores crônicas, enxaqueca, fibromialgia, ansiedade e reabilitação integrada.",
    "campaignFocus": "Tratamento de dor crônica e enxaqueca + Acupuntura médica + Top 3 no Google Maps",
    "typicalIntent": "Pacientes buscando alternativa médica segura e reconhecida para dor persistente e bem-estar clínico",
    "bottomFunnelKeywords": [
      "médico acupunturista perto de mim",
      "clínica de acupuntura médica particular",
      "acupuntura para dor crônica e enxaqueca",
      "consulta acupuntura médica avaliação",
      "tratamento fibromialgia acupunturista médico"
    ],
    "negativeKeywords": [
      "sus",
      "curso acupuntura",
      "agulha comprar",
      "gratuito",
      "massagem",
      "vaga"
    ],
    "deliverables": [
      "Campanhas segmentadas por indicação clínica (dor lombar, enxaqueca, cervicalgia, fibromialgia e estresse)",
      "Negativação de cursos livres, compra de insumos e serviços sem vínculo clínico",
      "Perfil no Google Maps otimizado destacando formação médica (CRM/RQE) e ambiente acolhedor",
      "Botão direto de WhatsApp para tirar dúvidas iniciais e agendar a avaliação particular"
    ],
    "regulatoryNote": "Em conformidade com a Resolução CFM nº 2.336/2023 para divulgação médica informativa.",
    "faqs": [
      {
        "q": "Pacientes pesquisam bastante por acupuntura médica no Google Maps?",
        "a": "Sim. A proximidade do consultório é decisiva para pacientes em tratamento contínuo, tornando o Top 3 do Google Maps uma fonte constante de agendamentos."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo com Acupuntura Médica e quero estruturar o Google Ads e Maps para meu consultório."
  },
  "odontologia-estetica": {
    "slug": "odontologia-estetica",
    "nome": "Clínicas de Odontologia Estética",
    "badge": "Google Ads · Odontologia Estética",
    "headline": "Google Ads e Google Meu Negócio para Clínicas de Odontologia Estética de Alto Padrão",
    "subheadline": "Atraia pacientes particulares qualificados para lentes de contato dental em porcelana, clareamento supervisionado e reabilitação estética do sorriso.",
    "campaignFocus": "Lentes em porcelana e facetas + Reabilitação estética + Top 3 no Google Maps Local",
    "typicalIntent": "Pacientes de alto poder aquisitivo comparando clínica, portfólio institucional e segurança técnica",
    "bottomFunnelKeywords": [
      "clínica de odontologia estética perto de mim",
      "lentes de contato dental porcelana especialista",
      "dentista especialista em facetas de porcelana",
      "reabilitação estética do sorriso avaliação",
      "clínica odontológica estética alto padrão"
    ],
    "negativeKeywords": [
      "sus",
      "faculdade odontologia",
      "clínica popular",
      "barato",
      "resina caseira",
      "vaga asb"
    ],
    "deliverables": [
      "Campanhas focadas em procedimentos de alto ticket (lentes em porcelana, facetas e reabilitação oral)",
      "Negativação agressiva de clínicas populares, buscas por preço mínimo e produtos caseiros de clareamento",
      "Google Meu Negócio estruturado com fotos reais da clínica, localização privilegiada e avaliações autênticas",
      "Script de triagem no WhatsApp para agendamento de avaliação presencial e planejamento digital"
    ],
    "regulatoryNote": "Em conformidade com as normas do CFO para publicidade odontológica ética e responsável.",
    "faqs": [
      {
        "q": "Como filtrar curiosos que só perguntam 'quanto custa a lente' e somem?",
        "a": "Qualificamos já no anúncio destacando porcelana, planejamento individualizado e avaliação presencial, somado a um fluxo de triagem consultiva no WhatsApp."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho clínica de Odontologia Estética e quero atrair pacientes particulares de maior valor pelo Google."
  },
  "medicina-esportiva": {
    "slug": "medicina-esportiva",
    "nome": "Médicos do Esporte e Clínicas de Performance",
    "badge": "Google Ads · Medicina Esportiva",
    "headline": "Google Ads e Maps para Médicos do Esporte e Clínicas de Medicina Esportiva",
    "subheadline": "Capte atletas amadores, praticantes de corrida e musculação e pacientes ativos buscando prevenção de lesões, avaliação cardiometabólica e longevidade física.",
    "campaignFocus": "Avaliação esportiva particular + Prevenção e reabilitação de lesões + Presença no Google Maps",
    "typicalIntent": "Praticantes de esporte com poder aquisitivo buscando acompanhamento médico de performance e saúde",
    "bottomFunnelKeywords": [
      "médico do esporte particular perto de mim",
      "clínica de medicina esportiva consulta",
      "médico medicina esportiva avaliação atleta",
      "teste ergoespirométrico médico do esporte",
      "tratamento lesão esportiva médico especialista"
    ],
    "negativeKeywords": [
      "sus",
      "atestado grátis academia",
      "faculdade educação física",
      "curso",
      "vaga estágio"
    ],
    "deliverables": [
      "Campanhas separadas por demanda (avaliação pré-participação, lesões esportivas, ergonomia e performance)",
      "Negativação de pedidos de atestado barato, receitas de anabolizantes e conteúdos acadêmicos",
      "Google Meu Negócio otimizado com infraestrutura da clínica, RQE e avaliações de pacientes",
      "Integração com WhatsApp da recepção para agendamento de consultas e exames integrados"
    ],
    "regulatoryNote": "Divulgação médica ética conforme a Resolução CFM nº 2.336/2023, sem promessas de ganho estético ou performance garantida.",
    "faqs": [
      {
        "q": "É possível atrair corredores e praticantes de esporte da minha cidade pelo Google?",
        "a": "Sim. Combinamos campanhas de pesquisa para avaliações esportivas e dor no treino com presença forte no Google Maps na sua região."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Medicina Esportiva e quero atrair mais pacientes particulares pelo Google Ads e Maps."
  },
  "infectologia": {
    "slug": "infectologia",
    "nome": "Infectologistas e Clínicas de Infectologia",
    "badge": "Google Ads · Infectologia",
    "headline": "Google Ads e Google Meu Negócio para Infectologistas e Clínicas Especializadas",
    "subheadline": "Atraia pacientes particulares buscando investigação de infecções recorrentes, prevenção, medicina do viajante e acompanhamento infectológico especializado em conformidade com o CFM.",
    "campaignFocus": "Consultas infectológicas particulares + Medicina do viajante + Top 3 no Google Maps",
    "typicalIntent": "Pacientes encaminhados ou buscando avaliação especializada discreta, rápida e particular",
    "bottomFunnelKeywords": [
      "médico infectologista particular perto de mim",
      "consulta infectologista especialista avaliação",
      "clínica de infectologia atendimento particular",
      "infectologista infecções urinárias de repetição",
      "infectologista medicina do viajante consulta"
    ],
    "negativeKeywords": [
      "sus",
      "posto de saúde",
      "exame gratuito",
      "cta público",
      "vaga enfermagem",
      "estágio"
    ],
    "deliverables": [
      "Campanhas segmentadas para consultas particulares, prevenção, infecções recorrentes e medicina do viajante",
      "Negativação rigorosa de buscas por rede pública, postos de saúde, exames gratuitos e dúvidas acadêmicas",
      "Otimização do Perfil da Empresa no Google Maps com foco em discrição, credenciais (CRM/RQE) e localização",
      "Canal direto no WhatsApp para agendamento particular com sigilo e agilidade"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023: publicidade médica ética, informativa e sem promessas sensacionalistas.",
    "faqs": [
      {
        "q": "Como manter a discrição e evitar cliques de quem procura atendimento gratuito no SUS?",
        "a": "Aplicamos listas rigorosas de palavras-chave negativas para postos públicos, SUS e campanhas gratuitas, e escrevemos anúncios sóbrios que destacam atendimento médico particular com hora marcada."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou médico infectologista e quero estruturar o Google Ads e Maps para ampliar meus atendimentos particulares."
  },
  "isolamento-acustico": {
    "slug": "isolamento-acustico",
    "nome": "Empresas de Isolamento e Tratamento Acústico",
    "badge": "Google Ads · Isolamento Acústico",
    "headline": "Google Ads e Google Maps para Projetos de Isolamento e Tratamento Acústico",
    "subheadline": "Capte orçamentos qualificados para isolamento acústico residencial, corporativo, estúdios, auditórios, casas de máquinas e redução de ruído sob medida.",
    "campaignFocus": "Projetos completos de isolamento e tratamento + Ambientes corporativos e estúdios + Google Maps",
    "typicalIntent": "Empresários, arquitetos e moradores buscando solução definitiva contra ruído ou reverberação",
    "bottomFunnelKeywords": [
      "empresa de isolamento acústico perto de mim",
      "projeto de tratamento acústico corporativo orçamento",
      "isolamento acústico para apartamento e quarto",
      "empresa de acústica para auditório e estúdio",
      "isolamento acústico casa de máquinas condomínio"
    ],
    "negativeKeywords": [
      "espuma acústica barata",
      "caixa de ovo",
      "mercado livre",
      "shopee",
      "como fazer em casa",
      "vaga"
    ],
    "deliverables": [
      "Campanhas estruturadas por aplicação (apartamentos, salas corporativas, estúdios, igrejas e indústrias)",
      "Negativação agressiva de compras avulsas de placas de espuma em marketplaces e soluções caseiras",
      "Google Meu Negócio otimizado com fotos de obras executadas, laudos e medições técnicas",
      "Fluxo de atendimento no WhatsApp para agendamento de visita técnica e medição acústica"
    ],
    "faqs": [
      {
        "q": "Como evitar leads que querem apenas comprar duas placas de espuma na internet?",
        "a": "Negativamos nomes de marketplaces e termos como 'espuma avulsa' ou 'preço placa', concentrando os anúncios em projeto, execução técnica e laudo acústico."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho empresa de isolamento e tratamento acústico e quero captar projetos completos pelo Google."
  },
  "geradores-de-energia": {
    "slug": "geradores-de-energia",
    "nome": "Empresas de Grupos Geradores e Energia Backup",
    "badge": "Google Ads · Geradores de Energia",
    "headline": "Google Ads e Maps para Venda, Locação e Manutenção de Grupos Geradores",
    "subheadline": "Gere contratos B2B recorrentes e orçamentos de alto valor para locação, venda, instalação e manutenção preventiva de geradores a diesel em indústrias, condomínios e hospitais.",
    "campaignFocus": "Locação e venda B2B + Contratos de manutenção preventiva + Atendimento emergencial 24h",
    "typicalIntent": "Síndicos, engenheiros de manutenção e gestores industriais com necessidade imediata de continuidade elétrica",
    "bottomFunnelKeywords": [
      "empresa de geradores de energia perto de mim",
      "locação de grupo gerador diesel orçamento",
      "manutenção preventiva de geradores contrato",
      "venda e instalação de gerador para condomínio",
      "aluguel de gerador de energia industrial"
    ],
    "negativeKeywords": [
      "gerador portátil pequeno",
      "gerador a gasolina usado",
      "mercado livre",
      "olx",
      "vaga eletricista"
    ],
    "deliverables": [
      "Campanhas separadas entre locação emergencial/eventos, venda com QTA e contratos mensais de manutenção",
      "Negativação de geradores portáteis domésticos, equipamentos usados e varejo online",
      "Otimização do Perfil da Empresa no Google Maps destacando frota, kVA atendidos e plantão técnico",
      "Direcionamento direto para o WhatsApp comercial para dimensionamento de carga e proposta"
    ],
    "faqs": [
      {
        "q": "Como filtrar quem procura apenas gerador portátil residencial barato?",
        "a": "Focamos as palavras-chave em 'grupo gerador', 'kVA', 'QTA automático', 'condomínio' e 'industrial', além de negativar termos de varejo portátil e marketplaces."
      }
    ],
    "waMessage": "Olá, Leonardo! Trabalho com grupos geradores e quero gerar mais contratos B2B e locações pelo Google."
  },
  "direito-desportivo": {
    "slug": "direito-desportivo",
    "nome": "Advogados de Direito Desportivo",
    "badge": "Google Ads · Direito Desportivo",
    "headline": "Google Ads e Google Meu Negócio para Advogados Especialistas em Direito Desportivo",
    "subheadline": "Conecte seu escritório a atletas profissionais, clubes, intermediários e entidades esportivas em contratos, transferências e defesas nos Tribunais de Justiça Desportiva.",
    "campaignFocus": "Contratos de atletas e imagem + Rescisões e cobranças desportivas + Defesas em TJD/STJD",
    "typicalIntent": "Atletas, empresários do esporte e dirigentes buscando assessoria jurídica especializada e ágil",
    "bottomFunnelKeywords": [
      "advogado especialista em direito desportivo",
      "escritório direito esportivo contrato atleta",
      "advogado defesa tjd stjd processo desportivo",
      "assessoria jurídica transferência atleta e clube",
      "advogado cobrança direito de imagem atleta"
    ],
    "negativeKeywords": [
      "curso direito desportivo",
      "vaga estágio",
      "regras futebol",
      "cbf telefone",
      "salário advogado"
    ],
    "deliverables": [
      "Campanhas orientadas para contratos esportivos, direitos de imagem, mecanismo de solidariedade e TJD",
      "Negativação de buscas acadêmicas, cursos, vagas e dúvidas de torcedores",
      "Posicionamento institucional no Google Maps com foco em credibilidade e atendimento nacional",
      "Rastreamento de reuniões consultivas iniciadas via WhatsApp"
    ],
    "regulatoryNote": "Comunicação jurídica informativa e sóbria, em conformidade integral com o Provimento 205/2021 do CFOAB.",
    "faqs": [
      {
        "q": "Um escritório de Direito Desportivo consegue captar clientes de outros estados pelo Google?",
        "a": "Sim. Combinamos presença local forte na sede do escritório com campanhas de pesquisa segmentadas para polos esportivos e clubes em todo o país."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Desportivo e quero estruturar o posicionamento do meu escritório no Google."
  },
  "direito-eleitoral": {
    "slug": "direito-eleitoral",
    "nome": "Advogados de Direito Eleitoral e Partidário",
    "badge": "Google Ads · Direito Eleitoral",
    "headline": "Google Ads e SEO Local para Advogados Eleitoralistas em Conformidade com a OAB",
    "subheadline": "Posicione seu escritório para assessoria jurídica a candidatos, partidos, mandatos parlamentares, prestação de contas e defesas eleitorais.",
    "campaignFocus": "Assessoria de campanhas e mandatos + Prestação de contas + Contencioso eleitoral",
    "typicalIntent": "Pré-candidatos, dirigentes partidários e gestores públicos buscando banca especializada com atuação ágil",
    "bottomFunnelKeywords": [
      "advogado especialista em direito eleitoral",
      "assessoria jurídica eleitoral e prestação de contas",
      "escritório advocacia defesa processo eleitoral",
      "advogado direito partidário e registro candidatura",
      "consultoria jurídica campanha eleitoral"
    ],
    "negativeKeywords": [
      "título de eleitor segunda via",
      "tse consulta",
      "local de votação",
      "concurso tre",
      "modelo peça grátis"
    ],
    "deliverables": [
      "Campanhas segmentadas para assessoria contínua, prestação de contas e contencioso nos TREs/TSE",
      "Bloqueio completo de buscas de eleitores comuns (título, zona eleitoral, justificativa) e concursos",
      "Presença sóbria e institucional no Google Maps e rede de pesquisa dentro do Provimento 205/2021",
      "Atendimento direto no WhatsApp do escritório para agendamento de reunião reservada"
    ],
    "regulatoryNote": "Em estrita observância ao Provimento 205/2021 do CFOAB: comunicação exclusivamente informativa, discreta e sem promessas de êxito.",
    "faqs": [
      {
        "q": "Como evitar cliques de cidadãos procurando serviços gratuitos do TSE?",
        "a": "Negativamos dezenas de termos ligados a título de eleitor, certidão de quitação, mesário e consulta de urna, restringindo a entrega a termos jurídicos corporativos e partidários."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Eleitoral e quero posicionar meu escritório no Google dentro das regras da OAB."
  },
  "quiropraxia": {
    "slug": "quiropraxia",
    "nome": "Clínicas de Quiropraxia Especializada",
    "badge": "Google Ads · Quiropraxia",
    "headline": "Google Ads e Maps para Clínicas de Quiropraxia e Saúde da Coluna",
    "subheadline": "Lote a agenda da sua clínica com pacientes buscando alívio para hérnia de disco, dor ciática, lombalgia e ajustes quiropráticos com profissionais graduados.",
    "campaignFocus": "Dor na coluna, ciática e hérnia de disco + Avaliação postural + Top 3 no Google Maps",
    "typicalIntent": "Pacientes com dor aguda ou crônica na coluna buscando atendimento próximo e seguro sem cirurgia",
    "bottomFunnelKeywords": [
      "clínica de quiropraxia perto de mim",
      "quiropraxista graduado avaliação coluna",
      "quiropraxia para hérnia de disco e ciática",
      "ajuste de coluna quiropraxia consulta",
      "quiropraxia para dor lombar e cervical"
    ],
    "negativeKeywords": [
      "curso quiropraxia",
      "estalo em casa",
      "vídeo asmr",
      "massagem tântrica",
      "vaga",
      "gratuito"
    ],
    "deliverables": [
      "Campanhas focadas em dores específicas (lombar, cervical, nervo ciático, hérnia de disco e postura)",
      "Negativação severa de buscas por cursos livres, vídeos de entretenimento e termos fora de escopo",
      "Otimização do Google Meu Negócio destacando formação acadêmica, infraestrutura e avaliações reais",
      "Link de WhatsApp com mensagem pré-preenchida para agendamento rápido da primeira avaliação"
    ],
    "faqs": [
      {
        "q": "Como diferenciar uma clínica de quiropraxia profissional de curiosos buscando vídeos?",
        "a": "Negativamos termos ligados a vídeos, cursos e entretenimento, enquanto nossos anúncios destacam avaliação clínica, segurança e atendimento presencial agendado."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho clínica de Quiropraxia e quero atrair mais pacientes particulares pelo Google Ads e Maps."
  },
  "buco-maxilo-facial": {
    "slug": "buco-maxilo-facial",
    "nome": "Cirurgiões Bucomaxilofaciais e Clínicas",
    "badge": "Google Ads · Cirurgia Bucomaxilofacial",
    "headline": "Google Ads e Google Meu Negócio para Cirurgia Bucomaxilofacial e ATM",
    "subheadline": "Atraia pacientes qualificados para cirurgia ortognática, tratamento de disfunção da ATM, extração de sisos complexos e reconstruções faciais.",
    "campaignFocus": "Cirurgia ortognática e ATM + Extração de sisos inclusos + Autoridade no Google Maps",
    "typicalIntent": "Pacientes com indicação ortodôntica ou dor articular buscando cirurgião bucomaxilofacial experiente",
    "bottomFunnelKeywords": [
      "cirurgião bucomaxilofacial especialista perto de mim",
      "cirurgia ortognática consulta avaliação",
      "especialista em atm e dor facial consulta",
      "extração de siso incluso cirurgião bucomaxilo",
      "clínica de cirurgia bucomaxilofacial particular"
    ],
    "negativeKeywords": [
      "sus",
      "hospital público",
      "faculdade odontologia",
      "gratuito",
      "vaga auxiliar",
      "curso"
    ],
    "deliverables": [
      "Campanhas separadas por procedimento de maior valor (ortognática, ATM, enxertos e sisos impactados)",
      "Negativação de termos acadêmicos, faculdades de odontologia e atendimento gratuito",
      "Perfil no Google Maps fortalecido com foco em estrutura cirúrgica, hospitalar e avaliações",
      "Triagem organizada no WhatsApp para recebimento de encaminhamentos e exames de imagem"
    ],
    "regulatoryNote": "Comunicação ética e técnica alinhada às normas do CFO/CFM, sem exibição sensacionalista ou promessa de resultados.",
    "faqs": [
      {
        "q": "Como o Google Ads capta pacientes para cirurgia ortognática e ATM?",
        "a": "Posicionamos seu consultório para pesquisas de alta intenção de avaliação cirúrgica e dor na ATM na sua região, facilitando o envio de exames e o agendamento pelo WhatsApp."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou cirurgião bucomaxilofacial e quero estruturar minha captação de pacientes particulares no Google."
  },
  "alergia-e-imunologia": {
    "slug": "alergia-e-imunologia",
    "nome": "Alergistas e Imunologistas",
    "badge": "Google Ads · Alergia e Imunologia",
    "headline": "Google Ads e Maps para Alergistas e Imunologistas: Consultas e Testes Alérgicos",
    "subheadline": "Posicione sua clínica para pacientes particulares que buscam investigação de rinite, asma, dermatite atópica, alergia alimentar e imunoterapia especializada.",
    "campaignFocus": "Testes alérgicos diagnósticos + Imunoterapia e alergia alimentar + Presença no Google Maps Local",
    "typicalIntent": "Adultos e pais buscando diagnóstico preciso e tratamento definitivo para quadros alérgicos recorrentes",
    "bottomFunnelKeywords": [
      "médico alergista e imunologista perto de mim",
      "teste de alergia prick test consulta particular",
      "alergista infantil alergia alimentar especialista",
      "clínica de alergia e imunologia avaliação",
      "tratamento rinite e dermatite atópica alergista"
    ],
    "negativeKeywords": [
      "sus",
      "posto de saúde",
      "remédio caseiro",
      "bula antialérgico",
      "gratuito",
      "vaga recepcionista"
    ],
    "deliverables": [
      "Campanhas estruturadas por demanda (testes alérgicos, alergia alimentar infantil, respiratória e cutânea)",
      "Negativação de buscas por medicamentos de balcão, receitas caseiras e atendimento pelo SUS",
      "Google Meu Negócio otimizado com serviços médicos descritos com clareza e avaliações reais",
      "Canal direto no WhatsApp para orientar preparo prévio de exames e agendar a consulta"
    ],
    "regulatoryNote": "Divulgação médica ética em conformidade integral com a Resolução CFM nº 2.336/2023 e diretrizes da ASBAI.",
    "faqs": [
      {
        "q": "É possível segmentar campanhas para testes alérgicos e alergia alimentar infantil?",
        "a": "Sim. Criamos grupos de anúncios dedicados para testes diagnósticos e atendimento pediátrico/adulto, mantendo linguagem informativa dentro das normas do CFM."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Alergia e Imunologia e quero atrair mais pacientes particulares para minha clínica no Google."
  },
  "hematologia": {
    "slug": "hematologia",
    "nome": "Hematologistas e Clínicas de Hematologia",
    "badge": "Google Ads · Hematologia",
    "headline": "Google Ads e Google Meu Negócio para Hematologistas e Clínicas Especializadas",
    "subheadline": "Atraia pacientes particulares para investigação de alterações no hemograma, anemias complexas, trombofilias e acompanhamento hematológico em conformidade com o CFM.",
    "campaignFocus": "Consultas hematológicas particulares + Investigação de hemograma e trombofilia + Top 3 no Google Maps",
    "typicalIntent": "Pacientes encaminhados após alteração em exames laboratoriais buscando especialista acessível e confiável",
    "bottomFunnelKeywords": [
      "médico hematologista particular perto de mim",
      "hematologista especialista em trombofilia consulta",
      "clínica de hematologia consulta particular",
      "hematologista avaliação anemia e ferritina",
      "consulta com hematologista especialista"
    ],
    "negativeKeywords": [
      "sus",
      "hemocentro doação sangue",
      "gratuito",
      "vaga biomédico",
      "curso hematologia",
      "estágio"
    ],
    "deliverables": [
      "Campanhas segmentadas para investigação de alterações hematológicas, trombofilia e distúrbios de coagulação",
      "Negativação rigorosa de buscas por doação de sangue, hemocentros públicos e vagas laboratoriais",
      "Otimização do Perfil da Empresa no Google Maps com foco em credenciais médicas (CRM/RQE) e localização",
      "Integração com o WhatsApp da recepção para agendamento ágil de consultas particulares"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023 sobre publicidade médica: caráter informativo, sóbrio e sem promessas de resultado.",
    "faqs": [
      {
        "q": "Como o Google Ads evita pacientes procurando doação de sangue ou hemocentro do SUS?",
        "a": "Aplicamos listas de palavras-chave negativas para bancos de sangue, doação voluntária e rede pública, direcionando os anúncios exclusivamente a quem busca consulta médica hematológica particular."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou hematologista e quero estruturar o Google Ads e Maps para ampliar os agendamentos particulares do meu consultório."
  },
  "impermeabilizacao": {
    "slug": "impermeabilizacao",
    "nome": "Empresas de Impermeabilização Predial e Residencial",
    "badge": "Google Ads · Impermeabilização",
    "headline": "Google Ads e Google Maps para Empresas de Impermeabilização de Lajes, Piscinas e Condomínios",
    "subheadline": "Capte orçamentos técnicos de alta demanda para impermeabilização de lajes, terraços, piscinas, reservatórios, subsolos e fachadas prediais.",
    "campaignFocus": "Lajes, piscinas e reservatórios + Contratos com condomínios e construtoras + Google Maps Local",
    "typicalIntent": "Síndicos, engenheiros e proprietários com problema ativo de infiltração buscando solução técnica definitiva",
    "bottomFunnelKeywords": [
      "empresa de impermeabilização perto de mim",
      "impermeabilização de laje com manta asfáltica orçamento",
      "empresa impermeabilização de piscina e reservatório",
      "impermeabilização predial para condomínios",
      "tratamento de infiltração em subsolo e garagem"
    ],
    "negativeKeywords": [
      "produto impermeabilizante preço",
      "balde tinta borracha",
      "como fazer em casa",
      "leroy merlin",
      "vaga pedreiro"
    ],
    "deliverables": [
      "Campanhas divididas por aplicação técnica (lajes expostas, piscinas, caixas d'água e condomínios)",
      "Negativação de buscas por compra de latas no varejo e tutoriais caseiros de 'faça você mesmo'",
      "Otimização do Google Meu Negócio destacando garantia técnica, ART/laudo e obras atendidas",
      "Atendimento rápido no WhatsApp para agendamento de vistoria técnica no local"
    ],
    "faqs": [
      {
        "q": "Como impedir que meu orçamento no Google Ads vá para quem só quer comprar manta ou tinta?",
        "a": "Negativamos nomes de lojas de materiais de construção, marcas de baldes e termos como 'preço m2 produto', focando os anúncios em serviço técnico executado com garantia."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho empresa de impermeabilização e quero captar mais obras e condomínios pelo Google."
  },
  "esquadrias-de-aluminio": {
    "slug": "esquadrias-de-aluminio",
    "nome": "Empresas de Esquadrias de Alumínio e Fachadas",
    "badge": "Google Ads · Esquadrias de Alumínio",
    "headline": "Google Ads e Maps para Esquadrias de Alumínio de Alto Padrão e Pele de Vidro",
    "subheadline": "Gere orçamentos qualificados de portas pivotantes, janelas acústicas, fachadas em pele de vidro e linhas Gold e Suprema para obras residenciais e corporativas.",
    "campaignFocus": "Obras completas e alto padrão + Linhas acústicas e minimalistas + Top 3 no Google Maps",
    "typicalIntent": "Proprietários em fase de obra, construtoras e arquitetos buscando fornecedor confiável para projeto completo",
    "bottomFunnelKeywords": [
      "fábrica de esquadrias de alumínio perto de mim",
      "esquadrias de alumínio alto padrão orçamento",
      "janela acústica alumínio sob medida",
      "porta pivotante alumínio linha gold",
      "fachada pele de vidro empresa especialista"
    ],
    "negativeKeywords": [
      "esquadria usada",
      "sucata alumínio",
      "perfil avulso barato",
      "vaga serralheiro",
      "olx",
      "mercado livre"
    ],
    "deliverables": [
      "Campanhas voltadas a projetos completos de obras, linhas premium e isolamento termoacústico",
      "Negativação de vendas de sucata, perfis avulsos, esquadrias usadas e vagas de oficina",
      "Google Meu Negócio otimizado com fotos de obras entregues, showroom e avaliações reais",
      "Fluxo de WhatsApp estruturado para recebimento do caderno de esquadrias ou projeto arquitetônico"
    ],
    "faqs": [
      {
        "q": "Como evitar pedidos de conserto simples ou janelinhas prontas de varejo?",
        "a": "Segmentamos palavras-chave de projeto sob medida e linhas técnicas (Gold, Suprema, Minimalista, Acústica), negativando termos de reparo simples e varejo popular."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho empresa de esquadrias de alumínio e quero gerar mais orçamentos de obras completas pelo Google."
  },
  "direito-administrativo": {
    "slug": "direito-administrativo",
    "nome": "Advogados de Direito Administrativo e Licitações",
    "badge": "Google Ads · Direito Administrativo",
    "headline": "Google Ads e Google Meu Negócio para Advogados de Direito Administrativo e Licitações",
    "subheadline": "Posicione seu escritório para assessoria em licitações públicas (Lei 14.133), impugnações, contratos administrativos, improbidade e defesa de servidores.",
    "campaignFocus": "Licitações e contratos públicos + Recursos administrativos + Defesa de servidores e agentes públicos",
    "typicalIntent": "Empresas licitantes e servidores buscando orientação jurídica ágil com prazos administrativos curtos",
    "bottomFunnelKeywords": [
      "advogado especialista em direito administrativo",
      "advogado para licitações e contratos públicos",
      "assessoria jurídica impugnação edital pregão",
      "advogado defesa pad servidor público",
      "escritório direito administrativo consulta"
    ],
    "negativeKeywords": [
      "portal transparência",
      "diário oficial grátis",
      "concurso público edital",
      "modelo recurso grátis",
      "apostila"
    ],
    "deliverables": [
      "Campanhas segmentadas entre assessoria para empresas licitantes e demandas de servidores públicos",
      "Negativação de portais governamentais, editais de concursos e modelos gratuitos de petição",
      "Otimização do Perfil da Empresa no Google Maps com foco em autoridade institucional",
      "Integração direta com o WhatsApp do escritório para atendimento rápido dentro dos prazos legais"
    ],
    "regulatoryNote": "Em estrita observância ao Provimento 205/2021 do CFOAB: divulgação técnica, discreta e sem promessas de êxito.",
    "faqs": [
      {
        "q": "Empresas que participam de pregões realmente buscam advogado pelo Google?",
        "a": "Sim. Quando há inabilitação, desclassificação ou penalidade contratual com prazo curto de recurso, a busca no Google por especialista em licitações é imediata."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Administrativo e quero gerar mais consultas qualificadas para meu escritório via Google."
  },
  "direito-ambiental": {
    "slug": "direito-ambiental",
    "nome": "Advogados de Direito Ambiental e Licenciamento",
    "badge": "Google Ads · Direito Ambiental",
    "headline": "Google Ads e SEO Local para Advogados de Direito Ambiental dentro das Normas da OAB",
    "subheadline": "Atraia empresas, indústrias e produtores rurais que necessitam de defesa em autos de infração, desembargos, licenciamento ambiental e compliance.",
    "campaignFocus": "Defesa em autuações e embargos + Licenciamento e regularização + Consultoria preventiva B2B",
    "typicalIntent": "Empresários e gestores buscando assessoria jurídica imediata e técnica diante de fiscalizações ou projetos",
    "bottomFunnelKeywords": [
      "advogado especialista em direito ambiental",
      "escritório advocacia defesa auto de infração ibama",
      "advogado desembargo ambiental e multa",
      "consultoria jurídica licenciamento ambiental empresas",
      "advogado ambiental para indústria e agronegócio"
    ],
    "negativeKeywords": [
      "ibama telefone",
      "concurso ibama",
      "modelo recurso grátis",
      "curso direito ambiental",
      "vaga estágio"
    ],
    "deliverables": [
      "Campanhas B2B orientadas para defesas administrativas/judiciais, embargos e compliance ambiental",
      "Negativação de concursos públicos, telefones de órgãos ambientais e modelos gratuitos de recursos",
      "Presença institucional no Google Maps reforçando atuação técnica e atendimento corporativo",
      "Rastreamento de contatos recebidos no WhatsApp para agendamento de reunião consultiva"
    ],
    "regulatoryNote": "Comunicação estritamente informativa e sóbria, conforme o Provimento 205/2021 do CFOAB.",
    "faqs": [
      {
        "q": "Como o escritório evita cliques de estudantes ou pessoas buscando telefone do IBAMA?",
        "a": "Aplicamos listas específicas de negativação para órgãos públicos, concursos e materiais de estudo, mantendo o anúncio focado em assessoria jurídica empresarial."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Ambiental e quero posicionar meu escritório no Google para atender empresas e produtores."
  },
  "terapia-ocupacional": {
    "slug": "terapia-ocupacional",
    "nome": "Clínicas de Terapia Ocupacional e Reabilitação",
    "badge": "Google Ads · Terapia Ocupacional",
    "headline": "Google Ads e Maps para Clínicas de Terapia Ocupacional e Integração Sensorial",
    "subheadline": "Posicione sua clínica para atendimento particular em integração sensorial infantil, reabilitação neurológica de adultos e autonomia funcional.",
    "campaignFocus": "Integração sensorial infantil + Reabilitação pós-AVC e mão + Google Maps Local",
    "typicalIntent": "Pais e familiares buscando clínica multidisciplinar estruturada com terapeuta ocupacional habilitado",
    "bottomFunnelKeywords": [
      "terapia ocupacional particular perto de mim",
      "clínica de terapia ocupacional infantil integração sensorial",
      "terapeuta ocupacional especialista em autismo tea",
      "terapia ocupacional reabilitação neurológica adulto",
      "avaliação terapia ocupacional particular"
    ],
    "negativeKeywords": [
      "sus",
      "caps gratuito",
      "vaga terapeuta ocupacional",
      "salário to",
      "curso online",
      "faculdade"
    ],
    "deliverables": [
      "Campanhas separadas entre terapia ocupacional infantil (integração sensorial) e reabilitação de adultos",
      "Negativação de vagas de emprego, faculdades, estágios e serviços públicos gratuitos",
      "Google Meu Negócio otimizado com fotos reais das salas terapêuticas e clareza de localização",
      "Direcionamento direto para o WhatsApp da coordenação para triagem de horários e avaliação"
    ],
    "regulatoryNote": "Divulgação técnica e informativa em conformidade com as diretrizes do COFFITO/CREFITO.",
    "faqs": [
      {
        "q": "O Google Ads funciona bem para clínicas particulares de integração sensorial?",
        "a": "Sim. Pais frequentemente pesquisam no Google logo após o encaminhamento médico ou escolar, buscando clínicas próximas com sala equipada e disponibilidade de horário."
      }
    ],
    "waMessage": "Olá, Leonardo! Administro uma clínica de Terapia Ocupacional e quero estruturar nossa captação particular no Google."
  },
  "proteses-dentarias": {
    "slug": "proteses-dentarias",
    "nome": "Clínicas de Próteses Dentárias e Reabilitação Oral",
    "badge": "Google Ads · Próteses Dentárias",
    "headline": "Google Ads e Google Meu Negócio para Próteses Dentárias e Reabilitação Oral",
    "subheadline": "Atraia pacientes decididos buscando prótese protocolo sobre implantes, prótese fixa em porcelana e reabilitação oral completa de alto padrão.",
    "campaignFocus": "Prótese protocolo e fixa + Reabilitação oral estética e funcional + Top 3 no Google Maps",
    "typicalIntent": "Pacientes buscando recuperar função mastigatória e estética com segurança clínica e planejamento previsível",
    "bottomFunnelKeywords": [
      "clínica de prótese dentária perto de mim",
      "prótese protocolo sobre implantes avaliação",
      "dentista especialista em reabilitação oral",
      "prótese dentária fixa em porcelana particular",
      "especialista em prótese dentária consulta"
    ],
    "negativeKeywords": [
      "sus",
      "dentadura grátis",
      "posto de saúde",
      "cola para dentadura",
      "curso protético",
      "faculdade"
    ],
    "deliverables": [
      "Campanhas estruturadas por tipo de reabilitação (protocolo, coroas em zircônia, prótese fixa e overdenture)",
      "Negativação severa de termos ligados a atendimento gratuito, produtos de farmácia e faculdades",
      "Otimização do perfil no Google Maps com foco em estrutura da clínica e avaliações de pacientes atendidos",
      "Fluxo de WhatsApp orientado ao agendamento da avaliação odontológica presencial"
    ],
    "regulatoryNote": "Comunicação ética em conformidade com o Código de Ética Odontológica (CFO), sem divulgação de preços promocionais ou promessas irreais.",
    "faqs": [
      {
        "q": "Como filtrar curiosos que só querem tabela de preço de dentadura popular?",
        "a": "Segmentamos palavras-chave de reabilitação oral e prótese protocolo/fixa, negativamos termos populares e estruturamos o anúncio focado em avaliação clínica personalizada."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho clínica focada em próteses dentárias e reabilitação oral e quero atrair mais pacientes qualificados no Google."
  },
  "geriatria": {
    "slug": "geriatria",
    "nome": "Geriatras e Clínicas de Saúde do Idoso",
    "badge": "Google Ads · Geriatria",
    "headline": "Google Ads e Maps para Geriatras: Consultas Particulares e Longevidade Saudável",
    "subheadline": "Conecte seu consultório a familiares e pacientes que buscam acompanhamento geriátrico completo, revisão de polifarmácia, memória e envelhecimento ativo.",
    "campaignFocus": "Avaliação geriátrica ampla + Acompanhamento familiar contínuo + Presença de confiança no Google Maps",
    "typicalIntent": "Filhos e familiares buscando médico geriatra atencioso e experiente para atendimento presencial ou domiciliar",
    "bottomFunnelKeywords": [
      "médico geriatra particular perto de mim",
      "consulta com geriatra especialista em idosos",
      "geriatra atendimento domiciliar particular",
      "clínica de geriatria avaliação de memória",
      "médico especialista em longevidade e terceira idade"
    ],
    "negativeKeywords": [
      "sus",
      "asilo gratuito",
      "lar de idosos barato",
      "vaga cuidador",
      "curso geriatria",
      "gratuito"
    ],
    "deliverables": [
      "Campanhas direcionadas a familiares decisores buscando acompanhamento geriátrico particular e humanizado",
      "Negativação de buscas por instituições asilares gratuitas, vagas de cuidador e atendimento pelo SUS",
      "Google Meu Negócio otimizado destacando acessibilidade da clínica, horários e credenciais médicas",
      "Canal direto no WhatsApp para orientar familiares e agendar a primeira avaliação geriátrica"
    ],
    "regulatoryNote": "Em conformidade integral com a Resolução CFM nº 2.336/2023 sobre ética, sobriedade e caráter informativo na divulgação médica.",
    "faqs": [
      {
        "q": "É possível anunciar especificamente para atendimento geriátrico domiciliar?",
        "a": "Sim. Criamos grupos de anúncios dedicados para visita médica domiciliar na sua área de cobertura e outros focados em consultas no consultório."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Geriatria e quero posicionar minha clínica no Google para atrair mais pacientes particulares."
  },
  "nefrologia": {
    "slug": "nefrologia",
    "nome": "Nefrologistas e Clínicas de Saúde Renal",
    "badge": "Google Ads · Nefrologia",
    "headline": "Google Ads e Google Meu Negócio para Nefrologistas e Clínicas Renais",
    "subheadline": "Atraia pacientes particulares para prevenção de doença renal crônica, investigação de hipertensão de difícil controle e acompanhamento nefrológico contínuo em conformidade com o CFM.",
    "campaignFocus": "Consultas nefrológicas particulares + Prevenção renal e cálculo renal recorrente + Top 3 no Google Maps",
    "typicalIntent": "Pacientes encaminhados após alterações em exames de creatinina ou buscando segunda opinião nefrológica particular",
    "bottomFunnelKeywords": [
      "nefrologista particular perto de mim",
      "médico especialista em rins consulta particular",
      "nefrologista especialista em creatinina alta",
      "clínica de nefrologia consulta avaliação renal",
      "nefrologista prevenção cálculo renal recorrente"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "hemodiálise sus",
      "vaga técnico enfermagem",
      "curso nefrologia",
      "estágio"
    ],
    "deliverables": [
      "Campanhas segmentadas por demanda clínica (função renal, hipertensão secundária, litíase e acompanhamento crônico)",
      "Negativação de termos ligados à rede pública, vagas hospitalares e conteúdos acadêmicos",
      "Otimização do Perfil da Empresa no Google Maps com foco em autoridade médica e localização da clínica",
      "Integração direta com o WhatsApp da recepção para agendamento rápido de consultas particulares"
    ],
    "regulatoryNote": "Publicidade médica conduzida em estrita observância à Resolução CFM nº 2.336/2023: caráter informativo, sóbrio e sem promessas de resultado.",
    "faqs": [
      {
        "q": "Como o Google Ads ajuda o nefrologista a captar pacientes de consultório particular?",
        "a": "Posicionamos sua clínica exatamente no momento em que o paciente recebe um exame alterado ou encaminhamento médico e busca um especialista em rins na sua cidade."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou nefrologista e quero estruturar o Google Ads e Maps para ampliar os agendamentos particulares do meu consultório."
  },
  "paisagismo-e-jardinagem": {
    "slug": "paisagismo-e-jardinagem",
    "nome": "Empresas de Paisagismo e Implantação de Jardins",
    "badge": "Google Ads · Paisagismo de Alto Padrão",
    "headline": "Google Ads e Google Maps para Empresas de Paisagismo, Jardins Residenciais e Corporativos",
    "subheadline": "Capte projetos de implantação de jardins de alto padrão, jardins verticais naturais, irrigação automatizada e contratos de manutenção para condomínios e empresas.",
    "campaignFocus": "Projetos paisagísticos completos + Irrigação e jardim vertical + Manutenção recorrente B2B",
    "typicalIntent": "Proprietários de casas, síndicos e arquitetos buscando execução completa e estética refinada",
    "bottomFunnelKeywords": [
      "empresa de paisagismo perto de mim",
      "projeto e implantação de jardim residencial",
      "jardim vertical natural orçamento empresa",
      "manutenção de jardins para condomínios e empresas",
      "sistema de irrigação automatizada para jardim"
    ],
    "negativeKeywords": [
      "diarista jardim",
      "mudas baratas",
      "curso paisagismo grátis",
      "como podar planta",
      "ferramenta usada"
    ],
    "deliverables": [
      "Campanhas separadas para projetos paisagísticos residenciais e manutenção contínua de condomínios",
      "Negativação de buscas por diárias avulsas, varejo de mudas e tutoriais de jardinagem",
      "Perfil no Google Maps otimizado com portfólio visual de projetos entregues na região",
      "Triagem no WhatsApp solicitando área aproximada, fotos do espaço e tipo de projeto"
    ],
    "faqs": [
      {
        "q": "Como equilibrar projetos residenciais pontuais com contratos mensais de condomínios?",
        "a": "Estruturamos dois grupos de anúncios distintos — um focado em implantação e design de jardins e outro em manutenção recorrente corporativa e condominial."
      }
    ],
    "waMessage": "Olá, Leonardo! Trabalho com paisagismo e quero gerar mais orçamentos de projetos e contratos pelo Google."
  },
  "marmoraria-alto-padrao": {
    "slug": "marmoraria-alto-padrao",
    "nome": "Marmorarias e Bancadas em Pedras Naturais e Industrializadas",
    "badge": "Google Ads · Marmoraria Alto Padrão",
    "headline": "Google Ads e Maps para Marmorarias de Alto Padrão: Ilhas, Cozinhas e Projetos Sob Medida",
    "subheadline": "Gere orçamentos qualificados para bancadas de cozinha, ilhas gourmet, lavatórios esculpidos e escadas em quartzito, mármore e superfícies ultracompactas.",
    "campaignFocus": "Projetos sob medida em quartzito, quartzo e ultracompactos + Parcerias com arquitetos + Top 3 Maps",
    "typicalIntent": "Proprietários em obra/reforma e arquitetos buscando acabamento premium e prazo confiável",
    "bottomFunnelKeywords": [
      "marmoraria alto padrão perto de mim",
      "bancada de cozinha em quartzito orçamento",
      "marmoraria especialista em dekton e ultracompacto",
      "ilha gourmet em mármore sob medida",
      "marmoraria para projeto de arquitetura"
    ],
    "negativeKeywords": [
      "pedra usada",
      "pia barata pronta",
      "retalho grátis",
      "vaga marmorista",
      "olx",
      "mercado livre"
    ],
    "deliverables": [
      "Campanhas focadas em materiais de maior valor agregado (quartzito, mármore, quartzo e ultracompacto)",
      "Negativação de buscas por pias prontas populares, retalhos usados e vagas de emprego",
      "Otimização do Google Meu Negócio com fotos reais de ilhas, cortes em 45º e obras entregues",
      "Fluxo de WhatsApp orientado para recebimento de planta ou projeto para orçamento rápido"
    ],
    "faqs": [
      {
        "q": "Como evitar pedidos apenas de soleiras ou pedras pequenas de baixo valor?",
        "a": "Direcionamos os lances para buscas de projetos completos ('bancada sob medida', 'ilha gourmet', 'quartzito') e concentramos a entrega em bairros de perfil residencial e comercial compatível."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho marmoraria de alto padrão e quero gerar mais orçamentos de projetos completos pelo Google."
  },
  "direito-agrario": {
    "slug": "direito-agrario",
    "nome": "Advogados de Direito Agrário e Regularização Rural",
    "badge": "Google Ads · Direito Agrário",
    "headline": "Google Ads e Google Meu Negócio para Advogados de Direito Agrário e Agronegócio",
    "subheadline": "Atraia produtores rurais e empresas do agro que necessitam de assessoria técnica em contratos de arrendamento, crédito rural, regularização fundiária e defesa ambiental.",
    "campaignFocus": "Contratos agrários e parceria rural + Crédito rural e alongamento + Regularização fundiária",
    "typicalIntent": "Produtores rurais e gestores de fazendas buscando advogado especialista com atuação técnica",
    "bottomFunnelKeywords": [
      "advogado especialista em direito agrário",
      "escritório advocacia contrato arrendamento rural",
      "advogado crédito rural prorrogação dívida",
      "advogado regularização fundiária imóvel rural",
      "assessoria jurídica ambiental car embargo rural"
    ],
    "negativeKeywords": [
      "incra telefone",
      "modelo contrato grátis",
      "vaga estágio",
      "curso direito agrário",
      "gratuito"
    ],
    "deliverables": [
      "Campanhas geolocalizadas em polos agropecuários para demandas contratuais, fundiárias e de crédito",
      "Negativação de modelos gratuitos de contratos de arrendamento e telefones de órgãos públicos",
      "Google Meu Negócio estruturado com clareza institucional e aderência total às normas da OAB",
      "Triagem inicial ágil pelo WhatsApp para agendamento de consulta jurídica presencial ou online"
    ],
    "regulatoryNote": "Em estrita observância ao Provimento 205/2021 do CFOAB: divulgação sóbria, técnica e informativa.",
    "faqs": [
      {
        "q": "É possível anunciar para cidades e regiões produtoras vizinhas ao escritório?",
        "a": "Sim. Configuramos a segmentação geográfica do Google Ads por raio ou municípios estratégicos do agronegócio mantendo atendimento presencial e digital."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Agrário e quero estruturar a presença do meu escritório no Google."
  },
  "direito-condominial": {
    "slug": "direito-condominial",
    "nome": "Advogados de Direito Condominial",
    "badge": "Google Ads · Direito Condominial",
    "headline": "Google Ads e SEO Local para Advogados de Direito Condominial dentro das Normas da OAB",
    "subheadline": "Posicione seu escritório para assessoria jurídica recorrente a condomínios e síndicos, cobrança de cotas em atraso, revisão de convenção e conflitos construtivos.",
    "campaignFocus": "Assessoria mensal para condomínios + Cobrança condominial + Pareceres e assembleias",
    "typicalIntent": "Síndicos, conselhos e administradoras buscando segurança jurídica contínua e especializada",
    "bottomFunnelKeywords": [
      "advogado especialista em direito condominial",
      "assessoria jurídica para condomínios orçamento",
      "escritório advocacia cobrança inadimplência condomínio",
      "advogado revisão convenção regimento interno condomínio",
      "consultoria jurídica para síndico profissional"
    ],
    "negativeKeywords": [
      "modelo notificação grátis",
      "modelo ata assembleia",
      "curso síndico",
      "defensoria",
      "gratuito"
    ],
    "deliverables": [
      "Campanhas segmentadas para síndicos, condomínios residenciais/comerciais e administradoras",
      "Negativação de modelos gratuitos de atas, notificações e dúvidas genéricas de moradores",
      "Presença no Google Maps reforçando autoridade técnica e atendimento consultivo na região",
      "Direcionamento para agendamento de reunião diagnóstica pelo WhatsApp do escritório"
    ],
    "regulatoryNote": "Comunicação estritamente informativa conforme o Provimento 205/2021 do CFOAB, sem mercantilização ou promessas de resultado.",
    "faqs": [
      {
        "q": "O Google Ads funciona para fechar contratos mensais de assessoria condominial?",
        "a": "Sim. Síndicos e conselhos pesquisam diretamente por advogado condominial quando enfrentam inadimplência elevada, obras ou necessidade de respaldo em assembleias."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Condominial e quero posicionar meu escritório no Google para atender condomínios e síndicos."
  },
  "pilates-clinico": {
    "slug": "pilates-clinico",
    "nome": "Estúdios de Pilates Clínico e Reabilitação",
    "badge": "Google Ads · Pilates Clínico",
    "headline": "Google Ads e Maps para Estúdios de Pilates Clínico, Coluna e Reabilitação Física",
    "subheadline": "Atraia alunos particulares que buscam pilates conduzido por fisioterapeutas para alívio de dores na coluna, hérnia de disco, postura, gestantes e pós-operatório.",
    "campaignFocus": "Pilates terapêutico por fisioterapeutas + Reabilitação de coluna + Google Maps Local",
    "typicalIntent": "Pessoas com indicação médica ou dor lombar buscando acompanhamento individualizado de alta qualidade",
    "bottomFunnelKeywords": [
      "pilates clínico com fisioterapeuta perto de mim",
      "estúdio de pilates para hérnia de disco",
      "pilates terapêutico avaliação fisioterapeuta",
      "pilates para gestantes acompanhamento especializado",
      "pilates reabilitação coluna particular"
    ],
    "negativeKeywords": [
      "aula grátis",
      "totalpass",
      "wellhub barato",
      "curso instrutor",
      "aparelho usado",
      "vaga"
    ],
    "deliverables": [
      "Campanhas focadas em reabilitação clínica, coluna e atendimento individual ou em pequenos grupos",
      "Negativação de buscas por cursos de formação, equipamentos usados e planos populares de baixo valor",
      "Google Meu Negócio otimizado com fotos dos aparelhos, horários e diferenciais clínicos do estúdio",
      "Funil no WhatsApp orientado ao agendamento da avaliação postural inicial"
    ],
    "regulatoryNote": "Divulgação informativa em conformidade com as diretrizes do COFFITO/CREFITO para fisioterapia e reabilitação.",
    "faqs": [
      {
        "q": "Como diferenciar meu estúdio clínico de academias comuns no Google Ads?",
        "a": "Posicionamos os anúncios para termos de saúde e reabilitação (como coluna, postura e fisioterapeuta) e destacamos na página a condução clínica especializada."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho estúdio de Pilates Clínico e quero captar mais alunos particulares pelo Google."
  },
  "odontopediatria": {
    "slug": "odontopediatria",
    "nome": "Odontopediatras e Clínicas Odontológicas Infantis",
    "badge": "Google Ads · Odontopediatria",
    "headline": "Google Ads e Google Meu Negócio para Odontopediatras e Clínicas Infantis",
    "subheadline": "Conecte sua clínica a pais que buscam atendimento odontológico infantil humanizado, prevenção desde o primeiro dentinho, controle de cárie e ortopedia funcional.",
    "campaignFocus": "Primeira consulta infantil + Prevenção e acolhimento lúdico + Top 3 no Google Maps",
    "typicalIntent": "Pais buscando dentista especialista em crianças com paciência, estrutura adequada e confiança",
    "bottomFunnelKeywords": [
      "odontopediatra particular perto de mim",
      "dentista infantil especialista em crianças",
      "clínica odontopediatria consulta particular",
      "dentista para bebê primeiro dente",
      "odontopediatra atendimento humanizado criança"
    ],
    "negativeKeywords": [
      "sus",
      "posto de saúde",
      "gratuito",
      "faculdade odontologia",
      "curso",
      "estágio"
    ],
    "deliverables": [
      "Campanhas segmentadas para pais em busca de prevenção infantil, urgências e ortopedia funcional",
      "Negativação de termos ligados a atendimento gratuito, faculdades e conteúdo acadêmico",
      "Perfil no Google Maps otimizado com fotos do ambiente acolhedor e avaliações de famílias locais",
      "Canal direto no WhatsApp para orientação dos pais e agendamento da avaliação infantil"
    ],
    "regulatoryNote": "Comunicação ética em conformidade com o Código de Ética Odontológica (CFO), sem mercantilização ou promessas de resultado.",
    "faqs": [
      {
        "q": "Como o Google Maps influencia a escolha dos pais por um odontopediatra?",
        "a": "Pais avaliam fotos reais do consultório, proximidade e relatos de acolhimento de outras famílias nas avaliações antes de enviar mensagem pelo WhatsApp."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou odontopediatra e quero atrair mais famílias particulares para minha clínica pelo Google."
  },
  "mastologia": {
    "slug": "mastologia",
    "nome": "Mastologistas e Clínicas de Saúde da Mama",
    "badge": "Google Ads · Mastologia",
    "headline": "Google Ads e Maps para Mastologistas: Consultas Preventivas e Diagnóstico Particular",
    "subheadline": "Posicione sua clínica no topo das buscas locais para avaliação mamária particular, investigação de nódulos, biópsia guiada e acompanhamento cirúrgico especializado.",
    "campaignFocus": "Avaliação preventiva particular + Investigação diagnóstica ágil + Presença no Google Maps",
    "typicalIntent": "Pacientes buscando acolhimento médico rápido, confiança técnica e segurança diagnóstica",
    "bottomFunnelKeywords": [
      "mastologista particular perto de mim",
      "médico especialista em nódulo na mama",
      "consulta mastologista avaliação preventiva",
      "clínica de mastologia exame e biópsia",
      "mastologista cirurgia mamária particular"
    ],
    "negativeKeywords": [
      "sus",
      "mutirão gratuito",
      "gratuito",
      "curso medicina",
      "vaga residência",
      "estágio"
    ],
    "deliverables": [
      "Campanhas estruturadas com sobriedade e acolhimento para consulta preventiva e investigação diagnóstica",
      "Negativação preventiva de mutirões gratuitos, atendimentos pelo SUS e termos acadêmicos",
      "Otimização do Perfil da Empresa no Google Maps reforçando credenciais médicas e acessibilidade",
      "Atendimento direto via WhatsApp da clínica para agendamento prioritário"
    ],
    "regulatoryNote": "Em total conformidade com a Resolução CFM nº 2.336/2023 sobre ética, sobriedade e caráter informativo na publicidade médica.",
    "faqs": [
      {
        "q": "O Google Ads ajuda a reduzir o tempo entre a dúvida da paciente e o agendamento?",
        "a": "Sim. Quando uma paciente pesquisa um mastologista na região após um exame de imagem, aparecer no topo com comunicação clara e botão direto de WhatsApp agiliza o agendamento."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Mastologia e quero posicionar meu consultório no Google para pacientes particulares."
  },
  "pneumologia": {
    "slug": "pneumologia",
    "nome": "Pneumologistas e Clínicas Respiratórias",
    "badge": "Google Ads · Pneumologia",
    "headline": "Google Ads e Google Meu Negócio para Pneumologistas e Clínicas Respiratórias",
    "subheadline": "Atraia pacientes particulares para tratamento de asma, DPOC, apneia do sono, tosse crônica e exames de espirometria com conformidade total às normas do CFM.",
    "campaignFocus": "Consultas particulares em saúde respiratória + Exames de função pulmonar + Top 3 no Google Maps",
    "typicalIntent": "Pacientes buscando diagnóstico respiratório especializado e agendamento particular ágil",
    "bottomFunnelKeywords": [
      "pneumologista particular perto de mim",
      "médico especialista em apneia do sono e ronco",
      "exame de espirometria clínica particular",
      "pneumologista especialista em asma e bronquite",
      "consulta pneumologista avaliação pós-covid"
    ],
    "negativeKeywords": [
      "sus",
      "posto de saúde",
      "gratuito",
      "remédio caseiro",
      "xarope natural",
      "estágio"
    ],
    "deliverables": [
      "Campanhas segmentadas por condição clínica (asma, DPOC, distúrbios do sono e espirometria)",
      "Negativação rigorosa de buscas por rede pública, receitas caseiras e medicamentos sem prescrição",
      "Otimização do Google Meu Negócio com categorias médicas corretas e fotos reais do consultório",
      "Integração com o WhatsApp da recepção para triagem rápida e agendamento de consulta particular"
    ],
    "regulatoryNote": "Publicidade médica conduzida em estrita observância à Resolução CFM nº 2.336/2023: caráter informativo, sóbrio e sem promessas de cura.",
    "faqs": [
      {
        "q": "Como evitar pacientes que buscam apenas atendimento pelo SUS ou receitas caseiras?",
        "a": "Aplicamos listas de palavras-chave negativas para termos da rede pública e soluções caseiras, enquanto os anúncios deixam claro o foco em consulta e exames particulares."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou pneumologista e quero estruturar o Google Ads e Maps para atrair mais pacientes particulares."
  },
  "vidracaria-alto-padrao": {
    "slug": "vidracaria-alto-padrao",
    "nome": "Vidraçarias, Envidraçamento de Sacadas e Esquadrias",
    "badge": "Google Ads · Vidraçarias e Esquadrias",
    "headline": "Google Ads e Maps para Vidraçarias de Alto Padrão, Envidraçamento de Sacadas e Esquadrias",
    "subheadline": "Gere orçamentos de maior ticket para fechamento de sacadas, esquadrias de alumínio termoacústicas, fachadas pele de vidro, espelhos e box sob medida.",
    "campaignFocus": "Envidraçamento de sacadas + Esquadrias de alto padrão + Obras residenciais e comerciais",
    "typicalIntent": "Proprietários, síndicos e arquitetos em fase de obra ou reforma buscando execução sob medida",
    "bottomFunnelKeywords": [
      "vidraçaria alto padrão perto de mim",
      "envidraçamento de sacada orçamento empresa",
      "esquadrias de alumínio sob medida orçamento",
      "fechamento de área gourmet em vidro",
      "fachada pele de vidro empresa especializada"
    ],
    "negativeKeywords": [
      "vidro barato",
      "película celular",
      "vidraceiro bico",
      "vaga ajudante",
      "ferragem avulsa"
    ],
    "deliverables": [
      "Campanhas focadas em projetos de alto valor (sacadas, esquadrias acústicas, pele de vidro)",
      "Negativação de pequenos reparos de baixo valor, peças avulsas e buscas por emprego",
      "Google Meu Negócio otimizado com fotos de obras entregues e bairros atendidos",
      "Triagem no WhatsApp solicitando medidas aproximadas e fotos do vão para orçamento"
    ],
    "faqs": [
      {
        "q": "Como evitar pedidos apenas de troca de um vidro quebrado barato?",
        "a": "Segmentamos a verba em bairros e condomínios estratégicos e concentramos as palavras-chave em projetos completos como sacadas, esquadrias e áreas gourmet."
      }
    ],
    "waMessage": "Olá, Leonardo! Trabalho com vidraçaria e esquadrias de alto padrão e quero gerar mais orçamentos pelo Google."
  },
  "dedetizacao": {
    "slug": "dedetizacao",
    "nome": "Empresas de Dedetização e Controle de Pragas Urbano",
    "badge": "Google Ads · Dedetização & Controle de Pragas",
    "headline": "Google Ads e Google Maps para Dedetizadoras: Contratos Comerciais, Condomínios e Residências",
    "subheadline": "Apareça no topo do Google para quem precisa de descupinização, desratização, dedetização com laudo técnico para vigilância sanitária e contratos mensais.",
    "campaignFocus": "Urgência residencial + Contratos B2B com laudo técnico + Top 3 no Google Maps",
    "typicalIntent": "Urgência imediata ou exigência sanitária para empresas, restaurantes e condomínios",
    "bottomFunnelKeywords": [
      "dedetizadora perto de mim 24 horas",
      "empresa de descupinização orçamento",
      "controle de pragas com laudo técnico anvisa",
      "dedetização para condomínios e restaurantes",
      "desratização empresa especializada"
    ],
    "negativeKeywords": [
      "veneno caseiro",
      "como matar barata",
      "mercado livre",
      "shopee",
      "spray inseticida",
      "receita caseira"
    ],
    "deliverables": [
      "Campanhas separadas para chamados residenciais urgentes e contratos comerciais/condominiais",
      "Negativação de receitas caseiras, inseticidas de supermercado e varejo online",
      "Otimização do Google Meu Negócio com área de cobertura e selos de licença sanitária",
      "Botão direto de WhatsApp para cotação rápida por metragem e tipo de praga"
    ],
    "faqs": [
      {
        "q": "Como conquistar contratos mensais em restaurantes, clínicas e condomínios?",
        "a": "Criamos grupos de anúncios específicos para 'controle de pragas com laudo sanitário' e 'dedetização para empresas', atraindo gestores que precisam de recorrência documentada."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho empresa de dedetização e controle de pragas e quero gerar mais orçamentos e contratos pelo Google."
  },
  "direito-digital": {
    "slug": "direito-digital",
    "nome": "Advogados de Direito Digital, LGPD e Proteção de Dados",
    "badge": "Google Ads · Direito Digital & LGPD",
    "headline": "Google Ads e Google Meu Negócio para Advogados de Direito Digital e Adequação à LGPD",
    "subheadline": "Atraia empresas e executivos que necessitam de implementação da LGPD, contratos de tecnologia, remoção de conteúdo ilícito e resposta a incidentes cibernéticos.",
    "campaignFocus": "Consultoria LGPD para empresas + Contratos SaaS/TI + Remoção de conteúdo e reputação",
    "typicalIntent": "Empresas B2B e pessoas públicas buscando assessoria jurídica especializada em ambiente digital",
    "bottomFunnelKeywords": [
      "advogado especialista direito digital perto de mim",
      "consultoria jurídica adequação lgpd empresas",
      "advogado remoção de conteúdo internet",
      "escritório advocacia contratos tecnologia software",
      "advogado crimes cibernéticos invasão conta"
    ],
    "negativeKeywords": [
      "curso lgpd grátis",
      "pdf lei lgpd",
      "estágio direito digital",
      "delegacia online",
      "gratuito"
    ],
    "deliverables": [
      "Segmentação B2B voltada para adequação à LGPD, contratos digitais e proteção de marca",
      "Negativação de termos informativos gratuitos, delegacias e material acadêmico",
      "Presença institucional no Google Maps com foco em autoridade e especialidade jurídica",
      "Fluxo de contato no WhatsApp para agendamento de reunião diagnóstica"
    ],
    "regulatoryNote": "Em estrita observância ao Provimento 205/2021 da OAB: divulgação técnica e informativa, sem captação mercantilista.",
    "faqs": [
      {
        "q": "O Google Ads funciona para vender adequação à LGPD para empresas?",
        "a": "Sim. Decisores e gestores de empresas pesquisam diretamente por consultoria jurídica em LGPD no Google, gerando leads corporativos de alto ticket."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Digital e LGPD e quero atrair clientes empresariais pelo Google."
  },
  "direito-bancario": {
    "slug": "direito-bancario",
    "nome": "Advogados de Direito Bancário e Defesa Empresarial",
    "badge": "Google Ads · Direito Bancário",
    "headline": "Google Ads e SEO Local para Advogados de Direito Bancário dentro das Normas da OAB",
    "subheadline": "Posicione seu escritório para demandas técnicas em revisão de contratos empresariais, defesa contra busca e apreensão, fraudes bancárias e renegociação de dívidas.",
    "campaignFocus": "Contratos bancários empresariais + Fraudes e bloqueios + Defesa judicial técnica",
    "typicalIntent": "Empresários e pessoas físicas buscando orientação jurídica especializada e urgente",
    "bottomFunnelKeywords": [
      "advogado direito bancário especialista",
      "escritório advocacia revisão contrato bancário",
      "advogado defesa busca e apreensão veículo",
      "advogado especialista golpe pix fraude bancária",
      "assessoria jurídica dívida bancária empresarial"
    ],
    "negativeKeywords": [
      "defensoria pública",
      "procon telefone",
      "gratuito",
      "banco central 145",
      "modelo petição",
      "oab grátis"
    ],
    "deliverables": [
      "Campanhas informativas separando contencioso empresarial, fraudes digitais e defesa patrimonial",
      "Negativação agressiva de telefones de bancos, Procon, Defensoria e modelos acadêmicos",
      "Google Meu Negócio estruturado com clareza institucional e aderência ao Provimento 205/2021",
      "Direcionamento para triagem inicial qualificada no WhatsApp do escritório"
    ],
    "regulatoryNote": "Comunicação estritamente informativa em conformidade com o Provimento 205/2021 do CFOAB, sem promessas de resultado ou mercantilização.",
    "faqs": [
      {
        "q": "Como evitar curiosos procurando apenas atendimento de SAC de bancos?",
        "a": "Negativamos nomes isolados de bancos acompanhados de 'telefone', '0800', 'sac' e 'atendimento', exibindo anúncios apenas para buscas com clara intenção jurídica."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Bancário e quero posicionar meu escritório no Google com segurança jurídica."
  },
  "fonoaudiologia": {
    "slug": "fonoaudiologia",
    "nome": "Fonoaudiólogos e Clínicas de Terapia da Fala e Audição",
    "badge": "Google Ads · Fonoaudiologia",
    "headline": "Google Ads e Maps para Fonoaudiólogos e Clínicas de Desenvolvimento Infantil e Auditivo",
    "subheadline": "Conecte seu consultório a famílias e pacientes particulares que buscam avaliação de fala infantil, motricidade orofacial, reabilitação vocal e adaptação auditiva.",
    "campaignFocus": "Fonoaudiologia infantil e neurodesenvolvimento + Voz e motricidade + Google Maps Local",
    "typicalIntent": "Pais e adultos buscando profissional habilitado para acompanhamento contínuo particular",
    "bottomFunnelKeywords": [
      "fonoaudióloga particular perto de mim",
      "fonoaudiólogo infantil avaliação fala",
      "clínica de fonoaudiologia particular",
      "fonoaudiologia motricidade orofacial especialista",
      "consulta fonoaudiólogo adulto e voz"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "faculdade",
      "salário fonoaudiólogo",
      "vaga emprego",
      "estágio"
    ],
    "deliverables": [
      "Campanhas segmentadas para fonoaudiologia infantil, adultos, disfagia e reabilitação vocal",
      "Negativação de termos acadêmicos, vagas de emprego e atendimentos gratuitos no SUS",
      "Perfil no Google Maps otimizado com fotos acolhedoras da clínica e serviços detalhados",
      "Atendimento consultivo no WhatsApp para agendamento da primeira avaliação"
    ],
    "regulatoryNote": "Publicidade conduzida em conformidade com o Código de Ética da Fonoaudiologia (CFFa).",
    "faqs": [
      {
        "q": "É possível separar anúncios para atendimento infantil e adulto?",
        "a": "Sim. Criamos campanhas e páginas específicas para pais que buscam avaliação infantil e para adultos com demandas vocais, de deglutição ou pós-operatórias."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho consultório de Fonoaudiologia e quero estruturar a captação de pacientes particulares no Google."
  },
  "periodontia": {
    "slug": "periodontia",
    "nome": "Periodontistas e Clínicas de Reabilitação Gengival",
    "badge": "Google Ads · Periodontia",
    "headline": "Google Ads e Google Meu Negócio para Periodontistas e Estética Gengival",
    "subheadline": "Capte pacientes particulares para tratamento de gengivite e periodontite avançada, enxerto gengival, plástica periodontal e manutenção de implantes.",
    "campaignFocus": "Tratamento periodontal especializado + Plástica e enxerto gengival + Google Maps Top 3",
    "typicalIntent": "Busca por dentista especialista para sangramento gengival, retração ou estética do sorriso",
    "bottomFunnelKeywords": [
      "periodontista especialista perto de mim",
      "tratamento de periodontite clínica odontológica",
      "enxerto gengival dentista especialista",
      "cirurgia plástica gengival particular",
      "tratamento retração gengival periodontista"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "faculdade odontologia",
      "pasta de dente",
      "remédio caseiro",
      "curso"
    ],
    "deliverables": [
      "Campanhas separadas para saúde periodontal clínica e estética gengival de alto valor",
      "Negativação de buscas por faculdades gratuitas, cremes dentais e soluções caseiras",
      "Posicionamento no Google Maps com foco em especialidade periodontal e avaliações locais",
      "Integração direta com o WhatsApp da clínica para triagem de avaliação clínica"
    ],
    "regulatoryNote": "Comunicação ética em conformidade com o Código de Ética Odontológica (CFO), sem mercantilização ou promessas de resultado.",
    "faqs": [
      {
        "q": "Como atrair pacientes para procedimentos como enxerto e plástica gengival?",
        "a": "Segmentamos grupos de anúncios exclusivos para estética e cirurgia periodontal, levando o paciente a uma página informativa com botão direto para avaliação no WhatsApp."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou periodontista e quero estruturar o Google Ads e Maps para atrair pacientes particulares."
  },
  "proctologia": {
    "slug": "proctologia",
    "nome": "Coloproctologistas e Clínicas de Saúde Digestiva",
    "badge": "Google Ads · Coloproctologia",
    "headline": "Google Ads e Maps para Coloproctologistas: Consultas e Exames Particulares com Discrição",
    "subheadline": "Posicione sua clínica no topo das buscas locais para atendimento especializado em doenças orificiais, colonoscopia, cirurgia minimamente invasiva e prevenção intestinal.",
    "campaignFocus": "Consultas particulares discretas + Exames proctológicos + Presença no Google Maps",
    "typicalIntent": "Urgência clínica ou busca confidencial por especialista particular com agendamento ágil",
    "bottomFunnelKeywords": [
      "proctologista particular perto de mim",
      "coloproctologista consulta particular",
      "tratamento hemorroida a laser médico",
      "clínica de coloproctologia particular",
      "exame colonoscopia proctologista"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "pomada caseira",
      "banho de assento",
      "curso",
      "estágio"
    ],
    "deliverables": [
      "Campanhas discretas e objetivas focadas em patologias e procedimentos de alta procura particular",
      "Negativação de termos de automedicação, remédios caseiros e rede pública",
      "Otimização do Perfil da Empresa no Google Maps reforçando confiança e sigilo no atendimento",
      "Agendamento ágil e humanizado diretamente pelo WhatsApp da clínica"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023 sobre ética e sobriedade na publicidade médica.",
    "faqs": [
      {
        "q": "Por que o Google Ads traz agendamentos tão rápidos em Coloproctologia?",
        "a": "Pacientes com desconforto agudo ou indicação de exame buscam um especialista confiável por discrição no Google e agendam rapidamente quando encontram informação clara e atendimento ágil no WhatsApp."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Coloproctologia e quero ampliar meus atendimentos particulares pelo Google."
  },
  "angiologia": {
    "slug": "angiologia",
    "nome": "Angiologistas e Cirurgiões Vasculares",
    "badge": "Google Ads · Angiologia e Vascular",
    "headline": "Google Ads e Google Meu Negócio para Angiologistas e Cirurgiões Vasculares",
    "subheadline": "Atraia pacientes particulares para tratamento de varizes, laser transdérmico, escleroterapia com espuma e exames de Eco-Doppler vascular dentro das normas do CFM.",
    "campaignFocus": "Tratamento de varizes e vasinhos a laser + Eco-Doppler vascular + Top 3 no Google Maps",
    "typicalIntent": "Busca particular por procedimentos vasculares modernos sem internação hospitalar",
    "bottomFunnelKeywords": [
      "angiologista particular perto de mim",
      "cirurgião vascular especialista em varizes",
      "tratamento de varizes a laser clínica",
      "exame ecodoppler vascular particular",
      "escleroterapia com espuma médico vascular"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "remédio caseiro",
      "pomada para varizes",
      "meia barata",
      "faculdade"
    ],
    "deliverables": [
      "Campanhas segmentadas por procedimento (laser transdérmico, endolaser, escleroterapia e Doppler)",
      "Negativação rigorosa de buscas por SUS, receitas caseiras e produtos de farmácia",
      "Otimização do Google Meu Negócio com destaque para consultório, estrutura e avaliações reais",
      "Funil de atendimento no WhatsApp focado no agendamento de avaliação vascular particular"
    ],
    "regulatoryNote": "Publicidade médica conduzida em total conformidade com a Resolução CFM nº 2.336/2023: caráter informativo, sóbrio e sem promessas de resultado.",
    "faqs": [
      {
        "q": "Como filtrar pacientes que buscam apenas atendimento pelo SUS ou receitas caseiras?",
        "a": "Aplicamos listas de palavras negativas para termos públicos e caseiros e estruturamos anúncios claros sobre consulta e avaliação vascular particular."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou angiologista / cirurgião vascular e quero estruturar o Google Ads e Maps para atrair pacientes particulares."
  },
  "piscinas-e-lazer": {
    "slug": "piscinas-e-lazer",
    "nome": "Construtoras de Piscinas, Spas e Áreas de Lazer",
    "badge": "Google Ads · Piscinas e Lazer",
    "headline": "Google Ads e Google Meu Negócio para Construtoras de Piscinas e Áreas de Lazer",
    "subheadline": "Capte proprietários de casas, condomínios e arquitetos prontos para contratar construção de piscinas de alvenaria, vinil, fibra de alto padrão, aquecimento e decks.",
    "campaignFocus": "Construção e reforma de piscinas + Aquecimento solar/trocador + Projetos sob medida",
    "typicalIntent": "Alta intenção de orçamento para obra residencial, sítios e condomínios",
    "bottomFunnelKeywords": [
      "construção de piscinas perto de mim",
      "empresa de piscina de alvenaria orçamento",
      "instalação de piscina de fibra alto padrão",
      "reforma e revestimento de piscina empresa",
      "aquecimento de piscina instalação orçamento"
    ],
    "negativeKeywords": [
      "piscina inflável",
      "piscina plástico",
      "mercado livre",
      "shopee",
      "cloro barato",
      "como limpar piscina"
    ],
    "deliverables": [
      "Segmentação geográfica direcionada a condomínios fechados, bairros residenciais e regiões de chácaras",
      "Negativação agressiva de piscinas infláveis, brinquedos e varejo popular online",
      "Google Maps otimizado com fotos de obras entregues e provas sociais locais",
      "Landing page focada em orçamento rápido via WhatsApp com medidas e tipo de projeto"
    ],
    "faqs": [
      {
        "q": "Como evitar contatos buscando piscina de plástico ou produtos baratos de limpeza?",
        "a": "Negativamos termos de varejo e manutenção caseira e usamos palavras-chave voltadas exclusivamente para construção, reforma estrutural e instalação completa."
      }
    ],
    "waMessage": "Olá, Leonardo! Trabalho com construção de piscinas e áreas de lazer e quero gerar mais orçamentos qualificados no Google."
  },
  "engenharia-civil": {
    "slug": "engenharia-civil",
    "nome": "Escritórios de Engenharia Civil, Laudos e Projetos",
    "badge": "Google Ads · Engenharia Civil",
    "headline": "Google Ads e Google Maps para Escritórios de Engenharia Civil, Laudos Técnicos e Obras",
    "subheadline": "Gere orçamentos qualificados para projetos estruturais, laudos de reforma (ART), regularização de imóveis, perícias técnicas e gerenciamento de obras comerciais e residenciais.",
    "campaignFocus": "Projetos estruturais + Laudos e ART de reforma + Obras de alto padrão",
    "typicalIntent": "Proprietários, síndicos e empresas buscando engenheiro habilitado para resolver demandas técnicas",
    "bottomFunnelKeywords": [
      "escritório de engenharia civil perto de mim",
      "engenheiro civil laudo técnico art reforma",
      "projeto estrutural residencial orçamento",
      "empresa regularização de imóveis engenharia",
      "perícia de engenharia civil laudo"
    ],
    "negativeKeywords": [
      "vaga engenheiro",
      "salário engenharia",
      "curso autocad",
      "faculdade",
      "estágio",
      "tcc"
    ],
    "deliverables": [
      "Estruturação de campanhas por linha de serviço (projetos, laudos/ART, regularização e obras)",
      "Negativação completa de buscas por vagas, estágios, softwares e trabalhos acadêmicos",
      "Otimização do Google Meu Negócio com serviços detalhados e portfólio de obras executadas",
      "Triagem comercial no WhatsApp para filtrar solicitações com real potencial de contrato"
    ],
    "faqs": [
      {
        "q": "Como evitar cliques de estudantes e pessoas procurando emprego em engenharia?",
        "a": "Bloqueamos desde o primeiro dia dezenas de termos ligados a faculdade, estágio, CREA, vagas e tutoriais, mantendo a verba 100% focada em contratantes."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho escritório de Engenharia Civil e quero gerar mais orçamentos de projetos e laudos no Google."
  },
  "direito-sucessorio": {
    "slug": "direito-sucessorio",
    "nome": "Advogados de Inventário e Planejamento Sucessório",
    "badge": "Google Ads · Direito Sucessório",
    "headline": "Google Ads e Maps para Advogados de Inventário, Partilha e Planejamento Sucessório",
    "subheadline": "Atraia famílias e empresários que buscam segurança patrimonial em inventários extrajudiciais, partilha de bens, testamentos e holding familiar com total aderência à OAB.",
    "campaignFocus": "Inventário extrajudicial e judicial + Holding familiar + Planejamento patrimonial",
    "typicalIntent": "Demanda patrimonial de alto valor com busca por especialista de confiança",
    "bottomFunnelKeywords": [
      "advogado especialista em inventário perto de mim",
      "advogado inventário extrajudicial cartório",
      "planejamento sucessório e holding familiar advogado",
      "escritório advocacia partilha de bens",
      "advogado testamento e sucessões"
    ],
    "negativeKeywords": [
      "defensoria pública",
      "gratuito",
      "modelo inventário",
      "tabela oab pdf",
      "estágio direito"
    ],
    "deliverables": [
      "Campanhas focadas em inventário extrajudicial, sucessão empresarial e proteção patrimonial",
      "Bloqueio rigoroso de buscas por modelos gratuitos, trabalhos acadêmicos e Defensoria Pública",
      "Fortalecimento da ficha do escritório no Google Maps com foco em autoridade regional",
      "Funil institucional direto para agendamento de consulta jurídica pelo WhatsApp"
    ],
    "regulatoryNote": "Redação 100% aderente ao Provimento 205/2021 da OAB, com foco estritamente informativo e sem promessa de resultados.",
    "faqs": [
      {
        "q": "Como atrair casos de maior patrimônio em Direito Sucessório?",
        "a": "Direcionamos os anúncios para pesquisas de alta intenção como 'holding familiar', 'planejamento sucessório' e 'inventário extrajudicial', combinando segmentação geográfica em bairros nobres."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Inventário e Planejamento Sucessório e quero estruturar a captação no Google."
  },
  "direito-medico": {
    "slug": "direito-medico",
    "nome": "Advogados Especialistas em Direito Médico e da Saúde",
    "badge": "Google Ads · Direito Médico",
    "headline": "Google Ads e SEO Local para Advogados de Direito Médico e da Saúde dentro da OAB",
    "subheadline": "Posicione seu escritório para demandas técnicas em defesa médica, sindicâncias no CRM, planos de saúde, medicamentos de alto custo e assessoria jurídica para clínicas.",
    "campaignFocus": "Rede de Pesquisa por teses de alto valor + Presença institucional no Google Maps",
    "typicalIntent": "Urgência jurídica em saúde ou busca por defesa técnica especializada para profissionais médicos",
    "bottomFunnelKeywords": [
      "advogado direito médico e da saúde",
      "advogado especialista plano de saúde negado",
      "defesa médica sindicância crm advogado",
      "assessoria jurídica para clínicas médicas",
      "advogado liminar medicamento alto custo"
    ],
    "negativeKeywords": [
      "defensoria pública",
      "gratuito",
      "oab grátis",
      "modelo petição",
      "curso direito médico",
      "estágio"
    ],
    "deliverables": [
      "Campanhas segmentadas separando assessoria/defesa de médicos e demandas de saúde suplementar",
      "Negativação de termos acadêmicos, modelos de petição e buscas por Defensoria Pública",
      "Google Meu Negócio posicionado com sobriedade e clareza técnica para buscas locais",
      "Página informativa rápida integrada ao WhatsApp do escritório para triagem inicial"
    ],
    "regulatoryNote": "Em estrita conformidade com o Provimento 205/2021 do CFOAB: comunicação informativa, sóbria e sem mercantilização.",
    "faqs": [
      {
        "q": "Posso segmentar anúncios apenas para médicos e clínicas em vez de pacientes?",
        "a": "Sim. Estruturamos grupos de anúncios e palavras-chave exclusivos para assessoria jurídica hospitalar, compliance CFM e defesa ética em conselhos regionais."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito Médico e da Saúde e quero estruturar o Google Ads e Maps dentro das regras da OAB."
  },
  "endodontia": {
    "slug": "endodontia",
    "nome": "Endodontistas e Clínicas de Tratamento de Canal",
    "badge": "Google Ads · Endodontia",
    "headline": "Google Ads e Maps para Endodontistas: Urgências e Tratamento de Canal em Sessão Única",
    "subheadline": "Apareça exatamente no momento da busca por tratamento de canal especializado, retratamento endodôntico e urgência dentária na sua região.",
    "campaignFocus": "Intenção imediata de tratamento de canal + Microscopia endodôntica + Google Maps Top 3",
    "typicalIntent": "Urgência odontológica ou encaminhamento buscando especialista com tecnologia e agilidade",
    "bottomFunnelKeywords": [
      "endodontista perto de mim",
      "tratamento de canal particular clínica",
      "especialista em canal dentário urgente",
      "retratamento de canal endodontista",
      "tratamento de canal com microscópio"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "faculdade odontologia",
      "curso endodontia",
      "quanto ganha",
      "remédio dor de dente"
    ],
    "deliverables": [
      "Campanhas de alta intenção focadas em tratamento de canal, retratamento e urgência",
      "Negativação de buscas por faculdades gratuitas, SUS e receitas caseiras para dor de dente",
      "Otimização do Google Meu Negócio com horários claros, telefone e WhatsApp de resposta rápida",
      "Estrutura de atendimento no WhatsApp para converter buscas urgentes em agenda confirmada"
    ],
    "regulatoryNote": "Anúncios elaborados em conformidade com o Código de Ética Odontológica (CFO), sem divulgação abusiva de preços ou promessas irreais.",
    "faqs": [
      {
        "q": "O Google Ads traz retorno rápido para endodontistas?",
        "a": "Sim. Quem pesquisa por tratamento de canal ou dor aguda toma decisão em minutos; estar no topo da Rede de Pesquisa e do Google Maps gera agendamentos no mesmo dia."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou endodontista e quero captar mais pacientes particulares de tratamento de canal no Google."
  },
  "reumatologia": {
    "slug": "reumatologia",
    "nome": "Reumatologistas e Clínicas de Doenças Autoimunes",
    "badge": "Google Ads · Reumatologia",
    "headline": "Google Ads e Google Meu Negócio para Reumatologistas e Tratamento de Dor Crônica",
    "subheadline": "Conecte seu consultório a pacientes particulares que pesquisam diariamente por diagnóstico e acompanhamento especializado em artrite, fibromialgia, lúpus e dores articulares.",
    "campaignFocus": "Rede de Pesquisa por patologias reumatológicas + Presença de autoridade no Maps",
    "typicalIntent": "Alta consideração e busca por especialista médico com acompanhamento contínuo",
    "bottomFunnelKeywords": [
      "reumatologista particular perto de mim",
      "médico reumatologista especialista fibromialgia",
      "tratamento artrite reumatoide médico especialista",
      "consulta reumatologista particular",
      "clínica de reumatologia particular"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "pomada caseira",
      "exercício youtube",
      "curso",
      "salário"
    ],
    "deliverables": [
      "Segmentação por condições reumatológicas de alta procura particular",
      "Negativação de termos de automedicação, receitas caseiras e rede pública",
      "Perfil no Google Maps estruturado com foco em reputação clínica e avaliações reais",
      "Landing page informativa conectada ao WhatsApp para marcação de avaliação"
    ],
    "regulatoryNote": "Total conformidade com a Resolução CFM nº 2.336/2023, priorizando informação médica responsável.",
    "faqs": [
      {
        "q": "Por que o Google funciona tão bem para Reumatologia particular?",
        "a": "Pacientes com dores crônicas ou suspeita de doenças autoimunes pesquisam ativamente no Google por um especialista próximo e confiável, gerando consultas de alto valor e longo acompanhamento."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou reumatologista e quero estruturar a captação de pacientes particulares no Google."
  },
  "gastroenterologia": {
    "slug": "gastroenterologia",
    "nome": "Gastroenterologistas e Clínicas de Endoscopia",
    "badge": "Google Ads · Gastroenterologia",
    "headline": "Google Ads e Maps para Gastroenterologistas e Clínicas de Endoscopia Particular",
    "subheadline": "Posicione sua clínica no topo das buscas locais para consultas gastroenterológicas, endoscopia digestiva, colonoscopia e diagnóstico de doenças digestivas.",
    "campaignFocus": "Consultas particulares + Exames endoscópicos + Top 3 no Google Maps",
    "typicalIntent": "Demanda diagnóstica imediata por especialista digestivo e exames de alta precisão",
    "bottomFunnelKeywords": [
      "gastroenterologista particular perto de mim",
      "clínica de endoscopia particular agendamento",
      "colonoscopia particular clínica especializada",
      "médico gastroenterologista refluxo e gastrite",
      "consulta gastroenterologista particular"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "remédio caseiro",
      "chá para estômago",
      "curso",
      "estágio"
    ],
    "deliverables": [
      "Campanhas separadas para consultas especializadas e exames diagnósticos (endoscopia e colonoscopia)",
      "Negativação de termos caseiros, sintomas genéricos e buscas por atendimento público gratuito",
      "Destaque no Google Maps com fotos da estrutura de exames e informações de preparo",
      "Integração direta com o WhatsApp da recepção para agendamento rápido"
    ],
    "regulatoryNote": "Publicidade médica conduzida conforme as diretrizes da Resolução CFM nº 2.336/2023.",
    "faqs": [
      {
        "q": "É possível divulgar exames como endoscopia e colonoscopia dentro das regras do CFM?",
        "a": "Sim. O anúncio apresenta a estrutura, a especialidade e os exames oferecidos pela clínica de forma informativa, com CRM/RQE e sem apelo comercial sensacionalista."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Gastroenterologia e quero ampliar consultas e exames particulares pelo Google."
  },
  "psiquiatria": {
    "slug": "psiquiatria",
    "nome": "Psiquiatras e Clínicas de Saúde Mental",
    "badge": "Google Ads · Psiquiatria",
    "headline": "Google Ads e Google Meu Negócio para Psiquiatras: Consultas Particulares com Ética",
    "subheadline": "Atraia pacientes particulares em busca de acompanhamento psiquiátrico qualificado para ansiedade, depressão, TDAH e saúde mental com total conformidade ao CFM.",
    "campaignFocus": "Rede de Pesquisa por demanda clínica específica + Google Maps Local + Agendamento Discreto no WhatsApp",
    "typicalIntent": "Busca ativa e confidencial por médico psiquiatra particular de confiança na região",
    "bottomFunnelKeywords": [
      "psiquiatra particular perto de mim",
      "consulta psiquiatra particular avaliação",
      "médico psiquiatra especialista tdah adultos",
      "clínica de psiquiatria particular agendamento",
      "psiquiatra tratamento ansiedade e insônia"
    ],
    "negativeKeywords": [
      "sus",
      "caps",
      "gratuito",
      "receita pronta",
      "atestado",
      "faculdade",
      "estágio"
    ],
    "deliverables": [
      "Campanhas segmentadas por demanda clínica (ansiedade, depressão, TDAH, transtornos do sono)",
      "Negativação rigorosa de buscas por SUS, CAPS, receitas sem consulta e atendimento gratuito",
      "Otimização do Perfil da Empresa no Google Maps com foco em acolhimento e clareza de atendimento",
      "Fluxo discreto e humanizado para agendamento de consulta particular no WhatsApp"
    ],
    "regulatoryNote": "Em estrita observância à Resolução CFM nº 2.336/2023 sobre publicidade médica: linguagem sóbria, informativa e sem promessas de cura.",
    "faqs": [
      {
        "q": "Como filtrar pacientes que buscam atendimento pelo SUS ou apenas renovação irregular de receita?",
        "a": "Aplicamos listas de palavras negativas bloqueando termos como 'SUS', 'CAPS', 'gratuito' e 'receita sem consulta', além de qualificar o atendimento particular logo na página de destino."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou médico psiquiatra e quero estruturar o Google Ads e Maps para atrair pacientes particulares."
  },
  "automacao-residencial": {
    "slug": "automacao-residencial",
    "nome": "Empresas de Automação Residencial, Áudio e Vídeo",
    "badge": "Google Ads · Automação Residencial",
    "headline": "Google Ads e Maps para Empresas de Automação Residencial, Home Theater e Casa Inteligente",
    "subheadline": "Gere orçamentos de alto padrão com proprietários, construtoras e arquitetos buscando iluminação automatizada, som ambiente, cortinas motorizadas e rede Wi-Fi corporativa.",
    "campaignFocus": "Projetos residenciais de alto padrão + Home Cinema + Integração com arquitetura",
    "typicalIntent": "Busca especializada durante obra ou reforma de imóveis de médio e alto padrão",
    "bottomFunnelKeywords": [
      "empresa de automação residencial perto de mim",
      "projeto de automação residencial alto padrão",
      "instalação home theater e som ambiente empresa",
      "automação de iluminação e cortinas orçamento",
      "integrador de automação residencial"
    ],
    "negativeKeywords": [
      "alexa barata",
      "interruptor wifi shopee",
      "como fazer automação caseira",
      "curso automação",
      "arduino"
    ],
    "deliverables": [
      "Campanhas segmentadas para condomínios de alto padrão e bairros nobres da região",
      "Negativação rigorosa de gadgets baratos de varejo, tutoriais DIY e projetos acadêmicos",
      "Presença de autoridade no Google Maps com portfólio visual de projetos executados",
      "Direcionamento para WhatsApp comercial focado em agendamento de reunião de projeto"
    ],
    "faqs": [
      {
        "q": "Como filtrar curiosos buscando apenas lâmpadas Wi-Fi baratas?",
        "a": "Negativamos termos de varejo (Shopee, Mercado Livre, Alexa barata) e concentramos a verba em buscas por 'projeto de automação', 'integrador' e 'empresa especializada'."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho empresa de automação residencial e quero gerar projetos de alto padrão pelo Google."
  },
  "moveis-planejados": {
    "slug": "moveis-planejados",
    "nome": "Lojas de Móveis Planejados e Marcenaria Sob Medida",
    "badge": "Google Ads · Móveis Planejados",
    "headline": "Google Ads e Google Maps para Lojas de Móveis Planejados e Marcenaria de Alto Padrão",
    "subheadline": "Atraia proprietários de apartamentos, casas e arquitetos prontos para fechar projetos completos de cozinha, dormitórios e ambientes corporativos.",
    "campaignFocus": "Projetos completos residenciais + Cozinhas e closets sob medida + Parcerias com arquitetos",
    "typicalIntent": "Alta intenção de orçamento para imóveis recém-entregues ou em reforma",
    "bottomFunnelKeywords": [
      "móveis planejados perto de mim",
      "loja de móveis planejados alto padrão",
      "marcenaria sob medida orçamento projeto",
      "cozinha planejada sob medida empresa",
      "móveis planejados apartamento completo"
    ],
    "negativeKeywords": [
      "móveis usados",
      "casas bahia",
      "magalu",
      "mdf barato",
      "curso marcenaria",
      "vaga marceneiro"
    ],
    "deliverables": [
      "Segmentação geográfica nos bairros e lançamentos imobiliários de maior ticket médio",
      "Negativação de grandes varejistas, móveis modulados baratos e buscas por emprego",
      "Google Maps enriquecido com fotos reais de ambientes entregues e avaliações de clientes",
      "Funil direto para o WhatsApp comercial solicitando planta baixa para orçamento"
    ],
    "faqs": [
      {
        "q": "Como atrair clientes de apartamento completo em vez de pequenos reparos?",
        "a": "Focamos os anúncios e palavras-chave em projetos completos, alto padrão e sob medida, negativando termos como 'conserto', 'pequeno reparo' e 'barato'."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho loja de móveis planejados e quero atrair clientes qualificados pelo Google."
  },
  "direito-consumidor": {
    "slug": "direito-consumidor",
    "nome": "Advogados de Direito do Consumidor",
    "badge": "Google Ads · Direito do Consumidor",
    "headline": "Google Ads e Maps para Advogados Especialistas em Direito do Consumidor",
    "subheadline": "Capte demandas qualificadas envolvendo planos de saúde, direito aéreo, contratos bancários abusivos e defesa técnica do consumidor dentro das regras da OAB.",
    "campaignFocus": "Planos de saúde (negativas de cobertura) + Demandas bancárias + Direito do consumidor",
    "typicalIntent": "Busca ativa por orientação jurídica diante de negativas, cobranças ou prejuízos relevantes",
    "bottomFunnelKeywords": [
      "advogado direito do consumidor perto de mim",
      "advogado especialista plano de saúde negativa",
      "escritório advocacia direito do consumidor",
      "advogado contra abusos bancários consulta",
      "orientação jurídica direito do consumidor"
    ],
    "negativeKeywords": [
      "procon telefone",
      "reclame aqui",
      "consumidor gov login",
      "advogado gratuito",
      "defensoria"
    ],
    "deliverables": [
      "Campanhas focadas nos nichos de maior complexidade e viabilidade jurídica",
      "Bloqueio de buscas pelo Procon, Reclame Aqui e plataformas gratuitas",
      "Posicionamento institucional no Google Maps com foco em credibilidade e avaliações éticas",
      "Landing page informativa conectada ao WhatsApp do escritório para triagem inicial"
    ],
    "regulatoryNote": "Conforme o Provimento 205/2021 do CFOAB: caráter estritamente informativo e sem indução ao litígio.",
    "faqs": [
      {
        "q": "Como evitar pessoas que só querem o telefone do Procon?",
        "a": "Aplicamos uma lista robusta de palavras-chave negativas bloqueando termos ligados a Procon, Reclame Aqui e órgãos públicos, filtrando apenas quem busca advogado particular."
      }
    ],
    "waMessage": "Olá, Leonardo! Atuo em Direito do Consumidor e quero estruturar o Google Ads e Maps para meu escritório."
  },
  "direito-criminal": {
    "slug": "direito-criminal",
    "nome": "Advogados Criminalistas e Defesa Penal",
    "badge": "Google Ads · Direito Criminal & Penal",
    "headline": "Google Ads e Google Maps para Advocacia Criminal e Defesa Penal Estratégica",
    "subheadline": "Posicione seu escritório para ser encontrado imediatamente em demandas urgentes de flagrante, audiência de custódia, inquérito policial e defesa penal.",
    "campaignFocus": "Atendimento penal de urgência + Inquéritos e processos criminais + Habeas Corpus",
    "typicalIntent": "Altíssima urgência de familiares e investigados buscando advogado criminalista confiável",
    "bottomFunnelKeywords": [
      "advogado criminalista perto de mim",
      "advogado criminal urgente atendimento",
      "escritório de advocacia criminal especialista",
      "advogado defesa penal audiência de custódia",
      "advogado para inquérito policial particular"
    ],
    "negativeKeywords": [
      "defensoria pública",
      "advogado gratuito",
      "boletim de ocorrência online",
      "telefone polícia"
    ],
    "deliverables": [
      "Campanhas de Rede de Pesquisa com programação flexível para demandas urgentes",
      "Negativação rigorosa de órgãos públicos, delegacias e serviços gratuitos",
      "Otimização ética do Google Maps transmitindo seriedade, discrição e pronta resposta",
      "Botão direto para WhatsApp e telefone com rastreamento de contatos qualificados"
    ],
    "regulatoryNote": "Em estrita conformidade com o Provimento 205/2021 do CFOAB: comunicação sóbria, informativa e sem promessa de resultado judicial.",
    "faqs": [
      {
        "q": "É permitido anunciar advocacia criminal no Google Ads pela OAB?",
        "a": "Sim. O Provimento 205/2021 autoriza o marketing jurídico informativo no Google Ads, desde que sem captação mercantilizada, promessas de absolvição ou sensacionalismo."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou advogado criminalista e quero estruturar a presença do meu escritório no Google."
  },
  "otorrinolaringologia": {
    "slug": "otorrinolaringologia",
    "nome": "Otorrinolaringologistas e Clínicas de Otorrino",
    "badge": "Google Ads · Otorrinolaringologia",
    "headline": "Google Ads e Maps para Otorrinolaringologistas: Consultas, Exames e Cirurgias",
    "subheadline": "Atraia pacientes particulares para consultas de otorrino, tratamento de sinusite, apneia do sono, audiometria, nasofibroscopia e cirurgias nasais.",
    "campaignFocus": "Consultas particulares + Exames otorrinolaringológicos + Cirurgias (septoplastia, amígdalas)",
    "typicalIntent": "Urgência por alívio respiratório/auditivo e agendamento rápido com especialista",
    "bottomFunnelKeywords": [
      "otorrinolaringologista particular perto de mim",
      "clínica de otorrino consulta particular",
      "exame nasofibroscopia particular agendamento",
      "otorrino especialista sinusite e desvio de septo",
      "consulta otorrino particular hoje"
    ],
    "negativeKeywords": [
      "sus",
      "pronto socorro gratuito",
      "remédio caseiro ouvido",
      "lavagem nasal caseira"
    ],
    "deliverables": [
      "Campanhas separadas para consultas rápidas, exames diagnósticos e cirurgias eletivas",
      "Destaque no Top 3 do Google Maps para pacientes buscando atendimento ágil na região",
      "Negativação de termos caseiros e pronto-socorro público",
      "Atendimento conectado ao WhatsApp da recepção para agendamento no mesmo dia"
    ],
    "regulatoryNote": "Alinhado integralmente à Resolução CFM nº 2.336/2023 sobre publicidade médica ética.",
    "faqs": [
      {
        "q": "Como o Google Maps impacta clínicas de otorrinolaringologia?",
        "a": "Muitos pacientes com dor de ouvido, sinusite ou rouquidão procuram o otorrino mais bem avaliado e próximo no Google Maps para agendar ainda na mesma semana."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou otorrinolaringologista e quero aumentar os agendamentos particulares da minha clínica no Google."
  },
  "neurologia": {
    "slug": "neurologia",
    "nome": "Neurologistas e Clínicas de Neurologia",
    "badge": "Google Ads · Neurologia & Cefaleia",
    "headline": "Google Ads e Google Maps para Neurologistas: Consultas e Exames Neurológicos",
    "subheadline": "Conecte seu consultório a pacientes particulares buscando especialistas em enxaqueca, distúrbios do sono, memória, neuropediatria e eletroencefalograma.",
    "campaignFocus": "Consultas neurológicas particulares + Subespecialidades + Exames diagnósticos",
    "typicalIntent": "Busca de alta consideração por diagnóstico especializado e agilidade na consulta",
    "bottomFunnelKeywords": [
      "neurologista particular perto de mim",
      "médico neurologista especialista enxaqueca",
      "clínica de neurologia consulta particular",
      "eletroencefalograma particular agendamento",
      "neurologista especialista sono e memória"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "upa",
      "sintomas dor de cabeça remédio",
      "posto de saúde"
    ],
    "deliverables": [
      "Segmentação por queixa clínica e subespecialidade neurológica",
      "Presença de destaque no Google Maps com clareza sobre exames, localização e horários",
      "Filtro contínuo contra pesquisas informativas de automedicação e rede pública",
      "Integração direta com o WhatsApp da clínica para agilizar o agendamento particular"
    ],
    "regulatoryNote": "Conforme a Resolução CFM nº 2.336/2023: publicidade médica ética, informativa e com identificação de CRM e RQE.",
    "faqs": [
      {
        "q": "Vale a pena segmentar campanhas para condições específicas como enxaqueca ou distúrbios do sono?",
        "a": "Sim. Pacientes frequentemente pesquisam diretamente pelo sintoma somado ao termo 'especialista' ou 'neurologista', gerando alta intenção de agendamento."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou neurologista e quero estruturar o Google Ads e o Google Maps para minha clínica."
  },
  "endocrinologia": {
    "slug": "endocrinologia",
    "nome": "Endocrinologistas e Clínicas de Metabologia",
    "badge": "Google Ads · Endocrinologia & Metabologia",
    "headline": "Google Ads e Maps para Endocrinologistas: Emagrecimento Médico, Tireoide e Diabetes",
    "subheadline": "Posicione seu consultório no topo das buscas locais para pacientes particulares que buscam acompanhamento endocrinológico sério e baseado em evidências.",
    "campaignFocus": "Consultas particulares de endocrinologia + Tireoide + Emagrecimento médico e metabolismo",
    "typicalIntent": "Busca por especialista confiável para tratamento contínuo e acompanhamento de exames",
    "bottomFunnelKeywords": [
      "endocrinologista particular perto de mim",
      "médico endocrinologista especialista tireoide",
      "endocrinologista para emagrecimento particular",
      "consulta endocrinologista diabetes tratamento",
      "clínica de endocrinologia agendamento"
    ],
    "negativeKeywords": [
      "sus",
      "dieta grátis",
      "remédio sem receita",
      "chá emagrecedor",
      "gratuito"
    ],
    "deliverables": [
      "Campanhas separadas por patologia e objetivo clínico (tireoide, diabetes, metabologia)",
      "Negativação rigorosa de buscas por receitas caseiras, medicamentos sem prescrição e SUS",
      "Fortalecimento do Google Maps com foco em credibilidade acadêmica e avaliações reais",
      "Landing page objetiva com botão de WhatsApp para triagem e agendamento particular"
    ],
    "regulatoryNote": "Em estrita conformidade com a Resolução CFM nº 2.336/2023: sem promessas de perda de peso garantida ou sensacionalismo.",
    "faqs": [
      {
        "q": "Como anunciar emagrecimento médico no Google Ads sem sofrer reprovações?",
        "a": "Utilizamos linguagem estritamente clínica focada em consulta com endocrinologista e avaliação metabólica, respeitando tanto o CFM quanto as políticas de saúde do Google."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou endocrinologista e quero atrair mais pacientes particulares pelo Google."
  },
  "ginecologia": {
    "slug": "ginecologia",
    "nome": "Ginecologistas e Clínicas de Saúde da Mulher",
    "badge": "Google Ads · Ginecologia & Obstetrícia",
    "headline": "Google Ads e Google Maps para Ginecologistas e Clínicas de Saúde da Mulher",
    "subheadline": "Atraia pacientes particulares para consultas ginecológicas, pré-natal de alto padrão, inserção de DIU, exames preventivos e ginecologia regenerativa.",
    "campaignFocus": "Consultas particulares + Pré-natal + Procedimentos ginecológicos em consultório",
    "typicalIntent": "Busca por acolhimento, confiança médica e facilidade de agendamento na cidade",
    "bottomFunnelKeywords": [
      "ginecologista particular perto de mim",
      "clínica de ginecologia consulta particular",
      "ginecologista especialista inserção diu",
      "obstetra particular pré-natal avaliação",
      "agendar consulta ginecologista particular"
    ],
    "negativeKeywords": [
      "sus",
      "posto de saúde",
      "gratuito",
      "remédio caseiro",
      "sintomas gravidez grátis"
    ],
    "deliverables": [
      "Campanhas segmentadas por demanda (consultas, obstetrícia, procedimentos em consultório)",
      "Otimização do Google Maps destacando acolhimento, privacidade e avaliações autênticas",
      "Negativação de termos de atendimento público e dúvidas genéricas de topo de funil",
      "Fluxo de WhatsApp acolhedor para conversão rápida de mensagens em consultas agendadas"
    ],
    "regulatoryNote": "Em estrita conformidade com a Resolução CFM nº 2.336/2023: comunicação médica sóbria, ética e com exibição de CRM/RQE.",
    "faqs": [
      {
        "q": "É possível direcionar os anúncios apenas para consultas e procedimentos particulares?",
        "a": "Sim. Negativamos termos ligados a planos de saúde específicos e atendimento público, destacando nos textos o foco em atendimento particular individualizado."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou ginecologista e quero estruturar o Google Ads e o Google Maps para meu consultório."
  },
  "seguranca-eletronica": {
    "slug": "seguranca-eletronica",
    "nome": "Empresas de Segurança Eletrônica e CFTV",
    "badge": "Google Ads · Segurança Eletrônica & CFTV",
    "headline": "Google Ads e Google Maps para Empresas de Segurança Eletrônica, Câmeras e Alarmes",
    "subheadline": "Gere orçamentos qualificados de condomínios, empresas e residências para instalação de CFTV, cercas elétricas, controle de acesso e monitoramento 24h.",
    "campaignFocus": "Projetos de CFTV empresarial e condominial + Controle de acesso + Monitoramento recorrente",
    "typicalIntent": "Alta urgência por proteção patrimonial e contratação de empresa confiável na cidade",
    "bottomFunnelKeywords": [
      "empresa de segurança eletrônica perto de mim",
      "instalação de câmeras cftv orçamento",
      "controle de acesso para condomínios empresa",
      "alarme monitorado para empresas orçamento",
      "manutenção de câmeras de segurança comercial"
    ],
    "negativeKeywords": [
      "como instalar câmera sozinho",
      "câmera wifi barata shopee",
      "curso cftv",
      "vaga técnico"
    ],
    "deliverables": [
      "Campanhas de Rede de Pesquisa separadas para projetos comerciais, condomínios e residências",
      "Negativação de termos de varejo online (Shopee, Mercado Livre) e tutoriais DIY",
      "Destaque no Top 3 do Google Maps com portfólio de instalações e avaliações verificadas",
      "Direcionamento direto para o WhatsApp comercial com foco em agendamento de visita técnica"
    ],
    "faqs": [
      {
        "q": "Como atrair síndicos e empresas em vez de pessoas querendo apenas uma câmera barata?",
        "a": "Focamos as palavras-chave em projetos corporativos, controle de acesso, CFTV para condomínios e negativamos termos de varejo e instalação caseira."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho empresa de segurança eletrônica e quero gerar mais orçamentos qualificados pelo Google."
  },
  "nutricao-esportiva": {
    "slug": "nutricao-esportiva",
    "nome": "Nutricionistas Esportivos e Clínicos",
    "badge": "Google Ads · Nutrição Esportiva & Clínica",
    "headline": "Google Ads e Maps para Nutricionistas: Consultas Particulares e Acompanhamento",
    "subheadline": "Atraia pacientes particulares dispostos a investir em acompanhamento nutricional para emagrecimento sustentável, hipertrofia, longevidade e performance esportiva.",
    "campaignFocus": "Consultas particulares presenciais e online + Programas de acompanhamento nutricional",
    "typicalIntent": "Busca por atendimento individualizado com foco em saúde, exames e resultados reais",
    "bottomFunnelKeywords": [
      "nutricionista esportivo perto de mim",
      "consulta nutricionista particular avaliação",
      "nutricionista para emagrecimento saudável",
      "nutricionista clínico particular agendamento",
      "acompanhamento nutricional personalizado"
    ],
    "negativeKeywords": [
      "cardápio grátis pdf",
      "dieta gratuita",
      "sus",
      "app dieta grátis",
      "tabela calorias"
    ],
    "deliverables": [
      "Campanhas segmentadas por objetivo (emagrecimento, performance esportiva, saúde da mulher)",
      "Negativação de buscas por dietas prontas, PDFs gratuitos e aplicativos",
      "Google Maps otimizado para captar pacientes que buscam consultório próximo",
      "Landing page objetiva com botão direto para o WhatsApp da agenda particular"
    ],
    "regulatoryNote": "Em conformidade com o Código de Ética do Nutricionista (CFN): comunicação educativa, responsável e sem promessas milagrosas.",
    "faqs": [
      {
        "q": "Posso captar tanto pacientes presenciais quanto para atendimento online?",
        "a": "Sim. Criamos uma frente local para fortalecer seu consultório presencial no Google Maps e campanhas dedicadas para consultas online qualificadas."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou nutricionista e quero estruturar o Google Ads e o Google Maps para lotar minha agenda particular."
  },
  "direito-empresarial": {
    "slug": "direito-empresarial",
    "nome": "Advogados Empresariais e Societários",
    "badge": "Google Ads · Direito Empresarial",
    "headline": "Google Ads e Google Maps para Escritórios de Direito Empresarial e Societário",
    "subheadline": "Posicione sua banca jurídica para empresários e sócios que buscam assessoria contratual, reestruturação societária, holding patrimonial e prevenção de litígios.",
    "campaignFocus": "Assessoria jurídica empresarial recorrente + Contratos comerciais + Planejamento societário",
    "typicalIntent": "Demanda B2B qualificada de sócios e diretores buscando segurança jurídica",
    "bottomFunnelKeywords": [
      "advogado empresarial perto de mim",
      "escritório de advocacia empresarial especialista",
      "assessoria jurídica para empresas contratos",
      "advogado societário constituição holding",
      "consultoria jurídica empresarial preventiva"
    ],
    "negativeKeywords": [
      "modelo contrato grátis",
      "defensoria pública",
      "advogado gratuito",
      "processo trabalhista empregado"
    ],
    "deliverables": [
      "Campanhas B2B focadas em termos corporativos, societários e contratuais",
      "Negativação pesada de buscas por modelos gratuitos e demandas de pessoa física",
      "Posicionamento institucional no Google Maps com foco em credibilidade e localização comercial",
      "Comunicação 100% informativa e sóbria para agendamento de reunião diagnóstica"
    ],
    "regulatoryNote": "Em estrita conformidade com o Provimento 205/2021 do CFOAB: publicidade jurídica estritamente informativa e sem mercantilização.",
    "faqs": [
      {
        "q": "O Google Ads funciona para fechar contratos mensais de assessoria empresarial?",
        "a": "Sim. Empresários recorrem ao Google em momentos decisivos — como elaboração de contratos, disputas societárias ou estruturação de negócios — abrindo espaço para contratos recorrentes."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou advogado empresarial e quero posicionar meu escritório no Google para empresas e sócios."
  },
  "harmonizacao-facial": {
    "slug": "harmonizacao-facial",
    "nome": "Clínicas de Harmonização Facial e Estética Avançada",
    "badge": "Google Ads · Harmonização Facial",
    "headline": "Google Ads e Maps para Clínicas de Harmonização Facial e Estética de Alto Padrão",
    "subheadline": "Conquiste clientes qualificados buscando bioestimuladores, preenchimento natural, toxina botulínica e protocolos faciais premium na sua cidade.",
    "campaignFocus": "Procedimentos faciais injetáveis + Tecnologias dermatológicas + Avaliações personalizadas",
    "typicalIntent": "Busca por naturalidade, segurança clínica e profissional experiente",
    "bottomFunnelKeywords": [
      "clínica de harmonização facial perto de mim",
      "bioestimulador de colágeno clínica especialista",
      "preenchimento labial natural clínica estética",
      "aplicação toxina botulínica especialista",
      "avaliação harmonização facial particular"
    ],
    "negativeKeywords": [
      "curso harmonização",
      "modelo paciente grátis",
      "barato",
      "promoção",
      "estágio"
    ],
    "deliverables": [
      "Segmentação geográfica focada nos bairros de maior poder aquisitivo da sua região",
      "Campanhas separadas por procedimento de alto ticket (bioestimuladores, full face, laser)",
      "Perfil no Google Maps otimizado com fotos de ambiente sofisticado e avaliações autênticas",
      "Rastreamento de conversões no WhatsApp para mensurar o custo por avaliação agendada"
    ],
    "regulatoryNote": "Respeito às diretrizes éticas do conselho de classe responsável (CFM, CFO, CFBM ou CFF) sobre comunicação estética.",
    "faqs": [
      {
        "q": "Como evitar contatos buscando procedimentos baratos ou 'paciente modelo'?",
        "a": "Negativamos termos ligados a cursos, promoções e preços populares, além de posicionar o texto dos anúncios com foco em avaliação personalizada e segurança."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho clínica de harmonização facial e quero atrair clientes qualificados pelo Google."
  },
  "urologia": {
    "slug": "urologia",
    "nome": "Urologistas e Clínicas de Urologia",
    "badge": "Google Ads · Urologia & Saúde Masculina",
    "headline": "Google Ads e Google Maps para Urologistas: Consultas e Cirurgias Particulares",
    "subheadline": "Atraia pacientes particulares com discrição e autoridade técnica para consultas urológicas, check-up masculino, cálculo renal e procedimentos especializados.",
    "campaignFocus": "Consultas urológicas particulares + Tratamento de cálculos renais + Check-up preventivo",
    "typicalIntent": "Busca discreta por especialista qualificado e agendamento ágil no WhatsApp",
    "bottomFunnelKeywords": [
      "urologista particular perto de mim",
      "clínica de urologia consulta particular",
      "médico urologista especialista próstata",
      "tratamento cálculo renal urologista",
      "agendar consulta urologista particular"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "remédio caseiro",
      "chá para pedra nos rins",
      "posto de saúde"
    ],
    "deliverables": [
      "Campanhas éticas de Rede de Pesquisa para consultas e procedimentos urológicos",
      "Otimização completa do Perfil da Empresa no Google Maps com foco em credibilidade",
      "Negativação de buscas por receitas caseiras e atendimento gratuito",
      "Fluxo de WhatsApp discreto e objetivo para facilitar o agendamento particular"
    ],
    "regulatoryNote": "Seguindo rigorosamente a Resolução CFM nº 2.336/2023 e o sigilo médico na captação digital.",
    "faqs": [
      {
        "q": "O Google Ads permite anunciar serviços de urologia sem bloqueios?",
        "a": "Sim, desde que os textos sigam as políticas de saúde do Google e do CFM, com linguagem clínica informativa e sem termos restritos."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou urologista e quero estruturar a captação de pacientes particulares via Google."
  },
  "ortopedia": {
    "slug": "ortopedia",
    "nome": "Ortopedistas e Clínicas de Ortopedia",
    "badge": "Google Ads · Ortopedia & Coluna",
    "headline": "Google Ads e Maps para Ortopedistas: Coluna, Joelho, Ombro e Medicina Esportiva",
    "subheadline": "Capte pacientes particulares com dor aguda ou lesões ortopédicas que pesquisam por especialistas em coluna, joelho, quadril e traumatologia na sua região.",
    "campaignFocus": "Subespecialidades ortopédicas (coluna, joelho, ombro) + Infiltrações e cirurgias particulares",
    "typicalIntent": "Urgência por diagnóstico preciso e alívio da dor com especialista de confiança",
    "bottomFunnelKeywords": [
      "ortopedista especialista em joelho perto de mim",
      "médico especialista em coluna particular",
      "clínica de ortopedia consulta particular",
      "ortopedista especialista em ombro agendamento",
      "tratamento hérnia de disco ortopedista"
    ],
    "negativeKeywords": [
      "sus",
      "upa",
      "pronto socorro gratuito",
      "exercício caseiro",
      "fisioterapia gratuita"
    ],
    "deliverables": [
      "Estruturação de grupos de anúncios por articulação e subespecialidade médica",
      "Presença dominante no Google Maps para buscas por dor e consultas ortopédicas na região",
      "Negativação de termos de pronto-socorro público e buscas puramente informativas",
      "Página rápida conectada ao WhatsApp da clínica para agilizar a marcação da consulta"
    ],
    "regulatoryNote": "Comunicação ética alinhada à Resolução CFM nº 2.336/2023, sem promessas de cura ou apelo sensacionalista.",
    "faqs": [
      {
        "q": "É possível segmentar campanhas apenas para minha subespecialidade (ex: joelho ou coluna)?",
        "a": "Sim. Isolamos os anúncios e palavras-chave exatamente para a articulação ou procedimento que você realiza, evitando contatos fora do seu escopo."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou ortopedista e quero atrair mais pacientes particulares para minha subespecialidade no Google."
  },
  "cardiologia": {
    "slug": "cardiologia",
    "nome": "Cardiologistas e Clínicas Cardiológicas",
    "badge": "Google Ads · Cardiologia & Exames",
    "headline": "Google Ads e Google Meu Negócio para Cardiologistas e Clínicas do Coração",
    "subheadline": "Posicione seu consultório ou centro cardiológico no topo das buscas locais para consultas particulares, check-up cardíaco e exames diagnósticos.",
    "campaignFocus": "Consultas cardiológicas particulares + Exames (Ecocardiograma, Mapa, Holter, Teste Ergométrico)",
    "typicalIntent": "Busca por confiança técnica, agilidade no agendamento e prevenção cardiovascular",
    "bottomFunnelKeywords": [
      "cardiologista particular perto de mim",
      "clínica de cardiologia exames rápidos",
      "ecocardiograma particular agendamento",
      "check-up cardiológico completo médico",
      "consulta com cardiologista especialista"
    ],
    "negativeKeywords": [
      "sus",
      "posto de saúde",
      "gratuito",
      "sintomas caseiros",
      "remédio natural"
    ],
    "deliverables": [
      "Campanhas segmentadas para consultas particulares e exames diagnósticos de alta demanda",
      "Destaque no Top 3 do Google Maps com horário de atendimento, estacionamento e avaliações",
      "Bloqueio de buscas por atendimento público ou receitas caseiras",
      "Integração com o WhatsApp da recepção para agendamento rápido de consultas e exames"
    ],
    "regulatoryNote": "Em estrita conformidade com a Resolução CFM nº 2.336/2023: publicidade médica ética, sobriedade e exibição de CRM/RQE.",
    "faqs": [
      {
        "q": "Vale a pena anunciar exames cardiológicos específicos no Google Ads?",
        "a": "Sim. Pacientes com pedido médico pesquisam diretamente pelo exame (ex: ecocardiograma ou holter) buscando disponibilidade rápida na cidade."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou cardiologista e quero estruturar o Google Ads e o Google Maps para minha clínica."
  },
  "implantodontia": {
    "slug": "implantodontia",
    "nome": "Clínicas de Implantodontia e Prótese Dentária",
    "badge": "Google Ads · Implantodontia & Implantes",
    "headline": "Google Ads e Google Maps para Clínicas de Implantes Dentários e Reabilitação Oral",
    "subheadline": "Atraia pacientes particulares decididos a realizar implantes dentários, protocolo carga imediata e próteses fixas com previsibilidade no WhatsApp.",
    "campaignFocus": "Implante unitário + Protocolo sobre implantes + Reabilitação oral particular",
    "typicalIntent": "Alta intenção comercial por tratamento definitivo com foco em segurança e especialista",
    "bottomFunnelKeywords": [
      "clínica de implante dentário perto de mim",
      "dentista especialista em implante dentário",
      "protocolo dentário carga imediata avaliação",
      "reabilitação oral implantes particular",
      "agendar avaliação implante dentário"
    ],
    "negativeKeywords": [
      "sus",
      "gratuito",
      "faculdade odontologia",
      "curso implante",
      "plano odontológico grátis"
    ],
    "deliverables": [
      "Campanhas separadas por tipo de reabilitação (protocolo total, implante unitário, enxerto ósseo)",
      "Negativação rigorosa de buscas por tratamentos gratuitos, faculdades e convênios básicos",
      "Otimização do Google Maps com destaque para estrutura cirúrgica e avaliações reais",
      "Funil direto para o WhatsApp da clínica com script de triagem para avaliação presencial"
    ],
    "regulatoryNote": "Em conformidade com o Código de Ética Odontológica do CFO: comunicação informativa, sem divulgação de preços ou promessas sensacionalistas.",
    "faqs": [
      {
        "q": "Como filtrar pacientes que buscam apenas o preço mais baixo de implante?",
        "a": "Usamos palavras-chave focadas em especialista, clínica de reabilitação oral e negativamos termos como 'barato' e 'popular', destacando a qualificação técnica da equipe."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho clínica de implantodontia e quero atrair mais pacientes particulares de implantes pelo Google."
  },
  "fisioterapia-especializada": {
    "slug": "fisioterapia-especializada",
    "nome": "Clínicas de Fisioterapia e Reabilitação",
    "badge": "Google Ads · Fisioterapia Especializada",
    "headline": "Google Ads e Maps para Clínicas de Fisioterapia, Coluna e Ortopedia",
    "subheadline": "Atraia pacientes particulares para fisioterapia esportiva, reabilitação da coluna, pilates clínico e RPG com agendamento imediato.",
    "campaignFocus": "Reabilitação ortopédica + Fisioterapia da coluna + Pilates clínico",
    "typicalIntent": "Dor crônica ou pós-operatório com alta urgência de alívio e reabilitação",
    "bottomFunnelKeywords": [
      "clínica de fisioterapia perto de mim",
      "fisioterapia para coluna tratamento hérnia de disco",
      "fisioterapeuta ortopédico reabilitação particular",
      "sessão de pilates clínico com fisioterapeuta",
      "fisioterapia esportiva recuperação lesão agendamento"
    ],
    "negativeKeywords": [
      "sus",
      "exercício para dor no youtube",
      "fisioterapia gratuita",
      "curso massagem"
    ],
    "deliverables": [
      "Campanhas por patologia (coluna, joelho, ombro, reabilitação desportiva)",
      "Presença forte no Google Maps com fotos de equipamentos e equipe qualificada",
      "Filtro contra pesquisas de tutoriais caseiros e tratamentos populares",
      "WhatsApp com triagem rápida para agendar a primeira avaliação fisioterapêutica"
    ],
    "regulatoryNote": "Conforme o código de ética do COFFITO: integridade da assistência fisioterapêutica e informação em saúde.",
    "faqs": [
      {
        "q": "Como atrair pacientes particulares de fisioterapia fora dos convênios?",
        "a": "Posicionamos sua clínica para tratamentos especializados de alta tecnologia e atendimento individualizado, mostrando por que a reabilitação particular entrega resultados mais rápidos."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho clínica de fisioterapia e quero captar mais pacientes particulares no Google."
  },
  "psicologia-clinica": {
    "slug": "psicologia-clinica",
    "nome": "Psicólogos e Clínicas de Psicologia",
    "badge": "Google Ads · Psicologia Clínica & Terapia",
    "headline": "Google Ads e Google Maps para Psicólogos: Consultas Particulares Presenciais e Online",
    "subheadline": "Conquiste pacientes que buscam psicoterapia individual, infantil ou de casal, com discrição e posicionamento ético no topo das buscas locais.",
    "campaignFocus": "Psicoterapia particular presencial + Atendimento online especializado",
    "typicalIntent": "Busca de apoio emocional e acolhimento para ansiedade, depressão e relações",
    "bottomFunnelKeywords": [
      "psicólogo particular perto de mim",
      "clínica de psicologia consulta particular",
      "terapia cognitivo comportamental psicólogo especialista",
      "psicólogo infantil acolhimento avaliação",
      "consulta com psicólogo presencial agendamento"
    ],
    "negativeKeywords": [
      "sus",
      "terapia gratuita",
      "faculdade psicologia estágio",
      "teste psicológico online grátis"
    ],
    "deliverables": [
      "Segmentação por proximidade para consultório presencial e raio estendido para terapia online",
      "Google Maps com depoimentos éticos focados na pontualidade e estrutura do consultório",
      "Negativação de serviços gratuitos e testes de personalidade populares",
      "WhatsApp com mensagem receptiva e acolhedora para agendamento de sessão de acolhimento"
    ],
    "regulatoryNote": "Em conformidade com a Resolução CFP nº 011/2018 e Código de Ética: sigilo profissional e sem promessas de cura.",
    "faqs": [
      {
        "q": "Como o Google Maps ajuda o consultório de psicologia?",
        "a": "Muitos pacientes preferem terapeutas próximos de sua residência ou trabalho. Estar no Top 3 do Google Maps garante autoridade e facilidade de acesso."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou psicólogo clínico e quero posicionar meu consultório no Google para consultas particulares."
  },
  "arquitetura-interiores": {
    "slug": "arquitetura-interiores",
    "nome": "Arquitetos e Escritórios de Interiores",
    "badge": "Google Ads · Arquitetura & Interiores",
    "headline": "Google Ads e Google Maps para Escritórios de Arquitetura e Interiores",
    "subheadline": "Conecte seu escritório a clientes residenciais e comerciais de médio/alto padrão prontos para reformar ou construir na sua cidade.",
    "campaignFocus": "Projetos de interiores residenciais de luxo + Projetos comerciais corporativos",
    "typicalIntent": "Busca de portfólio visual, bom gosto arquitetônico e acompanhamento de obras",
    "bottomFunnelKeywords": [
      "escritório de arquitetura perto de mim",
      "arquiteto de interiores residencial orçamento",
      "projeto de arquitetura e reforma apartamento alto padrão",
      "arquiteto comercial para clínicas e escritórios",
      "contratar arquiteto para projeto executivo e obra"
    ],
    "negativeKeywords": [
      "planta de casa grátis",
      "curso autocad",
      "ideias pinterest",
      "decoração barata diy"
    ],
    "deliverables": [
      "Campanhas geolocalizadas em condomínios fechados e bairros nobres da cidade",
      "Google Maps enriquecido com fotos profissionais de projetos finalizados",
      "Negativação de buscas de tutoriais, faça você mesmo (DIY) e plantas gratuitas",
      "Link direto para WhatsApp com apresentação do portfólio em alta resolução"
    ],
    "regulatoryNote": "Conforme o código de ética do CAU/BR sobre autoria e comunicação profissional.",
    "faqs": [
      {
        "q": "Como atrair clientes que valorizam projeto de arquitetura e não pedem apenas desconto?",
        "a": "Apresentamos a autoridade do arquiteto, a sofisticação das entregas e focamos as palavras-chave em 'projeto executivo', 'arquitetura residencial de alto padrão' e bairros nobres."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou arquiteto e quero estruturar campanhas no Google para captar clientes de projetos de interiores."
  },
  "contabilidade-consultiva": {
    "slug": "contabilidade-consultiva",
    "nome": "Escritórios de Contabilidade e BPO Financeiro",
    "badge": "Google Ads · Contabilidade Consultiva & BPO",
    "headline": "Google Ads e Maps para Contabilidades Consultivas e Gestão Financeira",
    "subheadline": "Receba contatos de pequenas e médias empresas querendo migrar de contador, abrir empresas de serviços ou terceirizar o financeiro (BPO).",
    "campaignFocus": "Abertura e migração de empresas + BPO Financeiro + Gestão Contábil Consultiva",
    "typicalIntent": "Troca de contabilidade por falta de suporte ou busca por redução de custos fiscais",
    "bottomFunnelKeywords": [
      "escritório de contabilidade perto de mim",
      "trocar de contador empresa de serviços consultoria",
      "contabilidade consultiva para clínicas e médicos",
      "terceirização do financeiro bpo empresas orçamento",
      "abertura de empresa ltda simples nacional contador"
    ],
    "negativeKeywords": [
      "mei grátis",
      "declaração imposto renda gratuita",
      "estágio contabilidade",
      "como emitir nota mei"
    ],
    "deliverables": [
      "Segmentação por nichos de alto valor (médicos, advogados, e-commerces, prestadores de serviços)",
      "Presença de destaque no Google Maps com avaliações de empresários locais",
      "Filtro contra pesquisas por MEI gratuito e consultas básicas de IRPF",
      "WhatsApp comercial preparado com diagnóstico inicial de regime tributário"
    ],
    "regulatoryNote": "Em conformidade com as diretrizes do CFC para publicidade e integridade contábil.",
    "faqs": [
      {
        "q": "Como atrair empresas com mensalidades maiores e não apenas MEIs?",
        "a": "Direcionamos os anúncios para buscas corporativas como 'contabilidade para clínicas médicas' ou 'BPO financeiro para empresas', negativando buscas de microempreendedor individual."
      }
    ],
    "waMessage": "Olá, Leonardo! Tenho escritório de contabilidade e quero atrair novos clientes recorrentes via Google Ads e Maps."
  },
  "direito-tributario": {
    "slug": "direito-tributario",
    "nome": "Advogados Tributaristas e Planejamento Fiscal",
    "badge": "Google Ads · Direito Tributário & Fiscal",
    "headline": "Google Ads e Google Maps para Advocacia Tributária e Recuperação de Créditos",
    "subheadline": "Posicione seu escritório para empresários e diretores financeiros que buscam planejamento tributário preventivo, defesas fiscais e compensação de tributos.",
    "campaignFocus": "Recuperação de créditos tributários + Defesa de execuções fiscais + Planejamento",
    "typicalIntent": "Empresas com passivos ou oportunidades tributárias buscando escritórios de renome",
    "bottomFunnelKeywords": [
      "advogado tributarista empresarial perto de mim",
      "escritório de advocacia tributária planejamento fiscal",
      "defesa de execução fiscal advogado tributário",
      "recuperação de créditos tributários consultoria jurídica",
      "advogado especialista em impostos empresas consulta"
    ],
    "negativeKeywords": [
      "tabela simples nacional grátis",
      "como sonegar",
      "modelo impugnação",
      "concurso receita"
    ],
    "deliverables": [
      "Campanhas B2B altamente filtradas para tomadores de decisão (CFOs, CEOs, diretores)",
      "Anúncios institucionais no Google Maps destacando a sede e a solidez do escritório",
      "Negativação agressiva de estudantes, pesquisas acadêmicas e microempreendedores individuais",
      "Integração com WhatsApp institucional para agendamento de reuniões técnicas"
    ],
    "regulatoryNote": "Conforme Provimento 205/2021 do CFOAB: discrição absoluta e caráter informativo sem mercantilização.",
    "faqs": [
      {
        "q": "Google Ads funciona para captação tributária B2B?",
        "a": "Sim, porque diretores e sócios de empresas pesquisam no Google no momento em que são notificados pela Receita ou buscam estratégias legais para otimizar a carga tributária."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou advogado tributarista e quero atrair empresas e demandas de recuperação fiscal pelo Google."
  },
  "direito-imobiliario": {
    "slug": "direito-imobiliario",
    "nome": "Advogados Imobiliários e de Regularização",
    "badge": "Google Ads · Direito Imobiliário",
    "headline": "Google Ads e Google Maps para Escritórios de Direito Imobiliário e Contratos",
    "subheadline": "Atraia compradores, investidores e proprietários que necessitam de regularização de imóveis, usucapião, assessoria em leilões e disputas possessórias.",
    "campaignFocus": "Regularização imobiliária + Contratos de compra e venda + Usucapião",
    "typicalIntent": "Segurança jurídica patrimonial em operações financeiras e conflitos de alto valor",
    "bottomFunnelKeywords": [
      "advogado imobiliário especialista perto de mim",
      "advogado regularização de imóveis usucapião",
      "escritório advocacia direito imobiliário consulta",
      "assessoria jurídica compra e venda imóvel segurança",
      "advogado para arrematação leilão judicial imobiliário"
    ],
    "negativeKeywords": [
      "modelo contrato grátis",
      "aluguel barato",
      "defensoria pública",
      "cohab"
    ],
    "deliverables": [
      "Segmentação focada em transações e regularizações de patrimônio de médio e alto valor",
      "Posicionamento no Google Maps como referência jurídica imobiliária local",
      "Negativação de termos de modelos gratuitos de contratos e dúvidas acadêmicas",
      "Fluxo de triagem no WhatsApp para entender o caso antes da consulta formal"
    ],
    "regulatoryNote": "Em conformidade com o Provimento 205/2021 do CFOAB: sobriedade, foco informativo e respeito à dignidade da advocacia.",
    "faqs": [
      {
        "q": "Como o Google Ads capta clientes de regularização e usucapião?",
        "a": "Anunciamos para quem pesquisa termos de dor jurídica imediata ('como regularizar imóvel sem escritura', 'advogado usucapião'), direcionando para um contato consultivo."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou advogado imobiliário e quero posicionar meu escritório no Google para causas e contratos patrimoniais."
  },
  "pediatria": {
    "slug": "pediatria",
    "nome": "Pediatras e Clínicas de Pediatria",
    "badge": "Google Ads · Pediatria & Puericultura",
    "headline": "Google Ads e Google Maps para Pediatras: Atraia Famílias para Consultas Particulares",
    "subheadline": "Posicione seu consultório para famílias que buscam puericultura, acompanhamento do desenvolvimento infantil e atendimento humanizado na sua cidade.",
    "campaignFocus": "Pesquisa por pediatra particular + Presença no Top 3 do Google Maps",
    "typicalIntent": "Urgência de saúde infantil ou busca de pediatra de confiança para acompanhamento contínuo",
    "bottomFunnelKeywords": [
      "pediatra particular perto de mim",
      "clínica de pediatria consulta particular",
      "médico pediatra puericultura agendamento",
      "consulta pediátrica recém nascido especialista",
      "pediatra humanizado acolhimento particular"
    ],
    "negativeKeywords": [
      "sus",
      "upa infantil",
      "posto de saúde",
      "grátis",
      "estágio"
    ],
    "deliverables": [
      "Campanhas segmentadas por raio geográfico estrito próximo aos bairros residenciais familiares",
      "Perfil no Google Maps transmitindo aconchego, segurança e reputação impecável",
      "Negativação de termos do SUS e emergências públicas",
      "Botão de WhatsApp integrado para agendamento direto com a secretária"
    ],
    "regulatoryNote": "Em conformidade com a Resolução CFM nº 2.336/2023: caráter educativo, menção clara de CRM e RQE, sem promessas sensacionalistas.",
    "faqs": [
      {
        "q": "Como famílias encontram pediatras no Google?",
        "a": "Mães e pais utilizam o Google Maps e a Pesquisa no smartphone buscando 'pediatra particular perto de mim'. O perfil com melhores avaliações e localização clara é o primeiro a ser contatado."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou médico pediatra e quero posicionar meu consultório no Google para consultas particulares."
  },
  "ortodontia": {
    "slug": "ortodontia",
    "nome": "Ortodontistas e Clínicas Odontológicas",
    "badge": "Google Ads · Ortodontia & Alinhadores",
    "headline": "Google Ads e Google Maps para Ortodontistas: Atraia Pacientes para Alinhadores e Aparelhos",
    "subheadline": "Domine o topo do Google para tratamentos de alto valor como alinhadores invisíveis e estética do sorriso com agendamento direto no WhatsApp.",
    "campaignFocus": "Rede de Pesquisa por alinhadores invisíveis + Google Maps + Triagem no WhatsApp",
    "typicalIntent": "Alta consideração estética e busca por tratamentos ortodônticos modernos",
    "bottomFunnelKeywords": [
      "ortodontista especialista perto de mim",
      "alinhador invisível consulta avaliação orçamento",
      "clínica de ortodontia estética particular",
      "aparelho ortodôntico transparente especialista",
      "invisalign consulta ortodontista credenciado"
    ],
    "negativeKeywords": [
      "grátis",
      "manutenção barata",
      "curso",
      "faculdade",
      "sindicato",
      "tabela sus"
    ],
    "deliverables": [
      "Segmentação de campanhas por alinhadores invisíveis e estética do sorriso",
      "Destaque no Google Maps com avaliações de pacientes e fotos da infraestrutura clínica",
      "Exclusão diária de buscas populares por aparelhos gratuitos ou manutenções a preço de custo",
      "Rastreamento de conversões reais no WhatsApp da recepção com script de triagem"
    ],
    "regulatoryNote": "Conforme o Código de Ética Odontológica do CFO: comunicação sóbria, informativa e sem sensacionalismo de antes e depois.",
    "faqs": [
      {
        "q": "Como o Google Ads atrai pacientes particulares de alinhadores invisíveis?",
        "a": "Posicionamos seu consultório para pesquisas de alta intenção como 'alinhador transparente preço consulta' com anúncios focados em previsibilidade, conforto e tecnologia."
      },
      {
        "q": "Como qualificar o lead que busca ortodontia?",
        "a": "Utilizamos termos específicos de marcas e materiais estéticos, excluindo termos populares de aparelhos metálicos convencionais de baixo custo."
      }
    ],
    "waMessage": "Olá, Leonardo! Sou ortodontista e quero estruturar o Google Ads e Maps para atrair pacientes particulares para alinhadores."
  },
  "climatizacao": {
    slug: "climatizacao",
    nome: "Climatização e Ar Condicionado",
    badge: "Google Ads · Climatização e Ar Condicionado",
    headline: "Google Ads para Climatização e Ar Condicionado: Atraia Clientes Qualificados no Fundo de Funil",
    subheadline: "Campanhas na Rede de Pesquisa e Google Maps estruturadas por intenção imediata, eliminando desperdício e focando em fechamentos diretos no WhatsApp.",
    campaignFocus: "Rede de Pesquisa + Extensão de Local no Google Maps + Atendimento Consultivo",
    typicalIntent: "Alta intenção de contratação e busca por profissionais de confiança",
    bottomFunnelKeywords: [
      "climatização e ar condicionado especialista perto de mim",
      "climatização e ar condicionado particular orçamento",
      "melhor climatização e ar condicionado na minha cidade",
      "serviço de climatização e ar condicionado atendimento imediato"
    ],
    negativeKeywords: ["grátis", "curso", "vaga", "modelo", "pdf", "barato"],
    deliverables: [
      "Campanhas segmentadas por raio geográfico estrito",
      "Bloqueio diário de curiosos e palavras-chave de baixa intenção",
      "Integração do Google Meu Negócio ao anúncio para exibir avaliações em estrelas",
      "Rastreamento de conversões reais de chamadas e mensagens iniciadas no WhatsApp"
    ],
    faqs: [
      {
        q: "Vale a pena anunciar Climatização e Ar Condicionado no Google Ads?",
        a: "Sim. Quem pesquisa por Climatização e Ar Condicionado no Google já tomou a decisão de compra ou contratação e busca quem transmite mais segurança e rapidez de atendimento."
      }
    ],
    waMessage: "Olá, Leonardo! Atuo com Climatização e Ar Condicionado e quero estruturar campanhas de Google Ads focadas em conversão no WhatsApp."
  },
  "direito-familia": {
    slug: "direito-familia",
    nome: "Direito de Família",
    badge: "Google Ads · Direito de Família",
    headline: "Google Ads para Direito de Família: Atraia Clientes Qualificados no Fundo de Funil",
    subheadline: "Campanhas na Rede de Pesquisa e Google Maps estruturadas por intenção imediata, eliminando desperdício e focando em fechamentos diretos no WhatsApp.",
    campaignFocus: "Rede de Pesquisa + Extensão de Local no Google Maps + Atendimento Consultivo",
    typicalIntent: "Alta intenção de contratação e busca por profissionais de confiança",
    bottomFunnelKeywords: [
      "direito de família especialista perto de mim",
      "direito de família particular orçamento",
      "melhor direito de família na minha cidade",
      "serviço de direito de família atendimento imediato"
    ],
    negativeKeywords: ["grátis", "curso", "vaga", "modelo", "pdf", "barato"],
    deliverables: [
      "Campanhas segmentadas por raio geográfico estrito",
      "Bloqueio diário de curiosos e palavras-chave de baixa intenção",
      "Integração do Google Meu Negócio ao anúncio para exibir avaliações em estrelas",
      "Rastreamento de conversões reais de chamadas e mensagens iniciadas no WhatsApp"
    ],
    faqs: [
      {
        q: "Vale a pena anunciar Direito de Família no Google Ads?",
        a: "Sim. Quem pesquisa por Direito de Família no Google já tomou a decisão de compra ou contratação e busca quem transmite mais segurança e rapidez de atendimento."
      }
    ],
    waMessage: "Olá, Leonardo! Atuo com Direito de Família e quero estruturar campanhas de Google Ads focadas em conversão no WhatsApp."
  },
  "direito-trabalhista": {
    slug: "direito-trabalhista",
    nome: "Direito Trabalhista",
    badge: "Google Ads · Direito Trabalhista",
    headline: "Google Ads para Direito Trabalhista: Atraia Clientes Qualificados no Fundo de Funil",
    subheadline: "Campanhas na Rede de Pesquisa e Google Maps estruturadas por intenção imediata, eliminando desperdício e focando em fechamentos diretos no WhatsApp.",
    campaignFocus: "Rede de Pesquisa + Extensão de Local no Google Maps + Atendimento Consultivo",
    typicalIntent: "Alta intenção de contratação e busca por profissionais de confiança",
    bottomFunnelKeywords: [
      "direito trabalhista especialista perto de mim",
      "direito trabalhista particular orçamento",
      "melhor direito trabalhista na minha cidade",
      "serviço de direito trabalhista atendimento imediato"
    ],
    negativeKeywords: ["grátis", "curso", "vaga", "modelo", "pdf", "barato"],
    deliverables: [
      "Campanhas segmentadas por raio geográfico estrito",
      "Bloqueio diário de curiosos e palavras-chave de baixa intenção",
      "Integração do Google Meu Negócio ao anúncio para exibir avaliações em estrelas",
      "Rastreamento de conversões reais de chamadas e mensagens iniciadas no WhatsApp"
    ],
    faqs: [
      {
        q: "Vale a pena anunciar Direito Trabalhista no Google Ads?",
        a: "Sim. Quem pesquisa por Direito Trabalhista no Google já tomou a decisão de compra ou contratação e busca quem transmite mais segurança e rapidez de atendimento."
      }
    ],
    waMessage: "Olá, Leonardo! Atuo com Direito Trabalhista e quero estruturar campanhas de Google Ads focadas em conversão no WhatsApp."
  },
  "direito-previdenciario": {
    slug: "direito-previdenciario",
    nome: "Direito Previdenciário",
    badge: "Google Ads · Direito Previdenciário",
    headline: "Google Ads para Direito Previdenciário: Atraia Clientes Qualificados no Fundo de Funil",
    subheadline: "Campanhas na Rede de Pesquisa e Google Maps estruturadas por intenção imediata, eliminando desperdício e focando em fechamentos diretos no WhatsApp.",
    campaignFocus: "Rede de Pesquisa + Extensão de Local no Google Maps + Atendimento Consultivo",
    typicalIntent: "Alta intenção de contratação e busca por profissionais de confiança",
    bottomFunnelKeywords: [
      "direito previdenciário especialista perto de mim",
      "direito previdenciário particular orçamento",
      "melhor direito previdenciário na minha cidade",
      "serviço de direito previdenciário atendimento imediato"
    ],
    negativeKeywords: ["grátis", "curso", "vaga", "modelo", "pdf", "barato"],
    deliverables: [
      "Campanhas segmentadas por raio geográfico estrito",
      "Bloqueio diário de curiosos e palavras-chave de baixa intenção",
      "Integração do Google Meu Negócio ao anúncio para exibir avaliações em estrelas",
      "Rastreamento de conversões reais de chamadas e mensagens iniciadas no WhatsApp"
    ],
    faqs: [
      {
        q: "Vale a pena anunciar Direito Previdenciário no Google Ads?",
        a: "Sim. Quem pesquisa por Direito Previdenciário no Google já tomou a decisão de compra ou contratação e busca quem transmite mais segurança e rapidez de atendimento."
      }
    ],
    waMessage: "Olá, Leonardo! Atuo com Direito Previdenciário e quero estruturar campanhas de Google Ads focadas em conversão no WhatsApp."
  },
  "oftalmologia": {
    slug: "oftalmologia",
    nome: "Oftalmologia",
    badge: "Google Ads · Oftalmologia",
    headline: "Google Ads para Oftalmologia: Atraia Clientes Qualificados no Fundo de Funil",
    subheadline: "Campanhas na Rede de Pesquisa e Google Maps estruturadas por intenção imediata, eliminando desperdício e focando em fechamentos diretos no WhatsApp.",
    campaignFocus: "Rede de Pesquisa + Extensão de Local no Google Maps + Atendimento Consultivo",
    typicalIntent: "Alta intenção de contratação e busca por profissionais de confiança",
    bottomFunnelKeywords: [
      "oftalmologia especialista perto de mim",
      "oftalmologia particular orçamento",
      "melhor oftalmologia na minha cidade",
      "serviço de oftalmologia atendimento imediato"
    ],
    negativeKeywords: ["grátis", "curso", "vaga", "modelo", "pdf", "barato"],
    deliverables: [
      "Campanhas segmentadas por raio geográfico estrito",
      "Bloqueio diário de curiosos e palavras-chave de baixa intenção",
      "Integração do Google Meu Negócio ao anúncio para exibir avaliações em estrelas",
      "Rastreamento de conversões reais de chamadas e mensagens iniciadas no WhatsApp"
    ],
    faqs: [
      {
        q: "Vale a pena anunciar Oftalmologia no Google Ads?",
        a: "Sim. Quem pesquisa por Oftalmologia no Google já tomou a decisão de compra ou contratação e busca quem transmite mais segurança e rapidez de atendimento."
      }
    ],
    waMessage: "Olá, Leonardo! Atuo com Oftalmologia e quero estruturar campanhas de Google Ads focadas em conversão no WhatsApp."
  },
  "dermatologia": {
    slug: "dermatologia",
    nome: "Dermatologia",
    badge: "Google Ads · Dermatologia",
    headline: "Google Ads para Dermatologia: Atraia Clientes Qualificados no Fundo de Funil",
    subheadline: "Campanhas na Rede de Pesquisa e Google Maps estruturadas por intenção imediata, eliminando desperdício e focando em fechamentos diretos no WhatsApp.",
    campaignFocus: "Rede de Pesquisa + Extensão de Local no Google Maps + Atendimento Consultivo",
    typicalIntent: "Alta intenção de contratação e busca por profissionais de confiança",
    bottomFunnelKeywords: [
      "dermatologia especialista perto de mim",
      "dermatologia particular orçamento",
      "melhor dermatologia na minha cidade",
      "serviço de dermatologia atendimento imediato"
    ],
    negativeKeywords: ["grátis", "curso", "vaga", "modelo", "pdf", "barato"],
    deliverables: [
      "Campanhas segmentadas por raio geográfico estrito",
      "Bloqueio diário de curiosos e palavras-chave de baixa intenção",
      "Integração do Google Meu Negócio ao anúncio para exibir avaliações em estrelas",
      "Rastreamento de conversões reais de chamadas e mensagens iniciadas no WhatsApp"
    ],
    faqs: [
      {
        q: "Vale a pena anunciar Dermatologia no Google Ads?",
        a: "Sim. Quem pesquisa por Dermatologia no Google já tomou a decisão de compra ou contratação e busca quem transmite mais segurança e rapidez de atendimento."
      }
    ],
    waMessage: "Olá, Leonardo! Atuo com Dermatologia e quero estruturar campanhas de Google Ads focadas em conversão no WhatsApp."
  },
  "cirurgia-plastica": {
    slug: "cirurgia-plastica",
    nome: "Cirurgia Plástica",
    badge: "Google Ads · Cirurgia Plástica",
    headline: "Google Ads para Cirurgia Plástica: Atraia Clientes Qualificados no Fundo de Funil",
    subheadline: "Campanhas na Rede de Pesquisa e Google Maps estruturadas por intenção imediata, eliminando desperdício e focando em fechamentos diretos no WhatsApp.",
    campaignFocus: "Rede de Pesquisa + Extensão de Local no Google Maps + Atendimento Consultivo",
    typicalIntent: "Alta intenção de contratação e busca por profissionais de confiança",
    bottomFunnelKeywords: [
      "cirurgia plástica especialista perto de mim",
      "cirurgia plástica particular orçamento",
      "melhor cirurgia plástica na minha cidade",
      "serviço de cirurgia plástica atendimento imediato"
    ],
    negativeKeywords: ["grátis", "curso", "vaga", "modelo", "pdf", "barato"],
    deliverables: [
      "Campanhas segmentadas por raio geográfico estrito",
      "Bloqueio diário de curiosos e palavras-chave de baixa intenção",
      "Integração do Google Meu Negócio ao anúncio para exibir avaliações em estrelas",
      "Rastreamento de conversões reais de chamadas e mensagens iniciadas no WhatsApp"
    ],
    faqs: [
      {
        q: "Vale a pena anunciar Cirurgia Plástica no Google Ads?",
        a: "Sim. Quem pesquisa por Cirurgia Plástica no Google já tomou a decisão de compra ou contratação e busca quem transmite mais segurança e rapidez de atendimento."
      }
    ],
    waMessage: "Olá, Leonardo! Atuo com Cirurgia Plástica e quero estruturar campanhas de Google Ads focadas em conversão no WhatsApp."
  },
  dentistas: {
    slug: "dentistas",
    nome: "Dentistas e Clínicas Odontológicas",
    badge: "Google Ads · Odontologia",
    headline: "Google Ads para Dentistas: atraia pacientes particulares para procedimentos de alto valor",
    subheadline:
      "Campanhas na Rede de Pesquisa e Google Maps estruturadas por tratamento (implantes, próteses, lentes, alinhadores e urgência), sem desperdiçar verba com buscas por convênio ou tratamentos gratuitos.",
    campaignFocus: "Rede de Pesquisa por procedimento + Extensão de Local no Google Maps + Landing Page de WhatsApp",
    typicalIntent: "Alta intenção imediata e procedimentos de ticket elevado",
    bottomFunnelKeywords: [
      "implante dentário perto de mim",
      "clínica odontológica particular [sua cidade]",
      "dentista urgência 24h [seu bairro]",
      "alinhador invisível preço consulta",
      "prótese protocolo dentista especialista",
    ],
    negativeKeywords: ["sus", "gratuito", "faculdade odontologia", "vaga auxiliar", "convênio barato", "curso"],
    deliverables: [
      "Grupos de anúncios separados por tratamento de maior margem (implantes, estética, ortodontia)",
      "Bloqueio diário de termos de convênio, SUS e curiosos de preço sem intenção de agendar",
      "Vinculação da conta Google Ads ao Google Meu Negócio para exibir nota em estrelas no anúncio",
      "Rastreamento de conversões reais de cliques e agendamentos iniciados no WhatsApp",
    ],
    regulatoryNote:
      "Anúncios redigidos em conformidade com as normas do CFO: comunicação informativa, sem promessa de resultado garantido e sem mercantilização indevida.",
    faqs: [
      {
        q: "Vale a pena rodar Google Ads para clínica odontológica?",
        a: "Sim, especialmente para procedimentos particulares de maior margem como implantes, prótese protocolo, alinhadores e reabilitação oral. Quando bem segmentado por raio geográfico e negativado contra convênios/SUS, um único tratamento fechado costuma pagar meses de mídia.",
      },
      {
        q: "Como evitar contatos pedindo atendimento por plano odontológico?",
        a: "Aplicamos uma lista robusta de palavras-chave negativas ('plano', 'convênio', 'amil', 'sulamérica', 'odontoprev', 'gratuito') e deixamos claro no título do anúncio que o atendimento é particular.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho uma clínica odontológica e quero estruturar campanhas de Google Ads para atrair pacientes particulares no WhatsApp.",
  },
  medicos: {
    slug: "medicos",
    nome: "Médicos e Clínicas",
    badge: "Google Ads · Medicina (CFM)",
    headline: "Google Ads para Médicos: capte pacientes particulares com ética e conformidade CFM",
    subheadline:
      "Anúncios sóbrios na Rede de Pesquisa do Google para sua especialidade e RQE, focados em pacientes que buscam consulta particular na sua cidade — sem depender exclusivamente de convênios.",
    campaignFocus: "Pesquisa por especialidade/sintoma qualificado + Extensão de Local + Rastreamento de Secretária",
    typicalIntent: "Busca ativa por especialista confiável na região",
    bottomFunnelKeywords: [
      "[especialidade] particular [sua cidade]",
      "consulta [especialidade] [seu bairro]",
      "clínica de [especialidade] perto de mim",
      "médico especialista em [tratamento] [cidade]",
    ],
    negativeKeywords: ["sus", "posto de saúde", "unimed", "convênio", "pdf", "residência", "salário", "faculdade"],
    deliverables: [
      "Copy 100% aderente à Resolução CFM nº 2.336/2023 (sem sensacionalismo ou promessa de cura)",
      "Segmentação cirúrgica por bairro/raio da clínica e horários em que a recepção responde rápido",
      "Negativação contra buscas acadêmicas, sintomas genéricos de curiosos e planos de saúde",
      "Integração com Perfil da Empresa no Google para maximizar confiança pela nota e avaliações",
    ],
    regulatoryNote:
      "Estratégia revisada sob as diretrizes da Resolução CFM nº 2.336/2023: anúncios informativos com foco em especialidade, formação e canais oficiais de agendamento.",
    faqs: [
      {
        q: "Médicos podem anunciar no Google Ads segundo o CFM?",
        a: "Sim. A publicidade médica informativa em buscadores é permitida pela Resolução CFM nº 2.336/2023, desde que respeite limites éticos: sem promessas de resultado, sem autopromoção sensacionalista e sem exposição indevida de pacientes.",
      },
      {
        q: "Qual a diferença entre anunciar no Google Ads e no Instagram para médicos?",
        a: "No Instagram você interrompe quem está se distraindo. No Google Ads você aparece no exato segundo em que o paciente já reconheceu o problema e digitou sua especialidade procurando agendar uma consulta.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Sou médico(a) / gestor de clínica e quero estruturar campanhas éticas de Google Ads para consultas particulares.",
  },
  advogados: {
    slug: "advogados",
    nome: "Advogados e Escritórios de Advocacia",
    badge: "Google Ads · Advocacia (OAB)",
    headline: "Google Ads para Advogados: captação passiva e sóbria dentro do Provimento 205 da OAB",
    subheadline:
      "Posicione sua banca nas buscas exatas da sua área de atuação (trabalhista, previdenciário, família, cível, empresarial ou criminal) com comunicação informativa e foco em consultas qualificadas.",
    campaignFocus: "Rede de Pesquisa por área do Direito + Página Informativa de Autoridade + Filtro de Qualificação",
    typicalIntent: "Demanda jurídica ativa e urgente na comarca",
    bottomFunnelKeywords: [
      "advogado [área do direito] [sua cidade]",
      "escritório de advocacia especialista em [demanda]",
      "consulta advogado [área] [seu bairro]",
      "advogado [especialidade] perto de mim",
    ],
    negativeKeywords: ["defensoria pública", "gratuito", "oab prova", "modelo petição", "jusbrasil", "estágio", "vaga"],
    deliverables: [
      "Redação estritamente informativa e sóbria alinhada ao Provimento 205/2021 da OAB",
      "Campanhas segregadas por tese/área jurídica para controlar custo por lead em cada frente",
      "Negativação pesada contra estudantes de direito, modelos de petição e assistência gratuita",
      "Medição precisa de contatos iniciados no WhatsApp e formulários do escritório",
    ],
    regulatoryNote:
      "Campanhas estruturadas conforme o Provimento 205/2021 da OAB: marketing de conteúdo informativo, sem mercantilização, sem captação indevida e sem promessa de ganho de causa.",
    faqs: [
      {
        q: "Advogado pode anunciar no Google Ads sem violar o Código de Ética da OAB?",
        a: "Sim. O Provimento 205/2021 da OAB autoriza expressamente o uso de ferramentas de aquisição de palavras-chave (como o Google Ads) desde que o anúncio tenha caráter meramente informativo e discrição compatível com a advocacia.",
      },
      {
        q: "Como evitar cliques de estudantes de direito e pessoas buscando consulta gratuita?",
        a: "Construímos uma blindagem prévia com centenas de palavras-chave negativas ('grátis', 'defensoria', 'modelo', 'artigo', 'tcc', 'oab', 'concurso') e revisamos os termos de pesquisa semanalmente.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Sou advogado(a) e quero estruturar campanhas de Google Ads dentro das normas da OAB para meu escritório.",
  },
  psicologas: {
    slug: "psicologas",
    nome: "Psicólogos e Clínicas de Psicologia",
    badge: "Google Ads · Psicologia",
    headline: "Google Ads para Psicólogos: atraia pacientes particulares presenciais e online",
    subheadline:
      "Saia da dependência de plataformas de valor social e apareça no topo do Google quando alguém procura psicólogo particular para ansiedade, terapia de casal ou atendimento clínico na sua cidade.",
    campaignFocus: "Pesquisa Local + Pesquisa Nacional (Terapia Online) + Extensão de Local Maps",
    typicalIntent: "Decisão ativa de iniciar psicoterapia particular",
    bottomFunnelKeywords: [
      "psicólogo particular [sua cidade]",
      "terapia presencial [seu bairro]",
      "psicóloga especialista em ansiedade",
      "terapia de casal particular [cidade]",
    ],
    negativeKeywords: ["gratuito", "sus", "valor social", "faculdade", "estágio", "pdf", "teste grátis", "crp"],
    deliverables: [
      "Campanhas separadas para atendimento presencial local e psicoterapia online",
      "Filtro rigoroso contra buscas de terapia gratuita, valor social e estudantes de psicologia",
      "Anúncios acolhedores e éticos compatíveis com as diretrizes do CFP",
      "Integração com Google Meu Negócio e WhatsApp para agendamento sem fricção",
    ],
    faqs: [
      {
        q: "Psicólogo que atende online e presencial pode usar a mesma campanha?",
        a: "O ideal é separar em duas campanhas: uma com raio geográfico restrito ao consultório (maior taxa de conversão presencial) e outra voltada para buscas de terapia online em regiões de maior poder aquisitivo.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Sou psicólogo(a) e quero estruturar Google Ads para captar pacientes particulares.",
  },
  nutricionistas: {
    slug: "nutricionistas",
    nome: "Nutricionistas",
    badge: "Google Ads · Nutrição",
    headline: "Google Ads para Nutricionistas: preencha sua agenda com planos de acompanhamento",
    subheadline:
      "Capture pacientes buscando nutricionista esportivo, clínico ou de emagrecimento na sua região, qualificando o clique para acompanhamento particular de maior ticket.",
    campaignFocus: "Pesquisa por nicho nutricional + Extensão de Local Maps + WhatsApp Direto",
    typicalIntent: "Busca ativa por acompanhamento nutricional particular",
    bottomFunnelKeywords: [
      "nutricionista esportivo [sua cidade]",
      "nutricionista emagrecimento [seu bairro]",
      "consulta nutricionista particular",
      "nutricionista clínica perto de mim",
    ],
    negativeKeywords: ["cardápio grátis", "dieta pdf", "unimed", "convênio", "faculdade", "salário"],
    deliverables: [
      "Segmentação por objetivo do paciente (esportiva, emagrecimento, saúde da mulher, clínica)",
      "Negativação contra downloads de dietas prontas e buscas por convênio",
      "Integração do Perfil no Google Maps com anúncios locais",
      "Monitoramento de conversões reais de agendamento no WhatsApp",
    ],
    faqs: [
      {
        q: "Google Ads funciona para nutricionistas com orçamento inicial enxuto?",
        a: "Sim. Ao restringir o raio de atendimento ao seu bairro/cidade e focar apenas em palavras de intenção de agendamento ('consulta nutricionista', 'nutricionista esportivo + cidade'), evitamos desperdício e geramos contatos qualificados mesmo com verba moderada.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Sou nutricionista e quero estruturar campanhas de Google Ads para atrair pacientes particulares.",
  },
  arquitetos: {
    slug: "arquitetos",
    nome: "Arquitetos e Escritórios de Arquitetura",
    badge: "Google Ads · Arquitetura",
    headline: "Google Ads para Arquitetos: gere pedidos de orçamento para projetos residenciais e comerciais",
    subheadline:
      "Apareça para proprietários e empresários pesquisando projeto arquitetônico, reforma de alto padrão e design de interiores na sua cidade.",
    campaignFocus: "Pesquisa de Alto Ticket + Segmentação por Bairros Nobres + Portfólio Rápido",
    typicalIntent: "Contratar projeto arquitetônico ou reforma completa",
    bottomFunnelKeywords: [
      "escritório de arquitetura [sua cidade]",
      "arquiteto projeto residencial [cidade]",
      "projeto de interiores alto padrão",
      "arquiteto reforma comercial [cidade]",
    ],
    negativeKeywords: ["faculdade", "estágio", "bloco autocad", "revit grátis", "planta pronta grátis", "salário"],
    deliverables: [
      "Segmentação por renda/bairros-alvo e tipos de projeto de maior margem",
      "Bloqueio de estudantes procurando blocos CAD, portfólio TCC e plantas gratuitas",
      "Anúncios com extensões de portfólio, local e botão direto de briefing no WhatsApp",
    ],
    faqs: [
      {
        q: "Como filtrar clientes com orçamento compatível no Google Ads para arquitetura?",
        a: "Combinamos palavras-chave comerciais específicas ('escritório de arquitetura', 'projeto casa condomínio'), segmentação por bairros/cidades de maior ticket e qualificação na página de destino.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho um escritório de arquitetura e quero captar projetos qualificados pelo Google Ads.",
  },
  contadores: {
    slug: "contadores",
    nome: "Contadores e Escritórios de Contabilidade",
    badge: "Google Ads · Contabilidade B2B",
    headline: "Google Ads para Contadores: feche contratos recorrentes de abertura e troca de contabilidade",
    subheadline:
      "Capte empresários locais buscando abrir CNPJ, migrar de MEI para ME ou trocar de escritório contábil, construindo receita mensal previsível.",
    campaignFocus: "Pesquisa B2B por nicho (médicos, empresas, MEI->ME) + Extensão de Local",
    typicalIntent: "Empresário buscando contratação imediata de contabilidade",
    bottomFunnelKeywords: [
      "escritório de contabilidade [sua cidade]",
      "abrir empresa contador [cidade]",
      "contabilidade para médicos [cidade]",
      "trocar de contador empresa",
    ],
    negativeKeywords: ["vaga", "estágio", "curso", "crc prova", "planilha grátis", "mei gratuito gov"],
    deliverables: [
      "Campanhas dedicadas para abertura de empresa, troca de contabilidade e nichos de alto honorário",
      "Negativação contra pessoas buscando resolver pendências de graça no portal Gov.br",
      "Medição de leads B2B no WhatsApp comercial e formulário de proposta",
    ],
    faqs: [
      {
        q: "Vale a pena anunciar contabilidade local se existem contabilidades online baratas?",
        a: "Muito! Empresas que faturam bem e profissionais liberais (médicos, clínicas, comércios) buscam ativamente um contador próximo e consultivo na própria cidade justamente porque cansaram de suporte lento em plataformas baratas.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho um escritório de contabilidade e quero estruturar campanhas de Google Ads B2B.",
  },
  esteticistas: {
    slug: "esteticistas",
    nome: "Clínicas de Estética",
    badge: "Google Ads · Estética Avançada",
    headline: "Google Ads para Clínicas de Estética: agenda cheia em procedimentos de alta margem",
    subheadline:
      "Atraia clientes da sua região buscando harmonização, bioestimuladores, depilação a laser, limpeza de pele e protocolos corporais direto no WhatsApp da clínica.",
    campaignFocus: "Pesquisa por Procedimento + Anúncios no Google Maps + Raio Geográfico Local",
    typicalIntent: "Pesquisa por clínica confiável e avaliação do procedimento",
    bottomFunnelKeywords: [
      "clínica de estética [seu bairro]",
      "harmonização facial [sua cidade]",
      "depilação a laser [sua cidade]",
      "bioestimulador de colágeno clínica",
    ],
    negativeKeywords: ["curso", "aparelho comprar", "antes e depois fotos", "estágio", "franquia"],
    deliverables: [
      "Campanhas por procedimento carro-chefe da clínica com verba alocada por margem",
      "Conexão com o Google Meu Negócio para exibir avaliações 5 estrelas e localização",
      "Rastreamento de agendamentos de avaliação no WhatsApp",
    ],
    faqs: [
      {
        q: "Qual a vantagem do Google Ads frente ao Instagram para clínicas de estética?",
        a: "No Google Ads você captura o cliente que já decidiu fazer o procedimento e está procurando qual clínica escolher no bairro. Isso reduz drasticamente os curiosos que só perguntam preço no direct e somem.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho uma clínica de estética e quero gerar agendamentos qualificados via Google Ads.",
  },
  corretores: {
    slug: "corretores",
    nome: "Corretores de Imóveis e Imobiliárias",
    badge: "Google Ads · Mercado Imobiliário",
    headline: "Google Ads para Imobiliárias e Corretores: capte compradores com intenção real por bairro",
    subheadline:
      "Posicione lançamentos, imóveis de médio/alto padrão e captação de proprietários nas buscas exatas por bairro e tipologia — sem depender apenas de portais compartilhados.",
    campaignFocus: "Pesquisa por Bairro/Empreendimento + Landing Page de Captura + WhatsApp",
    typicalIntent: "Busca ativa para comprar ou alugar imóvel em região específica",
    bottomFunnelKeywords: [
      "apartamento à venda [bairro] [cidade]",
      "imobiliária [bairro] [cidade]",
      "casa em condomínio [cidade]",
      "lançamento imobiliário [região]",
    ],
    negativeKeywords: ["olx", "quintoandar", "zap", "aluguel barato", "kitnet", "vaga corretor", "creci"],
    deliverables: [
      "Estrutura de campanhas por bairro, faixa de preço e empreendimento prioritário",
      "Negativação contra buscas de aluguel popular quando o foco é venda/alto padrão",
      "Medição de contatos qualificados enviados ao plantão de WhatsApp",
    ],
    faqs: [
      {
        q: "Google Ads funciona melhor que portais imobiliários?",
        a: "Nos portais seu cliente vê 20 anúncios concorrentes na mesma tela. No Google Ads com página dedicada, o comprador cai direto na sua oferta exclusiva e conversa apenas com você ou sua equipe.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Atuo no mercado imobiliário e quero gerar leads qualificados pelo Google Ads.",
  },
  fisioterapeutas: {
    slug: "fisioterapeutas",
    nome: "Fisioterapeutas e Estúdios de Pilates",
    badge: "Google Ads · Fisioterapia & Pilates",
    headline: "Google Ads para Fisioterapeutas: capte pacientes para reabilitação, coluna e pilates",
    subheadline:
      "Apareça no topo do Google quando alguém no seu bairro busca tratamento para dor na coluna, pós-operatório, fisioterapia esportiva ou pilates clínico.",
    campaignFocus: "Pesquisa por Dor/Tratamento + Raio Geográfico Curto + Google Maps Ads",
    typicalIntent: "Dor aguda ou busca por clínica próxima para sessões recorrentes",
    bottomFunnelKeywords: [
      "clínica de fisioterapia [seu bairro]",
      "fisioterapeuta coluna [sua cidade]",
      "estúdio de pilates [seu bairro]",
      "fisioterapia esportiva perto de mim",
    ],
    negativeKeywords: ["exercício youtube", "sus", "faculdade", "estágio", "convênio", "pdf"],
    deliverables: [
      "Segmentação em raio de 3 km a 8 km ao redor da clínica (onde está quem fecha sessões semanais)",
      "Separação de campanhas entre Fisioterapia Particular, Quiropraxia/Osteopatia e Pilates",
      "Integração com Google Meu Negócio para destacar avaliações reais de pacientes",
    ],
    faqs: [
      {
        q: "Qual o raio ideal para anunciar clínica de fisioterapia ou pilates?",
        a: "Como o paciente precisa ir de 1 a 3 vezes por semana, campanhas concentradas em um raio de 3 km a 8 km da clínica trazem taxa de conversão muito maior e custo por lead menor.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho clínica de fisioterapia / pilates e quero estruturar campanhas de Google Ads locais.",
  },
  engenheiros: {
    slug: "engenheiros",
    nome: "Engenheiros e Empresas de Engenharia",
    badge: "Google Ads · Engenharia",
    headline: "Google Ads para Engenheiros: atraia demandas de laudos, ART, projetos estruturais e obras",
    subheadline:
      "Capture síndicos, empresas e proprietários procurando laudo técnico, regularização de imóveis, projeto estrutural, elétrico ou acompanhamento de obra.",
    campaignFocus: "Pesquisa de Serviços Técnicos B2B e Residenciais + Orçamento WhatsApp",
    typicalIntent: "Necessidade técnica/legal imediata com urgência de laudo ou projeto",
    bottomFunnelKeywords: [
      "engenheiro civil laudo técnico [cidade]",
      "emissão de art reforma [cidade]",
      "projeto estrutural engenharia [cidade]",
      "empresa de engenharia civil [cidade]",
    ],
    negativeKeywords: ["faculdade", "crea concurso", "vaga", "estágio", "salário", "modelo laudo pdf"],
    deliverables: [
      "Grupos de anúncios por serviço técnico (ART, laudos, inspeção predial, projetos)",
      "Negativação contra estudantes e modelos prontos de laudo",
      "Rastreamento de pedidos de orçamento via WhatsApp e formulário",
    ],
    faqs: [
      {
        q: "Serviços técnicos como ART e laudos vendem rápido no Google Ads?",
        a: "Sim. Quem pesquisa por emissão de ART ou laudo técnico geralmente tem prazo de condomínio, prefeitura ou obra correndo e precisa contratar um engenheiro habilitado na mesma semana.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Sou engenheiro(a) e quero captar projetos e laudos técnicos pelo Google Ads.",
  },
  "personal-trainers": {
    slug: "personal-trainers",
    nome: "Personal Trainers e Estúdios",
    badge: "Google Ads · Fitness Personalizado",
    headline: "Google Ads para Personal Trainers: feche alunos presenciais no seu bairro ou consultoria online",
    subheadline:
      "Apareça para quem já decidiu contratar acompanhamento individual de treino em academia, condomínio ou estúdio privado.",
    campaignFocus: "Pesquisa Local por Bairro/Condomínio + Consultoria Online Segmentada",
    typicalIntent: "Busca ativa por personal trainer particular",
    bottomFunnelKeywords: [
      "personal trainer [seu bairro]",
      "estúdio personal trainer [sua cidade]",
      "personal trainer em condomínio [cidade]",
      "consultoria de treino online particular",
    ],
    negativeKeywords: ["treino grátis", "app grátis", "salário", "curso cref", "vaga academia"],
    deliverables: [
      "Segmentação por bairros de alto poder aquisitivo e academias da região",
      "Anúncios diferenciando atendimento presencial exclusivo de consultoria online",
      "CTA direto para agendamento de aula experimental no WhatsApp",
    ],
    faqs: [
      {
        q: "Preciso ter academia própria para anunciar no Google Ads?",
        a: "Não. Você pode anunciar com foco nos bairros onde atende (em condomínios ou academias parceiras) ou no formato de consultoria online para todo o Brasil.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Sou personal trainer / tenho estúdio e quero atrair novos alunos pelo Google Ads.",
  },
  "energia-solar": {
    slug: "energia-solar",
    nome: "Empresas de Energia Solar",
    badge: "Google Ads · Energia Solar",
    headline: "Google Ads para Energia Solar: gere orçamentos qualificados de residências, comércios e agro",
    subheadline:
      "Capture proprietários e empresas pesquisando orçamento de placa solar e redução de conta de luz na sua região de atuação, filtrando curiosos sem perfil.",
    campaignFocus: "Pesquisa Comercial de Alto Ticket + Qualificação por Valor de Conta de Luz",
    typicalIntent: "Pedido de simulação e orçamento de sistema fotovoltaico",
    bottomFunnelKeywords: [
      "empresa de energia solar [sua cidade]",
      "orçamento placa solar residencial [cidade]",
      "instalação energia solar comercial [estado]",
      "projeto energia solar rural",
    ],
    negativeKeywords: ["curso instalador", "vaga", "como funciona", "trabalho escola", "kit solar portátil"],
    deliverables: [
      "Campanhas separadas para projetos residenciais, comerciais/industriais e rurais",
      "Negativação contra kits portáteis, cursos de instalador e pesquisas escolares",
      "Integração de eventos de conversão com WhatsApp comercial e CRM",
    ],
    faqs: [
      {
        q: "Como melhorar a qualidade dos leads de energia solar no Google Ads?",
        a: "Usamos palavras-chave estritamente comerciais ('empresa de energia solar', 'orçamento sistema fotovoltaico'), restringimos ao raio onde sua equipe instala e qualificamos na página por consumo mensal de energia.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho uma empresa de energia solar e quero gerar orçamentos qualificados no Google Ads.",
  },
  "oficinas-mecanicas": {
    slug: "oficinas-mecanicas",
    nome: "Oficinas Mecânicas e Auto Centers",
    badge: "Google Ads · Prioridade Automotiva (A partir de R$ 1.500/mês)",
    headline: "Gestão Mensal de Google Ads para Oficinas Mecânicas (com Site e Placa NFC de Brinde)",
    subheadline:
      "Receba pedidos de orçamento no WhatsApp para manutenção, revisão, diagnóstico eletrônico, freios, suspensão, injeção e câmbio automático. Gestão mensal a partir de R$ 1.500/mês (verba de anúncios à parte), incluindo Site/Landing Page e Placa NFC de avaliações por aproximação de brinde.",
    campaignFocus: "Pesquisa por Manutenção, Revisão e Diagnóstico + Google Maps Ads + Orçamentos no WhatsApp",
    typicalIntent: "Motoristas procurando oficina mecânica confiável para orçamento imediato na sua cidade",
    bottomFunnelKeywords: [
      "oficina mecânica perto de mim",
      "revisão automotiva e diagnóstico [cidade]",
      "manutenção câmbio automático [cidade]",
      "mecânico especialista freios e suspensão [bairro]",
    ],
    negativeKeywords: ["curso mecânica", "vaga mecânico", "peça mercado livre", "como trocar em casa", "youtube"],
    deliverables: [
      "Gestão mensal completa (planejamento, configuração, negativação semanal e ajustes) a partir de R$ 1.500/mês + verba paga direto ao Google",
      "Site / Landing Page profissional DE BRINDE para transformar cliques em pedidos de orçamento no WhatsApp",
      "Placa NFC de Avaliações no Google por aproximação DE BRINDE para o balcão da oficina",
      "Acompanhamento de contatos gerados — e dos orçamentos e serviços fechados quando a oficina compartilha esses dados (atendimento e fechamento ficam com a oficina)",
    ],
    faqs: [
      {
        q: "Quanto custa a gestão de Google Ads para oficina mecânica e o que vai de brinde?",
        a: "Para oficinas mecânicas, a gestão mensal parte de R$ 1.500/mês (verba de anúncios paga à parte diretamente ao Google). Ao contratar a gestão mensal, você recebe de brinde a criação do site/landing page e mais uma placa NFC de avaliações no Google por aproximação.",
      },
      {
        q: "Quais serviços da oficina funcionam melhor no Google Ads?",
        a: "Serviços de maior busca e ticket como manutenção preventiva, revisão completa, diagnóstico de injeção, freios, suspensão, ar-condicionado automotivo e câmbio automático. Acompanhamos os contatos e ajustamos as campanhas com base nos orçamentos e serviços fechados informados pela oficina.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho uma oficina mecânica e gostaria de conversar sobre gestão de Google Ads.",
  },
  eletricistas: {
    slug: "eletricistas",
    nome: "Eletricistas e Serviços Elétricos",
    badge: "Google Ads · Urgência & Projetos",
    headline: "Google Ads para Eletricistas: receba ligações e chamados no WhatsApp todos os dias",
    subheadline:
      "Capture clientes residenciais e comerciais procurando eletricista 24h, troca de disjuntor, padrão de entrada, curto-circuito e instalação elétrica na sua cidade.",
    campaignFocus: "Campanha de Chamada/WhatsApp + Pesquisa Local por Horário de Atendimento",
    typicalIntent: "Urgência imediata com fechamento no mesmo dia",
    bottomFunnelKeywords: [
      "eletricista perto de mim",
      "eletricista 24 horas [sua cidade]",
      "eletricista residencial [seu bairro]",
      "instalação padrão de energia [cidade]",
    ],
    negativeKeywords: ["curso senai", "vaga", "salário", "como instalar", "esquema elétrico pdf"],
    deliverables: [
      "Programação de anúncios exatamente nos horários em que você atende o telefone/WhatsApp",
      "Anúncios de chamada direta para celular e extensão de local no Google Maps",
      "Bloqueio de curiosos procurando tutoriais 'faça você mesmo' e cursos técnicos",
    ],
    faqs: [
      {
        q: "Posso pausar os anúncios quando minha agenda do dia já estiver lotada?",
        a: "Sim. No Google Ads controlamos horários, dias da semana e orçamento diário em tempo real para acompanhar sua capacidade de atendimento.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Presto serviços elétricos e quero receber mais chamados qualificados pelo Google Ads.",
  },
  pedreiros: {
    slug: "pedreiros",
    nome: "Pedreiros, Reformas e Empreiteiras",
    badge: "Google Ads · Construção & Reformas",
    headline: "Google Ads para Reformas e Empreiteiras: feche obras completas na sua região",
    subheadline:
      "Posicione sua equipe nas buscas por reforma de apartamentos, casas, porcelanato, telhados e construção civil — evitando pequenos bicos sem margem.",
    campaignFocus: "Pesquisa por Tipo de Reforma + Raio Geográfico + Orçamento no WhatsApp",
    typicalIntent: "Proprietário buscando orçamento de reforma ou construção",
    bottomFunnelKeywords: [
      "empresa de reformas [sua cidade]",
      "empreiteira reforma apartamento [cidade]",
      "pedreiro profissional [seu bairro]",
      "reforma residencial completa [cidade]",
    ],
    negativeKeywords: ["vaga ajudante", "diária barata", "como rebocar", "curso"],
    deliverables: [
      "Foco em palavras-chave de reformas completas, empreiteiras e acabamentos de maior valor",
      "Segmentação por bairros-alvo e bloqueio de buscas por emprego/diária",
      "Acompanhamento de pedidos de visita técnica no WhatsApp",
    ],
    faqs: [
      {
        q: "Como evitar contatos pedindo apenas reparos minúsculos sem margem?",
        a: "Focamos as palavras-chave em 'empresa de reformas', 'reforma de apartamento', 'empreiteira' e deixamos o escopo claro no texto do anúncio e na página.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Trabalho com reformas / empreiteira e quero fechar obras maiores com Google Ads.",
  },
  guinchos: {
    slug: "guinchos",
    nome: "Guinchos e Auto Socorro 24h",
    badge: "Google Ads · Urgência 24h",
    headline: "Google Ads para Guincho 24h: apareça em 1º no exato segundo da pane na estrada",
    subheadline:
      "Quando o carro para no meio da avenida ou rodovia, o motorista digita 'guincho perto de mim' no celular e liga para o primeiro número. Colocamos seu botão de ligação no topo.",
    campaignFocus: "Campanhas Mobile-First + Extensão de Chamada + Raio Exato de Cobertura",
    typicalIntent: "Urgência extrema (decisão em menos de 60 segundos)",
    bottomFunnelKeywords: [
      "guincho 24 horas perto de mim",
      "guincho [sua cidade]",
      "auto socorro rodovia [região]",
      "reboque carro [seu bairro]",
    ],
    negativeKeywords: ["seguro grátis", "vaga motorista", "caminhão guincho à venda", "olx"],
    deliverables: [
      "Otimização extrema para celular com botão de ligação direta na pesquisa",
      "Segmentação cirúrgica por rodovias, bairros e raio onde o deslocamento compensa",
      "Negativação contra compra/venda de caminhão guincho e vagas de motorista",
    ],
    faqs: [
      {
        q: "Google Ads para guincho gera ligações imediatas?",
        a: "Sim. Guincho é um dos nichos de conversão mais rápida do Google Ads, pois a busca acontece no momento exato da emergência. O segredo para lucrar é controlar o raio geográfico e negativar termos de compra de caminhão/vagas.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho serviço de guincho / auto socorro e quero receber ligações diretas pelo Google Ads.",
  },
  "assistencia-celulares": {
    slug: "assistencia-celulares",
    nome: "Assistência Técnica de Celulares",
    badge: "Google Ads · Reparo de Smartphones",
    headline: "Google Ads para Assistência Técnica de Celulares: atraia reparos de tela, bateria e placa",
    subheadline:
      "Capture clientes procurando conserto de iPhone, Samsung e smartphones no seu bairro com anúncios no Google Pesquisa e Google Maps.",
    campaignFocus: "Pesquisa por Modelo/Defeito + Google Maps Ads + Raio Local",
    typicalIntent: "Urgência alta (celular quebrado precisa de conserto hoje)",
    bottomFunnelKeywords: [
      "conserto de celular perto de mim",
      "troca de tela iphone [sua cidade]",
      "assistência técnica celular [seu bairro]",
      "trocar bateria celular [cidade]",
    ],
    negativeKeywords: ["comprar celular usado", "curso manutenção", "peça atacado", "como abrir em casa"],
    deliverables: [
      "Campanhas segmentadas pelos modelos e reparos de maior lucro (iPhone, telas premium, placa)",
      "Extensão de local vinculada ao Google Meu Negócio para rotas rápidas até a loja",
      "Bloqueio de buscas por peças no atacado e cursos de manutenção",
    ],
    faqs: [
      {
        q: "Vale a pena anunciar conserto de iPhone separado de Android?",
        a: "Sim! Separar grupos de anúncios por marca/modelo permite direcionar mais verba aos reparos com maior margem líquida e ajustar lances conforme a demanda da sua bancada.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho uma assistência técnica de celulares e quero atrair mais consertos pelo Google Ads.",
  },
  "manutencao-computadores": {
    slug: "manutencao-computadores",
    nome: "Manutenção de Computadores e Notebooks",
    badge: "Google Ads · Informática & TI",
    headline: "Google Ads para Assistência de Notebooks e TI: gere reparos e contratos empresariais",
    subheadline:
      "Apareça para quem precisa de formatação, upgrade SSD, reparo de notebook Mac/Windows ou suporte de TI local para empresas.",
    campaignFocus: "Pesquisa Local + B2B Suporte TI + Google Maps Ads",
    typicalIntent: "Problema ativo impedindo trabalho ou estudo",
    bottomFunnelKeywords: [
      "conserto de notebook [sua cidade]",
      "assistência técnica informática [seu bairro]",
      "manutenção macbook [cidade]",
      "suporte ti para empresas [cidade]",
    ],
    negativeKeywords: ["download windows", "como formatar grátis", "curso informática", "peça aliexpress"],
    deliverables: [
      "Separação de campanhas entre atendimento balcão (notebook/Mac) e suporte TI B2B",
      "Negativação contra tutoriais gratuitos e downloads de software",
      "Rastreamento de ligações, rotas e chamados no WhatsApp",
    ],
    faqs: [
      {
        q: "Consigo captar contratos mensais de TI para empresas pelo Google Ads?",
        a: "Sim. Criamos uma frente específica para decisores B2B pesquisando 'suporte de TI empresarial', 'manutenção de computadores para empresas' e 'redes corporativas' na sua cidade.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Trabalho com manutenção de computadores / TI e quero estruturar campanhas de Google Ads.",
  },
  "clinicas-veterinarias": {
    slug: "clinicas-veterinarias",
    nome: "Clínicas Veterinárias e Hospitais Pet",
    badge: "Google Ads · Veterinária",
    headline: "Google Ads para Clínicas Veterinárias: capte consultas, exames, cirurgias e plantão 24h",
    subheadline:
      "Esteja no topo do Google Pesquisa e Maps quando tutores da sua região precisam de atendimento veterinário confiável, vacinas, especialistas ou emergência.",
    campaignFocus: "Pesquisa de Urgência/Especialidade + Google Maps Ads + Botão de Ligação",
    typicalIntent: "Urgência emocional alta — escolha imediata pela confiança e proximidade",
    bottomFunnelKeywords: [
      "clínica veterinária perto de mim",
      "veterinário 24 horas [sua cidade]",
      "consulta veterinária [seu bairro]",
      "castração / cirurgia veterinária [cidade]",
    ],
    negativeKeywords: ["gratuito", "prefeitura", "ong", "faculdade veterinária", "remédio caseiro"],
    deliverables: [
      "Campanhas separadas para plantão 24h/emergência, consultas de rotina e especialidades",
      "Bloqueio de buscas por atendimento gratuito de prefeitura e receitas caseiras",
      "Integração com Google Meu Negócio para destacar avaliações dos tutores e rota rápida",
    ],
    faqs: [
      {
        q: "Por que vincular o Google Meu Negócio ao Google Ads é essencial para clínicas veterinárias?",
        a: "Em emergências com pets, o tutor olha imediatamente a distância no mapa e a nota em estrelas. Anunciar com extensão de local exibe sua clínica no topo do Maps com botão direto de ligar e traçar rota.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho uma clínica veterinária e quero atrair mais tutores pelo Google Ads.",
  },
  "pet-shops": {
    slug: "pet-shops",
    nome: "Pet Shops e Banho e Tosa",
    badge: "Google Ads · Mercado Pet Local",
    headline: "Google Ads para Pet Shops: atraia tutores do bairro para banho, tosa, creche e pacotes",
    subheadline:
      "Domine o raio de 3 km a 5 km ao redor da sua loja no Google Pesquisa e Google Maps para conquistar clientes recorrentes toda semana.",
    campaignFocus: "Raio Hiperlocal + Google Maps Ads + WhatsApp de Agendamento",
    typicalIntent: "Busca por banho e tosa confiável perto de casa",
    bottomFunnelKeywords: [
      "banho e tosa perto de mim",
      "pet shop [seu bairro]",
      "tosa higiênica cachorro [sua cidade]",
      "hotelzinho / creche pet [seu bairro]",
    ],
    negativeKeywords: ["vaga banhista", "curso tosa", "franquia", "atacado ração"],
    deliverables: [
      "Segmentação hiperlocal focada nos bairros atendidos (inclusive com táxi dog)",
      "Anúncios destacando diferenciais de segurança, agendamento rápido e pacotes mensais",
      "Conexão com o Perfil no Google Maps para impulsionar rotas e ligações",
    ],
    faqs: [
      {
        q: "Qual o segredo para Pet Shop ter retorno positivo no Google Ads?",
        a: "Restringir o raio exatamente à área de entrega/táxi dog e focar na conversão para pacotes mensais de banho e tosa (recorrência), multiplicando o valor de cada novo tutor captado.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho um pet shop / banho e tosa e quero atrair mais tutores da minha região no Google Ads.",
  },
  agropecuarias: {
    slug: "agropecuarias",
    nome: "Casas Agropecuárias e Agro",
    badge: "Google Ads · Agropecuária",
    headline: "Google Ads para Agropecuárias: gere visitas na loja e orçamentos de insumos e rações",
    subheadline:
      "Apareça para produtores rurais e clientes da cidade buscando rações, medicamentos veterinários, sementes, cercas e insumos agrícolas na sua região.",
    campaignFocus: "Pesquisa Regional + Google Maps Ads + Estoque/Categorias Principais",
    typicalIntent: "Compra direta em loja física ou pedido de cotação no WhatsApp",
    bottomFunnelKeywords: [
      "casa agropecuária perto de mim",
      "agropecuária [sua cidade]",
      "ração atacado [região]",
      "insumos agrícolas loja [cidade]",
    ],
    negativeKeywords: ["concurso", "faculdade agronomia", "vaga", "pdf"],
    deliverables: [
      "Campanhas por linhas de produto de maior giro e margem (rações, linha rural, pet, jardim)",
      "Extensão de local no Google Maps para atrair fluxo físico para a loja",
      "Atalho direto para cotação no WhatsApp do balcão",
    ],
    faqs: [
      {
        q: "Google Ads ajuda agropecuária a vender também para municípios vizinhos?",
        a: "Sim. Podemos configurar raios por cidade e região rural atendida, destacando entrega regional e estoque imediato.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho uma casa agropecuária e quero aumentar vendas e visitas pelo Google Ads.",
  },
  restaurantes: {
    slug: "restaurantes",
    nome: "Restaurantes e Gastronomia",
    badge: "Google Ads · Gastronomia Local",
    headline: "Google Ads para Restaurantes: lote mesas, reservas e delivery próprio sem pagar comissão alta",
    subheadline:
      "Apareça no topo do Google Maps e da Pesquisa na hora do almoço, jantar e fins de semana para quem procura onde comer na sua região.",
    campaignFocus: "Google Maps Ads por Horário de Pico + Reservas/Cardápio Próprio",
    typicalIntent: "Decisão imediata de onde almoçar, jantar ou pedir hoje",
    bottomFunnelKeywords: [
      "restaurante perto de mim",
      "melhor [culinária] [sua cidade]",
      "churrascaria / pizzaria [seu bairro]",
      "reserva restaurante jantar [cidade]",
    ],
    negativeKeywords: ["receita", "como fazer", "vaga garçom", "cozinheiro currículo"],
    deliverables: [
      "Programação inteligente por horário (almoço, happy hour, jantar, sexta a domingo)",
      "Foco em anúncios de local no Google Maps (rotas + ligações + link de reserva/delivery direto)",
      "Negativação contra receitas culinárias e vagas de emprego",
    ],
    faqs: [
      {
        q: "Anunciar no Google ajuda a depender menos de apps de delivery?",
        a: "Sim! Você direciona o cliente direto para seu cardápio próprio, WhatsApp de pedidos ou reserva de mesa, mantendo margem muito maior do que nas comissões de marketplaces.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho um restaurante e quero gerar mais reservas e pedidos diretos com Google Ads.",
  },
  chaveiros: {
    slug: "chaveiros",
    nome: "Chaveiros 24h e Automotivos",
    badge: "Google Ads · Urgência 24h",
    headline: "Google Ads para Chaveiros: capture chamados de abertura e chaves codificadas na hora",
    subheadline:
      "Quem trancou a chave dentro de casa ou do carro busca no celular e liga imediatamente para o topo do Google. Estruturamos campanhas de alta rentabilidade por raio real.",
    campaignFocus: "Mobile Call-First + Pesquisa de Urgência + Chaves Automotivas",
    typicalIntent: "Emergência imediata com contratação no primeiro telefonema",
    bottomFunnelKeywords: [
      "chaveiro 24 horas perto de mim",
      "chaveiro automotivo [sua cidade]",
      "chave codificada carro [cidade]",
      "abrir porta trancada chaveiro [bairro]",
    ],
    negativeKeywords: ["curso chaveiro", "máquina copiar chave", "vaga", "como abrir com grampo"],
    deliverables: [
      "Separação de campanhas para emergências 24h e chaves codificadas automotivas (ticket alto)",
      "Proteção contra cliques fora da sua área de atendimento e curiosos",
      "Rastreamento de ligações diretas e mensagens no WhatsApp",
    ],
    faqs: [
      {
        q: "Por que tantos chaveiros perdem dinheiro no Google Ads?",
        a: "Porque deixam correspondência ampla aberta pagando cliques caros de pessoas fora da cidade ou pesquisando 'como abrir cadeado sozinho'. Com negativação cirúrgica e segmentação por presença física, o retorno muda completamente.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Trabalho como chaveiro e quero receber chamados qualificados pelo Google Ads.",
  },
  encanadores: {
    slug: "encanadores",
    nome: "Encanadores e Caça-Vazamentos",
    badge: "Google Ads · Hidráulica & Urgência",
    headline: "Google Ads para Encanadores e Caça-Vazamentos: chamados diários no WhatsApp e telefone",
    subheadline:
      "Apareça no topo do Google para vazamentos ocultos, infiltrações, troca de tubulação, registros e emergências hidráulicas residenciais e prediais.",
    campaignFocus: "Pesquisa de Urgência + Caça-Vazamento (Ticket Alto) + Botão de Ligação",
    typicalIntent: "Problema ativo em casa, condomínio ou empresa exigindo solução rápida",
    bottomFunnelKeywords: [
      "encanador perto de mim",
      "caça vazamento [sua cidade]",
      "encanador 24 horas [seu bairro]",
      "detectar vazamento de água [cidade]",
    ],
    negativeKeywords: ["como consertar", "youtube", "vaga", "curso hidráulica", "comprar registro"],
    deliverables: [
      "Campanhas distintas para emergências hidráulicas e serviços de caça-vazamento com geofone",
      "Segmentação por bairros e horários reais de atendimento da equipe",
      "Negativação contra tutoriais caseiros e lojas de material de construção",
    ],
    faqs: [
      {
        q: "Qual serviço hidráulico dá mais retorno no Google Ads?",
        a: "Caça-vazamentos com equipamento (geofone/termografia) e manutenção predial/condominial costumam ter ticket médio mais alto e ótimo ROI quando separados em campanhas dedicadas.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Trabalho com hidráulica / caça-vazamentos e quero gerar mais chamados pelo Google Ads.",
  },
  desentupidoras: {
    slug: "desentupidoras",
    nome: "Desentupidoras 24h",
    badge: "Google Ads · Desentupidora 24h",
    headline: "Google Ads para Desentupidoras: reduza o custo por chamada em um dos leilões mais disputados",
    subheadline:
      "O leilão de desentupidoras exige gestão sênior: sem blindagem de palavras negativas, horários e raio exato, o orçamento evapora em horas. Estruturamos campanhas focadas em lucro real.",
    campaignFocus: "Gestão Sênior de Leilão Competitivo + Call-Only/WhatsApp + Proteção de Verba",
    typicalIntent: "Emergência imediata residencial, comercial ou condominial",
    bottomFunnelKeywords: [
      "desentupidora 24 horas [sua cidade]",
      "desentupidora de esgoto perto de mim",
      "limpa fossa [sua cidade]",
      "hidrojateamento comercial [cidade]",
    ],
    negativeKeywords: ["soda cáustica", "caseiro", "diabo verde", "como desentupir pia", "vaga", "franquia"],
    deliverables: [
      "Blindagem pesada de palavras-chave negativas contra receitas caseiras e produtos de mercado",
      "Estratégia de lances por horário e bairro para não desperdiçar verba em cliques inválidos",
      "Separação de grupos para desentupimento residencial, limpa fossa e contratos comerciais",
    ],
    faqs: [
      {
        q: "Por que o clique de desentupidora é caro e como torná-lo lucrativo?",
        a: "É um setor de alta concorrência no leilão. O lucro vem de eliminar 100% dos cliques de curiosos, segmentar apenas sua área de atendimento rápido, otimizar o Índice de Qualidade e combinar o anúncio com um Google Meu Negócio nota 4.8+ no Maps.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Tenho uma desentupidora e quero estruturar ou auditar minhas campanhas de Google Ads para melhorar o ROI.",
  },
  "instalacao-ar-condicionado": {
    slug: "instalacao-ar-condicionado",
    nome: "Instalação e Manutenção de Ar Condicionado",
    badge: "Google Ads · Climatização & PMOC",
    headline: "Google Ads para Ar Condicionado: feche instalações, higienização e contratos PMOC",
    subheadline:
      "Capture clientes residenciais no pico do calor e empresas buscando manutenção preventiva (PMOC) e climatização comercial o ano inteiro.",
    campaignFocus: "Pesquisa por Serviço (Instalação / Higienização / PMOC B2B) + Google Maps Ads",
    typicalIntent: "Necessidade imediata de instalação, conserto ou contrato empresarial",
    bottomFunnelKeywords: [
      "instalação ar condicionado split [sua cidade]",
      "manutenção ar condicionado perto de mim",
      "limpeza e higienização ar condicionado [bairro]",
      "contrato pmoc ar condicionado empresas [cidade]",
    ],
    negativeKeywords: ["comprar ar condicionado", "casas bahia", "magalu", "curso refrigeração", "erro código manual"],
    deliverables: [
      "Campanhas separadas para instalação/limpeza residencial e contratos PMOC empresariais",
      "Bloqueio rigoroso contra quem está pesquisando para comprar o aparelho em e-commerces",
      "Ajuste sazonal de verba e anúncios com botão direto de orçamento no WhatsApp",
    ],
    faqs: [
      {
        q: "Como não pagar cliques de pessoas procurando comprar aparelho de ar condicionado?",
        a: "Usamos correspondência de frase/exata focada em serviço ('instalação', 'técnico', 'conserto', 'limpeza', 'pmoc') e negativamos marcas de varejo e termos de compra de equipamento.",
      },
    ],
    waMessage:
      "Olá, Leonardo! Trabalho com instalação e manutenção de ar condicionado e quero gerar mais serviços pelo Google Ads.",
  },
};

export function getGoogleAdsNiche(slug?: string, fallbackName?: string): GoogleAdsNicheConfig {
  if (slug && GOOGLE_ADS_NICHES[slug]) {
    return GOOGLE_ADS_NICHES[slug];
  }
  const cleanName = fallbackName || (slug ? slug.replace(/-/g, " ") : "Negócios Locais");
  return {
    slug: slug || "negocios-locais",
    nome: cleanName,
    badge: `Google Ads · ${cleanName}`,
    headline: `Google Ads para ${cleanName}: atraia clientes prontos para contratar no WhatsApp`,
    subheadline: `Campanhas profissionais na Rede de Pesquisa e Google Maps para ${cleanName}, focadas em palavras-chave de compra imediata e controle rigoroso de desperdício de verba.`,
    campaignFocus: "Rede de Pesquisa Fundo de Funil + Extensão de Local Maps + Rastreamento WhatsApp",
    typicalIntent: "Busca ativa por prestador qualificado na cidade",
    bottomFunnelKeywords: [
      `${cleanName.toLowerCase()} perto de mim`,
      `orçamento ${cleanName.toLowerCase()} [sua cidade]`,
      `especialista ${cleanName.toLowerCase()} [seu bairro]`,
    ],
    negativeKeywords: ["grátis", "curso", "vaga", "salário", "pdf", "como fazer sozinho"],
    deliverables: [
      "Pesquisa de palavras-chave fundo de funil e lista robusta de palavras negativas",
      "Segmentação geográfica precisa pela sua área real de atendimento",
      "Vinculação com o Google Meu Negócio para aparecer também no topo do Google Maps",
      "Configuração de rastreamento de conversões no WhatsApp e ligações",
    ],
    faqs: [
      {
        q: `Como funciona a gestão de Google Ads para ${cleanName}?`,
        a: `Realizamos o diagnóstico da conta ou criação do zero, estruturamos campanhas separadas por serviço de maior margem, negativamos buscas curiosas semanalmente e medimos os leads reais recebidos no WhatsApp.`,
      },
    ],
    waMessage: `Olá, Leonardo! Atuo no segmento de ${cleanName} e quero estruturar campanhas de Google Ads para gerar mais clientes no WhatsApp.`,
  };
}
