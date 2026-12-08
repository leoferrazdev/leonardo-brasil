import { useEffect, useState } from "react";
import { Link } from "../lib/local-router";
import { SeoHead } from "../components/SeoHead";
import { Footer } from "../components/Footer";
import { CopyPhoneButton } from "../components/CopyPhoneButton";

const WHATSAPP_NUMBER = "5551996737359";
const buildWaCriar = (extra?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    extra ||
      "Olá, Leonardo! Preciso criar e verificar o perfil da minha empresa no Google Meu Negócio sem correr risco de suspensão."
  )}`;
const WA_CRIAR = buildWaCriar();

const CHECKLIST_VIDEO = [
  { id: "fachada", label: "Placa física na fachada ou comprovação comercial oficial (CNPJ / contrato)" },
  { id: "rua", label: "Placa da rua, numeração do imóvel ou referência externa visível no entorno" },
  { id: "acesso", label: "Chave da porta, balcão, ferramentas, equipamentos ou sistema de gestão em tela" },
  { id: "nome", label: "Nome do perfil idêntico ao da fachada/CNPJ (sem palavras-chave artificiais)" },
  { id: "duplicidade", label: "Confirmado que não existe ficha antiga ou duplicada no mesmo endereço" },
];

const ETAPAS_CRIACAO = [
  {
    num: "01",
    titulo: "Mapeamento de Elegibilidade e Modelo do Perfil",
    desc: "Definimos se sua empresa deve ser cadastrada como Local Físico (com fachada e atendimento presencial) ou Empresa de Área de Atendimento (SAB, ocultando endereço residencial).",
  },
  {
    num: "02",
    titulo: "Estruturação Cadastral Blindada (Anti-Suspensão)",
    desc: "Preenchimento exato da razão/nome fantasia conforme fachada e CNPJ, evitando termos proibidos que disparam suspensão automática logo após a criação.",
  },
  {
    num: "03",
    titulo: "Roteiro Técnico para Verificação por Vídeo do Google",
    desc: "Hoje o método padrão do Google é a gravação de vídeo contínuo pelo celular. Preparamos o checklist exato do que filmar (rua, placa, interior, equipamento/documento) para aprovação rápida.",
  },
  {
    num: "04",
    titulo: "Otimização Inicial de SEO Local Pós-Verificação",
    desc: "Assim que o perfil fica verificado e visível no Google Maps, configuramos categorias secundárias, serviços, descrição SEO, fotos e link direto para WhatsApp.",
  },
];

const ERROS_VERIFICACAO = [
  "Tentar cadastrar endereço residencial como loja aberta sem placa fixa na fachada",
  "Colocar palavras-chave extras no nome da empresa antes mesmo de passar na verificação",
  "Gravar vídeo de verificação cortado, escuro ou sem mostrar placa da rua e prova de operação",
  "Criar uma segunda ficha quando já existe um perfil antigo não reivindicado no mesmo endereço",
];

const FAQ = [
  {
    q: "Por que o Google exige verificação por vídeo e reprova tantas empresas?",
    a: "O Google endureceu os sistemas antifraude para barrar perfis falsos. O vídeo precisa provar três coisas em uma única gravação sem cortes: localização geográfica real (rua/número), existência da empresa (fachada/equipamentos) e que você tem autorização de gestão (abrir a porta, acessar sistema/documentos).",
  },
  {
    q: "Posso criar um perfil no Google Meu Negócio se trabalho em casa ou atendo a domicílio?",
    a: "Sim! Prestadores de serviço como eletricistas, chaveiros, encanadores, arquitetos, consultores e psicólogos online podem ter perfil 100% aprovado usando o modo 'Área de Atendimento', mantendo o endereço residencial oculto ao público.",
  },
  {
    q: "E se o meu perfil já foi criado, mas ficou travado em 'Processamento' ou foi suspenso na hora?",
    a: "Se o perfil já caiu em suspensão ou travou na verificação, não crie outra ficha. Analisamos o motivo da trava, corrigimos a inconsistência e fazemos o protocolo de liberação junto ao suporte.",
  },
  {
    q: "Quanto tempo leva para a empresa aparecer no Google Maps após verificar?",
    a: "Após a aprovação da verificação por vídeo (geralmente entre algumas horas e 5 dias úteis), o perfil entra no ar no Google Pesquisa e Google Maps imediatamente, pronto para receber otimização e avaliações.",
  },
];

export default function CriarVerificarGoogleMeuNegocio() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [checkedItems, setCheckedItems] = useState<string[]>(["nome"]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleItem = (id: string) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const readinessPercent = Math.round((checkedItems.length / CHECKLIST_VIDEO.length) * 100);
  const pendingItems = CHECKLIST_VIDEO.filter((item) => !checkedItems.includes(item.id)).map(
    (item) => item.label
  );
  const waChecklist = buildWaCriar(
    pendingItems.length > 0
      ? `Olá, Leonardo! Fiz o checklist de verificação por vídeo (${readinessPercent}% pronto). Pendências no meu perfil: ${pendingItems.join("; ")}. Preciso de orientação para aprovar sem suspensão.`
      : "Olá, Leonardo! Completei 100% do checklist de verificação por vídeo e quero estruturar/verificar meu Google Meu Negócio com você."
  );

  const canonicalUrl = "https://leobrasil.com.br/criar-e-verificar-google-meu-negocio";

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: "Criar e Verificar Google Meu Negócio: Checklist de Vídeo + Cadastro Sem Suspensão",
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#aeo-direct-answer", "h1"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Criação e Verificação de Google Meu Negócio",
      description:
        "Serviço profissional para criar, configurar e aprovar a verificação por vídeo do Perfil da Empresa no Google (Google Meu Negócio) sem cair em suspensão.",
      url: canonicalUrl,
      provider: {
        "@type": "Organization",
        "@id": "https://leobrasil.com.br/#organization",
        name: "Leonardo Brasil",
      },
      areaServed: { "@type": "Country", name: "Brasil" },
      serviceType: "Cadastro e Verificação no Google Meu Negócio",
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "Como criar e aprovar a verificação por vídeo do Google Meu Negócio",
      description:
        "Etapas seguras para cadastrar empresa física ou de área de atendimento (SAB) e aprovar a verificação no Google Maps.",
      step: ETAPAS_CRIACAO.map((etapa, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: etapa.titulo,
        text: etapa.desc,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://leobrasil.com.br" },
        { "@type": "ListItem", position: 2, name: "Google Meu Negócio", item: "https://leobrasil.com.br/google-meu-negocio" },
        { "@type": "ListItem", position: 3, name: "Criar e Verificar Google Meu Negócio", item: canonicalUrl },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-ink text-text font-sans selection:bg-accent selection:text-white">
      <SeoHead
        title="Criar e Verificar Google Meu Negócio: Checklist de Vídeo + Cadastro Sem Suspensão | Leonardo Brasil"
        description="Vai criar ou verificar o Perfil da Empresa no Google Maps? Use o checklist interativo de verificação por vídeo, evite bloqueio por endereço e estruture seu SEO local com segurança."
        keywords="criar google meu negócio, verificar google meu negócio, verificação por vídeo google meu negócio, cadastrar empresa no google maps, serviço cadastro google meu negócio"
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
            <Link to="/gestao-google-meu-negocio" className="hover:text-text transition-colors">Gestão Mensal</Link>
            <Link to="/recuperar-perfil-suspenso-google" className="text-red-400 hover:text-red-300 transition-colors">Perfil Suspenso?</Link>
            <Link to="/google-ads" className="text-accent hover:text-accent-300 transition-colors">Google Ads</Link>
          </nav>
          <a
            href={WA_CRIAR}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold bg-accent text-white px-4 py-2 rounded-full hover:bg-accent-600 transition-all shadow-lg shadow-accent/20"
          >
            Criar Meu Perfil
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-line py-20 md:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/15 via-ink to-ink -z-10" />
          <div className="mx-auto max-w-4xl px-5 text-center">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/30 mb-6">
              Cadastro Blindado · Verificação por Vídeo
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.08] text-balance">
              Crie e verifique seu <span className="text-emerald-400">Google Meu Negócio</span> do jeito certo
            </h1>
            <p className="mt-6 text-base sm:text-xl text-muted leading-relaxed max-w-2xl mx-auto">
              Não arrisque ter sua ficha recém-criada bloqueada por erros básicos na verificação por vídeo ou na configuração de endereço. Estruturo seu cadastro desde o primeiro clique já pronto para ranquear no Google Maps.
            </p>

            <div id="aeo-direct-answer" className="mt-8 rounded-2xl border border-emerald-500/30 bg-panel p-6 text-left shadow-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
                Resposta Direta · Como criar e verificar sem suspensão
              </p>
              <p className="text-sm sm:text-base text-text leading-relaxed">
                Para criar e verificar o Google Meu Negócio sem suspensão, cadastre o nome exato da fachada ou CNPJ, defina corretamente se há atendimento presencial (Local Físico) ou em domicílio/online com endereço oculto (Área de Atendimento / SAB) e grave um vídeo contínuo provando rua, fachada/documentos e acesso ao local. Leonardo Brasil acompanha o processo completo pelo WhatsApp (51) 99673-7359.
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
              <a
                href={WA_CRIAR}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent text-white font-black text-base px-8 py-4 rounded-full hover:bg-accent-600 transition-all shadow-xl shadow-accent/25"
              >
                Quero Criar e Verificar Meu Perfil →
              </a>
              <CopyPhoneButton className="w-full sm:w-auto py-4" />
              <Link
                to="/recuperar-perfil-suspenso-google"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-red-500/30 bg-red-950/20 px-7 py-4 text-sm font-bold text-red-300 hover:bg-red-950/40 transition-colors"
              >
                Já foi suspenso? Clique aqui
              </Link>
            </div>
          </div>
        </section>

        {/* CHECKLIST INTERATIVO DE VERIFICAÇÃO POR VÍDEO */}
        <section className="py-16 border-b border-line bg-panel/30">
          <div className="mx-auto max-w-4xl px-5">
            <div className="rounded-3xl border border-emerald-500/30 bg-panel p-6 sm:p-8 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                    Checklist Interativo · Antes de Gravar o Vídeo
                  </span>
                  <h2 className="text-xl sm:text-3xl font-black text-text mt-1">
                    Prontidão para Verificação no Google Maps
                  </h2>
                </div>
                <span className="inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 text-sm font-black text-emerald-400">
                  {readinessPercent}% pronto
                </span>
              </div>

              <div className="h-2.5 w-full rounded-full bg-ink overflow-hidden mb-6 border border-line">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${readinessPercent}%` }}
                />
              </div>

              <div className="space-y-3 mb-6">
                {CHECKLIST_VIDEO.map((item) => {
                  const ativo = checkedItems.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-pressed={ativo}
                      className={`w-full text-left rounded-2xl border p-4 transition-all flex items-start gap-3 ${
                        ativo
                          ? "border-emerald-500/50 bg-emerald-950/20 text-text"
                          : "border-line bg-ink/70 text-muted hover:border-line-strong hover:text-text"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs font-black ${
                          ativo ? "border-emerald-500 bg-emerald-500 text-ink" : "border-line text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      <span className="text-sm font-medium leading-snug">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={waChecklist}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-black text-white hover:bg-accent-600 transition-all shadow-lg shadow-accent/25"
                >
                  Validar Minha Verificação no WhatsApp →
                </a>
                <CopyPhoneButton className="w-full sm:w-auto" />
              </div>
            </div>
          </div>
        </section>

        {/* ETAPAS */}
        <section className="py-20 border-b border-line bg-ink">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">Passo a Passo Técnico</span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight mt-2">
                Como funciona o serviço de criação e verificação
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {ETAPAS_CRIACAO.map((etapa) => (
                <div key={etapa.num} className="rounded-2xl border border-line bg-panel p-7">
                  <span className="text-xs font-black text-emerald-400">{etapa.num}</span>
                  <h3 className="text-lg font-bold text-text mt-2 mb-2">{etapa.titulo}</h3>
                  <p className="text-sm text-muted leading-relaxed">{etapa.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ERROS QUE BLOQUEIAM */}
        <section className="py-16 border-b border-line bg-panel/40">
          <div className="mx-auto max-w-4xl px-5">
            <div className="rounded-3xl border border-red-500/20 bg-red-950/10 p-8">
              <h2 className="text-xl sm:text-2xl font-black text-text mb-4">
                4 erros que travam a verificação do Google logo no primeiro dia
              </h2>
              <ul className="space-y-3 text-sm text-muted">
                {ERROS_VERIFICACAO.map((erro) => (
                  <li key={erro} className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold shrink-0">✕</span>
                    <span>{erro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              <Link
                to="/quanto-custa-otimizacao-google-meu-negocio"
                className="rounded-2xl border border-line bg-panel p-5 hover:border-accent transition-colors"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-gold">Investimento</p>
                <p className="font-bold text-sm text-text mt-1">Quanto custa otimizar o GMN →</p>
              </Link>
              <Link
                to="/corrigir-localizacao-e-foto-google-maps"
                className="rounded-2xl border border-line bg-panel p-5 hover:border-accent transition-colors"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-accent">Mapa & Fachada</p>
                <p className="font-bold text-sm text-text mt-1">Corrigir pino e foto errada →</p>
              </Link>
              <Link
                to="/criacao-de-sites"
                className="rounded-2xl border border-line bg-panel p-5 hover:border-accent transition-colors"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">Autoridade & Conversão</p>
                <p className="font-bold text-sm text-text mt-1">Site profissional conectado ao Maps →</p>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-ink">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="text-2xl sm:text-3xl font-black text-center mb-10">Perguntas Frequentes</h2>
            <div className="space-y-3">
              {FAQ.map((item, idx) => (
                <div key={item.q} className="rounded-2xl border border-line bg-panel overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-sm sm:text-base text-text"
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
      </main>

      <Footer />
    </div>
  );
}
