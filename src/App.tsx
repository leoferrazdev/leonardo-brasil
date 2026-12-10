import { useState } from "react";
import { ClipboardCheck, Globe, Info, MapPin, Megaphone, Nfc, Phone, Search, ShieldAlert, Star } from "lucide-react";
import { Link } from "./lib/local-router";
import { SeoHead } from "./components/SeoHead";
import { Footer } from "./components/Footer";
import { CopyPhoneButton } from "./components/CopyPhoneButton";
import { ThemeToggle } from "./components/ThemeToggle";
import locationsData from "./data/seoLocations.json";
import { LOCATIONS } from "./data/locations";

// WhatsApp pessoal do Leonardo Brasil (só dígitos, DDI 55).
const WHATSAPP_NUMBER = "5551996737359";

const waLink = (msg: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const WA_ADS_OFICINA = waLink("Olá, Leonardo! Tenho uma oficina mecânica e gostaria de conversar sobre gestão de Google Ads.");
const WA_SUSP_ANALISE = waLink("Olá, Leonardo! O Perfil da Empresa no Google foi suspenso e gostaria de solicitar uma análise.");
const WA_OTIMIZACAO_497 = waLink("Olá, Leonardo! Quero contratar a otimização do Perfil da Empresa no Google por R$ 497 (pagamento único).");
const WA_ADS_GERAL = waLink("Olá, Leonardo! Quero solicitar proposta de gestão mensal de Google Ads (com site e placa NFC de brinde).");
const WA_DIAG = waLink("Olá, Leonardo! Quero uma avaliação do Google Ads ou do Perfil da Empresa no Google da minha empresa.");
const WA_INFO = waLink("Olá, Leonardo! Gostaria de solicitar uma proposta para minha empresa aparecer no Google.");

// --- Ícones inline ---
const WhatsApp = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.13c-.24.68-1.42 1.32-1.95 1.36-.5.04-.95.23-3.2-.67-2.7-1.07-4.42-3.83-4.55-4.01-.13-.18-1.1-1.46-1.1-2.78 0-1.32.69-1.97.94-2.24.24-.27.53-.33.7-.33.18 0 .35 0 .5.01.16.01.38-.06.6.46.24.55.8 1.9.87 2.04.07.13.12.29.02.47-.09.18-.14.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.28-.12.54.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.13.42.11.58-.07.16-.18.67-.78.85-1.05.18-.27.35-.22.6-.13.24.09 1.55.73 1.82.86.27.13.44.2.5.31.07.11.07.63-.17 1.32Z" />
  </svg>
);
const Arrow = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const Check = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
);
const Chevron = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
);

const PILARES = [
  { n: "01", nome: "Auditoria & Consistência NAP", desc: "Alinhamento exato de Nome, Endereço e Telefone em todas as fontes da web para gerar máxima relevância perante o algoritmo do Google." },
  { n: "02", nome: "Categorias Estratégicas", desc: "Configuração precisa da categoria primária e secundárias que concentram o maior volume de buscas de clientes prontos para comprar." },
  { n: "03", nome: "SEO Local na Descrição", desc: "Texto persuasivo de 750 caracteres estruturado com palavras-chave geográficas para responder às pesquisas e resumos de IA (Google AI Overviews)." },
  { n: "04", nome: "Catálogo de Serviços & Preços", desc: "Apresentação clara de tudo o que você oferece, com fotos, diferenciais e links diretos para agendamento ou orçamento no WhatsApp." },
  { n: "05", nome: "Fotos & Vídeos Georreferenciados", desc: "Direcionamento e organização de imagens do ambiente, equipe e serviços que aumentam cliques e engajamento visual no Google Maps." },
  { n: "06", nome: "Kit de Avaliações 5 Estrelas", desc: "Estratégia e links curtos para transformar clientes atendidos em dezenas de avaliações positivas, blindando a reputação contra concorrentes." },
];

const PASSOS = [
  { t: "1. Diagnóstico Gratuito", d: "Você me chama no WhatsApp e eu avalio seu perfil no Google Maps, apontando exatamente o que está afastando clientes." },
  { t: "2. Otimização Cirúrgica", d: "Executo a revisão completa: categorias, catálogo, textos, fotos, horários e conexão direta com seu WhatsApp." },
  { t: "3. Tração & Autoridade", d: "Seu perfil sobe posições no Maps, atrai ligações e você recebe o kit prático para continuar conquistando avaliações 5 estrelas." },
];

const FAQ = [
  {
    q: "Quanto custa a gestão mensal de Google Ads para oficinas mecânicas e empresas?",
    a: "A gestão mensal de Google Ads custa a partir de R$ 997/mês (verba de cliques paga à parte direto ao Google). Para oficinas mecânicas, a gestão parte de R$ 1.500/mês; em negócios com ticket médio alto por serviço ou produto, a média é R$ 2.000/mês. Ao contratar a gestão mensal de Google Ads, você ganha o site/landing page profissional de brinde e mais uma placa NFC de avaliações no Google por aproximação também de brinde.",
  },
  {
    q: "O que está incluído na otimização de R$ 497 do Perfil da Empresa no Google?",
    a: "Por R$ 497 em pagamento único (sem mensalidade), executo a otimização completa do perfil, ficha e conta no Google (antigo Google Meu Negócio): auditoria NAP, categorias, SEO na descrição, catálogo de serviços, fotos e integração ao WhatsApp. Se a sua empresa ainda não tem site, o site vai incluso no mesmo pacote de R$ 497. A placa NFC de avaliações por aproximação pode ser incluída por R$ 120.",
  },
  {
    q: "Como funciona a recuperação de perfil suspenso no Google Maps e quanto custa?",
    a: "O atendimento começa pela análise técnica da suspensão, com investimento pontual de R$ 500 por caso (sem mensalidade). Inclui diagnóstico da diretriz violada, orientação sobre correções ou documentação (CNPJ, fachada, contas) e apoio completo na solicitação de revisão ao suporte — sempre com clareza de que a decisão final sobre a reativação cabe ao Google.",
  },
  {
    q: "Na gestão de Google Ads, você também atende os clientes ou faz os orçamentos?",
    a: "Não — tratamos contatos, orçamentos e serviços fechados como etapas distintas. Minha gestão cobre planejamento, configuração, negativação semanal, ajustes e acompanhamento dos contatos gerados (e dos orçamentos/fechamentos quando a oficina ou empresa compartilha esses dados). A equipe da empresa cuida do atendimento, dos orçamentos e do fechamento.",
  },
  {
    q: "Você garante a 1ª posição no Google Maps ou um número fixo de vendas?",
    a: "Nenhum profissional sério pode garantir posição fixa ou volume fechado de vendas, pois o Google considera distância, leilão e o atendimento comercial de cada empresa. O que entrego é método técnico oficial para colocar seu negócio entre os resultados mais relevantes na Pesquisa Google, no Maps e nas recomendações de IA.",
  },
];

const NAV = [
  { id: "planos", label: "Planos e Preços", mobileLabel: "Planos e Preços" },
  { id: "pilares", label: "O que faço", mobileLabel: "O que faço no seu Perfil" },
  { id: "especialidades", label: "Especialidades", mobileLabel: "Especialidades" },
  { id: "faq", label: "FAQ", mobileLabel: "FAQ" },
];

export default function App() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState<number | null>(0);

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://leobrasil.com.br/#webpage",
    url: "https://leobrasil.com.br",
    name: "Leonardo Brasil — Especialista em Google para Negócios Locais (Google Ads, Perfil da Empresa no Google e Recuperação)",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#aeo-direct-answer", "h1"],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const niches = locationsData.NICHES;
  const topCities = LOCATIONS.filter(l => 
    ["sao-paulo", "rio-de-janeiro", "belo-horizonte", "curitiba", "porto-alegre", "balneario-camboriu", "florianopolis", "campinas"].includes(l.slug)
  );

  return (
    <div className="min-h-screen bg-ink text-text overflow-x-hidden selection:bg-accent selection:text-white">
      <SeoHead
        title="Leonardo Brasil — Especialista em Google para Negócios Locais (Google Ads, Perfil no Google e Suspensão)"
        description="Leonardo Brasil: gestão mensal de Google Ads para oficinas mecânicas e alto ticket (a partir de R$ 997/mês com site e placa NFC de brinde), otimização do Perfil da Empresa no Google (R$ 497 único com site incluso) e recuperação de perfis suspensos (R$ 500)."
        keywords="especialista em google para negócios locais, gestão de google ads para oficinas mecânicas, perfil da empresa no google, otimização google meu negócio 497, recuperar perfil suspenso google maps, placa nfc avaliações google"
        canonicalUrl="https://leobrasil.com.br"
        schema={[webPageSchema, faqSchema]}
      />

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 font-extrabold tracking-tight hover:text-accent transition-colors whitespace-nowrap flex-shrink-0">
            <span className="grid place-items-center w-8 h-8 rounded-lg bg-accent/15 border border-accent/30">
              <svg viewBox="0 0 48 48" className="w-[18px] h-[18px]" fill="none"><rect x="6" y="9" width="36" height="9" rx="4" fill="#1a73e8" opacity="0.45" /><rect x="13" y="21" width="22" height="9" rx="4" fill="#1a73e8" opacity="0.75" /><rect x="20" y="33" width="8" height="9" rx="4" fill="#1a73e8" /></svg>
            </span>
            Leonardo Brasil
          </Link>

          <nav className="hidden lg:flex items-center gap-3 xl:gap-4">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={(e) => scrollTo(e, n.id)} className="whitespace-nowrap text-xs xl:text-sm font-medium text-muted hover:text-text transition-colors">{n.label}</a>
            ))}
            <Link to="/google-ads/oficinas-mecanicas" className="whitespace-nowrap text-xs xl:text-sm font-bold text-gold hover:opacity-80 transition-colors">
              Google Ads Oficinas
            </Link>
            <Link to="/recuperar-perfil-suspenso-google" className="whitespace-nowrap text-xs xl:text-sm font-semibold text-red-500 hover:text-red-400 transition-colors">Perfil Suspenso?</Link>
            <Link to="/auditoria-perfil-google" className="whitespace-nowrap text-xs xl:text-sm font-bold text-accent hover:opacity-80 transition-colors flex items-center gap-1.5">
              <span>Raio-X</span>
              <span className="text-[10px] uppercase tracking-wider bg-accent/15 px-1.5 py-0.5 rounded text-accent font-extrabold">Grátis</span>
            </Link>
            <Link to="/blog" className="whitespace-nowrap text-xs xl:text-sm font-medium text-muted hover:text-text transition-colors">Blog</Link>
            <Link to="/about" className="whitespace-nowrap text-xs xl:text-sm font-medium text-muted hover:text-text transition-colors">Sobre</Link>
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
            <ThemeToggle />
            <a href={WA_INFO} target="_blank" rel="noreferrer" className="whitespace-nowrap inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 xl:px-5 xl:py-2.5 text-xs xl:text-sm font-semibold text-white hover:bg-accent-600 transition-all active:scale-95 shadow-lg shadow-accent/25">
              Solicitar Proposta <Arrow className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
            </a>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle compact />
            <button className="p-2 -mr-2 text-muted" onClick={() => setMenu(!menu)} aria-label="Menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">{menu ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}</svg>
            </button>
          </div>
        </div>

        {menu && (
          <div className="lg:hidden border-t border-line bg-ink px-5 py-6 flex flex-col gap-4">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={(e) => scrollTo(e, n.id)} className="text-base font-medium text-text hover:text-accent transition-colors">{n.mobileLabel || n.label}</a>
            ))}
            <Link to="/google-ads/oficinas-mecanicas" onClick={() => setMenu(false)} className="text-base font-bold text-gold transition-colors border-t border-line/60 pt-3">
              Google Ads para Oficinas Mecânicas
            </Link>
            <Link to="/google-ads" onClick={() => setMenu(false)} className="text-base font-semibold text-text hover:text-accent transition-colors">
              Gestão de Google Ads (a partir de R$ 997/mês)
            </Link>
            <Link to="/otimizacao-google-meu-negocio" onClick={() => setMenu(false)} className="text-base font-semibold text-text hover:text-accent transition-colors">
              Otimização Perfil Google (R$ 497 único)
            </Link>
            <Link to="/recuperar-perfil-suspenso-google" onClick={() => setMenu(false)} className="text-base font-medium text-red-500">Perfil Suspenso no Google? (R$ 500)</Link>
            <Link to="/auditoria-perfil-google" onClick={() => setMenu(false)} className="text-base font-bold text-accent flex items-center justify-between py-1">
              <span>Fazer Raio-X do Perfil</span>
              <span className="text-[10px] uppercase tracking-wider bg-accent/15 px-2 py-0.5 rounded text-accent font-extrabold">Grátis</span>
            </Link>
            <Link to="/cidades" onClick={() => setMenu(false)} className="text-base font-medium text-muted hover:text-text transition-colors">Cidades Atendidas</Link>
            <Link to="/blog" onClick={() => setMenu(false)} className="text-base font-medium text-muted hover:text-text transition-colors">Blog</Link>
            <Link to="/about" onClick={() => setMenu(false)} className="text-base font-medium text-muted hover:text-text transition-colors">Sobre Leonardo Brasil</Link>
            <Link to="/contact" onClick={() => setMenu(false)} className="text-base font-medium text-muted hover:text-text transition-colors">Contato</Link>
            <a href={WA_INFO} target="_blank" rel="noreferrer" className="mt-2 inline-flex justify-center items-center gap-2 rounded-full bg-accent px-5 py-3.5 font-bold text-white shadow-lg shadow-accent/20">Solicitar Proposta <Arrow className="w-5 h-5" /></a>
          </div>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="relative">
          <div className="absolute inset-0 pointer-events-none opacity-60 dark:opacity-100" style={{ background: "radial-gradient(60% 50% at 70% 0%, rgba(26,115,232,0.10), transparent 60%), radial-gradient(50% 40% at 10% 20%, rgba(251,188,4,0.08), transparent 60%)" }} />
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 lg:pt-16 lg:pb-20 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-panel px-3.5 py-1.5 text-xs font-bold text-text shadow-sm">
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-[#1a73e8]" />
                  <span className="w-2 h-2 rounded-full bg-[#ea4335]" />
                  <span className="w-2 h-2 rounded-full bg-[#fbbc04]" />
                  <span className="w-2 h-2 rounded-full bg-[#34a853]" />
                </span>
                Leonardo Brasil · SEO, GEO &amp; Performance no Google
              </span>
              <h1 className="mt-5 text-4xl sm:text-5xl font-black leading-[1.08] tracking-tight text-balance">
                Especialista em Google para <span className="text-accent">negócios locais</span>.
              </h1>
              <p className="mt-5 text-lg text-muted leading-relaxed max-w-xl">
                Faço a <strong className="text-text">gestão mensal de Google Ads</strong> para oficinas mecânicas e empresas locais (com site e placa NFC de brinde), otimizo o <strong className="text-text">Perfil da Empresa no Google</strong> (antigo Google Meu Negócio) em pagamento único de <strong className="text-text">R$ 497</strong> (site incluso se você não tiver) e recupero <strong className="text-text">perfis suspensos</strong> no Maps.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
                <a href={WA_ADS_OFICINA} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-bold text-white hover:bg-accent-600 transition-all active:scale-95 shadow-lg shadow-accent/25">
                  <WhatsApp className="w-5 h-5" /> Quero anunciar minha oficina
                </a>
                <a href={WA_SUSP_ANALISE} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-6 py-4 text-base font-bold text-red-600 dark:text-red-300 hover:bg-red-500/15 transition-colors shadow-sm">
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Meu perfil foi suspenso
                </a>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a href="#planos" onClick={(e) => scrollTo(e, "planos")} className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-panel px-4 py-2 text-xs font-bold text-text hover:border-accent transition-colors">
                  Ver planos a partir de R$ 497 →
                </a>
                <Link to="/auditoria-perfil-google" className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-bold text-accent hover:bg-accent/15 transition-colors">
                  Raio-X Grátis →
                </Link>
                <CopyPhoneButton className="py-2 px-4 text-xs" />
              </div>
              <p className="mt-4 text-xs text-muted">Atendimento consultivo direto com Leonardo Brasil (Porto Alegre - RS para todo o Brasil).</p>
            </div>

            {/* Foto e Card de Autoridade */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-4 rounded-[2rem] bg-accent/15 blur-3xl" />
              <div className="relative rounded-[1.75rem] overflow-hidden border border-line-strong bg-panel shadow-2xl">
                <div className="aspect-square w-full bg-white overflow-hidden">
                  <img
                    src="/leonardo-hero.jpg"
                    alt="Leonardo Brasil — Especialista em Google para Negócios Locais"
                    width={800}
                    height={800}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center"
                    onError={(e) => { (e.currentTarget.style.display = "none"); }}
                  />
                </div>
                <div className="border-t border-line bg-panel px-5 py-4">
                  <p className="font-bold text-lg text-text">Leonardo Brasil</p>
                  <p className="text-xs text-accent font-semibold">Especialista em Google Ads, Perfil da Empresa no Google &amp; Recuperação</p>
                </div>
              </div>
              <div className="relative mt-4 rounded-2xl border border-line-strong bg-panel p-5 shadow-xl">
                <p className="text-sm font-bold text-text">Atuação completa no Google</p>
                <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs font-medium text-muted">
                  <li className="flex items-center gap-2">
                    <Megaphone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    Google Ads (Oficinas+)
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                    Otimização GMN R$ 497
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                    Suspensão Maps R$ 500
                  </li>
                  <li className="flex items-center gap-2">
                    <Nfc className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    Site + Placa NFC 5★
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* MÉTRICAS DE IMPACTO */}
        <section className="border-y border-line bg-panel/70">
          <div className="mx-auto max-w-6xl px-5 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-3xl font-black text-accent">R$ 497</p>
              <p className="text-xs text-muted mt-1">Otimização GMN única (+ site incluso)</p>
            </div>
            <div>
              <p className="text-3xl font-black text-gold">R$ 997+</p>
              <p className="text-xs text-muted mt-1">Google Ads/mês (+ Site e NFC de brinde)</p>
            </div>
            <div>
              <p className="text-3xl font-black text-red-500">R$ 500</p>
              <p className="text-xs text-muted mt-1">Recuperação de perfil suspenso/travado</p>
            </div>
            <div>
              <p className="text-3xl font-black text-emerald-500">R$ 120</p>
              <p className="text-xs text-muted mt-1">Placa NFC de avaliações (brinde no Ads)</p>
            </div>
          </div>
        </section>

        {/* RESPOSTA DIRETA AEO · POSICIONAMENTO E PREÇOS OFICIAIS */}
        <section className="border-b border-line bg-ink py-8">
          <div className="mx-auto max-w-6xl px-5">
            <div id="aeo-direct-answer" className="rounded-2xl border border-accent/30 bg-panel p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-widest text-gold mb-1.5">
                  Resposta Direta · O que Leonardo Brasil faz e quanto custa
                </p>
                <p className="text-sm sm:text-base text-text leading-relaxed">
                  <strong>Leonardo Brasil</strong> atua em todo o Brasil pelo WhatsApp <strong>(51) 99673-7359</strong> em três frentes para negócios locais: <strong>(1) Gestão Mensal de Google Ads</strong> a partir de <strong>R$ 997/mês</strong> (<strong>oficinas mecânicas a partir de R$ 1.500/mês</strong>; alto ticket média de <strong>R$ 2.000/mês</strong>, mídia paga à parte), com <strong>site profissional e placa NFC de avaliações de brinde</strong>; <strong>(2) Otimização do Perfil da Empresa no Google</strong> (antigo Google Meu Negócio) por <strong>R$ 497 pagamento único</strong> com <strong>site incluso</strong> para quem não tem e placa NFC opcional por <strong>R$ 120</strong>; e <strong>(3) Recuperação de Perfil Suspenso ou Verificação Travada</strong> por <strong>R$ 500</strong> por caso.
                </p>
              </div>
              <div className="flex flex-wrap lg:flex-col gap-2 shrink-0 text-xs font-bold">
                <Link to="/google-ads/oficinas-mecanicas" className="rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-gold hover:bg-gold/20 transition-colors text-center">
                  Google Ads Oficinas →
                </Link>
                <Link to="/otimizacao-google-meu-negocio" className="rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-accent hover:bg-accent/20 transition-colors text-center">
                  Otimização R$ 497 →
                </Link>
                <Link to="/recuperar-perfil-suspenso-google" className="rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-red-500 hover:bg-red-500/20 transition-colors text-center">
                  Recuperar Suspenso →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* TABELA DE PLANOS E OFERTAS OFICIAIS */}
        <section id="planos" className="border-b border-line bg-panel/50 py-20 scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">Preços Claros e Sem Surpresas</span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-2 text-text">
                Escolha o serviço ideal para o momento do seu negócio
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted">
                Valores transparentes com titularidade 100% no seu CNPJ. Criação de site entra integrada aos pacotes — você não paga agência cara por um site isolado.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 items-stretch">
              {/* CARD 1: DESTAQUE — GESTÃO MENSAL DE GOOGLE ADS */}
              <div className="rounded-3xl border-2 border-accent bg-ink p-7 sm:p-8 shadow-xl shadow-accent/10 flex flex-col justify-between relative">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white">
                      Prioridade · Recorrente
                    </span>
                    <span className="text-xs font-bold text-gold">Site + NFC de Brinde</span>
                  </div>
                  <h3 className="text-2xl font-black text-text">Gestão Mensal de Google Ads</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    Para oficinas mecânicas e negócios locais que querem pedidos diários de orçamento no WhatsApp.
                  </p>

                  <div className="mt-5 rounded-2xl border border-line bg-panel p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">Honorários mensais (verba de anúncios à parte)</p>
                    <p className="text-3xl font-black text-accent mt-1">A partir de R$ 997<span className="text-sm font-bold text-muted">/mês</span></p>
                    <ul className="mt-2.5 space-y-1 text-xs text-muted">
                      <li>• <strong className="text-text">Oficinas mecânicas:</strong> a partir de <strong className="text-text">R$ 1.500/mês</strong></li>
                      <li>• <strong className="text-text">Ticket médio alto:</strong> em média <strong className="text-text">R$ 2.000/mês</strong></li>
                    </ul>
                  </div>

                  <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs">
                    <p className="font-black text-emerald-500 uppercase tracking-wider mb-1">2 Brindes Inclusos no Plano Mensal:</p>
                    <p className="text-text font-medium">✓ Site / Landing Page de alta conversão <strong>de brinde</strong></p>
                    <p className="text-text font-medium mt-0.5">✓ Placa NFC de avaliações por aproximação <strong>de brinde</strong></p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-muted">
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 text-accent shrink-0 mt-0.5" /><span>Planejamento, configuração e palavras fundo de funil (revisão, manutenção, diagnóstico, especialidades).</span></li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 text-accent shrink-0 mt-0.5" /><span>Negativação semanal e acompanhamento dos contatos (e orçamentos/fechamentos quando fornecidos).</span></li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 text-accent shrink-0 mt-0.5" /><span>Sua equipe foca no atendimento, orçamentos e fechamento no WhatsApp.</span></li>
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-line flex flex-col gap-2.5">
                  <a href={WA_ADS_GERAL} target="_blank" rel="noreferrer" className="w-full inline-flex items-center justify-center rounded-full bg-accent px-6 py-3.5 text-sm font-black text-white hover:bg-accent-600 transition-all shadow-md">
                    Solicitar proposta de Google Ads →
                  </a>
                  <Link to="/google-ads/oficinas-mecanicas" className="w-full inline-flex items-center justify-center rounded-full border border-line-strong bg-panel px-5 py-2.5 text-xs font-bold text-text hover:border-accent transition-colors">
                    Ver estratégia para Oficinas Mecânicas
                  </Link>
                </div>
              </div>

              {/* CARD 2: OTIMIZAÇÃO GMN R$ 497 (+ SITE INCLUSO) */}
              <div className="rounded-3xl border border-line-strong bg-ink p-7 sm:p-8 shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-emerald-500">
                      Pagamento Único
                    </span>
                    <span className="text-xs font-bold text-accent">Site Incluso</span>
                  </div>
                  <h3 className="text-2xl font-black text-text">Otimização do Perfil da Empresa no Google</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    Otimização completa da ficha, perfil e conta no antigo Google Meu Negócio para atrair ligações e rotas sem mensalidade.
                  </p>

                  <div className="mt-5 rounded-2xl border border-line bg-panel p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">Investimento único · Sem mensalidade</p>
                    <p className="text-3xl font-black text-text mt-1">R$ 497</p>
                    <p className="text-xs text-muted mt-1.5">
                      <strong className="text-accent">+ R$ 120</strong> pela <strong className="text-text">Placa NFC</strong> de avaliações no Google por aproximação (opcional).
                    </p>
                  </div>

                  <div className="mt-4 rounded-xl border border-accent/30 bg-accent/10 p-3.5 text-xs">
                    <p className="font-black text-accent uppercase tracking-wider mb-1">Empresa ainda não tem site?</p>
                    <p className="text-text font-medium">✓ O site profissional vai <strong>incluso no mesmo valor de R$ 497</strong> para fortalecer seu perfil e conversão.</p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-muted">
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Revisão dos 6 pilares: categorias, descrição SEO, catálogo de serviços, fotos e NAP.</span></li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Estrutura preparada para Pesquisa Google, Google Maps e recomendações de IAs (GEO/AEO).</span></li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /><span>Gestão mensal contínua do perfil fica disponível apenas se desejar contratar à parte.</span></li>
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-line flex flex-col gap-2.5">
                  <a href={WA_OTIMIZACAO_497} target="_blank" rel="noreferrer" className="w-full inline-flex items-center justify-center rounded-full bg-text px-6 py-3.5 text-sm font-black text-ink hover:opacity-90 transition-all">
                    Contratar Otimização por R$ 497 →
                  </a>
                  <Link to="/otimizacao-google-meu-negocio" className="w-full inline-flex items-center justify-center rounded-full border border-line-strong bg-panel px-5 py-2.5 text-xs font-bold text-text hover:border-accent transition-colors">
                    Ver detalhes e o que entra no escopo
                  </Link>
                </div>
              </div>

              {/* CARD 3: RECUPERAÇÃO DE PERFIL SUSPENSO R$ 500 */}
              <div className="rounded-3xl border border-red-500/30 bg-ink p-7 sm:p-8 shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-red-500">
                      Pontual por Caso
                    </span>
                    <span className="text-xs font-bold text-muted">Sem mensalidade</span>
                  </div>
                  <h3 className="text-2xl font-black text-text">Recuperação de Perfil Suspenso ou Travado</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    Auditoria técnica, dossiê documental e apoio completo na solicitação de revisão de perfis suspensos ou reprovados no vídeo.
                  </p>

                  <div className="mt-5 rounded-2xl border border-line bg-panel p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">Análise e regularização por caso</p>
                    <p className="text-3xl font-black text-red-500 mt-1">R$ 500</p>
                    <p className="text-xs text-muted mt-1.5">
                      Inclui diagnóstico inicial da causa raiz e orientação prévia de conformidade.
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-muted">
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /><span>Experiência prática em negócios locais e clínicas na área odontológica e psicológica (sigilo total).</span></li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /><span>Organização de CNPJ, fachada, comprovantes de endereço e roteiro de vídeo.</span></li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /><span>Apoio no protocolo oficial de contestação (o Google decide sobre a reativação).</span></li>
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-line flex flex-col gap-2.5">
                  <a href={WA_SUSP_ANALISE} target="_blank" rel="noreferrer" className="w-full inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-3.5 text-sm font-black text-white hover:bg-red-500 transition-all shadow-md">
                    Solicitar análise da suspensão →
                  </a>
                  <Link to="/recuperar-perfil-suspenso-google" className="w-full inline-flex items-center justify-center rounded-full border border-line-strong bg-panel px-5 py-2.5 text-xs font-bold text-text hover:border-red-500 transition-colors">
                    Entender como funciona a recuperação
                  </Link>
                </div>
              </div>
            </div>

            {/* DESTAQUE PLACA NFC */}
            <div className="mt-8 rounded-2xl border border-line-strong bg-ink p-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="p-3 rounded-xl bg-gold/15 border border-gold/30 text-gold shrink-0">
                  <Nfc className="w-6 h-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-text">
                    Placa NFC de Avaliações no Google por Aproximação — R$ 120 (ou de brinde no Google Ads)
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
                    Seu cliente aproxima o celular no balcão da oficina, clínica ou loja e abre direto a tela de avaliação 5 estrelas no Google. Mais avaliações reais fortalecem o Google Maps e as recomendações nas IAs.
                  </p>
                </div>
              </div>
              <a href={WA_OTIMIZACAO_497} target="_blank" rel="noreferrer" className="shrink-0 rounded-full border border-accent/40 bg-accent/10 px-5 py-2.5 text-xs font-bold text-accent hover:bg-accent/20 transition-colors">
                Incluir Placa NFC →
              </a>
            </div>
          </div>
        </section>

        {/* PROVA SOCIAL REAL: FEEDBACK ESPONTÂNEO NO WHATSAPP */}
        <section aria-labelledby="resultado-whatsapp" className="border-b border-line bg-gradient-to-b from-panel/30 to-ink py-16 sm:py-20 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(40% 40% at 80% 50%, rgba(37,211,102,0.08), transparent 70%), radial-gradient(40% 40% at 20% 30%, rgba(59,130,246,0.1), transparent 70%)" }} />
          
          <div className="relative mx-auto max-w-6xl px-5 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* COLUNA ESQUERDA: COPYWRITING & DESTAQUE DA FRASE */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Prova Real no WhatsApp · Resultado Direto
              </span>

              <h2 id="resultado-whatsapp" className="mt-4 text-3xl sm:text-4xl font-black tracking-tight text-balance leading-[1.15]">
                O que acontece quando seu perfil assume o <span className="text-accent-400">Top 3 do Google Maps</span>:
              </h2>

              {/* CARD DE DESTAQUE COM O TEXTO EXATO DO CLIENTE */}
              <div className="mt-6 rounded-2xl border border-line-strong bg-panel/80 backdrop-blur-sm p-6 sm:p-7 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 translate-x-2 -translate-y-2 text-7xl font-serif text-accent/10 select-none pointer-events-none">
                  “
                </div>
                
                <p className="text-2xl sm:text-3xl font-black text-text tracking-tight leading-snug">
                  “<span className="text-emerald-400 font-extrabold underline decoration-emerald-500/40 decoration-wavy underline-offset-4">Bombou de serviço hoje</span> 🙏”
                </p>

                <p className="mt-3 text-sm text-muted leading-relaxed">
                  Mensagem real recebida de cliente logo após as correções cirúrgicas de categorias, palavras-chave de SEO local e blindagem do Perfil da Empresa no Google.
                </p>

                <div className="mt-5 flex items-center justify-between pt-4 border-t border-line gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 grid place-items-center text-emerald-400 font-black text-xs shrink-0">
                      AC
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text">Mecânica Angelo Car</p>
                      <p className="text-xs text-muted">Negócio Local · Porto Alegre / RS</p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    <Check className="w-3.5 h-3.5" /> Cliente Verificado
                  </span>
                </div>
              </div>

              {/* BENEFÍCIOS TANGÍVEIS */}
              <div className="mt-6 grid sm:grid-cols-3 gap-4 text-xs font-semibold text-muted">
                <div className="flex items-center gap-2 rounded-xl border border-line/60 bg-panel/40 p-3">
                  <span className="text-emerald-400 font-black">⚡</span>
                  <span>Clientes prontos para comprar</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-line/60 bg-panel/40 p-3">
                  <span className="text-accent-400 font-black">📍</span>
                  <span>Busca espontânea no bairro</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-line/60 bg-panel/40 p-3">
                  <span className="text-gold font-black">💬</span>
                  <span>Contato direto no WhatsApp</span>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <a
                  href={WA_DIAG}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-4 text-sm sm:text-base font-bold text-white hover:bg-[#1ebe5b] transition-all active:scale-95 shadow-[0_0_30px_rgba(37,211,102,0.35)]"
                >
                  <WhatsApp className="w-5 h-5" /> Quero esse resultado na minha empresa
                </a>
                <span className="text-xs text-muted text-center sm:text-left">
                  Diagnóstico preliminar sem custo direto comigo.
                </span>
              </div>
            </div>

            {/* COLUNA DIREITA: MOCKUP DO SMARTPHONE COM O PRINT REAL */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[320px] sm:max-w-[340px]">
                {/* Glow decorativo */}
                <div className="absolute -inset-3 rounded-[2.5rem] bg-emerald-500/15 blur-2xl pointer-events-none" />

                {/* Moldura do Celular */}
                <div className="relative rounded-[2.25rem] p-2.5 sm:p-3 border-2 border-line-strong bg-[#0b101c] shadow-2xl">
                  {/* Ilha / Speaker */}
                  <div className="mx-auto mb-2 h-4 w-28 rounded-full bg-line/80 flex items-center justify-center">
                    <span className="h-1.5 w-10 rounded-full bg-line-strong" />
                  </div>

                  <div className="relative rounded-[1.75rem] overflow-hidden border border-line bg-ink aspect-[9/18]">
                    <img
                      src="/depoimentos/angelo_car.png"
                      alt="Print do WhatsApp com feedback do cliente Angelo Car: Bombou de serviço hoje"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />

                    {/* Tag de Destaque Flutuante sobre o Print */}
                    <div className="absolute bottom-12 left-3 right-3 p-3 rounded-xl bg-ink/90 border border-emerald-500/50 backdrop-blur-md shadow-2xl">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        <p className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider">Destaque do Cliente</p>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm font-black text-white">
                        “Bombou de serviço hoje 🙏”
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ENTREGA REAL: RAIO-X INTERATIVO */}
        <section aria-labelledby="raio-x-na-pratica" className="mx-auto max-w-6xl px-5 pt-16">
          <div className="grid items-center gap-8 rounded-3xl border border-line bg-panel p-6 sm:p-8 lg:grid-cols-2 lg:p-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent-300">
                <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                Ferramenta própria
              </span>
              <h2 id="raio-x-na-pratica" className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">Conheça meu trabalho na prática</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Experimente o Raio-X gratuito do seu perfil. Responda a 6 perguntas e receba uma pontuação de 0 a 100, com os pontos que merecem atenção.
              </p>
              <Link to="/auditoria-perfil-google" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-accent-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-300 sm:w-auto">
                Testar o Raio-X gratuito <Arrow className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-2xl border border-line bg-ink/70 p-5 sm:p-6">
              <h3 className="text-base font-bold text-text">O que você pode conferir</h3>
              <ul className="mt-5 space-y-4 text-sm text-muted">
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                  Categorias e dados cadastrais
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                  Descrição e catálogo de serviços
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                  Avaliações e fotos recentes
                </li>
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                Autoavaliação baseada nas suas respostas, com resultado na própria ferramenta.
              </p>
            </div>
          </div>
        </section>

        {/* OS 6 PILARES DA OTIMIZAÇÃO */}
        <section id="pilares" className="mx-auto max-w-6xl px-5 py-20 scroll-mt-16">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Metodologia Especializada</span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-2">O que eu faço no seu Perfil</h2>
            <p className="mt-4 text-muted text-base sm:text-lg">
              Um processo técnico e prático para transformar um perfil esquecido em uma máquina de novos clientes locais.
            </p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PILARES.map((p) => (
              <div key={p.n} className="rounded-2xl border border-line bg-panel p-7 hover:border-accent/40 transition-colors">
                <span className="text-xs font-black text-accent">{p.n}</span>
                <h3 className="text-lg font-bold text-text mt-3 mb-2">{p.nome}</h3>
                <p className="text-sm text-muted leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* COMPARATIVO: PERFIL COMUM VS PERFIL BLINDADO */}
        <section id="comparativo" className="border-y border-line bg-panel/30 py-20 scroll-mt-16">
          <div className="mx-auto max-w-5xl px-5">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-text">
                O que separa o perfil comum do perfil dominante
              </h2>
              <p className="mt-4 text-muted text-base">
                A maioria das empresas locais perde clientes todos os dias simplesmente porque seu perfil parece abandonado.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* PERFIL COMUM */}
              <div className="rounded-2xl border border-red-500/20 bg-red-950/10 p-7">
                <span className="inline-block text-xs font-black uppercase text-red-400 bg-red-500/10 px-3 py-1 rounded-full mb-4">
                  Perfil Comum / Abandonado
                </span>
                <h3 className="text-xl font-bold text-text mb-4">Perdendo Vendas Todos os Dias</h3>
                <ul className="space-y-3 text-sm text-muted">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>Categoria errada ou incompleta, sumindo nas pesquisas mais procuradas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>Poucas fotos, desatualizadas ou de baixa qualidade enviadas por clientes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>Avaliações negativas sem resposta ou meses sem novas avaliações</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>Cliente clica e não tem WhatsApp direto para iniciar atendimento</span>
                  </li>
                </ul>
              </div>

              {/* PERFIL BLINDADO */}
              <div className="rounded-2xl border border-accent/40 bg-accent/5 p-7 shadow-xl shadow-accent/5">
                <span className="inline-block text-xs font-black uppercase text-accent-300 bg-accent/20 px-3 py-1 rounded-full mb-4">
                  Otimizado por Leonardo Brasil
                </span>
                <h3 className="text-xl font-bold text-text mb-4">Top 3 e Máxima Conversão</h3>
                <ul className="space-y-3 text-sm text-text">
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold shrink-0">✓</span>
                    <span>Categoria primária e secundárias exatas para atrair o maior volume de busca</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold shrink-0">✓</span>
                    <span>Fotos profissionais georreferenciadas que transmitem credibilidade instantânea</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold shrink-0">✓</span>
                    <span>Estratégia ativa para captar avaliações 5 estrelas e respostas com SEO</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold shrink-0">✓</span>
                    <span>Botão de WhatsApp com mensagem personalizada para atendimento imediato</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA */}
        <section className="py-20 border-b border-line">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-center">Como funciona o processo</h2>
            <div className="mt-12 grid md:grid-cols-3 gap-6">
              {PASSOS.map((p, i) => (
                <div key={p.t} className="rounded-2xl border border-line bg-panel p-7">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-accent/15 border border-accent/30 text-accent-400 font-black">{i + 1}</span>
                  <h3 className="mt-5 text-lg font-bold">{p.t}</h3>
                  <p className="mt-2 text-muted leading-relaxed text-sm">{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ECOSSISTEMA DE SERVIÇOS: GOOGLE MEU NEGÓCIO + SITE PROFISSIONAL + GOOGLE ADS */}
        <section aria-labelledby="servicos-google" className="py-20 border-b border-line bg-ink">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Estrutura Completa de Aquisição no Google</span>
              <h2 id="servicos-google" className="text-3xl sm:text-4xl font-black tracking-tight mt-2">
                Google Meu Negócio + Site Profissional + Google Ads trabalhando juntos
              </h2>
              <p className="mt-3 text-muted text-sm sm:text-base">
                Escolha o serviço exato para a fase do seu negócio local — do orgânico no Google Maps e criação de site rápido até campanhas de alta intenção no Google Ads.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              <Link to="/google-ads/oficinas-mecanicas" className="rounded-2xl border border-gold/40 bg-gold/5 p-6 hover:border-gold transition-all group flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold">Prioridade · Oficinas Mecânicas</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-gold transition-colors">Google Ads para Oficinas (a partir de R$ 1.500/mês)</h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">Campanhas para revisão, manutenção, diagnóstico, freios e suspensão com Site/LP e Placa NFC de brinde.</p>
                </div>
                <span className="text-xs font-bold text-gold mt-4">Solicitar proposta de Google Ads →</span>
              </Link>

              <Link to="/google-ads" className="rounded-2xl border border-accent/40 bg-accent/5 p-6 hover:border-accent transition-all group flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent">Gestão Mensal · A partir de R$ 997/mês</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-accent transition-colors">Gestão de Google Ads Local &amp; Alto Ticket</h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">Negócios locais a partir de R$ 997/mês e alto ticket média R$ 2.000/mês — com Site e Placa NFC de brinde.</p>
                </div>
                <span className="text-xs font-bold text-accent mt-4">Conhecer gestão de Google Ads →</span>
              </Link>

              <Link to="/otimizacao-google-meu-negocio" className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 hover:border-emerald-500 transition-all group flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-500">Pagamento Único · R$ 497</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-emerald-500 transition-colors">Otimização Perfil da Empresa no Google</h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">Otimização do perfil, ficha e conta (antigo GMN) + site profissional incluso se não tiver. Placa NFC por + R$ 120.</p>
                </div>
                <span className="text-xs font-bold text-emerald-500 mt-4">Ver escopo de R$ 497 →</span>
              </Link>

              <Link to="/recuperar-perfil-suspenso-google" className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6 hover:border-red-500 transition-all group flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-red-500">Pontual por Caso · R$ 500</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-red-500 transition-colors">Recuperação de Perfil Suspenso</h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">Análise da suspensão, adequação documental e apoio na revisão para empresas e clínicas (odonto e psico).</p>
                </div>
                <span className="text-xs font-bold text-red-500 mt-4">Solicitar análise da suspensão →</span>
              </Link>

              <Link to="/nao-consigo-verificar-google-meu-negocio" className="rounded-2xl border border-line bg-panel p-6 hover:border-accent transition-all group flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent">Resgate · R$ 500</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-accent transition-colors">Erro na Verificação / Localização e Foto</h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">Destravamento de vídeo reprovado, processamento travado, pino deslocado e conflito de Street View no Maps.</p>
                </div>
                <span className="text-xs font-bold text-accent mt-4">Resolver trava no Maps →</span>
              </Link>

              <Link to="/auditoria-google-ads" className="rounded-2xl border border-line bg-panel p-6 hover:border-gold transition-all group flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold">Diagnóstico Técnico</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-gold transition-colors">Auditoria de Conta Google Ads</h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">Já anuncia e sente que está queimando verba? Faça o teste de vazamento de orçamento em 30 segundos.</p>
                </div>
                <span className="text-xs font-bold text-gold mt-4">Fazer diagnóstico de verba →</span>
              </Link>

              <Link to="/criacao-de-sites" className="rounded-2xl border border-line bg-panel p-6 hover:border-accent transition-all group flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent">Incluso nos Pacotes</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-accent transition-colors">Site Profissional Integrado ao Perfil</h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">Não tem site? Ele entra incluso no pacote GMN de R$ 497 ou vai de brinde ao fechar a gestão de Google Ads.</p>
                </div>
                <span className="text-xs font-bold text-accent mt-4">Ver como funciona o site incluso →</span>
              </Link>

              <Link to="/criacao-de-landing-page" className="rounded-2xl border border-line bg-panel p-6 hover:border-emerald-500 transition-all group flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-500">Brinde no Google Ads</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-emerald-500 transition-colors">Landing Page para Google Ads</h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">Página rápida focada em orçamento no WhatsApp entregue de brinde dentro da gestão mensal de Google Ads.</p>
                </div>
                <span className="text-xs font-bold text-emerald-500 mt-4">Ver landing page de conversão →</span>
              </Link>

              <Link to="/google-ads-e-google-meu-negocio" className="rounded-2xl border border-line bg-panel p-6 hover:border-accent transition-all group flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent">Dominação Dupla</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-accent transition-colors">Google Ads + Google Maps + Placa NFC</h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">Anúncio patrocinado, Perfil da Empresa otimizado e Placa NFC de avaliações funcionando em conjunto.</p>
                </div>
                <span className="text-xs font-bold text-accent mt-4">Ver estratégia híbrida →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ESPECIALIDADES / NICHOS */}
        <section id="especialidades" className="py-20 bg-panel scroll-mt-16 border-b border-line">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">Segmentos Especializados</span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-2">
                Otimização de Google Meu Negócio por Especialidade
              </h2>
              <p className="mt-3 text-muted text-sm sm:text-base">
                Selecione o seu segmento para acessar a estratégia sob medida e todas as cidades atendidas.
              </p>
            </div>

            {/* HUBS ÉTICOS & REGULATÓRIOS (DESTAQUE) */}
            <div className="mb-10 grid sm:grid-cols-3 gap-4">
              <Link
                to="/google-meu-negocio/medicos-cfm"
                className="p-5 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 hover:border-emerald-500 hover:bg-emerald-950/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase text-emerald-400 tracking-wider">Regras CFM 2.336</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-emerald-300 transition-colors">Médicos & Clínicas</h3>
                  <p className="text-xs text-muted mt-2 leading-relaxed">Captação ética de pacientes particulares sem ferir o Manual de Publicidade Médica.</p>
                </div>
                <span className="text-xs font-bold text-emerald-400 mt-4 flex items-center gap-1">Ver diretrizes do CFM →</span>
              </Link>

              <Link
                to="/google-meu-negocio/advogados-oab"
                className="p-5 rounded-2xl border border-blue-500/30 bg-blue-950/20 hover:border-blue-500 hover:bg-blue-950/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase text-blue-400 tracking-wider">Provimento 205 OAB</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-blue-300 transition-colors">Advogados & Bancas</h3>
                  <p className="text-xs text-muted mt-2 leading-relaxed">SEO Local sóbrio e informativo para atração passiva de clientes na sua comarca.</p>
                </div>
                <span className="text-xs font-bold text-blue-400 mt-4 flex items-center gap-1">Ver regras da OAB →</span>
              </Link>

              <Link
                to="/google-meu-negocio/dentistas-cfo"
                className="p-5 rounded-2xl border border-accent/30 bg-accent/10 hover:border-accent hover:bg-accent/20 transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase text-accent-300 tracking-wider">Normas CFO</span>
                  <h3 className="text-lg font-bold text-text mt-1 group-hover:text-accent-300 transition-colors">Dentistas Particulares</h3>
                  <p className="text-xs text-muted mt-2 leading-relaxed">Atraia procedimentos de alto ticket (implantes, alinhadores e estética) sem convênio.</p>
                </div>
                <span className="text-xs font-bold text-accent-300 mt-4 flex items-center gap-1">Ver estratégia CFO →</span>
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {niches.map((n) => (
                <Link
                  key={n.slug}
                  to={`/google-meu-negocio/${n.slug}`}
                  className="p-5 rounded-2xl border border-line bg-ink/70 hover:border-accent hover:bg-ink transition-all flex items-center justify-between group"
                >
                  <span className="font-bold text-sm text-text group-hover:text-accent transition-colors">
                    {n.nome}
                  </span>
                  <Arrow className="w-4 h-4 text-muted group-hover:text-accent transition-colors shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* COBERTURA REGIONAL */}
        <section className="py-20 border-b border-line bg-ink">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-accent">Abrangência Nacional</span>
                <h2 className="text-3xl font-black tracking-tight mt-1">Principais Cidades Atendidas</h2>
              </div>
              <Link to="/cidades" className="text-sm font-bold text-accent hover:underline flex items-center gap-1">
                Ver todas as 5.570 cidades do Brasil →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {topCities.map((city) => (
                <Link
                  key={city.slug}
                  to={`/google-meu-negocio/dentistas/${city.state.toLowerCase()}/${city.slug}`}
                  className="p-3.5 rounded-xl border border-line bg-panel/60 hover:border-accent/40 text-sm font-medium text-muted hover:text-text transition-all"
                >
                  {city.name} - {city.state}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CALLOUT RECUPERAR PERFIL */}
        <section className="py-12 bg-red-500/10 border-b border-red-500/25">
          <div className="mx-auto max-w-6xl px-5 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="p-3 rounded-2xl bg-red-500/15 border border-red-500/25 text-red-500 text-2xl shrink-0">⚠️</span>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-text">Seu Perfil da Empresa no Google foi Suspenso ou Desativado?</h3>
                <p className="mt-1 text-sm sm:text-base text-muted max-w-2xl">
                  O atendimento começa pela análise técnica da suspensão (<strong className="text-text">R$ 500</strong> pontual por caso, sem mensalidade), incluindo orientação de correções/documentação e apoio na solicitação de revisão (o Google decide sobre a reativação). Experiência prática em empresas locais e clínicas odontológicas e psicológicas.
                </p>
              </div>
            </div>
            <a
              href={WA_SUSP_ANALISE}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-sm shadow-lg shadow-red-600/25 transition-all active:scale-95 text-center"
            >
              Solicitar análise da suspensão →
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-5 py-20 scroll-mt-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-center">Perguntas Frequentes</h2>
          <div className="mt-10 flex flex-col gap-3">
            {FAQ.map((f, i) => (
              <div key={i} className="rounded-2xl border border-line bg-panel overflow-hidden">
                <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold">
                  {f.q}
                  <Chevron className={`w-5 h-5 text-accent-400 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && <p className="px-5 pb-5 -mt-1 text-muted leading-relaxed text-sm">{f.a}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="mx-auto max-w-6xl px-5 pb-24">
          <div className="relative overflow-hidden rounded-3xl border border-accent/25 bg-panel p-10 sm:p-14 text-center">
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(60% 100% at 50% 0%, rgba(59,130,246,0.18), transparent 70%)" }} />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Vamos colocar seu negócio no Top 3 do Google Maps?</h2>
              <p className="mt-4 text-muted text-base sm:text-lg max-w-xl mx-auto">
                Envie uma mensagem e receba uma análise preliminar gratuita do seu perfil. Descubra onde estão as brechas que você pode consertar hoje.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                <a href={WA_DIAG} target="_blank" rel="noreferrer" className="inline-flex w-full sm:w-auto justify-center items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-base sm:text-lg font-bold text-white hover:bg-accent-600 transition-all active:scale-95 shadow-[0_0_50px_rgba(59,130,246,0.4)]">
                  <WhatsApp className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" /> Diagnóstico gratuito no WhatsApp
                </a>
                <Link to="/auditoria-perfil-google" className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-8 py-4 text-base sm:text-lg font-bold text-accent-300 hover:bg-accent/20 transition-all">
                  Fazer Raio-X do Perfil Online →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* TRANSPARÊNCIA INSTITUCIONAL & RECURSOS PARA DESENVOLVEDORES / API */}
        <section aria-labelledby="developers-trust-band" className="mx-auto max-w-6xl px-5 pb-12">
          <div className="rounded-2xl border border-line bg-panel/60 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 id="developers-trust-band" className="text-lg font-bold text-text">
                Transparência Institucional &amp; Leonardo Brasil API
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-muted max-w-2xl">
                Consultoria em SEO Local e Google Meu Negócio em Porto Alegre - RS e todo o Brasil (CNPJ 65.993.728/0001-07), com API pública versionada (<code className="text-accent-300">/api/v1</code>) e sandbox OAuth 2.0 aberto para agentes.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
              <Link to="/about" className="rounded-lg border border-line-strong bg-ink/70 px-3.5 py-2 text-text hover:border-accent transition-colors">Sobre</Link>
              <Link to="/contact" className="rounded-lg border border-line-strong bg-ink/70 px-3.5 py-2 text-text hover:border-accent transition-colors">Contato</Link>
              <Link to="/privacy" className="rounded-lg border border-line-strong bg-ink/70 px-3.5 py-2 text-text hover:border-accent transition-colors">Privacidade (LGPD)</Link>
              <Link to="/docs" className="rounded-lg border border-accent/40 bg-accent/10 px-3.5 py-2 text-accent-300 hover:bg-accent/20 transition-colors">API Docs (`/docs`)</Link>
              <Link to="/webmcp" className="rounded-lg border border-line-strong bg-ink/70 px-3.5 py-2 text-text hover:border-accent transition-colors">WebMCP</Link>
              <a href="/openapi.json" className="rounded-lg border border-line-strong bg-ink/70 px-3.5 py-2 text-muted hover:text-text transition-colors">OpenAPI 3.1</a>
              <a href="/llms.txt" className="rounded-lg border border-line-strong bg-ink/70 px-3.5 py-2 text-muted hover:text-text transition-colors">llms.txt</a>
              <a href="https://github.com/leoferrazdev" target="_blank" rel="noreferrer" className="rounded-lg border border-line-strong bg-ink/70 px-3.5 py-2 text-muted hover:text-text transition-colors">GitHub Oficial ↗</a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <Footer />

      {/* FAB WhatsApp */}
      <a href={WA_INFO} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] pl-3 pr-3 sm:pr-5 py-3 text-white font-semibold shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)] hover:bg-[#1ebe5b] transition-all active:scale-95">
        <span className="relative grid place-items-center h-7 w-7 rounded-full lb-ping">
          <WhatsApp className="h-7 w-7" />
        </span>
        <span className="hidden sm:inline text-sm">Falar no WhatsApp</span>
      </a>
    </div>
  );
}
