import { Link } from "../lib/local-router";
import locationsData from "../data/seoLocations.json";
import { LOCATIONS } from "../data/locations";

const TOP_LOCATIONS = LOCATIONS.filter(l => 
  ["sao-paulo", "rio-de-janeiro", "belo-horizonte", "curitiba", "porto-alegre", "balneario-camboriu", "florianopolis"].includes(l.slug)
);

export function Footer() {
  const niches = locationsData.NICHES;

  return (
    <footer className="border-t border-line mt-12 bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-12 text-sm text-muted">
        
        {/* SEO Linking Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10 pb-10 border-b border-line">
          <div>
            <h4 className="font-semibold text-text mb-4">Google Meu Negócio</h4>
            <ul className="grid grid-cols-1 gap-2 text-xs">
              <li>
                <Link to="/otimizacao-google-meu-negocio" className="hover:text-accent transition-colors font-medium text-text">
                  Otimização de Google Meu Negócio
                </Link>
              </li>
              <li>
                <Link to="/gestao-google-meu-negocio" className="hover:text-accent transition-colors font-medium text-text">
                  Gestão Mensal de GMN
                </Link>
              </li>
              <li>
                <Link to="/criar-e-verificar-google-meu-negocio" className="hover:text-accent transition-colors font-medium text-text">
                  Criar e Verificar Perfil (Vídeo)
                </Link>
              </li>
              <li>
                <Link to="/corrigir-localizacao-e-foto-google-maps" className="hover:text-accent transition-colors font-medium text-text">
                  Corrigir Localização e Foto no Maps
                </Link>
              </li>
              <li>
                <Link to="/nao-consigo-verificar-google-meu-negocio" className="hover:text-accent transition-colors font-medium text-text">
                  Não Consigo Verificar Perfil
                </Link>
              </li>
              <li>
                <Link to="/perfil-duplicado-google-maps" className="hover:text-accent transition-colors">
                  Perfil Duplicado no Maps
                </Link>
              </li>
              <li>
                <Link to="/recuperar-acesso-perfil-google-meu-negocio" className="hover:text-accent transition-colors">
                  Recuperar Acesso ao Perfil
                </Link>
              </li>
              <li>
                <Link to="/empresa-nao-aparece-no-google-maps" className="hover:text-accent transition-colors">
                  Empresa Não Aparece no Maps
                </Link>
              </li>
              <li>
                <Link to="/avaliacao-falsa-ou-sumiu-google" className="hover:text-accent transition-colors">
                  Avaliação Falsa / Sumiu
                </Link>
              </li>
              <li>
                <Link to="/consultor-google-meu-negocio" className="hover:text-accent transition-colors">
                  Consultor Google Meu Negócio
                </Link>
              </li>
              <li>
                <Link to="/especialista-google-maps" className="hover:text-accent transition-colors">
                  Especialista em Google Maps
                </Link>
              </li>
              {niches.slice(0, 6).map(niche => (
                <li key={niche.slug}>
                  <Link to={`/google-meu-negocio/${niche.slug}`} className="hover:text-accent transition-colors">
                    Google Maps para {niche.nome}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/google-meu-negocio" className="text-accent font-semibold inline-block mt-2 hover:underline">
                  Ver Todas as Especialidades →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gold mb-4">Google Ads &amp; Tráfego Local</h4>
            <ul className="grid grid-cols-1 gap-2 text-xs">
              <li>
                <Link to="/google-ads" className="text-gold font-bold hover:underline">
                  ★ Gestão de Google Ads Local
                </Link>
              </li>
              <li>
                <Link to="/gestor-google-ads" className="hover:text-gold transition-colors font-medium text-text">
                  Gestor de Tráfego Google Ads
                </Link>
              </li>
              <li>
                <Link to="/consultor-google-ads" className="hover:text-gold transition-colors font-medium text-text">
                  Consultor de Google Ads
                </Link>
              </li>
              <li>
                <Link to="/auditoria-google-ads" className="text-gold hover:text-gold-300 transition-colors font-semibold">
                  Auditoria de Conta Google Ads
                </Link>
              </li>
              <li>
                <Link to="/google-ads-e-google-meu-negocio" className="hover:text-gold transition-colors font-medium text-text">
                  Google Ads + Google Meu Negócio
                </Link>
              </li>
              <li>
                <Link to="/agencia-google-ads-negocios-locais" className="hover:text-gold transition-colors">
                  Especialista vs Agência Google Ads
                </Link>
              </li>
              <li className="pt-2 text-text font-semibold">Criação de Sites &amp; LPs:</li>
              <li>
                <Link to="/criacao-de-sites" className="hover:text-accent transition-colors font-medium text-text">
                  Criação de Sites Profissionais
                </Link>
              </li>
              <li>
                <Link to="/criacao-de-landing-page" className="hover:text-accent transition-colors">
                  Landing Page para Google Ads
                </Link>
              </li>
              <li>
                <Link to="/site-para-negocios-locais" className="hover:text-accent transition-colors">
                  Site para Negócios Locais
                </Link>
              </li>
              <li>
                <Link to="/criacao-de-site-e-google-ads" className="hover:text-gold transition-colors">
                  Site + Google Ads + Maps
                </Link>
              </li>
              <li className="pt-2 text-text font-semibold">Google Ads por Nicho:</li>
              <li>
                <Link to="/google-ads/dentistas" className="hover:text-accent transition-colors">Google Ads para Dentistas</Link>
              </li>
              <li>
                <Link to="/google-ads/medicos" className="hover:text-accent transition-colors">Google Ads para Médicos</Link>
              </li>
              <li>
                <Link to="/google-ads/advogados" className="hover:text-accent transition-colors">Google Ads para Advogados</Link>
              </li>
              <li>
                <Link to="/google-ads/esteticistas" className="hover:text-accent transition-colors">Google Ads para Estética</Link>
              </li>
              <li>
                <Link to="/google-ads/oficinas-mecanicas" className="hover:text-accent transition-colors">Google Ads para Oficinas</Link>
              </li>
              <li>
                <Link to="/google-ads/desentupidoras" className="hover:text-accent transition-colors">Google Ads para Desentupidoras</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text mb-4">Mais Especialidades Maps</h4>
            <ul className="grid grid-cols-1 gap-2 text-xs">
              {niches.slice(6, 16).map(niche => (
                <li key={niche.slug}>
                  <Link to={`/google-meu-negocio/${niche.slug}`} className="hover:text-accent transition-colors">
                    Google Maps para {niche.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text mb-4">Hubs Éticos &amp; Guias</h4>
            <ul className="grid grid-cols-1 gap-2 text-xs">
              <li>
                <Link to="/auditoria-perfil-google" className="text-accent font-bold hover:underline">
                  ★ Raio-X do Perfil (Auditoria Gratuita)
                </Link>
              </li>
              <li>
                <Link to="/google-meu-negocio/medicos-cfm" className="hover:text-emerald-400 transition-colors">
                  Médicos &amp; Clínicas (Regras CFM)
                </Link>
              </li>
              <li>
                <Link to="/google-meu-negocio/advogados-oab" className="hover:text-blue-400 transition-colors">
                  Advogados &amp; Bancas (Provimento OAB)
                </Link>
              </li>
              <li>
                <Link to="/google-meu-negocio/dentistas-cfo" className="hover:text-accent-300 transition-colors">
                  Dentistas Particulares (Normas CFO)
                </Link>
              </li>
              <li>
                <Link to="/recuperar-perfil-suspenso-google" className="text-red-400 hover:text-red-300 transition-colors font-medium">
                  Recuperar Perfil Suspenso no Google
                </Link>
              </li>
              <li className="pt-2 text-text font-semibold">Guias de Investimento &amp; SEO:</li>
              <li>
                <Link to="/quanto-custa-otimizacao-google-meu-negocio" className="text-gold hover:underline font-medium">
                  Quanto Custa Google Meu Negócio
                </Link>
              </li>
              <li>
                <Link to="/quanto-custa-gestao-google-ads-local" className="text-gold hover:underline font-medium">
                  Quanto Custa Gestão Google Ads
                </Link>
              </li>
              <li>
                <Link to="/quanto-custa-criacao-de-site-profissional" className="text-emerald-400 hover:underline font-medium">
                  Quanto Custa Criar um Site
                </Link>
              </li>
              <li>
                <Link to="/primeiro-lugar-no-google-2027" className="text-emerald-400 hover:text-emerald-300 transition-colors font-semibold">
                  ★ Primeiro Lugar no Google em 2027
                </Link>
              </li>
              <li>
                <Link to="/segmentos-locais-google-maps" className="text-accent hover:text-accent-light transition-colors font-medium">
                  ★ Os 6 Segmentos Mais Lucrativos
                </Link>
              </li>
              <li>
                <Link to="/como-colocar-minha-empresa-no-google" className="hover:text-accent transition-colors">
                  Como Colocar Empresa no Google
                </Link>
              </li>
              <li>
                <Link to="/como-ficar-na-primeira-pagina-do-google" className="hover:text-accent transition-colors">
                  Como Ficar na 1ª Página do Google
                </Link>
              </li>
              <li>
                <Link to="/como-divulgar-minha-empresa-no-google" className="hover:text-accent transition-colors">
                  Como Divulgar Empresa no Google
                </Link>
              </li>
              <li>
                <Link to="/como-aparecer-no-google-maps" className="hover:text-accent transition-colors">
                  Como Aparecer no Google Maps (Top 3)
                </Link>
              </li>
              <li>
                <Link to="/como-vender-mais-no-google" className="hover:text-accent transition-colors">
                  Como Vender Mais no Google
                </Link>
              </li>
              <li>
                <Link to="/como-aparecer-no-google-de-graca" className="hover:text-accent transition-colors">
                  Como Aparecer no Google de Graça
                </Link>
              </li>
              <li>
                <Link to="/anunciar-no-google" className="hover:text-accent transition-colors">
                  Anunciar no Google (Guia de Custos)
                </Link>
              </li>
              <li>
                <Link to="/como-fazer-um-site-aparecer-no-google" className="hover:text-accent transition-colors">
                  Como Fazer um Site Aparecer no Google
                </Link>
              </li>
              <li>
                <Link to="/como-fazer-meu-site-aparecer-no-google-em-primeiro" className="hover:text-accent transition-colors">
                  Como Fazer Meu Site Aparecer em Primeiro
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text mb-4">Principais Cidades</h4>
            <ul className="grid grid-cols-1 gap-2 text-xs">
              {TOP_LOCATIONS.map(city => (
                <li key={city.slug}>
                  <Link to={`/google-meu-negocio/dentistas/${city.state.toLowerCase()}/${city.slug}`} className="hover:text-accent transition-colors">
                    Google Meu Negócio em {city.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/cidades" className="hover:text-accent transition-colors mt-2 block font-medium underline underline-offset-4">
                  Todas as 5.570 Cidades →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-text">Leonardo Brasil</p>
            <p className="text-xs text-muted">Especialista em Google para Negócios Locais · Google Ads, Perfil da Empresa no Google e Recuperação</p>
          </div>

          {/* Redes Sociais */}
          <div className="flex items-center gap-4 py-2 sm:py-0">
            <a
              href="https://www.linkedin.com/in/oleonardobrasil/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn do Leonardo Brasil"
              className="p-2 text-muted hover:text-accent hover:scale-110 transition-all duration-200 rounded-lg hover:bg-accent/10"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.978 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0z"/>
              </svg>
            </a>

            <a
              href="https://www.instagram.com/oleonardobrasil/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram do Leonardo Brasil"
              className="p-2 text-muted hover:text-accent hover:scale-110 transition-all duration-200 rounded-lg hover:bg-accent/10"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>

            <a
              href="https://www.facebook.com/oleonardobrasil"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook do Leonardo Brasil"
              className="p-2 text-muted hover:text-accent hover:scale-110 transition-all duration-200 rounded-lg hover:bg-accent/10"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>

            <a
              href="https://www.threads.com/@oleonardobrasil"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Threads do Leonardo Brasil"
              className="p-2 text-muted hover:text-accent hover:scale-110 transition-all duration-200 rounded-lg hover:bg-accent/10"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/>
              </svg>
            </a>

            <a
              href="https://github.com/leoferrazdev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub do Leonardo Brasil"
              className="p-2 text-muted hover:text-accent hover:scale-110 transition-all duration-200 rounded-lg hover:bg-accent/10"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a href="https://wa.me/5551996737359" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors font-medium text-text">
              WhatsApp: (51) 99673-7359
            </a>
            <span className="text-line-strong">·</span>
            <a href="mailto:contato@leobrasil.com.br" className="hover:text-text transition-colors">contato@leobrasil.com.br</a>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-line text-center text-xs leading-relaxed text-muted/80">
          <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 mb-3">
            <Link to="/" className="hover:text-accent transition-colors">Início</Link>
            <span className="text-line-strong">·</span>
            <Link to="/auditoria-perfil-google" className="hover:text-accent text-accent transition-colors font-bold">Raio-X Gratuito</Link>
            <span className="text-line-strong">·</span>
            <Link to="/google-meu-negocio" className="hover:text-accent text-accent transition-colors font-medium">Google Meu Negócio</Link>
            <span className="text-line-strong">·</span>
            <Link to="/otimizacao-google-meu-negocio" className="hover:text-accent transition-colors">Otimização Maps</Link>
            <span className="text-line-strong">·</span>
            <Link to="/corrigir-localizacao-e-foto-google-maps" className="hover:text-accent transition-colors">Localização e Foto no Maps</Link>
            <span className="text-line-strong">·</span>
            <Link to="/nao-consigo-verificar-google-meu-negocio" className="hover:text-accent transition-colors">Erro na Verificação</Link>
            <span className="text-line-strong">·</span>
            <Link to="/consultor-google-meu-negocio" className="hover:text-accent transition-colors">Consultor GMN</Link>
            <span className="text-line-strong">·</span>
            <Link to="/especialista-google-maps" className="hover:text-accent transition-colors">Especialista Maps</Link>
            <span className="text-line-strong">·</span>
            <Link to="/criacao-de-sites" className="hover:text-accent transition-colors font-medium text-text">Criação de Sites</Link>
            <span className="text-line-strong">·</span>
            <Link to="/criacao-de-landing-page" className="hover:text-accent transition-colors">Landing Page Ads</Link>
            <span className="text-line-strong">·</span>
            <Link to="/google-ads" className="hover:text-gold transition-colors font-medium text-gold">Google Ads</Link>
            <span className="text-line-strong">·</span>
            <Link to="/recuperar-perfil-suspenso-google" className="hover:text-red-400 text-red-400/90 transition-colors font-medium">Perfil Suspenso?</Link>
            <span className="text-line-strong">·</span>
            <Link to="/cidades" className="hover:text-text transition-colors">Cidades Atendidas</Link>
            <span className="text-line-strong">·</span>
            <Link to="/blog" className="hover:text-text transition-colors">Blog</Link>
            <span className="text-line-strong">·</span>
            <Link to="/about" className="hover:text-text transition-colors">Sobre</Link>
            <span className="text-line-strong">·</span>
            <Link to="/contact" className="hover:text-text transition-colors">Contato</Link>
            <span className="text-line-strong">·</span>
            <Link to="/docs" className="hover:text-accent transition-colors font-semibold">API &amp; Docs</Link>
            <span className="text-line-strong">·</span>
            <Link to="/api" className="hover:text-text transition-colors">API v1</Link>
            <span className="text-line-strong">·</span>
            <Link to="/webmcp" className="hover:text-text transition-colors">WebMCP</Link>
            <span className="text-line-strong">·</span>
            <Link to="/brandbook" className="hover:text-text transition-colors">Brandbook</Link>
            <span className="text-line-strong">·</span>
            <Link to="/termos" className="hover:text-text transition-colors">Termos</Link>
            <span className="text-line-strong">·</span>
            <Link to="/privacy" className="hover:text-text transition-colors">Privacy &amp; Privacidade</Link>
            <span className="text-line-strong">·</span>
            <Link to="/exclusao-de-dados" className="hover:text-text transition-colors">Exclusão de Dados</Link>
          </div>
          <p>LEONARDO FERRAZ DA SILVA BRASIL · CNPJ 65.993.728/0001-07 · Porto Alegre - RS</p>
          <p className="mt-1">© {new Date().getFullYear()} · Especialista em Google para Negócios Locais · leobrasil.com.br</p>
        </div>
      </div>
    </footer>
  );
}
