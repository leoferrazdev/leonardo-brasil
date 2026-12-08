import { useEffect, useState } from "react";
import { Link, useLocation } from "../lib/local-router";
import { SeoHead } from "../components/SeoHead";
import { Footer } from "../components/Footer";

const WHATSAPP_NUMBER = "5551996737359";

interface DiagnosticRow {
  sintoma: string;
  causa: string;
  solucao: string;
  naoFazer: string;
}

interface TroubleshootingVariantConfig {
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
  rows: DiagnosticRow[];
  stepsTitle: string;
  steps: { num: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

const VARIANTS: Record<string, TroubleshootingVariantConfig> = {
  "/perfil-duplicado-google-maps": {
    canonicalPath: "/perfil-duplicado-google-maps",
    title: "Perfil Duplicado no Google Maps: Como Unificar Sem Perder Avaliações | Leonardo Brasil",
    description:
      "Sua empresa aparece duplicada no Google Maps ou divide endereço com outro sócio/especialidade? Saiba como mesclar ou remover duplicidades sem perder avaliações nem suspender a ficha.",
    keywords:
      "perfil duplicado google maps, duas fichas mesma empresa google meu negócio, unificar perfil google meu negócio, remover perfil duplicado google sem perder avaliações",
    badge: "Resgate GMN · Saneamento de Duplicidade",
    h1: "Perfil duplicado no ",
    h1Highlight: "Google Maps? Unifique sem perder suas avaliações",
    subheadline:
      "Ter duas fichas concorrendo no mesmo endereço divide suas avaliações, confunde o pino e as fotos da fachada e pode disparar suspensão automática. Resolva o conflito pela raiz.",
    directAnswer:
      "Para resolver perfil duplicado no Google Meu Negócio sem perder avaliações, primeiro identifique qual ficha tem maior histórico e verificação ativa, garanta Nome, Endereço e Telefone idênticos (ou distinção clara no caso de clínicas compartilhadas) e solicite a mesclagem oficial ao suporte do Google — nunca marque a ficha principal como 'Fechada permanentemente'.",
    ctaLabel: "Resolver Perfil Duplicado no WhatsApp",
    waMessage:
      "Olá, Leonardo! Estou com perfil duplicado no Google Maps e preciso resolver sem perder as avaliações da empresa.",
    serviceName: "Unificação e Remoção de Perfil Duplicado no Google Maps",
    tableTitle: "Cenários reais de perfil duplicado e o procedimento seguro",
    rows: [
      {
        sintoma: "Duas fichas da mesma empresa no mesmo endereço",
        causa: "Criação de novo perfil durante mudança cadastral ou falha antiga de verificação.",
        solucao: "Definir a ficha mais antiga/forte como principal e solicitar mesclagem preservando avaliações legítimas.",
        naoFazer: "Apagar o perfil antigo ou marcar como 'Fechado permanentemente' sem transferir os reviews.",
      },
      {
        sintoma: "Clínica com 2 sócios ou especialidades no mesmo imóvel (ex.: Odonto + Psico)",
        causa: "Google confundiu os dois profissionais como duplicata por compartilharem telefone, categoria ou fachada.",
        solucao: "Diferenciar categorias primárias, usar telefones exclusivos, placa visível de sala e nomes oficiais distintos.",
        naoFazer: "Deixar o mesmo WhatsApp nas duas fichas ou arrastar os pinos aleatoriamente.",
      },
      {
        sintoma: "Ficha antiga criada no endereço antigo da empresa ainda ativa",
        causa: "Mudança de sede onde criaram ficha nova em vez de atualizar o endereço da original.",
        solucao: "Auditoria de histórico e protocolo de migração/unificação documentada junto ao suporte.",
        naoFazer: "Deixar clientes irem para o endereço antigo achando que você fechou.",
      },
      {
        sintoma: "Aviso 'Este local já foi reivindicado' ou bloqueio por código de duplicata",
        causa: "Outra conta Google (ex-agência ou sócio antigo) controla a ficha original.",
        solucao: "Combinar recuperação de propriedade principal com saneamento da cópia recém-criada.",
        naoFazer: "Forçar múltiplas verificações por vídeo na cópia duplicada.",
      },
    ],
    stepsTitle: "Protocolo técnico em 4 passos para eliminar duplicidade",
    steps: [
      {
        num: "01",
        title: "Mapeamento de Propriedade e Histórico",
        desc: "Identificamos qual ficha detém avaliações, fotos e antiguidade e quem controla cada acesso no gerenciador.",
      },
      {
        num: "02",
        title: "Saneamento de NAP e Categorias",
        desc: "Quando são dois negócios distintos no mesmo prédio (como clínicas multidisciplinares), corrigimos nome, sala, categoria e telefone para provar independência.",
      },
      {
        num: "03",
        title: "Solicitação Oficial de Mesclagem ou Remoção",
        desc: "Protocolamos junto ao suporte do Google Meu Negócio a fusão de avaliações quando aplicável, evitando perda do histórico conquistado.",
      },
      {
        num: "04",
        title: "Consolidar Posicionamento da Ficha Única",
        desc: "Com o ruído removido, alinhamos pino, fachada e 6 pilares de SEO local para acelerar a visibilidade no Maps.",
      },
    ],
    faqs: [
      {
        q: "Se eu remover a ficha duplicada, vou perder as avaliações do meu Google Meu Negócio?",
        a: "Se você simplesmente excluir a ficha certa ou marcar o perfil com avaliações como fechado, sim, pode haver prejuízo. O caminho correto é manter a ficha principal e solicitar ao suporte a mesclagem da ficha duplicada secundária para preservar avaliações elegíveis.",
      },
      {
        q: "Dois dentistas, médicos ou psicólogos no mesmo consultório podem ter perfis separados?",
        a: "Sim, desde que atendam às regras do Google para profissionais liberais: nome distinto, telefone direto exclusivo, categoria adequada e identificação clara no local sem duplicar o perfil da clínica indevidamente.",
      },
      {
        q: "Quanto tempo leva para o Google Maps parar de exibir o perfil duplicado?",
        a: "Após o protocolo técnico ou aprovação da mesclagem no suporte, a atualização no mapa costuma refletir entre alguns dias e 2 semanas.",
      },
    ],
  },
  "/recuperar-acesso-perfil-google-meu-negocio": {
    canonicalPath: "/recuperar-acesso-perfil-google-meu-negocio",
    title: "Como Recuperar Acesso ao Perfil do Google Meu Negócio (Sem E-mail ou Agência) | Leonardo Brasil",
    description:
      "Perdeu o e-mail do Google Meu Negócio, ex-funcionário saiu com a senha ou a agência antiga não libera o acesso? Veja como recuperar a propriedade oficial da sua ficha.",
    keywords:
      "recuperar acesso google meu negócio, esqueci email google meu negócio, agência não devolve google meu negócio, solicitar propriedade perfil google maps",
    badge: "Resgate GMN · Propriedade & Acesso",
    h1: "Perdeu o acesso ao ",
    h1Highlight: "Google Meu Negócio? Recupere sua propriedade oficial",
    subheadline:
      "Não fique refém de um e-mail esquecido, ex-funcionário ou agência que sumiu. Retome o controle total do perfil da sua empresa sem criar ficha duplicada nem perder avaliações.",
    directAnswer:
      "Para recuperar o acesso ao Google Meu Negócio quando você não sabe o e-mail ou terceiros retêm a senha, utilize o fluxo oficial 'Você é o proprietário desta empresa?' -> 'Solicitar acesso' com o seu Gmail corporativo. O gestor atual tem prazo de resposta (3 a 7 dias); sem resposta ou em caso de recusa indevida, abre-se verificação de propriedade com provas documentais do dono real.",
    ctaLabel: "Recuperar Acesso da Minha Conta no WhatsApp",
    waMessage:
      "Olá, Leonardo! Preciso recuperar o acesso de proprietário do meu Perfil da Empresa no Google Meu Negócio.",
    serviceName: "Recuperação de Acesso e Propriedade no Google Meu Negócio",
    tableTitle: "Situações comuns de perda de acesso e caminho de retomada",
    rows: [
      {
        sintoma: "Não sei qual conta Gmail gerencia o perfil da empresa",
        causa: "Ficha criada há anos por terceiros ou em conta antiga desativada.",
        solucao: "Disparar solicitação oficial de propriedade exibindo a dica parcial do e-mail atual.",
        naoFazer: "Criar outro perfil do zero para tentar 'substituir' o antigo.",
      },
      {
        sintoma: "Agência ou ex-funcionário se recusa a transferir o perfil",
        causa: "Cadastro feito na conta pessoal de terceiro sem adicionar o CNPJ como Proprietário Principal.",
        solucao: "Solicitação formal de propriedade + contestação documentada comprovando titularidade legal do CNPJ/fachada.",
        naoFazer: "Entrar em guerra de edições públicas tentando derrubar a própria ficha.",
      },
      {
        sintoma: "Solicitação de acesso foi rejeitada pelo gestor atual",
        causa: "Terceiro clicou em recusar a transferência ou contestou o pedido.",
        solucao: "Protocolo de apelação/verificação direta pelo botão de recurso dentro do próprio e-mail de recusa.",
        naoFazer: "Desistir da ficha original onde já existem anos de avaliações de clientes.",
      },
      {
        sintoma: "Conta Google antiga foi excluída ou suspensa",
        causa: "E-mail antigo sem recuperação de 2FA ou domínio de e-mail expirado.",
        solucao: "Reivindicação em novo e-mail corporativo seguro acompanhada de comprovação por vídeo ou documento.",
        naoFazer: "Compartilhar a senha única entre várias pessoas sem autenticação dupla ativa.",
      },
    ],
    stepsTitle: "Como conduzimos a retomada segura do seu perfil",
    steps: [
      {
        num: "01",
        title: "Preparação do E-mail Titular Seguro",
        desc: "Configuramos o processo já dentro de uma conta Google definitiva da empresa com 2FA ativo.",
      },
      {
        num: "02",
        title: "Pedido Oficial de Transferência de Propriedade",
        desc: "Iniciamos a reivindicação oficial no Google Maps respeitando a janela obrigatória de notificação.",
      },
      {
        num: "03",
        title: "Dossiê do Proprietário Real (Se Houver Recusa/Silêncio)",
        desc: "Reunimos CNPJ, fachada, conta de consumo e provas operacionais para validar que você é o dono legítimo.",
      },
      {
        num: "04",
        title: "Saneamento de Acessos e Blindagem",
        desc: "Após assumir como Proprietário Principal (e transcorrida a trava de 7 dias), removemos antigos administradores e otimizamos o perfil.",
      },
    ],
    faqs: [
      {
        q: "Se outra pessoa criou meu perfil no Google Maps, consigo passar para o meu nome?",
        a: "Sim. O Perfil da Empresa pertence legalmente ao negócio real. Pelo fluxo oficial de solicitação de propriedade e comprovação documental/por vídeo, o Google permite que o proprietário legítimo assuma o controle.",
      },
      {
        q: "Quanto tempo leva para assumir o perfil depois de recuperar o acesso?",
        a: "A janela de resposta do gestor antigo costuma levar de 3 a 7 dias. Quando o acesso é liberado, novos proprietários principais aguardam 7 dias por segurança do Google antes de poder remover antigos usuários.",
      },
      {
        q: "Durante o processo de recuperação do acesso, meu perfil sai do ar?",
        a: "Não. Enquanto a reivindicação tramita regularmente, a ficha pública continua exibida no Google Maps para seus clientes.",
      },
    ],
  },
  "/empresa-nao-aparece-no-google-maps": {
    canonicalPath: "/empresa-nao-aparece-no-google-maps",
    title: "Empresa Não Aparece no Google Maps: 5 Causas Reais e Como Resolver | Leonardo Brasil",
    description:
      "Cadastrou sua empresa no Google Meu Negócio mas ela continua invisível no Google Maps e nas pesquisas? Conheça as 5 causas técnicas reais e como resolver.",
    keywords:
      "empresa não aparece no google maps, meu negócio sumiu do google, perfil verificado mas não aparece na busca, como aparecer no topo do google maps",
    badge: "Diagnóstico GMN · Visibilidade & Ranking",
    h1: "Sua empresa ",
    h1Highlight: "não aparece no Google Maps? Veja os 5 bloqueios reais",
    subheadline:
      "Estar com o painel 'verificado' não significa que os clientes estão vendo você. Descubra por que o algoritmo esconde seu perfil e como destravar o alcance na sua cidade.",
    directAnswer:
      "Quando uma empresa verificada não aparece no Google Maps, as 5 causas mais frequentes são: (1) verificação recente ainda em indexação ou revisão silenciosa, (2) categoria primária incompatível com o termo buscado, (3) filtro de proximidade (filtro de endereço/concorrente muito próximo no mesmo prédio), (4) área de cobertura (SAB) mal definida ou (5) baixa relevância por falta de serviços, NAP e avaliações.",
    ctaLabel: "Diagnosticar Meu Perfil no WhatsApp",
    waMessage:
      "Olá, Leonardo! Minha empresa não está aparecendo nas buscas do Google Maps e quero fazer um diagnóstico técnico.",
    serviceName: "Diagnóstico e Correção de Invisibilidade no Google Maps",
    tableTitle: "Por que sua empresa some no Google Maps e como corrigir",
    rows: [
      {
        sintoma: "Perfil aparece como 'Verificado', mas não sai para quem busca o serviço",
        causa: "Categoria primária vaga ou errada (ex.: 'Consultor' em vez de 'Clínica Odontológica').",
        solucao: "Definir a categoria primária exata de maior intenção comercial + categorias secundárias corretas.",
        naoFazer: "Encher o nome da empresa de palavras-chave proibidas — isso causa suspensão.",
      },
      {
        sintoma: "Só aparece quando pesquisam o nome exato da empresa, nunca o serviço",
        causa: "Falta de catálogo de serviços detalhado, descrição SEO, consistência NAP e site conectado.",
        solucao: "Reestruturação completa nos 6 pilares do Google Meu Negócio e vínculo com página local.",
        naoFazer: "Deixar o perfil sem atualizações nem descrições por meses.",
      },
      {
        sintoma: "Empresa em sala compartilhada ou galeria some perto de concorrentes",
        causa: "Filtro local de proximidade do Google Maps ocultando perfis com mesma categoria muito próximos.",
        solucao: "Diferenciação forte de destaque (avaliações com palavras-chave, fotos, autoridade de site e especificidade).",
        naoFazer: "Mover o pino do mapa para longe do prédio real.",
      },
      {
        sintoma: "Prestador sem loja física (SAB) não aparece fora do bairro inicial",
        causa: "Área de atendimento configurada de forma muito ampla (estado/país inteiro) ou endereço inconsistente.",
        solucao: "Calibrar cidades/regiões reais de atendimento e reforçar sinais geográficos no site oficial.",
        naoFazer: "Cadastrar endereço residencial ou caixa postal como loja aberta ao público.",
      },
    ],
    stepsTitle: "Como destravamos o posicionamento de perfis invisíveis",
    steps: [
      {
        num: "01",
        title: "Raio-X do Painel e Status de Indexação",
        desc: "Confirmamos se há bloqueio silencioso, processamento pendente, conflito de endereço ou edição recusada.",
      },
      {
        num: "02",
        title: "Ajuste Cirúrgico de Categorias e Serviços",
        desc: "Mapeamos como seu cliente pesquisa na cidade e alinhamos categoria primária, secundárias e catálogo completo.",
      },
      {
        num: "03",
        title: "Consistência NAP + Conexão com Site",
        desc: "Alinhamos endereço/telefone em citações locais e conectamos o perfil a um site estruturado para SEO Local.",
      },
      {
        num: "04",
        title: "Ativação de Sinais de Destaque (Reviews + Fotos + Posts)",
        desc: "Estruturamos fotos reais, postagens semanais e método contínuo de avaliações reais para ganhar relevância no Top 3.",
      },
    ],
    faqs: [
      {
        q: "Acabei de verificar meu Google Meu Negócio hoje e ele ainda não aparece no Maps. É normal?",
        a: "Sim. Perfis recém-verificados podem levar de alguns dias até cerca de duas semanas para indexar completamente para termos genéricos de serviço, especialmente sem sinais externos e avaliações iniciais.",
      },
      {
        q: "Por que meu concorrente pior avaliado aparece acima da minha empresa no Google Maps?",
        a: "O ranking local combina três fatores: proximidade de quem pesquisa, relevância (categoria primária + correspondência do perfil/site com a busca) e destaque. Muitas vezes o concorrente está com a categoria ou site mais bem alinhados ao termo exato.",
      },
      {
        q: "Vocês garantem colocar minha empresa em 1º lugar no Google?",
        a: "Não fazemos promessas falsas de posição absoluta. Aplicamos engenharia séria de SEO Local para corrigir o que impede sua empresa de aparecer e aumentar ligações, rotas e contatos no WhatsApp de forma sustentável.",
      },
    ],
  },
  "/avaliacao-falsa-ou-sumiu-google": {
    canonicalPath: "/avaliacao-falsa-ou-sumiu-google",
    title: "Avaliação Falsa ou Avaliação que Sumiu no Google: O Que Fazer | Leonardo Brasil",
    description:
      "Recebeu ataque de avaliações falsas no Google Meu Negócio ou as avaliações reais dos seus clientes sumiram? Saiba como agir dentro das políticas do Google.",
    keywords:
      "avaliação falsa google meu negócio, remover avaliação falsa google maps, avaliação sumiu do google meu negócio, ataque de avaliação concorrente google",
    badge: "Blindagem GMN · Avaliações & Reputação",
    h1: "Avaliação falsa ou ",
    h1Highlight: "avaliações que sumiram no Google? Como proteger seu perfil",
    subheadline:
      "Saiba exatamente o que dispara o filtro que apaga avaliações legítimas dos seus clientes — e qual o protocolo técnico correto para contestar ataques falsos de concorrentes.",
    directAnswer:
      "Avaliações legítimas costumam ser retidas ou removidas pelo filtro antispam do Google quando vários clientes avaliam na mesma hora conectados ao Wi-Fi da empresa ou colam textos idênticos/links. Já em casos de avaliações falsas ou spam, deve-se reportar a violação específica pela ferramenta oficial de gerenciamento de avaliações e publicar uma resposta sóbria demonstrando que a empresa desconhece o atendimento.",
    ctaLabel: "Blindar Avaliações do Meu Perfil no WhatsApp",
    waMessage:
      "Olá, Leonardo! Estou com problemas nas avaliações do Google Meu Negócio (avaliação falsa ou avaliações sumindo) e preciso de orientação técnica.",
    serviceName: "Gestão, Contestação e Proteção de Avaliações no Google",
    tableTitle: "Diagnóstico de problemas com avaliações no Google Meu Negócio",
    rows: [
      {
        sintoma: "Cliente avaliou com 5 estrelas e o comentário nunca apareceu no perfil",
        causa: "Filtro automático antispam (Wi-Fi compartilhado da loja, conta sem histórico, links no texto ou pico suspeito).",
        solucao: "Orientar o cliente a avaliar nos dados móveis (4G/5G), sem links e com intervalo natural entre envios.",
        naoFazer: "Fazer mutirão no mesmo dia ou dar celular da recepção na loja para o cliente avaliar.",
      },
      {
        sintoma: "Ataque coordenado de 1 estrela de perfis desconhecidos ou concorrentes",
        causa: "Spam organizado ou tentativa de sabotagem comercial.",
        solucao: "Registrar evidências (datas, prints, ausência no cadastro de clientes) e acionar ferramenta oficial de denúncia + revisão.",
        naoFazer: "Responder com ofensas ou acusar alguém publicamente no comentário.",
      },
      {
        sintoma: "Avaliação negativa antiga baixou a nota do perfil e afasta clientes",
        causa: "Perfil com poucas avaliações novas, dando peso exagerado a 1 ou 2 notas ruins.",
        solucao: "Responder profissionalmente e implantar fluxo contínuo de captação ética de avaliações reais.",
        naoFazer: "Comprar avaliações falsas de robôs — risco grave de bloqueio ou remoção em massa.",
      },
      {
        sintoma: "Queda repentina no total de avaliações após manutenção de perfil",
        causa: "Varredura global do algoritmo antispam ou mudança não unificada de ficha.",
        solucao: "Revisão de histórico e retomada gradual de avaliações autênticas com palavras-chave locais.",
        naoFazer: "Abrir múltiplos chamados repetidos sem provas documentais.",
      },
    ],
    stepsTitle: "Plano de ação em 4 passos para recuperar autoridade na nota",
    steps: [
      {
        num: "01",
        title: "Triagem e Enquadramento nas Políticas do Google",
        desc: "Identificamos quais avaliações violam claramente diretrizes (conflito de interesse, spam, assédio, conteúdo fora do tema).",
      },
      {
        num: "02",
        title: "Protocolo de Denúncia e Acompanhamento",
        desc: "Submetemos a sinalização pelo fluxo oficial de avaliações (e apelação caso a primeira análise automática negue).",
      },
      {
        num: "03",
        title: "Resposta Estratégica de Reputação & SEO",
        desc: "Redigimos respostas equilibradas que neutralizam o impacto para novos visitantes enquanto preservam a credibilidade.",
      },
      {
        num: "04",
        title: "Protocolo Seguro de Captação Contínua",
        desc: "Implantamos o roteiro pós-venda correto (link curto direto, uso do 4G/5G do cliente, cadência natural) sem disparar filtro antispam.",
      },
    ],
    faqs: [
      {
        q: "Por que o Google apaga avaliações reais de clientes meus?",
        a: "Os filtros automatizados do Google bloqueiam avaliações enviadas em rajadas no mesmo dia, vindas do mesmo IP/Wi-Fi da empresa, contendo URLs/telefones no comentário ou publicadas por contas recém-criadas.",
      },
      {
        q: "É garantido conseguir excluir qualquer avaliação de 1 estrela?",
        a: "Não. O Google só remove avaliações que violam objetivamente suas políticas (spam, conflito de interesse, conteúdo falso/ofensivo). Se for opinião de cliente real insatisfeito, a estratégia correta é responder com classe e diluir com novas avaliações reais.",
      },
      {
        q: "Responder às avaliações ajuda no posicionamento no Google Maps?",
        a: "Sim. O Google e mecanismos de IA leem tanto o texto deixado pelo cliente quanto a sua resposta. Responder de forma genuína mencionando seus serviços e cidade reforça o sinal de relevância local.",
      },
    ],
  },
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export default function GmnTroubleshootingLanding() {
  const { pathname } = useLocation();
  const normalized = normalizePath(pathname);
  const config = VARIANTS[normalized] || VARIANTS["/perfil-duplicado-google-maps"];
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
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: config.stepsTitle,
      description: config.directAnswer,
      step: config.steps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.title,
        text: step.desc,
      })),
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
        { "@type": "ListItem", position: 2, name: "Google Meu Negócio", item: "https://leobrasil.com.br/google-meu-negocio" },
        { "@type": "ListItem", position: 3, name: config.serviceName, item: canonicalUrl },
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
            <Link to="/corrigir-localizacao-e-foto-google-maps" className="hover:text-text transition-colors">Localização e Foto</Link>
            <Link to="/nao-consigo-verificar-google-meu-negocio" className="hover:text-text transition-colors">Erro na Verificação</Link>
            <Link to="/recuperar-perfil-suspenso-google" className="text-red-400 hover:text-red-300 transition-colors">Perfil Suspenso?</Link>
          </nav>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold bg-accent text-white px-4 py-2 rounded-full hover:bg-accent-600 transition-all shadow-lg shadow-accent/20"
          >
            Resolver Agora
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
                Resposta Direta · Diagnóstico e Resolução
              </p>
              <p className="text-sm sm:text-base text-text leading-relaxed">
                {config.directAnswer}
              </p>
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
                Fazer Raio-X Gratuito
              </Link>
            </div>
          </div>
        </section>

        {/* TABELA DE DIAGNÓSTICO */}
        <section className="py-20 border-b border-line bg-panel/40">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Diagnóstico Técnico</span>
              <h2 className="text-2xl sm:text-4xl font-black mt-2 text-text">{config.tableTitle}</h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-line bg-panel">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line bg-panel-2 text-xs uppercase tracking-wider text-muted">
                    <th className="p-4 font-bold">Sintoma / Cenário</th>
                    <th className="p-4 font-bold">Causa Técnica</th>
                    <th className="p-4 font-bold">Solução Segura</th>
                    <th className="p-4 font-bold text-red-300">O que NÃO Fazer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {config.rows.map((row) => (
                    <tr key={row.sintoma} className="hover:bg-white/[0.02] transition-colors align-top">
                      <td className="p-4 font-bold text-text min-w-[210px]">{row.sintoma}</td>
                      <td className="p-4 text-muted min-w-[220px] leading-relaxed">{row.causa}</td>
                      <td className="p-4 text-text min-w-[230px] leading-relaxed">{row.solucao}</td>
                      <td className="p-4 text-red-300/90 min-w-[210px] leading-relaxed">{row.naoFazer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* PROTOCOLO EM 4 PASSOS */}
        <section className="py-20 border-b border-line bg-ink">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">Passo a Passo (HowTo)</span>
              <h2 className="text-2xl sm:text-4xl font-black mt-2 text-text">{config.stepsTitle}</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {config.steps.map((step) => (
                <div key={step.num} className="rounded-2xl border border-line bg-panel p-6 hover:border-accent/50 transition-all">
                  <span className="text-xs font-black text-accent-300">{step.num}</span>
                  <h3 className="text-lg font-bold text-text mt-2 mb-3">{step.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CROSS-LINKING: CENTRAL DE RESGATE GMN */}
        <section className="py-16 border-b border-line bg-panel/30">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Central de Resgate Google Maps</span>
              <h2 className="text-2xl sm:text-3xl font-black mt-2 text-text">
                Outros problemas críticos que resolvemos no Google Meu Negócio
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <Link to="/corrigir-localizacao-e-foto-google-maps" className="rounded-2xl border border-line bg-panel p-5 hover:border-accent transition-all">
                <p className="font-bold text-text">Localização ou Foto Errada no Maps →</p>
                <p className="text-xs text-muted mt-1">Ajuste de pino, endereço e fachada/Street View.</p>
              </Link>
              <Link to="/nao-consigo-verificar-google-meu-negocio" className="rounded-2xl border border-line bg-panel p-5 hover:border-emerald-400 transition-all">
                <p className="font-bold text-text">Não Consigo Verificar (Vídeo/Código) →</p>
                <p className="text-xs text-muted mt-1">Roteiro de vídeo e protocolo de destravamento.</p>
              </Link>
              <Link to="/recuperar-perfil-suspenso-google" className="rounded-2xl border border-line bg-panel p-5 hover:border-red-400 transition-all">
                <p className="font-bold text-text">Recuperar Perfil Suspenso →</p>
                <p className="text-xs text-muted mt-1">Dossiê documental e apelação técnica.</p>
              </Link>
              <Link to="/perfil-duplicado-google-maps" className="rounded-2xl border border-line bg-panel p-5 hover:border-accent transition-all">
                <p className="font-bold text-text">Perfil Duplicado no Google Maps →</p>
                <p className="text-xs text-muted mt-1">Unificação segura preservando avaliações.</p>
              </Link>
              <Link to="/recuperar-acesso-perfil-google-meu-negocio" className="rounded-2xl border border-line bg-panel p-5 hover:border-accent transition-all">
                <p className="font-bold text-text">Recuperar Acesso de Proprietário →</p>
                <p className="text-xs text-muted mt-1">Retomada de conta sem o e-mail antigo.</p>
              </Link>
              <Link to="/avaliacao-falsa-ou-sumiu-google" className="rounded-2xl border border-line bg-panel p-5 hover:border-gold transition-all">
                <p className="font-bold text-text">Avaliação Falsa ou Que Sumiu →</p>
                <p className="text-xs text-muted mt-1">Contestação de spam e proteção antispam.</p>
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

        {/* ASSINATURA DE AUTORIDADE + CTA FINAL */}
        <section className="py-20 bg-panel/40">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <div className="rounded-3xl border border-accent/30 bg-panel p-8 sm:p-12">
              <span className="text-xs font-bold uppercase tracking-widest text-gold">Suporte Técnico Direto</span>
              <h2 className="text-2xl sm:text-4xl font-black text-text mt-3">
                Precisa resolver esse problema no seu Google Meu Negócio agora?
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed max-w-2xl mx-auto">
                Fale diretamente com <strong className="text-text">Leonardo Brasil</strong> (Especialista em Google Meu Negócio, Criação de Sites e Google Ads, CNPJ 65.993.728/0001-07, atendimento em todo o Brasil) pelo WhatsApp oficial <strong className="text-text">(51) 99673-7359</strong>.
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
                  Fazer Raio-X Gratuito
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
