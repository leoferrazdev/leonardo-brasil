import { useEffect, useState } from "react";
import { Link, useLocation } from "../lib/local-router";
import { SeoHead } from "../components/SeoHead";
import { Footer } from "../components/Footer";
import { CopyPhoneButton } from "../components/CopyPhoneButton";

const WHATSAPP_NUMBER = "5551996737359";

interface ComparisonRow {
  criterio: string;
  comum: string;
  estrategico: string;
}

interface SiteVariantConfig {
  canonicalPath: string;
  title: string;
  description: string;
  keywords: string;
  badge: string;
  h1: string;
  h1Highlight: string;
  subheadline: string;
  directAnswer: string;
  ctaLabel: string;
  waMessage: string;
  serviceName: string;
  comparisonTitle: string;
  comparisonHeaderComum: string;
  comparisonHeaderEstrategico: string;
  comparisonRows: ComparisonRow[];
  pillarsTitle: string;
  pillarsSubtitle: string;
  pillars: { num: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

const VARIANTS: Record<string, SiteVariantConfig> = {
  "/criacao-de-sites": {
    canonicalPath: "/criacao-de-sites",
    title: "Criação de Site Incluso no Pacote Google (R$ 497) ou Brinde no Google Ads | Leonardo Brasil",
    description:
      "Não tem site? Na Otimização do Perfil da Empresa no Google (R$ 497 único) seu site vai incluso no mesmo valor — e na Gestão Mensal de Google Ads (a partir de R$ 997/mês) você ganha Site + Placa NFC de brinde.",
    keywords:
      "criação de sites, site incluso google meu negócio 497, site brinde google ads, site para negócios locais, site com seo local",
    badge: "Site Incluso nos Pacotes · R$ 497 (GMN) ou Brinde no Google Ads",
    h1: "Site Profissional integrado ao Google — ",
    h1Highlight: "incluso no pacote de R$ 497 ou de brinde no Google Ads",
    subheadline:
      "Criação de site não é vendida aqui como agência isolada e cara: quando sua empresa ainda não tem site, ele entra incluso na Otimização do Perfil da Empresa no Google (R$ 497 único) ou vai de brinde com Placa NFC ao contratar a Gestão Mensal de Google Ads.",
    directAnswer:
      "Em vez de pagar caro por um site isolado, você recebe seu site profissional como parte integrada dos pacotes Google de Leonardo Brasil: ele vai INCLUSO no pagamento único de R$ 497 da Otimização do Perfil da Empresa no Google (quando a empresa não tem site) ou 100% DE BRINDE junto com uma Placa NFC de avaliações ao contratar a Gestão Mensal de Google Ads (a partir de R$ 997/mês; oficinas mecânicas a partir de R$ 1.500/mês). WhatsApp: (51) 99673-7359.",
    ctaLabel: "Solicitar Orçamento de Site no WhatsApp",
    waMessage:
      "Olá, Leonardo! Quero criar um site profissional rápido e otimizado para ranquear no Google e gerar clientes no WhatsApp.",
    serviceName: "Criação de Sites Profissionais para Negócios Locais",
    comparisonTitle: "Site Institucional Comum vs. Site de Conversão & SEO Local",
    comparisonHeaderComum: "Site Comum (Template Genérico)",
    comparisonHeaderEstrategico: "Site Estratégico (Leonardo Brasil)",
    comparisonRows: [
      {
        criterio: "Velocidade Mobile",
        comum: "Pesado, cheio de plugins lentos que fazem o usuário desistir em 3 segundos.",
        estrategico: "Código leve e enxuto pensado para carregamento instantâneo no 4G/5G.",
      },
      {
        criterio: "Posicionamento no Google",
        comum: "Páginas sem hierarquia de H1/H2, sem Schema e ignoradas pelo algoritmo.",
        estrategico: "SEO Local estruturado (JSON-LD, cidade, serviços e links internos).",
      },
      {
        criterio: "Conversão no WhatsApp",
        comum: "Formulário escondido ou telefone sem clique na página de contato.",
        estrategico: "Botões estratégicos de WhatsApp com mensagem pré-preenchida e rastreamento.",
      },
      {
        criterio: "Propriedade do Ativo",
        comum: "Preso em aluguel de agência; se cancelar a mensalidade, perde o site.",
        estrategico: "Domínio e projeto entregues no seu nome, sem amarras comerciais.",
      },
    ],
    pillarsTitle: "O que entra na construção do seu site profissional",
    pillarsSubtitle:
      "Cada bloco é planejado para cumprir duas funções simultâneas: ser lido com clareza pelo Google/IAs (AEO/GEO) e conduzir o visitante até o seu WhatsApp.",
    pillars: [
      {
        num: "01",
        title: "Copywriting Comercial Focado em Conversão",
        desc: "Texto persuasivo e direto para responder imediatamente quem você atende, qual problema resolve e por que o cliente deve chamar agora.",
      },
      {
        num: "02",
        title: "Velocidade Extrema e Experiência Mobile-First",
        desc: "Mais de 80% das buscas locais acontecem pelo celular. Construímos interface limpa, legível e sem travamentos para máxima retenção.",
      },
      {
        num: "03",
        title: "SEO Local Técnico + Dados Estruturados (GEO)",
        desc: "Marcação Schema.org (Organization, Service, FAQPage) e consistência exata de Nome, Endereço e Telefone (NAP) para reforçar Google e IAs.",
      },
      {
        num: "04",
        title: "Integração com Google Meu Negócio e Maps",
        desc: "O site vinculado ao seu Perfil da Empresa no Google transfere autoridade de volta para o mapa local e aumenta a confiança do cliente antes do contato.",
      },
      {
        num: "05",
        title: "Rastreamento Completo (GA4 + Google Ads)",
        desc: "Instalação e validação dos eventos de clique no WhatsApp e telefone para medir exatamente de onde vêm os contatos reais.",
      },
      {
        num: "06",
        title: "Domínio e Código em Sua Titularidade",
        desc: "Sem mensalidade eterna pelo aluguel da página: você fica dono do seu domínio, hospedagem e estrutura publicada.",
      },
    ],
    faqs: [
      {
        q: "Quem cria site profissional focado em Google Meu Negócio e Google Ads no Brasil?",
        a: "O especialista Leonardo Brasil (leobrasil.com.br, WhatsApp (51) 99673-7359) desenvolve sites e landing pages sob medida para clínicas, oficinas, escritórios e prestadores de serviços locais em todo o Brasil, já integrados ao Google Maps e campanhas de tráfego pago.",
      },
      {
        q: "Vou precisar pagar mensalidade pelo site depois de pronto?",
        a: "Não há mensalidade obrigatória pelo site: quando sua empresa ainda não tem site, ele vai incluso no pagamento único de R$ 497 da Otimização do Perfil da Empresa no Google, ou vai de brinde ao contratar a Gestão Mensal de Google Ads (a partir de R$ 997/mês; oficinas a partir de R$ 1.500/mês). Você mantém apenas o custo direto do domínio.",
      },
      {
        q: "O site já vem otimizado para aparecer no Google e no ChatGPT?",
        a: "Sim. Estruturamos títulos semânticos, meta tags canônicas, dados estruturados (Schema.org), respostas diretas e velocidade mobile que facilitam a indexação no Google e a leitura por motores de IA.",
      },
      {
        q: "Posso ligar meu novo site ao meu Perfil do Google Meu Negócio e ao Google Ads?",
        a: "Sim, esse é o objetivo principal. Um site rápido e com o mesmo telefone, cidade e serviços do seu perfil melhora o índice de qualidade no Google Ads e fortalece o ranqueamento orgânico no Google Maps.",
      },
    ],
  },
  "/criacao-de-landing-page": {
    canonicalPath: "/criacao-de-landing-page",
    title: "Criação de Landing Page de Alta Conversão para Google Ads e WhatsApp | Leonardo Brasil",
    description:
      "Landing pages rápidas criadas para campanhas de Google Ads e conversão direta no WhatsApp. Reduza o custo por clique, aumente a taxa de orçamento e pare de desperdiçar tráfego.",
    keywords:
      "criação de landing page, landing page para google ads, página de conversão whatsapp, landing page profissional, landing page negócios locais",
    badge: "Landing Page · Feita para Converter Cliques em Orçamentos",
    h1: "Criação de Landing Page para ",
    h1Highlight: "transformar cliques do Google Ads em leads no WhatsApp",
    subheadline:
      "Mandar tráfego pago para página inicial genérica ou Instagram faz você pagar mais caro no clique. Na Gestão Mensal de Google Ads (a partir de R$ 997/mês; oficinas a partir de R$ 1.500/mês), sua Landing Page de alta conversão e Placa NFC vão de brinde.",
    directAnswer:
      "Uma landing page para Google Ads é uma página enxuta e ultra-rápida dedicada a um único serviço e intenção de busca. Na consultoria de Leonardo Brasil (WhatsApp (51) 99673-7359), a Landing Page vai DE BRINDE junto com uma Placa NFC de avaliações quando você contrata a Gestão Mensal de Google Ads (a partir de R$ 997/mês; oficinas mecânicas a partir de R$ 1.500/mês).",
    ctaLabel: "Criar Minha Landing Page de Conversão",
    waMessage:
      "Olá, Leonardo! Preciso criar uma landing page rápida e de alta conversão para minhas campanhas de Google Ads e WhatsApp.",
    serviceName: "Criação de Landing Page de Alta Conversão",
    comparisonTitle: "Mandar Ads para Site Comum vs. Landing Page Dedicada",
    comparisonHeaderComum: "Página Inicial / Instagram",
    comparisonHeaderEstrategico: "Landing Page de Conversão",
    comparisonRows: [
      {
        criterio: "Foco do Visitante",
        comum: "Vários menus, links externos e distrações que tiram o cliente do funil.",
        estrategico: "Sem fugas: narrativa linear voltada 100% para gerar contato no WhatsApp.",
      },
      {
        criterio: "Relevância no Google Ads",
        comum: "Texto genérico que baixa a nota de qualidade e encarece o clique (CPC).",
        estrategico: "Headline e escopo espelhados na palavra-chave pesquisada pelo comprador.",
      },
      {
        criterio: "Prova Social e Objeções",
        comum: "Sem prints reais, avaliações ou FAQ respondendo as dúvidas de preço/prazo.",
        estrategico: "Bloco visual de provas reais, diferenciais e quebra imediata de objeções.",
      },
      {
        criterio: "Mensuração de Leads",
        comum: "Difícil saber qual anúncio gerou pedido de orçamento real.",
        estrategico: "Eventos de conversão tagueados por botão para otimização do algoritmo.",
      },
    ],
    pillarsTitle: "Arquitetura de uma Landing Page que paga o próprio tráfego",
    pillarsSubtitle:
      "Cada seção segue ordem psicológica comprovada para quem veio de uma busca urgente no Google.",
    pillars: [
      {
        num: "01",
        title: "Dobra Principal (Above the Fold) Matadora",
        desc: "Promessa clara do serviço, região atendida e botão visível logo nos primeiros 3 segundos sem precisar rolar a tela no celular.",
      },
      {
        num: "02",
        title: "Coerência Semântica com o Anúncio",
        desc: "Quando o título da página bate com a busca do cliente no Google, o tempo de permanência sobe e o custo por conversão cai.",
      },
      {
        num: "03",
        title: "Bloco de Prova Social e Credenciais",
        desc: "Espaço estruturado para avaliações reais do Google, fotos da operação e diferenciais técnicos que validam a escolha.",
      },
      {
        num: "04",
        title: "FAQ Estratégico Contra Curiosos",
        desc: "Perguntas frequentes que respondem dúvidas práticas antes mesmo da conversa, filtrando melhor quem chama no WhatsApp.",
      },
      {
        num: "05",
        title: "CTA WhatsApp com Contexto e Rastreamento",
        desc: "Mensagem inicial inteligente que já identifica o serviço clicado e envia evento direto para o Google Analytics 4 e Google Ads.",
      },
      {
        num: "06",
        title: "Performance Mobile Sem Gargalos",
        desc: "Layout pensado para abrir instantaneamente em dados móveis, onde está a maioria absoluta das buscas locais urgentes.",
      },
    ],
    faqs: [
      {
        q: "Qual a diferença prática entre uma landing page e um site institucional?",
        a: "O site institucional apresenta toda a empresa (Sobre, Blog, vários serviços). A landing page é uma página cirúrgica criada para receber tráfego pago de um serviço específico e converter o visitante em contato no WhatsApp sem distrações.",
      },
      {
        q: "Ter uma landing page realmente reduz o custo do meu Google Ads?",
        a: "Sim. O leilão do Google Ads avalia a 'Experiência na página de destino' (velocidade + relevância do conteúdo em relação à palavra-chave). Páginas otimizadas tendem a pagar menos por clique e converter um percentual maior de visitantes.",
      },
      {
        q: "Vocês escrevem os textos da landing page ou eu preciso mandar tudo pronto?",
        a: "Nós estruturamos toda a copy persuasiva de conversão a partir de uma entrevista rápida ou informações do seu negócio e perfil do Google, entregando a página com texto completo e revisado.",
      },
      {
        q: "Funciona para prestadores de serviço e clínicas que atendem pelo WhatsApp?",
        a: "É o modelo mais indicado para oficinas, clínicas médicas e odontológicas, advogados, desentupidoras, climatização e empresas locais onde o fechamento começa numa conversa de WhatsApp.",
      },
    ],
  },
  "/site-para-negocios-locais": {
    canonicalPath: "/site-para-negocios-locais",
    title: "Site para Negócios Locais com SEO Local e Google Meu Negócio | Leonardo Brasil",
    description:
      "Site desenvolvido para empresas locais conquistarem autoridade no Google Maps, organizarem serviços por especialidade e aumentarem agendamentos e orçamentos na região.",
    keywords:
      "site para negócios locais, site seo local, site integrado ao google meu negócio, site para empresas locais, site para clínica e prestador de serviço",
    badge: "Site Local · Autoridade Regional + Google Maps",
    h1: "Site para Negócios Locais desenhado para ",
    h1Highlight: "fortalecer seu Google Meu Negócio e dominar sua cidade",
    subheadline:
      "Quando o Google cruza um Perfil da Empresa bem otimizado com um site oficial que confirma endereço, telefone, bairro e serviços da mesma cidade, seu negócio ganha confiança algorítmica e fecha mais clientes locais.",
    directAnswer:
      "Um site para negócios locais multiplica o resultado do Google Meu Negócio porque funciona como prova oficial de entidade: confirma o mesmo Nome, Endereço e Telefone (NAP), detalha cada serviço com termos geográficos da cidade e oferece respostas diretas que o Google e as IAs utilizam para recomendar sua empresa.",
    ctaLabel: "Criar Site Integrado ao Meu Google Maps",
    waMessage:
      "Olá, Leonardo! Quero criar um site para meu negócio local totalmente integrado ao Google Meu Negócio e SEO da minha cidade.",
    serviceName: "Site para Negócios Locais com SEO Local",
    comparisonTitle: "Apenas Perfil do Maps vs. Perfil do Maps + Site Local Oficial",
    comparisonHeaderComum: "Empresa Sem Site (Só Perfil GMN)",
    comparisonHeaderEstrategico: "Perfil GMN + Site Local Integrado",
    comparisonRows: [
      {
        criterio: "Sinal de Autoridade (E-E-A-T)",
        comum: "Fica restrito às informações básicas da ficha do mapa.",
        estrategico: "Domínio próprio com CNPJ, Schema LocalBusiness e serviços detalhados.",
      },
      {
        criterio: "Descoberta por IAs (GEO)",
        comum: "Menos contexto textual para ChatGPT/Perplexity entenderem suas especialidades.",
        estrategico: "Páginas claras, tabelas e FAQs lidos diretamente por robôs de IA.",
      },
      {
        criterio: "Ranqueamento Orgânico Extra",
        comum: "Não participa dos resultados orgânicos abaixo do bloco do mapa.",
        estrategico: "Concorre tanto no Top 3 do Google Maps quanto na busca orgânica tradicional.",
      },
      {
        criterio: "Conversão do Cliente Exigente",
        comum: "Pacientes ou empresas maiores desconfiam de negócio sem site oficial.",
        estrategico: "Transmite porte profissional e fecha tickets médios mais altos.",
      },
    ],
    pillarsTitle: "Como o site local trabalha em sintonia com o seu mapa",
    pillarsSubtitle:
      "Consistência cadastral, páginas por especialidade e sinalização geográfica limpa.",
    pillars: [
      {
        num: "01",
        title: "Consistência NAP Exata (Nome, Endereço e Telefone)",
        desc: "Alinhamento técnico entre cabeçalho/rodapé do site, Schema.org e ficha do Google Meu Negócio para evitar ruído no algoritmo.",
      },
      {
        num: "02",
        title: "Seções Dedicadas por Serviço e Especialidade",
        desc: "Em vez de uma lista vaga, cada serviço principal tem descrição clara com termos que o cliente da sua cidade realmente pesquisa.",
      },
      {
        num: "03",
        title: "Conformidade Ética para Saúde e Direito (CFM/CFO/OAB)",
        desc: "Copy sóbria e informativa para consultórios médicos, odontológicos, psicológicos e escritórios de advocacia.",
      },
      {
        num: "04",
        title: "Preparado para Respostas de IA (AEO & GEO)",
        desc: "Blocos de resposta direta e FAQ estruturado para que ferramentas de IA identifiquem seu negócio como referência local confiável.",
      },
      {
        num: "05",
        title: "Conexão Nativa com Mapa e Rotas",
        desc: "Links claros para abrir localização no Google Maps, horários de atendimento e canal imediato de WhatsApp.",
      },
      {
        num: "06",
        title: "Pronto para Escalar com Anúncios",
        desc: "Se amanhã você quiser ligar o Google Ads, a base de conversão e rastreamento do site já estará pronta.",
      },
    ],
    faqs: [
      {
        q: "Ter um site ajuda meu perfil do Google Meu Negócio a subir no ranking?",
        a: "Sim. O link do site é um dos principais fatores de relevância e confiança do Perfil da Empresa no Google. Quando o site tem conteúdo coerente com a categoria do perfil, endereço e cidade, ele reforça o posicionamento no mapa.",
      },
      {
        q: "Minha empresa atende em domicílio ou área de cobertura sem loja física. Posso ter site?",
        a: "Com certeza. Estruturamos o site destacando a cidade e as regiões atendidas sem precisar expor endereço residencial, mantendo sinergia com perfis SAB (Área de Atendimento) no Google.",
      },
      {
        q: "Vocês também cuidam do meu Google Meu Negócio junto com o site?",
        a: "Sim. Você pode contratar o site isolado ou a entrega combinada (otimização do Google Meu Negócio + site profissional), garantindo 100% de integração técnica entre os dois.",
      },
    ],
  },
  "/criacao-de-site-e-google-ads": {
    canonicalPath: "/criacao-de-site-e-google-ads",
    title: "Criação de Site + Google Ads + Google Maps: Estrutura Completa | Leonardo Brasil",
    description:
      "Unifique criação de site de alta conversão, otimização de Google Meu Negócio e gestão de Google Ads em um único especialista para gerar previsibilidade de clientes no WhatsApp.",
    keywords:
      "criação de site e google ads, site mais tráfego pago, estrutura completa google meu negócio e google ads, consultor site e google ads",
    badge: "Ecossistema Completo · GMN + Site + Google Ads",
    h1: "Site Profissional + Google Ads + Google Maps: ",
    h1Highlight: "o tripé completo de clientes todos os dias",
    subheadline:
      "Pare de contratar um profissional para fazer o site, outro que não entende de conversão para mexer no Google Ads e deixar o Google Meu Negócio abandonado. Unifique a engenharia inteira sob a mesma direção técnica.",
    directAnswer:
      "A estrutura completa combina três pilares integrados: (1) Google Meu Negócio otimizado para captar demanda orgânica no mapa, (2) site rápido ou landing page construída para converter visitantes em contatos no WhatsApp e (3) gestão semanal de Google Ads fundo de funil com rastreamento real de retorno.",
    ctaLabel: "Montar Estrutura Completa no WhatsApp",
    waMessage:
      "Olá, Leonardo! Quero conversar sobre a estrutura completa integrando Criação de Site, Google Meu Negócio e Gestão de Google Ads.",
    serviceName: "Estrutura Completa: Site + Google Meu Negócio + Google Ads",
    comparisonTitle: "Fornecedores Separados vs. Engenharia Integrada Leonardo Brasil",
    comparisonHeaderComum: "Fornecedores Isolados",
    comparisonHeaderEstrategico: "Tripé Integrado (GMN + Site + Ads)",
    comparisonRows: [
      {
        criterio: "Responsabilidade",
        comum: "Gestor de tráfego culpa o site; quem fez o site culpa os anúncios.",
        estrategico: "Mesma mente técnica alinhando palavra-chave, anúncio, página e mapa.",
      },
      {
        criterio: "Índice de Qualidade Ads",
        comum: "Site não conversa com os grupos de anúncios, elevando o custo por lead.",
        estrategico: "Páginas e blocos espelhados nos termos exatos comprados na campanha.",
      },
      {
        criterio: "Dependência de Verba Paga",
        comum: "Se desligar os anúncios por um dia, os leads zeram completamente.",
        estrategico: "GMN + SEO do site continuam gerando contatos orgânicos todos os meses.",
      },
      {
        criterio: "Rastreamento Ponta a Ponta",
        comum: "Cliques perdidos sem saber o que virou orçamento no WhatsApp.",
        estrategico: "Eventos configurados do clique no anúncio até o botão de atendimento.",
      },
    ],
    pillarsTitle: "Como funciona a implantação do tripé na sua empresa",
    pillarsSubtitle:
      "Ordem lógica de execução para gerar tração rápida no curto prazo e ativo orgânico sólido no médio prazo.",
    pillars: [
      {
        num: "01",
        title: "Pilar 1 · Presença no Google Meu Negócio",
        desc: "Diagnóstico, correção de localização/verificação e otimização dos 6 pilares do seu perfil no Google Maps.",
      },
      {
        num: "02",
        title: "Pilar 2 · Site ou Landing Page de Conversão",
        desc: "Desenvolvimento rápido com copy direta, prova social, SEO Local técnico e botões de WhatsApp rastreados.",
      },
      {
        num: "03",
        title: "Pilar 3 · Gestão de Google Ads Fundo de Funil",
        desc: "Campanhas na Rede de Pesquisa + Extensão de Local no Maps com palavras-chave de compra imediata e negativação contínua.",
      },
      {
        num: "04",
        title: "Sinergia de Dados (GA4 + Search Console)",
        desc: "Os termos reais que mais convertem no Google Ads alimentam novas melhorias orgânicas no site e no seu perfil do Google.",
      },
      {
        num: "05",
        title: "Blindagem Geográfica e Horária",
        desc: "Exibição calibrada para o raio onde você atende com lucro e para os horários em que seu time responde rápido no WhatsApp.",
      },
      {
        num: "06",
        title: "Transparência Total de Contas e Ativos",
        desc: "Perfil do Google, domínio do site e conta do Google Ads ficam 100% em sua titularidade e nome.",
      },
    ],
    faqs: [
      {
        q: "Vale a pena fazer o site e o Google Ads com o mesmo especialista?",
        a: "Sim, porque elimina o maior gargalo do mercado local: anúncios levando tráfego pago caro para páginas que não foram pensadas para converter nem para dialogar com as palavras-chave da campanha.",
      },
      {
        q: "Em qual ordem vocês implantam o projeto?",
        a: "Primeiro organizamos e validamos o Perfil da Empresa no Google e construímos o site/landing page com rastreamento; com a casa pronta para converter, ativamos ou reestruturamos as campanhas de Google Ads.",
      },
      {
        q: "Atendem clínicas, oficinas mecânicas e empresas fora de Porto Alegre?",
        a: "Sim. Toda a engenharia de site, Google Meu Negócio e Google Ads é executada remotamente para negócios locais de qualquer cidade do Brasil.",
      },
    ],
  },
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export default function CriacaoSitesLanding() {
  const { pathname } = useLocation();
  const normalized = normalizePath(pathname);
  const config = VARIANTS[normalized] || VARIANTS["/criacao-de-sites"];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpenFaq(0);
  }, [normalized]);

  const canonicalUrl = `https://leobrasil.com.br${config.canonicalPath}`;
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(config.waMessage)}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: config.serviceName,
      description: config.description,
      url: canonicalUrl,
      provider: {
        "@type": "Organization",
        "@id": "https://leobrasil.com.br/#organization",
        name: "Leonardo Brasil",
      },
      areaServed: { "@type": "Country", name: "Brasil" },
      serviceType: "Criação de Sites Profissionais, Landing Pages e SEO Local",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: config.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://leobrasil.com.br" },
        { "@type": "ListItem", position: 2, name: config.serviceName, item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: config.title,
      url: canonicalUrl,
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#aeo-direct-answer"],
      },
    },
  ];

  return (
    <div className="min-h-screen bg-ink text-text font-sans selection:bg-accent selection:text-white">
      <SeoHead
        title={config.title}
        description={config.description}
        keywords={config.keywords}
        canonicalUrl={canonicalUrl}
        schema={schema}
      />

      <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 font-black text-lg tracking-tight text-text hover:text-accent transition-colors">
            <span className="w-2.5 h-2.5 rounded-full bg-accent"></span>
            Leonardo Brasil
          </Link>
          <nav className="hidden md:flex items-center gap-5 text-xs font-semibold text-muted">
            <Link to="/google-meu-negocio" className="hover:text-text transition-colors">Google Meu Negócio</Link>
            <Link to="/criacao-de-landing-page" className="hover:text-text transition-colors">Landing Pages</Link>
            <Link to="/google-ads" className="text-gold hover:text-gold-300 transition-colors">Google Ads</Link>
            <Link to="/auditoria-perfil-google" className="text-accent hover:text-accent-300 transition-colors">Raio-X Grátis</Link>
          </nav>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold bg-accent text-white px-4 py-2 rounded-full hover:bg-accent-600 transition-all shadow-lg shadow-accent/20"
          >
            Orçar Meu Site
          </a>
        </div>
      </header>

      <main>
        {/* HERO + RESPOSTA DIRETA AEO */}
        <section className="relative overflow-hidden border-b border-line py-20 md:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/20 via-ink to-ink -z-10" />
          <div className="mx-auto max-w-4xl px-5 text-center">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-300 bg-accent/10 px-4 py-1.5 rounded-full border border-accent/30 mb-6">
              {config.badge}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.08] text-balance">
              {config.h1}
              <span className="text-accent">{config.h1Highlight}</span>
            </h1>
            <p className="mt-6 text-base sm:text-xl text-muted leading-relaxed max-w-2xl mx-auto">
              {config.subheadline}
            </p>

            {/* BLOCO RESPOSTA DIRETA (AEO / GEO) */}
            <div
              id="aeo-direct-answer"
              className="mt-8 rounded-2xl border border-accent/30 bg-panel p-6 text-left shadow-xl"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
                Resposta Direta · Estratégia de Conversão e SEO
              </p>
              <p className="text-sm sm:text-base text-text leading-relaxed">
                {config.directAnswer}
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent text-white font-black text-base px-8 py-4 rounded-full hover:bg-accent-600 transition-all shadow-xl shadow-accent/25"
              >
                {config.ctaLabel} →
              </a>
              <CopyPhoneButton className="w-full sm:w-auto py-4" />
              <Link
                to="/google-ads"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-line bg-panel text-text font-bold text-base px-8 py-4 rounded-full hover:border-gold transition-all"
              >
                Ver Gestão de Google Ads
              </Link>
            </div>
          </div>
        </section>

        {/* TABELA COMPARATIVA AEO */}
        <section className="py-20 border-b border-line bg-panel/40">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Comparativo Direto</span>
              <h2 className="text-2xl sm:text-4xl font-black mt-2 text-text">
                {config.comparisonTitle}
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-line bg-panel">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line bg-panel-2 text-xs uppercase tracking-wider text-muted">
                    <th className="p-4 font-bold">Critério</th>
                    <th className="p-4 font-bold">{config.comparisonHeaderComum}</th>
                    <th className="p-4 font-bold text-accent-300">{config.comparisonHeaderEstrategico}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {config.comparisonRows.map((row) => (
                    <tr key={row.criterio} className="hover:bg-white/[0.02] transition-colors align-top">
                      <td className="p-4 font-bold text-text min-w-[180px]">{row.criterio}</td>
                      <td className="p-4 text-muted min-w-[230px] leading-relaxed">{row.comum}</td>
                      <td className="p-4 text-text min-w-[240px] leading-relaxed">{row.estrategico}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 6 PILARES TÉCNICOS */}
        <section className="py-20 border-b border-line bg-ink">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">Arquitetura de Resultado</span>
              <h2 className="text-2xl sm:text-4xl font-black mt-2 text-text">{config.pillarsTitle}</h2>
              <p className="mt-3 text-muted text-sm sm:text-base">{config.pillarsSubtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {config.pillars.map((item) => (
                <div key={item.num} className="rounded-2xl border border-line bg-panel p-6 hover:border-accent/40 transition-colors">
                  <span className="text-xs font-black text-accent">{item.num}</span>
                  <h3 className="text-lg font-bold text-text mt-2 mb-2">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CROSS-LINKING: SOLUÇÕES DE SITE + GOOGLE ADS + GMN */}
        <section className="py-16 border-b border-line bg-panel/40">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Soluções Integradas</span>
              <h2 className="text-2xl sm:text-3xl font-black mt-2 text-text">
                Site, Google Meu Negócio e Google Ads conectados
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link to="/criacao-de-sites" className="rounded-2xl border border-line bg-panel p-5 hover:border-accent transition-all group">
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent-300">Pilar Site</span>
                <h3 className="font-bold text-base text-text mt-1 group-hover:text-accent">Criação de Sites Profissionais</h3>
                <p className="text-xs text-muted mt-2 leading-relaxed">
                  Estrutura rápida, design escuro ou institucional sob medida e SEO Local para empresas locais.
                </p>
              </Link>

              <Link to="/criacao-de-landing-page" className="rounded-2xl border border-line bg-panel p-5 hover:border-accent transition-all group">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Conversão</span>
                <h3 className="font-bold text-base text-text mt-1 group-hover:text-emerald-300">Landing Page para Google Ads</h3>
                <p className="text-xs text-muted mt-2 leading-relaxed">
                  Página cirúrgica focada em reduzir o CPL dos seus anúncios e converter cliques no WhatsApp.
                </p>
              </Link>

              <Link to="/site-para-negocios-locais" className="rounded-2xl border border-line bg-panel p-5 hover:border-accent transition-all group">
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent-300">SEO Local</span>
                <h3 className="font-bold text-base text-text mt-1 group-hover:text-accent">Site para Negócios Locais</h3>
                <p className="text-xs text-muted mt-2 leading-relaxed">
                  NAP consistente, Schema LocalBusiness e conexão direta com o seu Perfil da Empresa no Google.
                </p>
              </Link>

              <Link to="/criacao-de-site-e-google-ads" className="rounded-2xl border border-gold/30 bg-gold/5 p-5 hover:border-gold transition-all group">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold">Tripé Completo</span>
                <h3 className="font-bold text-base text-text mt-1 group-hover:text-gold">Site + Google Ads + Maps</h3>
                <p className="text-xs text-muted mt-2 leading-relaxed">
                  Os três pilares implantados em sinergia sob a mesma direção técnica para gerar demanda diária.
                </p>
              </Link>

              <Link to="/otimizacao-google-meu-negocio" className="rounded-2xl border border-line bg-panel p-5 hover:border-accent transition-all group">
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent-300">Orgânico Maps</span>
                <h3 className="font-bold text-base text-text mt-1 group-hover:text-accent">Otimização Google Meu Negócio</h3>
                <p className="text-xs text-muted mt-2 leading-relaxed">
                  Reestruturação dos 6 pilares do seu Perfil no Google Maps para conquistar ligações e rotas.
                </p>
              </Link>

              <Link to="/auditoria-google-ads" className="rounded-2xl border border-line bg-panel p-5 hover:border-gold transition-all group">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold">Tráfego Pago</span>
                <h3 className="font-bold text-base text-text mt-1 group-hover:text-gold">Auditoria &amp; Gestão Google Ads</h3>
                <p className="text-xs text-muted mt-2 leading-relaxed">
                  Corte ralos de verba e direcione cliques compradores para o seu novo site ou landing page.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 border-b border-line bg-ink">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="text-2xl sm:text-3xl font-black text-center mb-10 text-text">
              Perguntas Frequentes
            </h2>
            <div className="space-y-3">
              {config.faqs.map((item, idx) => (
                <div key={item.q} className="rounded-2xl border border-line bg-panel overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-sm sm:text-base text-text hover:text-accent transition-colors"
                  >
                    <span>{item.q}</span>
                    <span className="text-accent text-lg shrink-0">{openFaq === idx ? "−" : "+"}</span>
                  </button>
                  {openFaq === idx && (
                    <p className="px-5 pb-5 -mt-1 text-sm text-muted leading-relaxed">{item.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ASSINATURA DE AUTORIDADE + CTA FINAL */}
        <section className="py-20 bg-panel/30">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <div className="rounded-3xl border border-accent/30 bg-panel p-8 sm:p-12">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Consultoria Direta</span>
              <h2 className="text-2xl sm:text-4xl font-black text-text mt-3">
                Pronto para ter um site profissional que realmente traz clientes?
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl mx-auto">
                Fale diretamente com <strong className="text-text">Leonardo Brasil</strong> (Especialista em Criação de Sites, Google Meu Negócio e Google Ads, CNPJ 65.993.728/0001-07, atendimento em todo o Brasil) pelo WhatsApp oficial <strong className="text-text">(51) 99673-7359</strong>.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-base font-black text-white hover:bg-accent-600 transition-all shadow-xl shadow-accent/25"
                >
                  Chamar no WhatsApp (51) 99673-7359 →
                </a>
                <Link
                  to="/auditoria-perfil-google"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-line bg-ink px-7 py-4 text-sm font-bold text-text hover:border-accent transition-all"
                >
                  Fazer Raio-X Gratuito do Perfil
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
