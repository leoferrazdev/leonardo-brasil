import { useEffect } from "react";
import { useParams, Link, Navigate } from "../lib/local-router";
import ReactMarkdown from "react-markdown";
import { SeoHead } from "../components/SeoHead";
import { Footer } from "../components/Footer";
import { CopyPhoneButton } from "../components/CopyPhoneButton";
import { BLOG_POSTS } from "../data/blogData";

const WHATSAPP_NUMBER = "5551996737359";

interface ContextualOffer {
  serviceTag: string;
  headline: string;
  subheadline: string;
  primaryLink: string;
  primaryLabel: string;
  priceLink: string;
  priceLabel: string;
  waHref: string;
}

function getContextualOffer(slug: string, category: string, title: string): ContextualOffer {
  const haystack = `${slug} ${category}`.toLowerCase();
  const buildWa = (msg: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

  if (
    haystack.includes("landing-page") ||
    haystack.includes("velocidade") ||
    haystack.includes("site") ||
    haystack.includes("conversao-site")
  ) {
    return {
      serviceTag: "Criação de Sites & Landing Pages",
      headline: "Seu site ou landing page está encarecendo o clique e travando a conversão?",
      subheadline:
        "Projetamos páginas rápidas no padrão Core Web Vitals, conectadas ao WhatsApp e preparadas para Google Ads e buscadores de IA.",
      primaryLink: "/criacao-de-landing-page",
      primaryLabel: "Ver Criação de Landing Pages →",
      priceLink: "/quanto-custa-criacao-de-site-profissional",
      priceLabel: "Quanto custa um site profissional",
      waHref: buildWa(
        `Olá, Leonardo! Li o artigo "${title}" no seu blog e quero avaliar a criação/otimização de um site ou landing page de alta conversão.`
      ),
    };
  }

  if (
    haystack.includes("google-ads") ||
    haystack.includes("ads") ||
    haystack.includes("raio") ||
    haystack.includes("cep") ||
    haystack.includes("segmentacao") ||
    haystack.includes("trafego") ||
    haystack.includes("custo-por-lead") ||
    haystack.includes("cpc") ||
    haystack.includes("anuncio")
  ) {
    return {
      serviceTag: "Gestão de Google Ads Local",
      headline: "Quer parar de desperdiçar verba no Google Ads e gerar leads qualificados na sua região?",
      subheadline:
        "Estruturamos campanhas com segmentação geográfica por raio ou CEP, palavras negativas e foco em contatos reais no WhatsApp.",
      primaryLink: "/auditoria-google-ads",
      primaryLabel: "Solicitar Auditoria de Google Ads →",
      priceLink: "/quanto-custa-gestao-google-ads-local",
      priceLabel: "Quanto custa a gestão de Google Ads",
      waHref: buildWa(
        `Olá, Leonardo! Li o artigo "${title}" no seu blog e quero conversar sobre gestão e segmentação no Google Ads para minha empresa.`
      ),
    };
  }

  return {
    serviceTag: "Google Meu Negócio & SEO Local",
    headline: "Quer transformar buscas no Google Maps em pacientes e clientes no WhatsApp?",
    subheadline:
      "Otimizamos seu Perfil da Empresa no Google (categorias, fachada, SEO local e avaliações) para conquistar mais visibilidade regional e contatos diretos.",
    primaryLink: "/auditoria-perfil-google",
    primaryLabel: "Fazer Raio-X Grátis do Perfil →",
    priceLink: "/quanto-custa-otimizacao-google-meu-negocio",
    priceLabel: "Quanto custa otimizar o Google Meu Negócio",
    waHref: buildWa(
      `Olá, Leonardo! Li o artigo "${title}" no seu blog e quero uma análise do Google Meu Negócio da minha empresa.`
    ),
  };
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  // Encontra links de satélite/pilar se existirem
  const satellitePosts = post.clusterType === 'pillar' 
    ? BLOG_POSTS.filter(p => p.pillarSlug === post.slug) 
    : [];
  
  const pillarPost = post.clusterType === 'satellite' && post.pillarSlug 
    ? BLOG_POSTS.find(p => p.slug === post.pillarSlug) 
    : null;

  const canonicalUrl = `https://leobrasil.com.br/blog/${post.slug}`;
  const offer = getContextualOffer(post.slug, post.category, post.title);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.date,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
      author: {
        "@type": "Person",
        "@id": "https://leobrasil.com.br/#person",
        name: post.author,
      },
      publisher: {
        "@type": "Organization",
        "@id": "https://leobrasil.com.br/#organization",
        name: "Leonardo Brasil",
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#aeo-direct-answer", "h1"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: "https://leobrasil.com.br" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://leobrasil.com.br/blog" },
        { "@type": "ListItem", position: 3, name: post.title, item: canonicalUrl },
      ],
    },
  ];

  const formattedDate = new Date(post.date).toLocaleDateString('pt-BR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="min-h-screen bg-ink text-text font-sans">
      <SeoHead 
        title={`${post.title} | Blog Leonardo Brasil`}
        description={post.excerpt}
        canonicalUrl={canonicalUrl}
        ogType="article"
        schema={schema}
      />
      
      <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto max-w-4xl px-5 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 font-extrabold tracking-tight hover:text-accent transition-colors">
            Leonardo Brasil
          </Link>
          <nav className="flex gap-4 sm:gap-6 items-center">
            <Link to="/google-meu-negocio" className="text-xs sm:text-sm font-bold text-accent hover:text-accent-300 transition-colors">Google Meu Negócio</Link>
            <Link to="/criacao-de-sites" className="hidden sm:inline text-sm font-semibold text-muted hover:text-text transition-colors">Sites</Link>
            <Link to="/google-ads" className="hidden sm:inline text-sm font-semibold text-gold hover:text-gold-300 transition-colors">Google Ads</Link>
            <Link to="/blog" className="text-xs sm:text-sm font-medium text-muted hover:text-text transition-colors flex items-center gap-1.5">
              &larr; Voltar ao Blog
            </Link>
          </nav>
        </div>
      </header>

      <main className="py-12 md:py-20">
        <article className="mx-auto max-w-3xl px-5">
          <header className="mb-12 text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-accent-400">
                {post.category}
              </span>
              <time dateTime={post.date} className="text-sm text-muted font-medium">
                {formattedDate}
              </time>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-8 leading-[1.1]">
              {post.title}
            </h1>
            
            <div className="flex items-center justify-center gap-3">
               <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent-400 overflow-hidden">
                 {post.authorAvatar ? (
                   <img src={post.authorAvatar} alt={post.author} className="h-full w-full object-cover" />
                 ) : (
                   post.author.charAt(0)
                 )}
               </div>
               <div className="text-left leading-tight">
                 <p className="font-semibold text-sm">{post.author}</p>
                 <p className="text-xs text-muted">Especialista em Google Meu Negócio, Sites e Google Ads</p>
               </div>
            </div>
          </header>

          {/* Resumo Direto AEO (SpeakableSpecification) */}
          <div id="aeo-direct-answer" className="mb-10 rounded-2xl border border-accent/30 bg-panel p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
              Resumo Direto · {offer.serviceTag}
            </p>
            <p className="text-sm sm:text-base text-text leading-relaxed">
              {post.excerpt}
            </p>
          </div>

          {/* Aviso de Pilar (se for satélite) */}
          {post.clusterType === 'satellite' && pillarPost && (
            <div className="mb-10 rounded-2xl border border-accent/30 bg-accent/10 p-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div className="flex-1">
                <p className="text-xs font-bold text-accent-400 uppercase tracking-wider mb-1">Faz parte do guia:</p>
                <Link to={`/blog/${pillarPost.slug}`} className="text-lg font-bold hover:text-accent-300 transition-colors">
                  {pillarPost.title}
                </Link>
              </div>
            </div>
          )}

          {/* Conteúdo Markdown com tipografia prose-invert */}
          <div className="prose prose-invert prose-lg md:prose-xl mx-auto prose-headings:font-bold prose-a:text-accent-400 hover:prose-a:text-accent-300 prose-a:no-underline hover:prose-a:underline prose-blockquote:border-accent-500">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          {/* Índice de Satélites (se for pilar) */}
          {post.clusterType === 'pillar' && satellitePosts.length > 0 && (
            <div className="mt-16 rounded-3xl border border-line bg-panel p-8">
              <h3 className="text-2xl font-black mb-2">Artigos neste Guia</h3>
              <p className="text-muted mb-6">Aprofunde-se nas estratégias avançadas:</p>
              <div className="flex flex-col gap-3">
                {satellitePosts.map((sat, index) => (
                  <Link 
                    key={sat.slug} 
                    to={`/blog/${sat.slug}`} 
                    className="flex items-center gap-4 p-4 rounded-xl border border-line bg-ink hover:border-accent/40 transition-colors group"
                  >
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent/20 text-accent-400 font-bold group-hover:bg-accent group-hover:text-white transition-colors">
                      {index + 1}
                    </span>
                    <span className="font-semibold group-hover:text-accent-300 transition-colors">{sat.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
          {/* CTA CONTEXTUAL DE CONVERSÃO (DESKTOP + MOBILE) */}
          <section className="mt-16 rounded-3xl border border-accent/30 bg-panel p-7 sm:p-9 shadow-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold mb-2">
              {offer.serviceTag}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-text leading-tight">
              {offer.headline}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
              {offer.subheadline}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-center gap-3">
              <a
                href={offer.waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-black text-white hover:bg-accent-600 transition-all shadow-lg shadow-accent/25"
              >
                Falar com Leonardo no WhatsApp →
              </a>
              <CopyPhoneButton className="w-full sm:w-auto" />
            </div>

            <div className="mt-6 pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap gap-4 font-bold">
                <Link to={offer.primaryLink} className="text-accent hover:text-accent-300 transition-colors">
                  {offer.primaryLabel}
                </Link>
                <Link to={offer.priceLink} className="text-gold hover:underline">
                  {offer.priceLabel} →
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link to="/google-meu-negocio" className="rounded-full border border-line bg-ink px-3 py-1 text-muted hover:text-text hover:border-accent/40 transition-colors">
                  Google Meu Negócio
                </Link>
                <Link to="/criacao-de-sites" className="rounded-full border border-line bg-ink px-3 py-1 text-muted hover:text-text hover:border-accent/40 transition-colors">
                  Criação de Sites
                </Link>
                <Link to="/google-ads" className="rounded-full border border-line bg-ink px-3 py-1 text-muted hover:text-text hover:border-accent/40 transition-colors">
                  Google Ads
                </Link>
              </div>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
