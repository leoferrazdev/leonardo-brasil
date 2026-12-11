# Leonardo Brasil — manual de marca

Versão 1.0.0 · 11 de dezembro de 2026 · Responsável: Leonardo Brasil.

Este documento é a fonte de verdade para posicionamento e regras da identidade. Os valores de design ficam em `public/brand/tokens.json`. A apresentação navegável está em `/brandbook`; os arquivos de uso estão em `public/brand/`. Notas dos cofres são índices, não manuais alternativos.

## Estratégia

**Posicionamento:** Sou Leonardo Brasil, especialista em presença e aquisição de clientes no Google para negócios locais.

**Assinatura editorial:** Presença que abre caminho.

**Mensagem de apoio:** Clareza para ser encontrado. Estrutura para a próxima conversa.

**Proposta:** Organizo o Perfil da Empresa, os anúncios e o caminho até o WhatsApp, com diagnóstico técnico, execução direta e acompanhamento do que acontece depois do clique.

Atuo sozinho. A relação é direta comigo, do diagnóstico à execução. Não apresentar uma agência, equipe ou estrutura de atendimento que não existe. Diferenciais comunicáveis são o diagnóstico explicado, escopo claro, execução direta e prestação de contas. Nenhum número de clientes, faturamento, avaliação ou certificação deve ser presumido.

### Público e serviços

Negócios locais, prestadores de serviços, comércios e profissionais liberais, incluindo médicos e advogados. Atender uma categoria não comprova especialização regulatória; verificar as regras profissionais ao criar campanhas específicas.

| Serviço | Forma de comunicar |
| --- | --- |
| Perfil da Empresa no Google | Criação, otimização e gestão; “antigo Google Meu Negócio” na primeira referência quando ajudar a compreensão. |
| Perfil suspenso | Análise, orientação de correções/documentação e apoio à contestação. A decisão de reativação cabe ao Google. |
| Google Ads | Planejamento, configuração, gestão e acompanhamento; separar honorários e verba de mídia. |
| Sites | Apresentação clara dos serviços, experiência mobile e caminho simples até o atendimento. |
| Conversão no WhatsApp | Organização do caminho até a conversa e acompanhamento dos contatos; vendas dependem também do atendimento e da oferta. |

O trabalho de Leonardo Brasil considera quatro frentes: **Presença, Aquisição, Conversão e Escala**. Escala significa decidir com dados e respeitar a capacidade de atendimento. Não prometer funcionamento autônomo, previsibilidade garantida ou um CRM como condição de toda entrega.

## Sistema de marca

O símbolo original combina **L + ponto + caminho aberto**. A geometria remete a orientação e presença local sem reproduzir pin, G ou marcas de produtos Google. É uma proposta de desenho próprio; não constitui pesquisa de anterioridade ou registro de marca.

| Arquivo em `public/brand/` | Uso |
| --- | --- |
| `logo-horizontal-color.svg` | Assinatura principal sobre branco/névoa. |
| `logo-horizontal-white.svg` | Reversa branca sobre grafite/azul. |
| `logo-horizontal-graphite.svg` | Reprodução monocromática escura. |
| `logo-stacked-{color,white,graphite}.svg` | Composição vertical. |
| `logo-wordmark-{color,white,graphite}.svg` | Logotipo sem símbolo, quando este já aparece na peça. |
| `symbol-{blue,white,graphite}.svg` | Símbolo isolado. |
| `avatar.svg` | Avatar azul com símbolo branco e margem interna. |
| `favicon.svg` | Versão de pequena escala. |

As assinaturas têm letras em curvas e não dependem de instalação de fonte. PNGs de uso corrente acompanham os vetores. SVG é preferido para web e impressão vetorial; a gráfica deve converter o perfil de cor conforme o processo e fazer prova. Não há equivalência CMYK/Pantone certificada neste kit.

### Proteção, redução e integridade

- Reserva mínima externa: ¼ da altura visual do símbolo, em todos os lados. Os arquivos possuem margem interna; não recortar o viewBox.
- Horizontal: largura mínima 180 px / 40 mm. Vertical: 140 px / 32 mm.
- Símbolo: 24 px / 8 mm. Abaixo de 24 px, usar o favicon próprio, a partir de 16 px.
- Em fotos, usar uma superfície sólida de apoio. No avatar circular, preservar a margem do arquivo.
- Não deformar, girar, reorganizar, alterar letras, aplicar sombra, contorno, transparência ou degradê. Não anexar símbolos Google ou selos não comprovados.

## Paleta e acessibilidade

| Cor | HEX | Função |
| --- | --- | --- |
| Azul direção | #2563EB | Ação, links, reconhecimento. |
| Azul profundo | #1D4ED8 | Hover e foco em superfícies claras. |
| Grafite | #182230 | Texto e assinatura. |
| Branco | #FFFFFF | Superfície principal. |
| Névoa | #F5F7FA | Painéis e respiro. |
| Azul suave | #DBEAFE | Ênfase e áreas de apoio. |
| Ardósia | #526075 | Texto secundário. |
| Noite | #080D18 | Fundo do tema escuro opcional. |

Distribuição orientativa: 70% superfícies claras, 20% grafite/texto, 10% azul. Não usar a combinação de quatro cores do Google como código distintivo da marca.

O JSON inclui temas claro/escuro, tipografia, espaçamento, raios, botões, foco e pares de contraste. A página calcula e exibe as razões de contraste usando luminância sRGB (WCAG 2.x). Os pares listados devem atingir 4,5:1 para texto normal. Isso não certifica a acessibilidade integral do site.

Botões: azul #2563EB, texto branco; hover #1D4ED8. No tema escuro, links #60A5FA e apoio #A8B3C7. Não usar azul #2563EB como texto pequeno no fundo escuro. Sucesso #166534, atenção #92400E e erro #B91C1C sobre branco, sempre com texto/ícone explicativo. Ouro e cores de produtos antigos são compatibilidade legada, não novas cores institucionais.

Alvos de interação a partir de 44 px, foco visível de 2 px com afastamento de 4 px, rótulos explícitos e suporte a teclado. Respeitar movimento reduzido. Informação essencial não deve depender só de cor, animação ou imagem.

## Tipografia

Inter, com fallback system-ui, -apple-system, Segoe UI, sans-serif. Priorizar 400 no corpo, 500 em rótulos, 600 em títulos e 700 em destaques pontuais. Não usar peso 900 como padrão de comunicação institucional.

| Nível | Tamanho | Peso | Entrelinha |
| --- | --- | --- | --- |
| Display | 44–88 px responsivo | 600 | 1,04 |
| Título de seção | 32–48 px | 600 | 1,12 |
| Corpo | 16 px (18 px em introduções) | 400 | 1,65 |
| Legenda | 14 px | 500 | 1,5 |

Blocos de leitura com cerca de 45–75 caracteres por linha. Alinhamento à esquerda; caixa alta apenas em rótulos curtos. Evitar títulos longos e palavras destacadas demais. A Inter é distribuída sob SIL Open Font License; a licença acompanha o arquivo TTF no kit. O site mantém o carregamento já existente pelo Google Fonts e fallback local.

## Linguagem visual

- **Composição:** grade de 12 colunas no desktop e 4 no mobile; conteúdo até 1.200 px, margens mobile de 20–24 px. Base de 4 px; escala 4, 8, 12, 16, 24, 32, 48, 64, 96 e 128.
- **Formas:** controles de raio 8 px; cartões 16 px; destaques 24 px. Sombras leves e funcionais. Sem brilho/neon, dourado ornamental ou excesso de cartões.
- **Grafismos:** caminhos, pontos, linhas de grade e barras de busca conceituais; baixa densidade; sem resultados, estrelas ou endereços fictícios que pareçam reais.
- **Ícones:** Lucide já instalado, traço de 1,75–2 px, tamanhos 20/24 px, mesma espessura na peça. Rótulos para ações; ícones decorativos ocultos de tecnologias assistivas.
- **Fotos:** Leonardo, fachadas, ambiente e detalhes reais do serviço. Luz suave, tons neutros, pele natural e espaço para texto. Não representar uma equipe inexistente com banco de imagens. Usar fotos próprias/licenciadas; registrar consentimento de clientes e pessoas identificáveis. O retrato existente do site é referência, sem nova alegação de autoria/licença.

## Voz e mensagens

**Direto, técnico e próximo.** Usar “eu”, “meu trabalho”, “eu analiso” e “você”. Explicar siglas na primeira ocorrência e dizer o que será feito, por quê e qual o próximo passo. Evitar “nossa equipe”, “somos uma agência”, alarmismo, urgência falsa, jargão de guru e superioridade sem evidências.

| Usar | Evitar |
| --- | --- |
| Eu reviso as informações do seu perfil para apresentar melhor o negócio na Pesquisa e no Maps. | Coloco sua empresa em primeiro lugar. |
| Eu analiso a suspensão e apoio a contestação. A decisão cabe ao Google. | Recuperação garantida em 24 horas. |
| Eu acompanho campanhas com objetivos, verba e métricas definidos. | Clientes todos os dias, sem desperdício. |
| Cliques, contatos e vendas são etapas diferentes. | Cada clique vira uma venda. |

**Bio:** Presença e aquisição no Google para negócios locais. Perfil da Empresa, Google Ads e sites. Atendimento direto comigo. Fale pelo WhatsApp.

**Apresentação:** Eu ajudo negócios locais a organizar sua presença no Google e o caminho até o atendimento. Analiso o cenário, defino prioridades e acompanho a execução.

**CTAs:** Conversar comigo. Solicitar uma proposta. Vamos analisar seu cenário?

## Aplicações

Todos os modelos são demonstrações sem dados de clientes. Campos entre colchetes devem ser preenchidos antes de qualquer envio. Não publicar como caso real.

### Proposta

`template-proposta.svg` / PNG: capa 800 × 566. Usar cliente, data e versão. No documento final, incluir diagnóstico, objetivo, escopo, entregáveis e exclusões, cronograma, responsabilidades, investimento, condições e próximo passo. Informar que o Perfil da Empresa é gratuito e a taxa remunera o serviço prestado. Separar verba de mídia dos honorários. Autorização e propriedade das contas devem ficar claras, com acesso do cliente preservado.

### Social

`template-social.svg` / PNG: 1080 × 1350, 4:5. Uma mensagem, manchete curta, assinatura discreta. Margens internas: 10% laterais e 8% topo/base como convenção interna, não regra oficial Meta. Stories: adaptar a 1080 × 1920 e revisar sobreposições da plataforma. Vídeos precisam ter áudio quando a narrativa depender dele, além de legendas legíveis. Arroba: **@oleonardobrasil**. Domínio atual do site: **leobrasil.com.br**.

### Relatório

`template-relatorio.svg` / PNG: 1000 × 650. Identificar cliente, período, fontes, definições e limitações. Separar dados do Perfil da Empresa, Google Ads e registros comerciais. Não somar interações como usuários únicos. Distinguir cliques, conversas, contatos qualificados e vendas confirmadas. Sem confirmação comercial, receita e vendas ficam “não informado”. Apresentar honorários e verba de mídia separados, leitura do período e ações com responsável/prazo. Gráficos não devem simular evolução sem dados.

## Marcas Google e transparência

A referência aos produtos é textual e descritiva. A marca principal é Leonardo Brasil. Não usar G multicolorido, pin oficial, wordmark Google ou Google Partners como endosso. Não afirmar “oficial”, “certificado” ou “parceiro Google” sem evidência válida e direito de uso aplicável. Um aviso no rodapé não corrige uma composição que visualmente sugira vínculo.

Declaração: **Atuação independente. Não represento o Google. As marcas citadas pertencem aos respectivos titulares.**

Sem garantia de ranking, quantidade de clientes, vendas ou reativação de perfis. Consentimento escrito para gerenciar perfis; proprietário mantém controle. Honorários claramente identificados. Novos usos de marcas de terceiros exigem nova consulta às fontes oficiais.

Referências consultadas em 11/12/2026:

- [Google Brand Resource Center — diretrizes](https://about.google/brand-resource-center/guidance/)
- [Google — parcerias e referências em texto](https://about.google/brand-resource-center/guidance/partnerships/)
- [Políticas de terceiros do Perfil da Empresa](https://support.google.com/business/answer/7353941?hl=pt-BR)
- [Corrigir perfis suspensos ou desativados](https://support.google.com/business/answer/4569145?hl=pt-BR)

## Integração e manutenção

1. Alterar regras aqui e valores em `public/brand/tokens.json`.
2. Rodar `npm run brand:sync`; o script atualiza somente o bloco gerado de `src/index.css`. Tailwind continua usando os nomes semânticos existentes, preservando os componentes e o seletor de tema. O brandbook apresenta sempre o tema claro, sem alterar a preferência armazenada do visitante.
3. Para recriar vetores/PNGs/modelos, usar `node scripts/generate-brand-assets.mjs <diretório de ferramentas com opentype.js e sharp>`. São ferramentas de autoria externas; não foram adicionadas ao package.json do site. A fonte já acompanha o kit; acesso à internet só é necessário caso ela esteja ausente.
4. Conferir `npm run brand:check`, `npm run typecheck`, `npm run build`, `npm test` e a renderização desktop/mobile. O teste de marca verifica os pares de contraste e a integridade dos SVGs e tokens.
5. Com o servidor local ativo, usar `node scripts/verify-brandbook.mjs <diretório de ferramentas com playwright>` para validar desktop/mobile e exportar PDF e capturas. Requer Microsoft Edge. Regenerar o ZIP após mudanças do manual, incluindo os arquivos de `public/brand/` e excluindo o próprio ZIP. O PDF é uma exportação de consulta de `/brandbook`; os SVGs são os originais editáveis. Não editar só o PDF.

Compatibilidade: URLs antigas `logo.svg`, `logo.png`, `logo-completo.svg`, `logo-completo.png` e favicons continuam válidas com a nova identidade. O novo símbolo aparece no cabeçalho principal. Este trabalho não redesenha todas as landing pages, ofertas antigas, CRM, apresentações históricas ou materiais já publicados. Tokens semânticos atualizam cores gerais; cores fixas legadas permanecem até revisão da respectiva aplicação.

Checklist editorial: assinatura e margens; contraste; singular; direitos de imagem; origem/definição dos dados; CTA; limitações e independência. Alterações futuras devem atualizar manual, tokens, página, ativos e exportações na mesma revisão. Este manual organiza consistência; não implica benefício de ranking por existir.

## Retratos — atualização de 11/12/2026

O retrato oficial é retrato-original-sem-aro.png: foto fornecida com remoção determinística do aro periférico, sem redesenho, redimensionamento ou retoque facial. A aplicação retrato-cintura-extensao-gerada.png contém extensão previamente gerada, inclusive rosto da versão gerada; não equivale à foto original nem deve ser apresentada como fotografia integralmente real. Fontes, hashes e operações estão em public/brand/retratos-procedencia.json. Originais preservados. Fundo branco, coerente com os tokens da marca.

