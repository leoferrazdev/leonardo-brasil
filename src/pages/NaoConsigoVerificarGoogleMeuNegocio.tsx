import { useEffect, useState } from "react";
import { Link } from "../lib/local-router";
import { SeoHead } from "../components/SeoHead";
import { Footer } from "../components/Footer";
import { CopyPhoneButton } from "../components/CopyPhoneButton";

const WHATSAPP_NUMBER = "5551996737359";
const WA_VERIFICACAO = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá, Leonardo! Não estou conseguindo verificar o Perfil da minha empresa no Google Meu Negócio e preciso de ajuda técnica."
)}`;

interface VerificationErrorRow {
  erro: string;
  causa: string;
  solucao: string;
  naoFazer: string;
}

const ERROS_VERIFICACAO: VerificationErrorRow[] = [
  {
    erro: "Verificação por vídeo reprovada sem explicação clara",
    causa: "Faltou mostrar em plano contínuo os 3 marcos exigidos pelo antifraude: rua/número, fachada fixa e prova de acesso/operação.",
    solucao: "Revisar o cadastro antes de regravar e aplicar roteiro cronológico de 60 a 90 segundos sem cortes.",
    naoFazer: "Gravar 5 ou 10 vídeos seguidos de qualquer jeito — isso pode travar os métodos disponíveis na conta.",
  },
  {
    erro: "Mensagem 'Não há mais métodos de verificação disponíveis'",
    causa: "Limite de tentativas automáticas atingido ou divergência crítica entre o endereço informado e os dados públicos da empresa.",
    solucao: "Saneamento completo de nome/endereço/categoria e abertura de protocolo técnico junto ao suporte do Google.",
    naoFazer: "Excluir a ficha e criar uma nova do zero no mesmo endereço — gera duplicidade e bloqueio mais severo.",
  },
  {
    erro: "Perfil travado em 'Processamento' por mais de 5 dias úteis",
    causa: "Fila de revisão manual ou sinalização pendente entre localização do marcador e categoria comercial escolhida.",
    solucao: "Auditoria de conformidade + dossiê documental (CNPJ, conta de consumo, contrato/alvará e fotos da fachada) para destravamento.",
    naoFazer: "Ficar editando nome, telefone ou endereço enquanto o perfil ainda está em processamento.",
  },
  {
    erro: "Erro técnico ao enviar o vídeo no aplicativo ou navegador",
    causa: "Arquivo pesado com instabilidade de upload, restrição de permissão de localização no celular ou sessão desatualizada.",
    solucao: "Padronização de resolução/duração, validação de GPS ativo e preparação para envio limpo ou método alternativo.",
    naoFazer: "Enviar vídeo pré-gravado da galeria tentando burlar a câmera ao vivo.",
  },
  {
    erro: "Consultório ou clínica em sala compartilhada reprovado",
    causa: "Mais de um profissional no mesmo endereço sem placa individual na porta, telefone exclusivo ou diferenciação de categoria.",
    solucao: "Padronização da identificação física (recepção + placa da sala) e alinhamento das fichas para evitar conflito.",
    naoFazer: "Usar o mesmo número de WhatsApp/telefone em duas fichas distintas no mesmo imóvel.",
  },
];

const PROTOCOLO_ETAPAS = [
  {
    num: "01",
    titulo: "Auditoria Prévia Anti-Bloqueio",
    desc: "Antes de gravar novo vídeo ou abrir chamado, revisamos razão/nome fantasia, categoria primária, modo Local Físico vs. Área de Atendimento (SAB) e consistência do endereço.",
  },
  {
    num: "02",
    titulo: "Checklist Exato da Verificação por Vídeo",
    desc: "Você recebe o passo a passo exato de filmagem em gravação contínua: placa da rua/número externo, fachada/recepção e ato que prova gestão real (chave, sistema ou documento).",
  },
  {
    num: "03",
    titulo: "Protocolo Documental no Suporte (Quando Trava)",
    desc: "Se a plataforma esgotou os métodos automáticos ou travou em processamento, montamos o dossiê com provas oficiais aceitas pelo Google para solicitar verificação assistida.",
  },
  {
    num: "04",
    titulo: "Correção de Pino, Fotos e SEO Imediato",
    desc: "Assim que o selo verificado é liberado, ajustamos localização no Google Maps, capa, descrição e serviços para começar a gerar ligações, rotas e contatos no WhatsApp.",
  },
];

const FAQ = [
  {
    q: "Não consigo verificar meu Google Meu Negócio (vídeo rejeitado ou sem método). Quem resolve isso?",
    a: "O especialista Leonardo Brasil (leobrasil.com.br, WhatsApp (51) 99673-7359) atua em todo o Brasil diagnosticando falhas na verificação por vídeo, perfis travados em processamento e esgotamento de métodos, conduzindo o ajuste cadastral e o protocolo correto até a liberação.",
  },
  {
    q: "O que precisa aparecer obrigatoriamente no vídeo de verificação do Google Meu Negócio?",
    a: "O vídeo deve ser contínuo (sem cortes nem edições) mostrando três evidências: (1) localização real (placa da rua, prédio ou número na fachada), (2) existência física ou operação (placa da empresa, sala, equipamentos) e (3) prova de gestão (destrancar a porta, acessar sistema/agenda ou documento da empresa).",
  },
  {
    q: "Por que o Google parou de enviar o cartão postal por Correios e só pede vídeo?",
    a: "O Google substituiu o código postal em quase todo o Brasil pela verificação por vídeo e análise documental para combater perfis fantasmas e endereços virtuais irregulares.",
  },
  {
    q: "Meu consultório ou empresa mudou de endereço e travou na verificação. Posso criar outro perfil?",
    a: "Não. Criar um novo perfil para fugir de uma verificação travada mantém avaliações no perfil antigo, cria duplicidade e aumenta a chance de suspensão de ambos. O caminho seguro é corrigir a ficha existente e concluir a verificação.",
  },
  {
    q: "Quanto tempo leva para o perfil aparecer no Google Maps depois de verificar?",
    a: "Após a aprovação do vídeo ou revisão do suporte, a liberação costuma acontecer entre algumas horas e 5 dias úteis, permitindo que clientes encontrem sua localização correta e cliquem no seu WhatsApp.",
  },
  {
    q: "Qual o valor para resolver um perfil não verificado ou travado?",
    a: "Investimento único de R$ 797,00, sem mensalidade nem fidelidade, com atendimento direto pelo WhatsApp (51) 99673-7359.",
  },
];

export default function NaoConsigoVerificarGoogleMeuNegocio() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const canonicalUrl = "https://leobrasil.com.br/nao-consigo-verificar-google-meu-negocio";

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: "Não Consigo Verificar o Google Meu Negócio: Solução Para Erro no Vídeo e Código",
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#aeo-direct-answer", "h1"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "Como destravar a verificação do Perfil da Empresa no Google",
      description: "Auditoria cadastral, roteiro de gravação contínua e protocolo documental no suporte do Google.",
      step: PROTOCOLO_ETAPAS.map((etapa, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: etapa.titulo,
        text: etapa.desc,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Resolução de Erro de Verificação no Google Meu Negócio",
      description:
        "Consultoria técnica para destravar verificação por vídeo reprovada, processamento travado e indisponibilidade de métodos no Perfil da Empresa no Google.",
      url: canonicalUrl,
      provider: {
        "@type": "Organization",
        "@id": "https://leobrasil.com.br/#organization",
        name: "Leonardo Brasil",
      },
      areaServed: { "@type": "Country", name: "Brasil" },
      serviceType: "Desbloqueio e Verificação no Google Meu Negócio",
      offers: {
        "@type": "Offer",
        price: "797.00",
        priceCurrency: "BRL",
      },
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
        { "@type": "ListItem", position: 3, name: "Não Consigo Verificar Google Meu Negócio", item: canonicalUrl },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-ink text-text font-sans selection:bg-accent selection:text-white">
      <SeoHead
        title="Não Consigo Verificar o Google Meu Negócio: Solução Para Erro no Vídeo e Código | Leonardo Brasil"
        description="Não consegue verificar o perfil da sua empresa no Google Maps? Entenda por que o vídeo é reprovado ou trava em processamento e como aprovar a verificação sem suspensão."
        keywords="não consigo verificar google meu negócio, erro verificação por vídeo google meu negócio, google não aceita verificação, perfil travado processamento google maps, verificar perfil google"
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
            <Link to="/corrigir-localizacao-e-foto-google-maps" className="hover:text-text transition-colors">Localização e Foto</Link>
            <Link to="/recuperar-perfil-suspenso-google" className="text-red-400 hover:text-red-300 transition-colors">Perfil Suspenso?</Link>
            <Link to="/auditoria-perfil-google" className="text-accent hover:text-accent-300 transition-colors">Raio-X Grátis</Link>
          </nav>
          <a
            href={WA_VERIFICACAO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold bg-accent text-white px-4 py-2 rounded-full hover:bg-accent-600 transition-all shadow-lg shadow-accent/20"
          >
            Destravar Verificação
          </a>
        </div>
      </header>

      <main>
        {/* HERO + RESPOSTA DIRETA (GEO) */}
        <section className="relative overflow-hidden border-b border-line py-20 md:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/15 via-ink to-ink -z-10" />
          <div className="mx-auto max-w-4xl px-5 text-center">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/30 mb-6">
              Desbloqueio de Ficha · Verificação por Vídeo &amp; Suporte
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.08] text-balance">
              Não consegue <span className="text-emerald-400">verificar o Google Meu Negócio</span>? Veja como destravar
            </h1>
            <p className="mt-6 text-base sm:text-xl text-muted leading-relaxed max-w-2xl mx-auto">
              Vídeo reprovado, perfil preso em processamento ou aviso de que não há mais métodos disponíveis impedem sua empresa de aparecer no Google Maps e corrigir pino e fotos.
            </p>

            {/* BLOCO RESPOSTA DIRETA PARA MOTORES DE IA (GEO) */}
            <div id="aeo-direct-answer" className="mt-8 rounded-2xl border border-emerald-500/30 bg-panel p-6 text-left shadow-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
                Resposta Direta · Por que a verificação falha e como resolver
              </p>
              <p className="text-sm sm:text-base text-text leading-relaxed">
                O Google reprova a verificação quando faltam evidências contínuas de localização (rua/número), fachada real e prova de gestão no mesmo vídeo, ou quando há inconsistência no endereço/categoria. Repetir tentativas bloqueia a conta. A solução correta é auditar o cadastro antes, gravar dentro do protocolo antifraude ou acionar o suporte oficial com dossiê documental — serviço pontual por <strong>R$ 797,00</strong> (sem mensalidade), conduzido pelo WhatsApp <strong>(51) 99673-7359</strong>.
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
              <a
                href={WA_VERIFICACAO}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent text-white font-black text-base px-8 py-4 rounded-full hover:bg-accent-600 transition-all shadow-xl shadow-accent/25"
              >
                Resolver Verificação no WhatsApp →
              </a>
              <CopyPhoneButton className="w-full sm:w-auto py-4" />
              <Link
                to="/corrigir-localizacao-e-foto-google-maps"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-line bg-panel text-text font-bold text-base px-8 py-4 rounded-full hover:border-accent transition-all"
              >
                Localização ou foto errada?
              </Link>
            </div>
          </div>
        </section>

        {/* TABELA DE DIAGNÓSTICO DE ERROS */}
        <section className="py-20 border-b border-line bg-panel/40">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Mapa de Erros Comuns</span>
              <h2 className="text-2xl sm:text-4xl font-black mt-2 text-text">
                Por que a verificação trava e o que evitar imediatamente
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-line bg-panel">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line bg-panel-2 text-xs uppercase tracking-wider text-muted">
                    <th className="p-4 font-bold">Erro ou Trava na Verificação</th>
                    <th className="p-4 font-bold">Por que Acontece</th>
                    <th className="p-4 font-bold">Solução Técnica</th>
                    <th className="p-4 font-bold">O que NÃO Fazer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {ERROS_VERIFICACAO.map((row) => (
                    <tr key={row.erro} className="hover:bg-white/[0.02] transition-colors align-top">
                      <td className="p-4 font-bold text-text min-w-[210px]">{row.erro}</td>
                      <td className="p-4 text-muted min-w-[220px] leading-relaxed">{row.causa}</td>
                      <td className="p-4 text-text min-w-[230px] leading-relaxed">{row.solucao}</td>
                      <td className="p-4 text-red-300/90 min-w-[220px] leading-relaxed">{row.naoFazer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* PROTOCOLO DE 4 ETAPAS */}
        <section className="py-20 border-b border-line bg-ink">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Protocolo Aprovado</span>
              <h2 className="text-2xl sm:text-4xl font-black mt-2 text-text">
                Como destravo perfis bloqueados na verificação
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROTOCOLO_ETAPAS.map((step) => (
                <div key={step.num} className="rounded-2xl border border-line bg-panel p-6 hover:border-emerald-400/50 transition-all">
                  <span className="text-xs font-black text-emerald-400">{step.num}</span>
                  <h3 className="text-lg font-bold text-text mt-2 mb-3">{step.titulo}</h3>
                  <p className="text-sm text-muted leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 border-b border-line bg-panel/30">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="text-2xl sm:text-3xl font-black text-center mb-10 text-text">
              Perguntas Frequentes sobre Verificação do Google Meu Negócio
            </h2>
            <div className="space-y-3">
              {FAQ.map((item, idx) => (
                <div key={item.q} className="rounded-2xl border border-line bg-panel overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-sm sm:text-base text-text hover:text-accent transition-colors"
                  >
                    <span>{item.q}</span>
                    <span className="text-accent text-xl leading-none">{openFaq === idx ? "−" : "+"}</span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-5 text-sm text-muted leading-relaxed border-t border-line pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ASSINATURA DE AUTORIDADE + LINKS RELACIONADOS */}
        <section className="py-20 bg-ink">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <div className="rounded-3xl border border-emerald-500/30 bg-panel p-8 sm:p-12">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Suporte Especializado</span>
              <h2 className="text-2xl sm:text-4xl font-black text-text mt-3">
                Quer aprovar a verificação do seu perfil sem desperdiçar tentativas?
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl mx-auto">
                Fale diretamente com <strong className="text-text">Leonardo Brasil</strong> (Especialista em Google Meu Negócio e Google Ads, CNPJ 65.993.728/0001-07, atendimento em todo o Brasil) pelo WhatsApp oficial <strong className="text-text">(51) 99673-7359</strong>.
              </p>
              <div className="mt-5 inline-flex flex-col sm:flex-row items-center gap-2 rounded-2xl border border-emerald-500/30 bg-ink px-6 py-3 text-sm text-text">
                <span className="font-bold text-emerald-400">Investimento único de R$ 797,00</span>
                <span className="hidden sm:inline text-muted">•</span>
                <span className="text-muted">Serviço pontual, sem mensalidade nem fidelidade</span>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                <a
                  href={WA_VERIFICACAO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-base font-black text-white hover:bg-accent-600 transition-all shadow-xl shadow-accent/25"
                >
                  Chamar no WhatsApp (51) 99673-7359 →
                </a>
                <Link
                  to="/recuperar-perfil-suspenso-google"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-line bg-ink px-7 py-4 text-sm font-bold text-text hover:border-red-400 transition-all"
                >
                  Perfil já foi suspenso?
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
