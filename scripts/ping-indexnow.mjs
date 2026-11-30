import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const HOST = 'leobrasil.com.br';
const INDEXNOW_KEY = 'a7f4e92c1b8d40539e6c2a1f8d3b7e40';
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const SITEMAP_CORE_PATH = path.join(ROOT_DIR, 'public', 'sitemap-core.xml');
const KEY_FILE_PATH = path.join(ROOT_DIR, 'public', `${INDEXNOW_KEY}.txt`);

function parseArgs(argv) {
  const dryRun = argv.includes('--dry-run');
  const urlsArg = argv.find((arg) => arg.startsWith('--urls='));
  const customUrls = urlsArg
    ? urlsArg
        .slice('--urls='.length)
        .split(',')
        .map((u) => u.trim())
        .filter(Boolean)
    : null;
  return { dryRun, customUrls };
}

function loadUrlsFromSitemap() {
  if (!fs.existsSync(SITEMAP_CORE_PATH)) {
    throw new Error(`Sitemap nao encontrado: ${SITEMAP_CORE_PATH}. Rode 'npm run build' primeiro.`);
  }
  const xml = fs.readFileSync(SITEMAP_CORE_PATH, 'utf8');
  return [...xml.matchAll(/<loc>(https:\/\/leobrasil\.com\.br[^<]*)<\/loc>/g)].map((m) => m[1]);
}

function normalizeUrlList(urls) {
  const unique = [];
  const seen = new Set();
  for (const raw of urls) {
    const normalized = raw.startsWith('http')
      ? raw
      : `https://${HOST}${raw.startsWith('/') ? raw : `/${raw}`}`;
    let parsed;
    try {
      parsed = new URL(normalized);
    } catch {
      throw new Error(`URL invalida para IndexNow: ${raw}`);
    }
    if (parsed.hostname !== HOST) {
      throw new Error(`URL fora do host autorizado (${HOST}): ${normalized}`);
    }
    if (!seen.has(normalized)) {
      seen.add(normalized);
      unique.push(normalized);
    }
  }
  return unique;
}

function validateLocalKeyFile() {
  if (!fs.existsSync(KEY_FILE_PATH)) {
    throw new Error(`Arquivo de chave IndexNow ausente: ${KEY_FILE_PATH}`);
  }
  const content = fs.readFileSync(KEY_FILE_PATH, 'utf8').trim();
  if (content !== INDEXNOW_KEY) {
    throw new Error(`Conteudo invalido em ${KEY_FILE_PATH}. Esperado: ${INDEXNOW_KEY}`);
  }
}

async function verifyRemoteKeyFile() {
  const res = await fetch(`${KEY_LOCATION}?cb=${Date.now()}`, { method: 'GET' });
  if (!res.ok) {
    throw new Error(
      `Arquivo de chave ainda nao publicado em ${KEY_LOCATION} (HTTP ${res.status}). Publique o deploy na Hostinger antes de enviar o IndexNow.`
    );
  }
  const body = (await res.text()).trim();
  if (body !== INDEXNOW_KEY) {
    throw new Error(
      `Conteudo retornado em ${KEY_LOCATION} nao corresponde a chave IndexNow esperada.`
    );
  }
}

async function submitBatch(urlList) {
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow retornou HTTP ${res.status}: ${text || 'sem corpo'}`);
  }
  return { status: res.status, count: urlList.length };
}

async function main() {
  const { dryRun, customUrls } = parseArgs(process.argv.slice(2));
  validateLocalKeyFile();

  const rawUrls = customUrls && customUrls.length > 0 ? customUrls : loadUrlsFromSitemap();
  const urlList = normalizeUrlList(rawUrls);

  if (urlList.length === 0) {
    throw new Error('Nenhuma URL valida encontrada para envio ao IndexNow.');
  }

  if (dryRun) {
    console.log(`[IndexNow dry-run] Chave valida em ${KEY_FILE_PATH}`);
    console.log(`[IndexNow dry-run] Host: ${HOST}`);
    console.log(`[IndexNow dry-run] KeyLocation: ${KEY_LOCATION}`);
    console.log(`[IndexNow dry-run] Total de URLs prontas para envio: ${urlList.length}`);
    console.log('[IndexNow dry-run] Amostra das primeiras 10 URLs:');
    for (const u of urlList.slice(0, 10)) {
      console.log(`  - ${u}`);
    }
    return;
  }

  await verifyRemoteKeyFile();

  const batchSize = 10000;
  for (let i = 0; i < urlList.length; i += batchSize) {
    const batch = urlList.slice(i, i + batchSize);
    const result = await submitBatch(batch);
    console.log(`[IndexNow] Lote ${Math.floor(i / batchSize) + 1} aceito (HTTP ${result.status}) — ${result.count} URLs.`);
  }
}

main().catch((err) => {
  console.error(`[IndexNow] Erro: ${err.message}`);
  process.exit(1);
});
