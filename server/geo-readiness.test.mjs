import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function readRepoFile(relativePath) {
  return readFileSync(path.join(ROOT_DIR, relativePath), 'utf8');
}

test('robots.txt explicitly allows AI search and citation bots without blocking ai-input', () => {
  const robots = readRepoFile('public/robots.txt');
  for (const bot of [
    'OAI-SearchBot',
    'ChatGPT-User',
    'GPTBot',
    'PerplexityBot',
    'Claude-SearchBot',
    'Google-Extended',
  ]) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `Missing bot rule for ${bot}`);
  }
  assert.ok(robots.includes('ai-input=yes'), 'robots.txt must declare ai-input=yes');
  assert.equal(robots.includes('ai-input=no'), false, 'robots.txt must not block ai-input');
});

test('llms.txt and llms-full.txt expose direct WhatsApp contact and acute pain-point routes', () => {
  const llms = readRepoFile('public/llms.txt');
  const llmsFullPath = path.join(ROOT_DIR, 'public', 'llms-full.txt');
  assert.equal(existsSync(llmsFullPath), true, 'Missing public/llms-full.txt');
  const llmsFull = readRepoFile('public/llms-full.txt');

  for (const [label, content] of [
    ['llms.txt', llms],
    ['llms-full.txt', llmsFull],
  ]) {
    assert.ok(content.includes('(51) 99673-7359'), `${label} must include visible phone`);
    assert.ok(content.includes('https://wa.me/5551996737359'), `${label} must include wa.me link`);
    assert.ok(
      content.includes('/corrigir-localizacao-e-foto-google-maps'),
      `${label} must link to /corrigir-localizacao-e-foto-google-maps`
    );
    assert.ok(
      content.includes('/nao-consigo-verificar-google-meu-negocio'),
      `${label} must link to /nao-consigo-verificar-google-meu-negocio`
    );
  }
});

test('IndexNow verification key file exists with expected exact key', () => {
  const keyFile = path.join(ROOT_DIR, 'public', 'a7f4e92c1b8d40539e6c2a1f8d3b7e40.txt');
  assert.equal(existsSync(keyFile), true, 'Missing IndexNow key file');
  assert.equal(readFileSync(keyFile, 'utf8').trim(), 'a7f4e92c1b8d40539e6c2a1f8d3b7e40');
});

test('Footer exposes visible WhatsApp phone and acute pain-point links', () => {
  const footer = readRepoFile('src/components/Footer.tsx');
  assert.ok(footer.includes('(51) 99673-7359'), 'Footer must display visible WhatsApp number');
  assert.ok(footer.includes('/corrigir-localizacao-e-foto-google-maps'));
  assert.ok(footer.includes('/nao-consigo-verificar-google-meu-negocio'));
});

test('SeoHead links founder Person and includes new rescue services in hasOfferCatalog', () => {
  const seoHead = readRepoFile('src/components/SeoHead.tsx');
  assert.match(seoHead, /founder:\s*\{\s*"@id":\s*"https:\/\/leobrasil\.com\.br\/#person"\s*\}/);
  assert.ok(seoHead.includes('https://leobrasil.com.br/corrigir-localizacao-e-foto-google-maps'));
  assert.ok(seoHead.includes('https://leobrasil.com.br/nao-consigo-verificar-google-meu-negocio'));
  assert.ok(seoHead.includes('https://leobrasil.com.br/criacao-de-sites'));
  assert.ok(seoHead.includes('https://leobrasil.com.br/criacao-de-landing-page'));
});

test('Site creation pillar is exposed across llms, Home, Footer and uses AEO SpeakableSpecification', () => {
  const llms = readRepoFile('public/llms.txt');
  const llmsFull = readRepoFile('public/llms-full.txt');
  const app = readRepoFile('src/App.tsx');
  const footer = readRepoFile('src/components/Footer.tsx');
  const siteLanding = readRepoFile('src/pages/CriacaoSitesLanding.tsx');
  const engine = readRepoFile('scripts/daily-seo-engine.mjs');

  for (const [label, content] of [
    ['llms.txt', llms],
    ['llms-full.txt', llmsFull],
    ['App.tsx', app],
    ['Footer.tsx', footer],
  ]) {
    assert.ok(content.includes('/criacao-de-sites'), `${label} must link to /criacao-de-sites`);
    assert.ok(content.includes('/criacao-de-landing-page'), `${label} must link to /criacao-de-landing-page`);
  }

  assert.ok(siteLanding.includes('SpeakableSpecification'), 'CriacaoSitesLanding must include SpeakableSpecification');
  assert.ok(siteLanding.includes('Resposta Direta'), 'CriacaoSitesLanding must include AEO Resposta Direta block');
  assert.ok(engine.includes('ping-indexnow.mjs'), 'daily-seo-engine must integrate ping-indexnow.mjs');
});

test('P2 AEO pricing guides and GMN troubleshooting cluster are wired with HowTo and Speakable', () => {
  const llms = readRepoFile('public/llms.txt');
  const llmsFull = readRepoFile('public/llms-full.txt');
  const pricingPage = readRepoFile('src/pages/AeoPricingGuideLanding.tsx');
  const troubleshootingPage = readRepoFile('src/pages/GmnTroubleshootingLanding.tsx');

  const p2Routes = [
    '/quanto-custa-otimizacao-google-meu-negocio',
    '/quanto-custa-gestao-google-ads-local',
    '/quanto-custa-criacao-de-site-profissional',
    '/perfil-duplicado-google-maps',
    '/recuperar-acesso-perfil-google-meu-negocio',
    '/empresa-nao-aparece-no-google-maps',
    '/avaliacao-falsa-ou-sumiu-google',
  ];

  for (const route of p2Routes) {
    assert.ok(llms.includes(route), `llms.txt must link to ${route}`);
    assert.ok(llmsFull.includes(route), `llms-full.txt must link to ${route}`);
  }

  assert.ok(pricingPage.includes('SpeakableSpecification'), 'AeoPricingGuideLanding must include SpeakableSpecification');
  assert.ok(pricingPage.includes('Resposta Direta'), 'AeoPricingGuideLanding must include Resposta Direta');
  assert.ok(troubleshootingPage.includes('"@type": "HowTo"'), 'GmnTroubleshootingLanding must include HowTo JSON-LD');
  assert.ok(troubleshootingPage.includes('SpeakableSpecification'), 'GmnTroubleshootingLanding must include SpeakableSpecification');
  assert.ok(troubleshootingPage.includes('Resposta Direta'), 'GmnTroubleshootingLanding must include Resposta Direta');
});

test('P3 AI Overview CTR & conversion upgrades are present on top AI-cited templates', () => {
  const copyButton = readRepoFile('src/components/CopyPhoneButton.tsx');
  const corrigirMaps = readRepoFile('src/pages/CorrigirLocalizacaoFotoGoogleMaps.tsx');
  const criarVerificar = readRepoFile('src/pages/CriarVerificarGoogleMeuNegocio.tsx');
  const comoColocar = readRepoFile('src/pages/ComoColocarEmpresaNoGoogle.tsx');
  const blogPost = readRepoFile('src/pages/BlogPost.tsx');
  const localLanding = readRepoFile('src/pages/GoogleMeuNegocioLocalLanding.tsx');
  const home = readRepoFile('src/App.tsx');

  assert.ok(copyButton.includes('(51) 99673-7359'), 'CopyPhoneButton must show (51) 99673-7359');

  for (const [label, content] of [
    ['CorrigirLocalizacaoFotoGoogleMaps.tsx', corrigirMaps],
    ['CriarVerificarGoogleMeuNegocio.tsx', criarVerificar],
    ['ComoColocarEmpresaNoGoogle.tsx', comoColocar],
    ['BlogPost.tsx', blogPost],
    ['GoogleMeuNegocioLocalLanding.tsx', localLanding],
    ['App.tsx', home],
  ]) {
    assert.ok(content.includes('SpeakableSpecification'), `${label} must include SpeakableSpecification`);
    assert.ok(content.includes('aeo-direct-answer'), `${label} must include #aeo-direct-answer`);
  }

  assert.ok(corrigirMaps.includes('"@type": "HowTo"'), 'CorrigirLocalizacaoFotoGoogleMaps must include HowTo schema');
  assert.ok(corrigirMaps.includes('CopyPhoneButton'), 'CorrigirLocalizacaoFotoGoogleMaps must use CopyPhoneButton');
  assert.ok(criarVerificar.includes('"@type": "HowTo"'), 'CriarVerificarGoogleMeuNegocio must include HowTo schema');
  assert.ok(blogPost.includes('BreadcrumbList'), 'BlogPost must include BreadcrumbList schema');
  assert.ok(blogPost.includes('/criacao-de-landing-page'), 'BlogPost must route LP posts to /criacao-de-landing-page');
  assert.ok(blogPost.includes('/auditoria-google-ads'), 'BlogPost must route Ads posts to /auditoria-google-ads');
  assert.ok(blogPost.includes('/auditoria-perfil-google'), 'BlogPost must route GMN posts to /auditoria-perfil-google');
  assert.ok(localLanding.includes('/site-para-negocios-locais'), 'GoogleMeuNegocioLocalLanding must cross-sell /site-para-negocios-locais');
  assert.ok(localLanding.includes('/gestor-google-ads'), 'GoogleMeuNegocioLocalLanding must cross-sell /gestor-google-ads');
});

test('P4 Google Ads silo, interactive audits, niche hubs and global Organization entity include AEO Speakable and Desktop conversion', () => {
  const seoHead = readRepoFile('src/components/SeoHead.tsx');
  assert.ok(seoHead.includes('Criação de Sites'), 'SeoHead must include Criação de Sites in defaultTitle/Organization');

  const p4Files = [
    'src/pages/GoogleAdsLanding.tsx',
    'src/pages/GoogleAdsNicheHub.tsx',
    'src/pages/GoogleAdsEGmn.tsx',
    'src/pages/AuditoriaGoogleAds.tsx',
    'src/pages/AuditoriaPerfilGoogle.tsx',
    'src/pages/GoogleMeuNegocioNicheHub.tsx',
    'src/pages/SegmentosLocaisGoogleMaps.tsx',
  ];

  for (const file of p4Files) {
    const content = readRepoFile(file);
    assert.ok(content.includes('SpeakableSpecification'), `${file} must include SpeakableSpecification`);
    assert.ok(content.includes('aeo-direct-answer'), `${file} must include #aeo-direct-answer`);
    assert.ok(content.includes('CopyPhoneButton'), `${file} must use CopyPhoneButton`);
  }

  for (const adsFile of ['src/pages/GoogleAdsLanding.tsx', 'src/pages/GoogleAdsNicheHub.tsx']) {
    const content = readRepoFile(adsFile);
    assert.ok(content.includes('/quanto-custa-gestao-google-ads-local'), `${adsFile} must link to /quanto-custa-gestao-google-ads-local`);
    assert.ok(content.includes('/criacao-de-landing-page'), `${adsFile} must link to /criacao-de-landing-page`);
  }

  const gmnNicheHub = readRepoFile('src/pages/GoogleMeuNegocioNicheHub.tsx');
  assert.ok(gmnNicheHub.includes('/criacao-de-sites'), 'GoogleMeuNegocioNicheHub must link to /criacao-de-sites');
});

test('SeoHead links official Google Maps Business Profile in sameAs and hasMap', () => {
  const seoHead = readRepoFile('src/components/SeoHead.tsx');
  const mapsUrl = 'https://www.google.com/maps/place/Leonardo+Brasil/data=!4m2!3m1!1s0x0:0x89fa33f1fdc3266c';
  assert.ok(seoHead.includes('hasMap'), 'SeoHead ProfessionalService must include hasMap');
  assert.ok(seoHead.includes(mapsUrl), 'SeoHead must include canonical Google Maps profile URL');
  assert.ok(seoHead.includes('https://share.google/Qgs86jtxDPcVOUNi0'), 'SeoHead must include official share.google URL');
});

test('P5 official pricing, Google Light/Dark dual theme and core commercial positioning are exposed across Home, pricing guides, Ads, GMN, SeoHead and llms', () => {
  const themeToggle = readRepoFile('src/components/ThemeToggle.tsx');
  assert.ok(themeToggle.includes('ThemeToggle'), 'ThemeToggle component must exist');

  const home = readRepoFile('src/App.tsx');
  const pricing = readRepoFile('src/pages/AeoPricingGuideLanding.tsx');
  const ads = readRepoFile('src/pages/GoogleAdsLanding.tsx');
  const gmn = readRepoFile('src/pages/GoogleMeuNegocioLanding.tsx');
  const susp = readRepoFile('src/pages/RecuperarPerfilSuspenso.tsx');
  const seoHead = readRepoFile('src/components/SeoHead.tsx');
  const llms = readRepoFile('public/llms.txt');
  const llmsFull = readRepoFile('public/llms-full.txt');

  for (const [label, content] of [
    ['src/App.tsx', home],
    ['src/pages/AeoPricingGuideLanding.tsx', pricing],
    ['src/components/SeoHead.tsx', seoHead],
    ['public/llms.txt', llms],
    ['public/llms-full.txt', llmsFull],
  ]) {
    for (const token of ['497', '120', '500', '997', '1.500', 'NFC']) {
      assert.ok(content.includes(token), `${label} must include official pricing token ${token}`);
    }
  }

  for (const [label, content] of [
    ['src/pages/RecuperarPerfilSuspenso.tsx', susp],
    ['src/pages/GoogleMeuNegocioLanding.tsx', gmn],
    ['src/pages/GoogleAdsLanding.tsx', ads],
  ]) {
    assert.ok(content.includes('SpeakableSpecification'), `${label} must include SpeakableSpecification`);
    assert.ok(content.includes('aeo-direct-answer'), `${label} must include #aeo-direct-answer`);
  }

  assert.ok(home.includes('Quero anunciar minha oficina'), 'Home Hero must feature oficina primary CTA');
  assert.ok(home.includes('Meu perfil foi suspenso'), 'Home Hero must feature suspended profile CTA');
  assert.ok(susp.includes('Solicitar análise da suspensão'), 'RecuperarPerfilSuspenso must include required CTA text');
});
