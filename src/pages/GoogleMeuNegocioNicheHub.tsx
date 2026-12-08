import React, { useEffect, useState } from "react";
import { Link, useParams, useLocation } from "../lib/local-router";
import { SeoHead } from "../components/SeoHead";
import { Footer } from "../components/Footer";
import { CopyPhoneButton } from "../components/CopyPhoneButton";
import locationsData from "../data/seoLocations.json";
import { NICHES } from "../data/niches";

const WHATSAPP_NUMBER = "5551996737359";

const WhatsAppIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.13c-.24.68-1.42 1.32-1.95 1.36-.5.04-.95.23-3.2-.67-2.7-1.07-4.42-3.83-4.55-4.01-.13-.18-1.1-1.46-1.1-2.78 0-1.32.69-1.97.94-2.24.24-.27.53-.33.7-.33.18 0 .35 0 .5.01.16.01.38-.06.6.46.24.55.8 1.9.87 2.04.07.13.12.29.02.47-.09.18-.14.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.28-.12.54.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.13.42.11.58-.07.16-.18.67-.78.85-1.05.18-.27.35-.22.6-.13.24.09 1.55.73 1.82.86.27.13.44.2.5.31.07.11.07.63-.17 1.32Z" />
  </svg>
);

export default function GoogleMeuNegocioNicheHub() {
  const { nicho } = useParams();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("TODOS");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [nicho]);

  const nicheInfo = locationsData.NICHES.find((n) => n.slug === nicho) || {
    nome: nicho || "Negócios Locais",
    slug: nicho || "geral"
  };

  let basePath = "/google-meu-negocio";
  let verticalBadge = "Especialista em Google Meu Negócio";
  let verticalPrefix = "Google Meu Negócio para ";
  let verticalTitle = `Google Meu Negócio para ${nicheInfo.nome} no Brasil`;
  let verticalDesc = `Encontre a consultoria de otimização de Google Meu Negócio e presença no Google Maps para ${nicheInfo.nome} na sua cidade e estado.`;

  if (location.pathname.startsWith("/otimizacao-google-meu-negocio")) {
    basePath = "/otimizacao-google-meu-negocio";
    verticalBadge = "Otimização & Gestão de Google Maps";
    verticalPrefix = "Otimização de Google Meu Negócio para ";
    verticalTitle = `Otimização de Google Meu Negócio para ${nicheInfo.nome} no Brasil`;
    verticalDesc = `Encontre serviços especializados de otimização de Perfil da Empresa no Google Maps para ${nicheInfo.nome} na sua cidade e estado. Suba para o Top 3 das buscas locais.`;
  } else if (location.pathname.startsWith("/consultor-google-meu-negocio")) {
    basePath = "/consultor-google-meu-negocio";
    verticalBadge = "Consultor Especialista Google Meu Negócio";
    verticalPrefix = "Consultoria de Google Meu Negócio para ";
    verticalTitle = `Consultor Google Meu Negócio para ${nicheInfo.nome} no Brasil`;
    verticalDesc = `Contrate consultoria especializada em Google Meu Negócio e presença local para ${nicheInfo.nome} na sua cidade e estado com Leonardo Brasil.`;
  } else if (location.pathname.startsWith("/especialista-google-maps")) {
    basePath = "/especialista-google-maps";
    verticalBadge = "Especialista em Google Maps & SEO Local";
    verticalPrefix = "Especialista em Google Maps para ";
    verticalTitle = `Especialista em Google Maps para ${nicheInfo.nome} no Brasil`;
    verticalDesc = `Encontre especialista dedicado em Google Maps para colocar ${nicheInfo.nome} no Top 3 da sua cidade e estado.`;
  }

  const detailedNiche = NICHES.find((n) => n.slug === nicho);
  const activeWaMessage = detailedNiche?.waMessage || `Olá, Leonardo! Tenho um negócio no segmento de ${nicheInfo.nome} e quero posicionar meu perfil no topo do Google Maps.`;
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(activeWaMessage)}`;

  const canonicalUrl = `https://leobrasil.com.br${basePath}/${nicho}`;

  const allCities = locationsData.TARGET_CITIES;
  const statesList = ["TODOS", ...Array.from(new Set(allCities.map((c) => c.estado.toUpperCase()))).sort()];

  const filteredCities = allCities.filter((c) => {
    const matchesState = selectedState === "TODOS" || c.estado.toUpperCase() === selectedState;
    const matchesSearch =
      searchTerm.trim() === "" ||
      c.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.estado.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesState && matchesSearch;
  });

  // Agrupa cidades por estado
  const citiesByState = filteredCities.reduce((acc, c) => {
    const uf = c.estado.toUpperCase();
    if (!acc[uf]) acc[uf] = [];
    acc[uf].push(c);
    return acc;
  }, {} as Record<string, typeof allCities>);

  const sortedUFs = Object.keys(citiesByState).sort();

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      "url": canonicalUrl,
      "name": verticalTitle,
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["#aeo-direct-answer", "h1"]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": verticalTitle,
      "description": verticalDesc,
      "url": canonicalUrl,
      "provider": {
        "@type": "Organization",
        "@id": "https://leobrasil.com.br/#organization",
        "name": "Leonardo Brasil"
      },
      "areaServed": { "@type": "Country", "name": "Brasil" },
      "serviceType": `Google Meu Negócio para ${nicheInfo.nome}`
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Início", "item": "https://leobrasil.com.br" },
        { "@type": "ListItem", "position": 2, "name": "Google Meu Negócio", "item": "https://leobrasil.com.br/google-meu-negocio" },
        { "@type": "ListItem", "position": 3, "name": nicheInfo.nome, "item": canonicalUrl }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-ink text-text font-sans">
      <SeoHead
        title={`${verticalTitle} | Leonardo Brasil`}
        description={verticalDesc}
        canonicalUrl={canonicalUrl}
        schema={schema}
      />

      <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-black text-lg tracking-tight text-text hover:text-accent transition-colors">
            <span className="w-2.5 h-2.5 rounded-full bg-accent"></span>
            Leonardo Brasil
          </Link>
          <div className="hidden sm:flex items-center gap-4">
            <Link to="/auditoria-perfil-google" className="text-xs font-semibold text-accent hover:underline">
              Raio-X Gratuito
            </Link>
            <Link to="/recuperar-perfil-suspenso-google" className="text-xs font-semibold text-red-400 hover:text-red-300 transition-colors">
              Perfil Suspenso?
            </Link>
            <Link to="/cidades" className="text-xs font-semibold text-muted hover:text-text transition-colors">
              Cidades Atendidas
            </Link>
            <Link to="/" className="text-xs font-semibold text-muted hover:text-text transition-colors">
              Início
            </Link>
          </div>
        </div>
      </header>

      <main className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          {/* HEADER DO NICHO */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
              {verticalBadge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-text mt-4">
              {verticalPrefix}
              <span className="text-accent-400">
                {nicheInfo.nome}
              </span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-muted">
              {detailedNiche?.subheadline || "Selecione seu estado e cidade abaixo para ver como Leonardo Brasil estrutura o Perfil da Empresa no Google Maps para atrair clientes particulares na sua região."}
            </p>

            {/* RESPOSTA DIRETA AEO/GEO */}
            <div id="aeo-direct-answer" className="mt-6 rounded-2xl border border-accent/30 bg-panel p-5 text-left">
              <p className="text-xs font-bold uppercase tracking-widest text-gold mb-1.5">
                Resposta Direta · Google Meu Negócio + Site + Google Ads para {nicheInfo.nome}
              </p>
              <p className="text-xs sm:text-sm text-text leading-relaxed">
                <strong>Leonardo Brasil</strong> atua remotamente em todo o Brasil otimizando perfis de <strong>{nicheInfo.nome}</strong> no Google Maps (categorias, SEO local, fachada, avaliações e WhatsApp), integrando com criação de sites rápidos e campanhas de Google Ads de alta intenção. Contato direto: <strong>(51) 99673-7359</strong>.
              </p>
            </div>

            {/* CTA DIRETO WHATSAPP & RAIO-X */}
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent/90 text-white font-bold text-sm sm:text-base transition-all shadow-lg shadow-accent/20 hover:scale-[1.02]"
              >
                <WhatsAppIcon className="w-5 h-5 text-white" />
                <span>{detailedNiche?.ctaText || `Falar com Leonardo sobre ${nicheInfo.nome}`}</span>
              </a>
              <CopyPhoneButton className="w-full sm:w-auto rounded-xl py-3.5" />
              <Link
                to="/auditoria-perfil-google"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-line bg-panel hover:bg-panel/80 text-text font-semibold text-sm transition-all"
              >
                <span>Fazer Raio-X Gratuito</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                to={`/google-ads/${nicho}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-gold/40 bg-gold/10 hover:bg-gold/20 text-gold font-bold text-sm transition-all"
              >
                <span>Google Ads para {nicheInfo.nome}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                to="/criacao-de-sites"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-bold text-sm transition-all"
              >
                <span>Site Profissional & Landing Page</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* BUSCA E FILTROS */}
          <div className="mb-12 flex flex-col sm:flex-row gap-4 items-center justify-between bg-panel p-4 rounded-2xl border border-line">
            <input
              type="text"
              placeholder="Digite o nome da sua cidade..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:max-w-xs bg-ink border border-line rounded-xl px-4 py-2.5 text-sm text-text focus:outline-none focus:border-accent"
            />
            <div className="flex flex-wrap gap-1.5 items-center justify-center" aria-label="Filtrar cidades por estado">
              {statesList.map((uf) => (
                <button
                  key={uf}
                  onClick={() => setSelectedState(uf)}
                  aria-pressed={selectedState === uf}
                  className={`min-h-10 px-3 py-1 text-xs font-bold rounded-lg transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    selectedState === uf
                      ? "bg-accent text-white"
                      : "bg-ink border border-line text-muted hover:text-text"
                  }`}
                >
                  {uf}
                </button>
              ))}
            </div>
          </div>

          {/* LISTAGEM POR ESTADO */}
          <div className="space-y-10">
            {sortedUFs.map((uf) => (
              <section key={uf} className="border border-line rounded-2xl p-6 bg-panel/30">
                <h2 className="text-xl font-bold text-accent mb-4 border-b border-line pb-2 flex items-center gap-2">
                  <span>Estado: {uf}</span>
                  <span className="text-xs font-normal text-muted">({citiesByState[uf].length} cidades)</span>
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                  {citiesByState[uf].slice(0, 40).map((city) => (
                    <Link
                      key={city.cidade}
                      to={`${basePath}/${nicho}/${city.estado}/${city.cidade}`}
                      className="p-2.5 rounded-lg border border-line/40 bg-panel/60 hover:border-accent hover:bg-panel transition-all text-xs font-medium text-muted hover:text-text truncate"
                      title={`${nicheInfo.nome} em ${city.nome} - ${uf}`}
                    >
                      {city.nome}
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
