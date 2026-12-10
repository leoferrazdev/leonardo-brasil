import { useEffect, useState } from "react";
import { Link, useLocation } from "../lib/local-router";
import { SeoHead } from "../components/SeoHead";
import { Footer } from "../components/Footer";
import { CopyPhoneButton } from "../components/CopyPhoneButton";

const WHATSAPP_NUMBER = "5551996737359";

interface PricingRow {
  modalidade: string;
  indicadoPara: string;
  escopo: string;
  formato: string;
}

interface PricingVariantConfig {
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
  tableTitle: string;
  rows: PricingRow[];
  criteriaTitle: string;
  criteria: { num: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

const VARIANTS: Record<string, PricingVariantConfig> = {
  "/quanto-custa-otimizacao-google-meu-negocio": {
    canonicalPath: "/quanto-custa-otimizacao-google-meu-negocio",
    title: "Quanto Custa Otimização de Google Meu Negócio? Escopo e Investimento | Leonardo Brasil",
    description:
      "Entenda quanto custa otimizar o Google Meu Negócio, a diferença entre projeto único e gestão mensal, o que realmente deve estar no escopo e como evitar falsas promessas.",
    keywords:
      "quanto custa otimização google meu negócio, preço google meu negócio, valor gestão google maps, quanto cobrar otimização perfil google, consultor google meu negócio preço",
    badge: "Guia AEO · Investimento em Google Meu Negócio",
    h1: "Quanto custa a ",
    h1Highlight: "otimização do Google Meu Negócio?",
    subheadline:
      "Compare projeto único, gestão mensal e recuperação de perfil suspenso para investir com clareza técnica — sem pagar mensalidade desnecessária nem cair em promessas artificiais.",
    directAnswer:
      "A otimização completa do Perfil da Empresa no Google (antigo Google Meu Negócio) custa R$ 497 em pagamento único (sem mensalidade) e já inclui criação de site profissional no mesmo valor de R$ 497 quando a empresa ainda não tem site, com Placa NFC de avaliações por aproximação opcional por R$ 120. Casos de recuperação de perfil suspenso ou verificação travada têm valor pontual de R$ 797 por caso.",
    ctaLabel: "Contratar Otimização por R$ 497",
    waMessage:
      "Olá, Leonardo! Li o guia de valores e quero contratar ou tirar dúvidas sobre a otimização de R$ 497 (com site incluso / Placa NFC).",
    serviceName: "Otimização de Perfil da Empresa no Google (R$ 497)",
    tableTitle: "Tabela de valores oficiais — Perfil da Empresa no Google e Resgate",
    rows: [
      {
        modalidade: "Otimização Completa + Site Incluso (se não tiver)",
        indicadoPara: "Empresas e consultórios que querem otimizar perfil, ficha e conta para subir no Maps",
        escopo: "6 pilares (NAP, categorias, SEO local, serviços, fotos, WhatsApp) + site profissional incluso para quem ainda não tem",
        formato: "R$ 497 pagamento único",
      },
      {
        modalidade: "Placa NFC de Avaliações no Google",
        indicadoPara: "Balcões, clínicas e oficinas que querem coletar avaliações 5 estrelas por aproximação",
        escopo: "Placa física configurada com link direto de avaliação da sua ficha no Google Maps",
        formato: "R$ 120 adicional (ou de brinde no Google Ads)",
      },
      {
        modalidade: "Recuperação de Perfil Suspenso / Verificação Travada",
        indicadoPara: "Fichas suspensas, desativadas ou travadas em vídeo/processamento (inclui área odonto e psico)",
        escopo: "Análise da suspensão, orientação documental/cadastral e apoio na solicitação de revisão (Google decide)",
        formato: "R$ 797 pontual por caso",
      },
      {
        modalidade: "Gestão Mensal de Google Ads + Site & NFC de Brinde",
        indicadoPara: "Oficinas mecânicas e empresas que querem pedidos diários de orçamento",
        escopo: "Campanhas fundo de funil + Site/LP de brinde + Placa NFC de brinde (gestão contínua do Maps à parte)",
        formato: "A partir de R$ 997/mês (oficinas R$ 1.500+)",
      },
    ],
    criteriaTitle: "4 critérios objetivos antes de contratar qualquer especialista",
    criteria: [
      {
        num: "01",
        title: "Desconfie de '1º lugar garantido'",
        desc: "Ninguém controla o algoritmo do Google por contrato. O posicionamento no Maps depende de relevância, distância do usuário e destaque — trabalhamos os sinais técnicos reais sem falsas promessas.",
      },
      {
        num: "02",
        title: "Titularidade 100% na sua conta Google",
        desc: "Você sempre permanece como Proprietário Principal do perfil. Nunca aceite que uma agência crie a ficha em um e-mail privado que não seja seu.",
      },
      {
        num: "03",
        title: "Sem compra de avaliações falsas",
        desc: "Pacotes de avaliações artificiais violam as diretrizes e derrubam o perfil. A captação deve vir de clientes reais com instrução ética.",
      },
      {
        num: "04",
        title: "Escopo voltado para ligações, rotas e WhatsApp",
        desc: "O objetivo não é estética do painel, mas transformar buscas locais na sua cidade em contatos comerciais mensuráveis.",
      },
    ],
    faqs: [
      {
        q: "Por que a otimização do Google Meu Negócio não exige mensalidade obrigatória?",
        a: "Porque grande parte do ganho estrutural vem da correção técnica inicial: categoria primária, categorias secundárias, consistência NAP, serviços, descrição SEO, fotos e links de conversão. A gestão mensal é opcional para quem quer manter cadência semanal contínua.",
      },
      {
        q: "Quanto custa otimizar o perfil de uma clínica, escritório ou oficina mecânica?",
        a: "A otimização completa do perfil, ficha e conta no Google custa R$ 497 em pagamento único (e já inclui o site profissional pelo mesmo valor se a empresa ainda não tiver site). Você pode adicionar a Placa NFC de avaliações por R$ 120. Se o perfil estiver suspenso ou travado na verificação, a análise e regularização custam R$ 797 pontuais pelo WhatsApp (51) 99673-7359.",
      },
      {
        q: "Quanto tempo depois do investimento começam os resultados?",
        a: "Muitos negócios percebem aumento nas interações (rotas, ligações e cliques no WhatsApp) entre duas e três semanas após a reestruturação completa e início da captação de avaliações.",
      },
      {
        q: "O serviço atende empresas fora de Porto Alegre?",
        a: "Sim. Atendemos remotamente profissionais liberais, clínicas e prestadores de serviços locais em todo o Brasil com o mesmo protocolo técnico.",
      },
    ],
  },
  "/quanto-custa-gestao-google-ads-local": {
    canonicalPath: "/quanto-custa-gestao-google-ads-local",
    title: "Quanto Custa Gestão de Google Ads para Negócios Locais? Guia Real | Leonardo Brasil",
    description:
      "Saiba quanto custa anunciar e contratar gestão profissional de Google Ads para negócios locais: separação entre verba de mídia, honorários e faixas ideais para gerar leads no WhatsApp.",
    keywords:
      "quanto custa gestão de google ads, preço gestor de tráfego google ads, quanto investir no google ads por dia, valor consultor google ads negócios locais",
    badge: "Guia AEO · Investimento em Google Ads Local",
    h1: "Quanto custa a ",
    h1Highlight: "gestão de Google Ads para negócios locais?",
    subheadline:
      "Entenda como funciona a divisão entre verba paga ao Google e honorários de gestão sênior — e descubra qual orçamento mínimo evita que sua campanha morra sem dados.",
    directAnswer:
      "A gestão mensal de Google Ads de Leonardo Brasil parte de R$ 997/mês (verba de anúncios paga à parte diretamente ao Google). Para oficinas mecânicas, o mínimo é R$ 1.500/mês; para segmentos de ticket médio alto, a média é R$ 2.000/mês. Todos os planos mensais de Google Ads incluem Site/Landing Page profissional DE BRINDE e Placa NFC de avaliações por aproximação DE BRINDE.",
    ctaLabel: "Solicitar proposta de Google Ads",
    waMessage:
      "Olá, Leonardo! Li o guia de preços de Google Ads e gostaria de solicitar uma proposta para minha empresa.",
    serviceName: "Gestão Mensal de Google Ads Local",
    tableTitle: "Tabela de honorários mensais (verba de anúncios paga direto ao Google à parte)",
    rows: [
      {
        modalidade: "Gestão Google Ads · Padrão Local",
        indicadoPara: "Prestadores de serviços e negócios locais buscando contatos no WhatsApp",
        escopo: "Planejamento, configuração, negativas semanais, acompanhamento de contatos + Site/LP de brinde + Placa NFC de brinde",
        formato: "A partir de R$ 997/mês + mídia",
      },
      {
        modalidade: "Gestão Google Ads · Oficinas Mecânicas",
        indicadoPara: "Oficinas e auto centers focados em revisão, manutenção, diagnóstico e serviços de margem",
        escopo: "Campanhas por serviço automotivo, acompanhamento de contatos/orçamentos + Site/LP de brinde + Placa NFC de brinde",
        formato: "A partir de R$ 1.500/mês + mídia",
      },
      {
        modalidade: "Gestão Google Ads · Ticket Médio Alto",
        indicadoPara: "Clínicas médicas/odonto, advocacia, energia solar e negócios de alto valor por cliente",
        escopo: "Estrutura avançada multi-campanha, rastreamento GA4/WhatsApp + Site/LP de brinde + Placa NFC de brinde",
        formato: "Em média R$ 2.000/mês + mídia",
      },
      {
        modalidade: "Auditoria Técnica Pontual / Otimização GMN",
        indicadoPara: "Quem precisa otimizar o perfil no Maps + site sem contratar mídia paga ainda",
        escopo: "Otimização completa do Perfil da Empresa no Google + site incluso (para quem não tem)",
        formato: "R$ 497 único (+ R$ 120 Placa NFC)",
      },
    ],
    criteriaTitle: "Por que contratar gestão barata sai caro no Google Ads",
    criteria: [
      {
        num: "01",
        title: "Conta 100% no seu CNPJ",
        desc: "Nunca aceitamos reter conta ou cobrar ágio em cima dos cliques. O saldo vai direto para o Google na sua conta própria.",
      },
      {
        num: "02",
        title: "Lista negativa desde o dia 1",
        desc: "Sem palavras-chave negativas e auditoria semanal de termos de pesquisa, até 40% da verba local vaza para buscas gratuitas, vagas ou cidades erradas.",
      },
      {
        num: "03",
        title: "Rastreamento real de WhatsApp",
        desc: "Medimos cliques de conversão no WhatsApp e telefone — não apenas impressões e cliques genéricos sem retorno.",
      },
      {
        num: "04",
        title: "Página de destino preparada",
        desc: "Se o anúncio manda para uma página lenta ou genérica, o CPC sobe. Alinhamos anúncio + landing page rápida.",
      },
    ],
    faqs: [
      {
        q: "O valor da gestão de Google Ads já inclui o dinheiro dos cliques do Google?",
        a: "Não. São duas faturas separadas por transparência total: o saldo dos anúncios você paga direto para o Google na sua conta; os honorários remuneram o trabalho semanal do gestor sênior.",
      },
      {
        q: "Posso começar anunciando no Google Ads com R$ 20 ou R$ 30 por dia?",
        a: "Sim, em muitos nichos locais e cidades de pequeno a médio porte, R$ 25 a R$ 50 por dia já permite rodar uma campanha cirúrgica focada no seu serviço de maior margem e no raio próximo ao seu negócio.",
      },
      {
        q: "Vocês trabalham com contrato de fidelidade longo?",
        a: "O trabalho é transparente e baseado em acompanhamento de resultados reais (qualidade dos termos de pesquisa, cliques no WhatsApp e custo por lead). Explicamos todas as condições antes do início pelo WhatsApp (51) 99673-7359.",
      },
      {
        q: "O Google Ads funciona sem eu ter site?",
        a: "Funciona melhor com uma landing page rápida. Sem site, você fica limitado e tende a pagar mais caro. Caso ainda não tenha, entregamos a landing page otimizada junto com a estratégia de campanha.",
      },
    ],
  },
  "/quanto-custa-criacao-de-site-profissional": {
    canonicalPath: "/quanto-custa-criacao-de-site-profissional",
    title: "Quanto Custa Criar um Site Profissional ou Landing Page? Guia Completo | Leonardo Brasil",
    description:
      "Compare custos, escopo e vantagens entre landing page para Google Ads, site institucional com SEO Local e combo completo com Google Meu Negócio — sem aluguel preso em agência.",
    keywords:
      "quanto custa criar um site profissional, quanto custa uma landing page, preço site para empresa local, valor criação de site seo local",
    badge: "Guia AEO · Investimento em Site & Landing Page",
    h1: "Quanto custa criar um ",
    h1Highlight: "site profissional ou landing page de conversão?",
    subheadline:
      "Entenda o que define o valor de um projeto web profissional para negócios locais e por que pagar por código próprio e SEO técnico evita retrabalho no Google Ads e no Maps.",
    directAnswer:
      "Criação de site não é vendida aqui como agência tradicional cara: quando a empresa ainda não tem site, ele vai INCLUSO no mesmo pagamento único de R$ 497 da Otimização do Perfil da Empresa no Google. Já quem contrata a Gestão Mensal de Google Ads (a partir de R$ 997/mês; oficinas a partir de R$ 1.500/mês) ganha o site/landing page profissional e uma Placa NFC de avaliações DE BRINDE.",
    ctaLabel: "Solicitar proposta com Site Incluso / Brinde",
    waMessage:
      "Olá, Leonardo! Vi como funciona o site incluso no pacote de R$ 497 / brinde no Google Ads e quero conversar sobre o meu negócio.",
    serviceName: "Site Integrado ao Perfil no Google e Google Ads",
    tableTitle: "Como você recebe seu site ou landing page profissional",
    rows: [
      {
        modalidade: "Site Incluso no Pacote Perfil Google (GMN)",
        indicadoPara: "Empresas que ainda não possuem site e precisam otimizar seu perfil no Maps",
        escopo: "Otimização completa do Perfil da Empresa no Google + site profissional rápido no mesmo pacote",
        formato: "R$ 497 pagamento único (tudo incluso)",
      },
      {
        modalidade: "Site / Landing Page de BRINDE no Google Ads",
        indicadoPara: "Oficinas mecânicas e empresas contratando Gestão Mensal de Google Ads",
        escopo: "Gestão mensal de Google Ads + site/landing page de conversão de brinde + Placa NFC de avaliações de brinde",
        formato: "De brinde na gestão (a partir de R$ 997/mês)",
      },
      {
        modalidade: "Placa NFC de Avaliações por Aproximação",
        indicadoPara: "Acelerar avaliações 5 estrelas reais no balcão junto com o pacote de R$ 497",
        escopo: "Placa NFC configurada para o link oficial de avaliação da empresa no Google",
        formato: "R$ 120 no pacote único (ou grátis no Ads)",
      },
      {
        modalidade: "Custos fixos após o site no ar",
        indicadoPara: "Manter domínio `.com.br` em nome da própria empresa",
        escopo: "Registro.br em sua titularidade direta, sem aluguel preso em agência",
        formato: "Sem mensalidade de site",
      },
    ],
    criteriaTitle: "O que torna um site barato extremamente caro depois",
    criteria: [
      {
        num: "01",
        title: "Template pesado em WordPress sem otimização",
        desc: "Sites lentos no 4G derrubam a nota de experiência da página no Google Ads e aumentam o valor de cada clique.",
      },
      {
        num: "02",
        title: "Texto genérico que não explica o que você resolve",
        desc: "Visitante de busca local decide em segundos. Escrevemos copy direta orientada a dor, prova e ação no WhatsApp.",
      },
      {
        num: "03",
        title: "Aluguel mensal disfarçado de criação",
        desc: "Modelos de assinatura onde você nunca é dono do site travam sua empresa. Aqui o ativo pertence a você.",
      },
      {
        num: "04",
        title: "Ausência de Schema.org e integração ao Mapa",
        desc: "Um site bem estruturado conversa diretamente com o seu Perfil da Empresa no Google e facilita recomendações em IAs.",
      },
    ],
    faqs: [
      {
        q: "Por que vocês não cobram mensalidade obrigatória pelo site pronto?",
        a: "Porque você paga pelo desenvolvimento e entrega do projeto. Depois de publicado na sua hospedagem e domínio, o site é seu ativo digital — mantendo apenas os custos diretos de domínio (Registro.br) e hospedagem.",
      },
      {
        q: "Preciso já ter textos e fotos profissionais para começar?",
        a: "Não. Nós conduzimos a estruturação completa dos textos comerciais e orientamos exatamente quais fotos reais da equipe, fachada ou serviço aumentam a confiança na página.",
      },
      {
        q: "Qual opção é melhor para mim agora: landing page ou site completo?",
        a: "Se sua prioridade imediata é rodar Google Ads para um serviço campeão e gerar WhatsApp rápido, comece com uma Landing Page de conversão. Se quer construir autoridade orgânica para vários serviços + Maps, o Site com SEO Local é o ideal.",
      },
    ],
  },
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export default function AeoPricingGuideLanding() {
  const { pathname } = useLocation();
  const normalized = normalizePath(pathname);
  const config = VARIANTS[normalized] || VARIANTS["/quanto-custa-otimizacao-google-meu-negocio"];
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
      serviceType: config.serviceName,
      offers: {
        "@type": "AggregateOffer",
        lowPrice: config.canonicalPath.includes("google-ads") ? "997.00" : "497.00",
        highPrice: config.canonicalPath.includes("google-ads") ? "2000.00" : "797.00",
        priceCurrency: "BRL",
      },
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
            <Link to="/otimizacao-google-meu-negocio" className="hover:text-text transition-colors">Google Meu Negócio</Link>
            <Link to="/criacao-de-sites" className="hover:text-text transition-colors">Criação de Sites</Link>
            <Link to="/google-ads" className="text-gold hover:text-gold-300 transition-colors">Google Ads</Link>
            <Link to="/auditoria-perfil-google" className="text-accent hover:text-accent-300 transition-colors">Raio-X Grátis</Link>
          </nav>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold bg-accent text-white px-4 py-2 rounded-full hover:bg-accent-600 transition-all shadow-lg shadow-accent/20"
          >
            Pedir Orçamento
          </a>
        </div>
      </header>

      <main>
        {/* HERO + RESPOSTA DIRETA AEO */}
        <section className="relative overflow-hidden border-b border-line py-20 md:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/15 via-ink to-ink -z-10" />
          <div className="mx-auto max-w-4xl px-5 text-center">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 px-4 py-1.5 rounded-full border border-gold/30 mb-6">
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
              className="mt-8 rounded-2xl border border-gold/30 bg-panel p-6 text-left shadow-xl"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
                Resposta Direta · Transparência de Investimento
              </p>
              <p className="text-sm sm:text-base text-text leading-relaxed">
                {config.directAnswer}
              </p>
            </div>
            <div className="mt-6 flex justify-center">
              <CopyPhoneButton />
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent text-white font-black text-base px-8 py-4 rounded-full hover:bg-accent-600 transition-all shadow-xl shadow-accent/25"
              >
                {config.ctaLabel} →
              </a>
              <Link
                to="/auditoria-perfil-google"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-line bg-panel text-text font-bold text-base px-8 py-4 rounded-full hover:border-accent transition-all"
              >
                Fazer Diagnóstico Gratuito
              </Link>
            </div>
          </div>
        </section>

        {/* TABELA DE MODALIDADES / ESCOPOS */}
        <section className="py-20 border-b border-line bg-panel/40">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Escopo x Modalidade</span>
              <h2 className="text-2xl sm:text-4xl font-black mt-2 text-text">{config.tableTitle}</h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-line bg-panel">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line bg-panel-2 text-xs uppercase tracking-wider text-muted">
                    <th className="p-4 font-bold">Modalidade</th>
                    <th className="p-4 font-bold">Indicado Para</th>
                    <th className="p-4 font-bold">O que Inclui</th>
                    <th className="p-4 font-bold text-gold">Formato / Referência</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {config.rows.map((row) => (
                    <tr key={row.modalidade} className="hover:bg-white/[0.02] transition-colors align-top">
                      <td className="p-4 font-bold text-text min-w-[200px]">{row.modalidade}</td>
                      <td className="p-4 text-muted min-w-[220px] leading-relaxed">{row.indicadoPara}</td>
                      <td className="p-4 text-text min-w-[240px] leading-relaxed">{row.escopo}</td>
                      <td className="p-4 text-gold font-semibold min-w-[190px] leading-relaxed">{row.formato}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4 CRITÉRIOS OBJETIVOS */}
        <section className="py-20 border-b border-line bg-ink">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">Critérios Objetivos</span>
              <h2 className="text-2xl sm:text-4xl font-black mt-2 text-text">{config.criteriaTitle}</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {config.criteria.map((c) => (
                <div key={c.num} className="rounded-2xl border border-line bg-panel p-6 hover:border-accent/40 transition-colors">
                  <span className="text-xs font-black text-accent">{c.num}</span>
                  <h3 className="text-lg font-bold text-text mt-2 mb-2">{c.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CROSS-LINKING: OS 3 GUIAS + SILOS PRINCIPAIS */}
        <section className="py-16 border-b border-line bg-panel/40">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Compare os 3 Pilares</span>
              <h2 className="text-2xl sm:text-3xl font-black mt-2 text-text">
                Guias de investimento e páginas de serviço
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link to="/quanto-custa-otimizacao-google-meu-negocio" className="rounded-2xl border border-line bg-panel p-5 hover:border-accent transition-all group">
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent-300">Guia GMN</span>
                <h3 className="font-bold text-base text-text mt-1 group-hover:text-accent">Quanto custa Google Meu Negócio?</h3>
                <p className="text-xs text-muted mt-2 leading-relaxed">Projeto único vs. mensalidade e resgate de perfil.</p>
              </Link>

              <Link to="/quanto-custa-gestao-google-ads-local" className="rounded-2xl border border-line bg-panel p-5 hover:border-gold transition-all group">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold">Guia Google Ads</span>
                <h3 className="font-bold text-base text-text mt-1 group-hover:text-gold">Quanto custa gestão de Google Ads?</h3>
                <p className="text-xs text-muted mt-2 leading-relaxed">Verba de mídia direta + honorários sênior.</p>
              </Link>

              <Link to="/quanto-custa-criacao-de-site-profissional" className="rounded-2xl border border-line bg-panel p-5 hover:border-emerald-400 transition-all group">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Guia Sites</span>
                <h3 className="font-bold text-base text-text mt-1 group-hover:text-emerald-300">Quanto custa criar um site profissional?</h3>
                <p className="text-xs text-muted mt-2 leading-relaxed">Landing Page vs. Site Local Completo sem aluguel.</p>
              </Link>

              <Link to="/otimizacao-google-meu-negocio" className="rounded-2xl border border-line bg-ink/70 p-5 hover:border-accent transition-all">
                <p className="font-bold text-sm text-text">Ver Otimização de Google Meu Negócio →</p>
              </Link>

              <Link to="/google-ads" className="rounded-2xl border border-line bg-ink/70 p-5 hover:border-gold transition-all">
                <p className="font-bold text-sm text-text">Ver Gestão de Google Ads Local →</p>
              </Link>

              <Link to="/criacao-de-sites" className="rounded-2xl border border-line bg-ink/70 p-5 hover:border-accent transition-all">
                <p className="font-bold text-sm text-text">Ver Criação de Sites Profissionais →</p>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 border-b border-line bg-ink">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="text-2xl sm:text-3xl font-black text-center mb-10 text-text">Perguntas Frequentes</h2>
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
            <div className="rounded-3xl border border-gold/30 bg-panel p-8 sm:p-12">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Proposta Sob Medida</span>
              <h2 className="text-2xl sm:text-4xl font-black text-text mt-3">
                Quer saber o investimento exato para o momento do seu negócio?
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl mx-auto">
                Fale diretamente com <strong className="text-text">Leonardo Brasil</strong> (Especialista em Google Meu Negócio, Criação de Sites e Google Ads, CNPJ 65.993.728/0001-07, atendimento remoto em todo o Brasil) pelo WhatsApp oficial <strong className="text-text">(51) 99673-7359</strong>.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-base font-black text-white hover:bg-accent-600 transition-all shadow-xl shadow-accent/25"
                >
                  Solicitar Proposta no WhatsApp (51) 99673-7359 →
                </a>
                <Link
                  to="/criacao-de-site-e-google-ads"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-line bg-ink px-7 py-4 text-sm font-bold text-text hover:border-gold transition-all"
                >
                  Ver Tripé Completo (Site + GMN + Ads)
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
