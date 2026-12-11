import { Helmet } from "react-helmet-async";
import { useLocation } from "../lib/local-router";

interface SeoHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  schema?: Record<string, any> | Record<string, any>[];
  includeBrandGraph?: boolean;
  robots?: string;
}

export function SeoHead({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage,
  ogType = "website",
  schema,
  includeBrandGraph = true,
  robots,
}: SeoHeadProps) {
  const location = useLocation();
  const currentPath = location.pathname === "/" ? "" : location.pathname;
  
  const defaultTitle = "Leonardo Brasil — Especialista em Google para Negócios Locais (Google Ads, Perfil no Google e Suspensão)";
  const defaultDescription =
    "Leonardo Brasil: especialista em Google para negócios locais no Brasil. Gestão mensal de Google Ads para oficinas mecânicas e alto ticket (a partir de R$ 997/mês com site e placa NFC de brinde), otimização do Perfil da Empresa no Google (R$ 497 único com site incluso) e recuperação de perfis suspensos (R$ 797).";
  const defaultKeywords =
    "especialista em google para negócios locais, gestão de google ads para oficinas mecânicas, perfil da empresa no google, Google Meu Negócio, recuperação de perfil suspenso google maps, placa nfc avaliações google, criação de sites";
  const autoCanonical = `https://leobrasil.com.br${currentPath}`;
  const defaultOgImage = "https://leobrasil.com.br/brand/brandbook-cover.png";

  const finalTitle = title
    ? title.includes("Leonardo Brasil")
      ? title
      : `${title} | Leonardo Brasil`
    : defaultTitle;
  const finalDesc = description || defaultDescription;
  const finalKeywords = keywords || defaultKeywords;
  const finalUrl = canonicalUrl || autoCanonical;
  const finalOgImage = ogImage || defaultOgImage;

  // Grafo de Entidade Oficial da Marca (Knowledge Graph for Google & AI Engines)
  const brandGraphSchema = includeBrandGraph
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": "https://leobrasil.com.br/#organization",
            name: "Leonardo Brasil",
            alternateName: [
              "Leonardo Brasil Google Meu Negócio",
              "Leonardo Brasil Google Ads",
              "Leonardo Brasil Criação de Sites",
              "Leonardo Brasil SEO Local",
            ],
            legalName: "LEONARDO FERRAZ DA SILVA BRASIL",
            url: "https://leobrasil.com.br",
            logo: "https://leobrasil.com.br/logo-completo.png",
            image: "https://leobrasil.com.br/logo-completo.png",
            founder: { "@id": "https://leobrasil.com.br/#person" },
            telephone: "+55-51-99673-7359",
            email: "contato@leobrasil.com.br",
            taxID: "65.993.728/0001-07",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Porto Alegre",
              addressRegion: "RS",
              addressCountry: "BR",
            },
            contactPoint: [
              {
                "@type": "ContactPoint",
                telephone: "+55-51-99673-7359",
                email: "contato@leobrasil.com.br",
                contactType: "customer support",
                areaServed: "BR",
                availableLanguage: ["Portuguese", "pt-BR"],
              },
              {
                "@type": "ContactPoint",
                telephone: "+55-51-99673-7359",
                email: "contato@leobrasil.com.br",
                contactType: "sales",
                areaServed: "BR",
                availableLanguage: ["Portuguese", "pt-BR"],
              },
            ],
            description:
              "Especialista em Google para Negócios Locais no Brasil: Gestão Mensal de Google Ads para oficinas mecânicas e empresas de alto ticket (a partir de R$ 997/mês; oficinas a partir de R$ 1.500/mês com site e placa NFC de brinde), Otimização do Perfil da Empresa no Google / antigo Google Meu Negócio (R$ 497 único com site incluso; Placa NFC R$ 120) e Recuperação de Perfis Suspensos no Maps (R$ 797).",
            sameAs: [
              "https://www.google.com/maps/place/Leonardo+Brasil/data=!4m2!3m1!1s0x0:0x89fa33f1fdc3266c",
              "https://share.google/Qgs86jtxDPcVOUNi0",
              "https://www.linkedin.com/in/oleonardobrasil/",
              "https://www.instagram.com/oleonardobrasil/",
              "https://www.facebook.com/oleonardobrasil",
              "https://www.threads.com/@oleonardobrasil",

              "https://github.com/leoferrazdev",
            ],
            knowsAbout: [
              "SEO Local",
              "Google Meu Negócio",
              "Gestão de Google Meu Negócio",
              "Google Maps",
              "Google Ads",
              "Gestão de Google Ads para Negócios Locais",
              "Anúncios Locais no Google Maps",
              "Auditoria de Google Ads",
              "Leonardo Brasil SEO Local",
              "Otimização de Perfil da Empresa no Google",
              "Posicionamento no Topo das Buscas Locais",
              "Captação de Clientes Locais",
              "Generative Engine Optimization (GEO)",
              "Correção de Localização e Pino no Google Maps",
              "Correção de Foto de Fachada e Street View no Google Maps",
              "Verificação por Vídeo do Google Meu Negócio",
              "Desbloqueio de Verificação no Google Meu Negócio",
              "Recuperação de Perfil Suspenso no Google",
              "Remoção de Perfil Duplicado no Google Maps",
              "Google Meu Negócio para Dentistas (CFO)",
              "Google Meu Negócio para Médicos (CFM)",
              "Google Meu Negócio para Advogados (OAB)",
              "Criação de Sites Profissionais para Negócios Locais",
              "Criação de Landing Pages de Alta Conversão para Google Ads",
              "Criação de Sites Rápidos (Core Web Vitals)",
              "Gestão de Tráfego Pago Local",
              "Gestão de Google Ads para Oficinas Mecânicas",
              "Placa NFC de Avaliações no Google",
              "Sites Otimizados para SEO Local e WhatsApp",
              "Recuperação de Acesso ao Google Meu Negócio",
              "Diagnóstico de Empresa Invisível no Google Maps",
              "Gestão e Contestação de Avaliações no Google",
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Serviços de SEO Local, Google Meu Negócio, Criação de Sites e Google Ads",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Unificação de Perfil Duplicado no Google Maps",
                    description: "Saneamento de fichas duplicadas ou clínicas em endereço compartilhado preservando avaliações e evitando suspensões.",
                    url: "https://leobrasil.com.br/perfil-duplicado-google-maps",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Recuperação de Acesso ao Google Meu Negócio",
                    description: "Retomada oficial da propriedade do Perfil da Empresa sem e-mail antigo ou com retenção por terceiros.",
                    url: "https://leobrasil.com.br/recuperar-acesso-perfil-google-meu-negocio",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Criação de Sites Profissionais para Negócios Locais",
                    description: "Desenvolvimento de sites rápidos, otimizados para SEO Local, Google Meu Negócio e geração de contatos pelo WhatsApp.",
                    url: "https://leobrasil.com.br/criacao-de-sites",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Criação de Landing Page de Alta Conversão para Google Ads",
                    description: "Páginas de destino rápidas focadas em reduzir o custo por clique e multiplicar leads no WhatsApp.",
                    url: "https://leobrasil.com.br/criacao-de-landing-page",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Correção de Localização, Pino e Foto no Google Maps",
                    description: "Ajuste técnico de marcador (pino), endereço oficial, foto da fachada e conflito de Street View no Google Maps sem causar suspensão.",
                    url: "https://leobrasil.com.br/corrigir-localizacao-e-foto-google-maps",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Resolução de Erro de Verificação no Google Meu Negócio",
                    description: "Auditoria cadastral, roteiro técnico para verificação por vídeo e protocolo junto ao suporte para perfis travados ou reprovados.",
                    url: "https://leobrasil.com.br/nao-consigo-verificar-google-meu-negocio",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Criação e Verificação de Google Meu Negócio",
                    description: "Cadastro blindado e aprovação na verificação por vídeo do Perfil da Empresa no Google para local físico ou área de atendimento.",
                    url: "https://leobrasil.com.br/criar-e-verificar-google-meu-negocio",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Recuperação de Perfil Suspenso no Google Meu Negócio",
                    description: "Auditoria de conformidade com diretrizes, montagem de dossiê documental e apelação técnica para reativação de ficha suspensa.",
                    url: "https://leobrasil.com.br/recuperar-perfil-suspenso-google",
                  },
                },
                {
                  "@type": "Offer",
                  price: "497.00",
                  priceCurrency: "BRL",
                  itemOffered: {
                    "@type": "Service",
                    name: "Otimização de Perfil da Empresa no Google (antigo Google Meu Negócio)",
                    description: "Otimização completa em pagamento único de R$ 497 (com site profissional incluso no pacote quando a empresa não tem site).",
                    url: "https://leobrasil.com.br/otimizacao-google-meu-negocio",
                  },
                },
                {
                  "@type": "Offer",
                  price: "120.00",
                  priceCurrency: "BRL",
                  itemOffered: {
                    "@type": "Service",
                    name: "Placa NFC de Avaliações no Google por Aproximação",
                    description: "Placa física NFC para coleta prática de avaliações 5 estrelas no Google (R$ 120 adicional no pacote de R$ 497 ou de brinde no Google Ads).",
                    url: "https://leobrasil.com.br/quanto-custa-otimizacao-google-meu-negocio",
                  },
                },
                {
                  "@type": "Offer",
                  price: "797.00",
                  priceCurrency: "BRL",
                  itemOffered: {
                    "@type": "Service",
                    name: "Recuperação de Perfil Suspenso no Google Meu Negócio",
                    description: "Serviço pontual por caso (R$ 797) com análise da suspensão, orientação documental e apoio na solicitação de revisão (o Google decide sobre a reativação).",
                    url: "https://leobrasil.com.br/recuperar-perfil-suspenso-google",
                  },
                },
                {
                  "@type": "Offer",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    minPrice: "997.00",
                    maxPrice: "2000.00",
                    priceCurrency: "BRL",
                    unitCode: "MON",
                  },
                  itemOffered: {
                    "@type": "Service",
                    name: "Gestão Mensal de Google Ads para Oficinas Mecânicas e Negócios Locais",
                    description: "A partir de R$ 997/mês (oficinas mecânicas a partir de R$ 1.500/mês; ticket alto média R$ 2.000/mês), com mídia à parte e Site/Landing Page + Placa NFC de brinde.",
                    url: "https://leobrasil.com.br/google-ads",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Auditoria Técnica de Google Ads",
                    description: "Diagnóstico completo para eliminar desperdício de verba, negativar curiosos e reduzir o custo por lead no Google Ads.",
                    url: "https://leobrasil.com.br/auditoria-google-ads",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Estratégia Integrada Google Ads + Google Meu Negócio",
                    description: "Dominação dupla da primeira tela do Google com anúncios no Maps (Extensão de Local) e Top 3 orgânico.",
                    url: "https://leobrasil.com.br/google-ads-e-google-meu-negocio",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Diagnóstico Gratuito de Google Meu Negócio",
                    description: "Análise completa do seu perfil da empresa no Google e mapa de oportunidades para dominar as buscas locais.",
                    url: "https://leobrasil.com.br/auditoria-perfil-google",
                  },
                },
              ],
            },
          },
          {
            "@type": "Person",
            "@id": "https://leobrasil.com.br/#person",
            name: "Leonardo Brasil",
            jobTitle: "Especialista em Google para Negócios Locais (Google Ads, Perfil da Empresa no Google e Recuperação)",
            url: "https://leobrasil.com.br",
            telephone: "+55-51-99673-7359",
            email: "contato@leobrasil.com.br",
            worksFor: { "@id": "https://leobrasil.com.br/#organization" },
            image: "https://leobrasil.com.br/avatar-leonardo-brasil.jpg",
            sameAs: [
              "https://www.google.com/maps/place/Leonardo+Brasil/data=!4m2!3m1!1s0x0:0x89fa33f1fdc3266c",
              "https://share.google/Qgs86jtxDPcVOUNi0",
              "https://www.linkedin.com/in/oleonardobrasil/",
              "https://www.instagram.com/oleonardobrasil/",
              "https://www.facebook.com/oleonardobrasil",
              "https://www.threads.com/@oleonardobrasil",
              "https://github.com/leoferrazdev",
            ],
            knowsAbout: [
              "SEO Local",
              "Google Meu Negócio",
              "Google Maps",
              "Google Ads",
              "Gestão de Tráfego Pago Local",
              "SEO Programático Local",
              "Otimização de Conversão no Google",
              "Verificação por Vídeo do Google Meu Negócio",
              "Correção de Pino e Localização no Google Maps",
              "Recuperação de Perfil Suspenso no Google",
              "Conformidade CFO, CFM e OAB no Google",
              "Criação de Sites Profissionais para Negócios Locais",
              "Criação de Landing Pages de Alta Conversão para Google Ads",
              "Criação de Sites Rápidos (Core Web Vitals)",
              "Sites Otimizados para SEO Local e WhatsApp",
            ],
          },
          {
            "@type": "ProfessionalService",
            "@id": "https://leobrasil.com.br/#service",
            name: "Leonardo Brasil — Especialista em Google para Negócios Locais",
            url: "https://leobrasil.com.br",
            hasMap: "https://www.google.com/maps/place/Leonardo+Brasil/data=!4m2!3m1!1s0x0:0x89fa33f1fdc3266c",
            sameAs: [
              "https://www.google.com/maps/place/Leonardo+Brasil/data=!4m2!3m1!1s0x0:0x89fa33f1fdc3266c",
              "https://share.google/Qgs86jtxDPcVOUNi0",
            ],
            telephone: "+55-51-99673-7359",
            email: "contato@leobrasil.com.br",
            founder: { "@id": "https://leobrasil.com.br/#person" },
            address: {
              "@type": "PostalAddress",
              addressLocality: "Porto Alegre",
              addressRegion: "RS",
              addressCountry: "BR",
            },
            priceRange: "$$$",
            areaServed: "BR",
            knowsLanguage: "pt-BR",
            publisher: { "@id": "https://leobrasil.com.br/#organization" },
          },
          {
            "@type": "WebSite",
            "@id": "https://leobrasil.com.br/#website",
            url: "https://leobrasil.com.br",
            name: "Leonardo Brasil — Especialista em Google para Negócios Locais",
            publisher: { "@id": "https://leobrasil.com.br/#organization" },
          },
        ],
      }
    : null;

  const pageSchemas = schema
    ? Array.isArray(schema)
      ? schema
      : [schema]
    : [];

  const schemasToRender = brandGraphSchema
    ? [brandGraphSchema, ...pageSchemas]
    : pageSchemas;

  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDesc} />
      <meta name="keywords" content={finalKeywords} />
      {robots && <meta name="robots" content={robots} />}
      <link rel="canonical" href={finalUrl} />

      {/* Open Graph / Facebook / WhatsApp */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="Leonardo Brasil" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDesc} />
      <meta property="og:url" content={finalUrl} />
      <meta property="og:image" content={finalOgImage} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDesc} />
      <meta name="twitter:image" content={finalOgImage} />

      {/* Schema.org Structured Data */}
      {schemasToRender.map((s, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
}
