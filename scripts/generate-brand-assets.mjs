/** Ferramenta de autoria, sem dependências extras no site.
 * node scripts/generate-brand-assets.mjs <diretório de ferramentas com opentype.js e sharp>
 */
import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.resolve(process.argv[2] || root, "package.json"));
const opentype = require("opentype.js");
const sharp = require("sharp");
const dir = path.join(root, "public/brand");
await mkdir(dir, { recursive: true });
const tokens = JSON.parse(await readFile(path.join(dir, "tokens.json"), "utf8"));
const c = tokens.colors;
const fontPath = path.join(dir, "Inter-SemiBold.ttf");
try { await readFile(fontPath); } catch {
  const css = await (await fetch("https://fonts.googleapis.com/css2?family=Inter:wght@600")).text();
  const url = css.match(/url\((https:[^)]+\.ttf)\)/)?.[1];
  if (!url) throw new Error("Fonte TTF não encontrada na folha oficial do Google Fonts.");
  const response = await fetch(url);
  if (!response.ok) throw new Error("Falha ao obter Inter.");
  await writeFile(fontPath, Buffer.from(await response.arrayBuffer()));
  const license = await fetch("https://raw.githubusercontent.com/google/fonts/main/ofl/inter/OFL.txt");
  if (!license.ok) throw new Error("Falha ao obter licença SIL OFL da Inter.");
  await writeFile(path.join(dir, "Inter-OFL.txt"), (await license.text()).replace(/[ \t]+$/gm, ""));
}
const fontBuffer = await readFile(fontPath);
const font = opentype.parse(fontBuffer.buffer.slice(fontBuffer.byteOffset, fontBuffer.byteOffset + fontBuffer.byteLength));
const mark = (color = c.blue) => `<g fill="${color}"><path d="M8 8h10v22a4 4 0 0 0 4 4h18v10H20A12 12 0 0 1 8 32Z"/><circle cx="35" cy="15" r="7"/></g>`;
const glyphs = [..."Leonardo Brasil"].map((letter) => font.charToGlyph(letter));
const wordmarkWidth = (size) => glyphs.reduce((width, glyph, i) => width + ((glyph.advanceWidth || 0) + (glyphs[i + 1] ? font.getKerningValue(glyph, glyphs[i + 1]) : 0)) * size / font.unitsPerEm, 0);
const wordmark = (color, x = 64, y = 41, size = 30) => {
  let cursor = x;
  return `<g fill="${color}">${glyphs.map((glyph, i) => {
    const d = glyph.getPath(cursor, y, size).toPathData(2);
    cursor += ((glyph.advanceWidth || 0) + (glyphs[i + 1] ? font.getKerningValue(glyph, glyphs[i + 1]) : 0)) * size / font.unitsPerEm;
    return `<path d="${d}"/>`;
  }).join("")}</g>`;
};
const svg = (w, h, content, label) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><title>${label}</title>${content}</svg>\n`;
const save = async (name, content) => writeFile(path.join(dir, name), content);
for (const [variant, color, text] of [["color", c.blue, c.graphite], ["white", c.white, c.white], ["graphite", c.graphite, c.graphite]]) {
  await save(`logo-horizontal-${variant}.svg`, svg(322, 64, `<g transform="translate(4 6)">${mark(color)}</g>${wordmark(text)}`, "Leonardo Brasil"));
  const textWidth = wordmarkWidth(27);
  await save(`logo-stacked-${variant}.svg`, svg(280, 160, `<g transform="translate(110 15) scale(1.25)">${mark(color)}</g>${wordmark(text, (280 - textWidth) / 2, 123, 27)}`, "Leonardo Brasil — assinatura vertical"));
  await save(`logo-wordmark-${variant}.svg`, svg(280, 64, wordmark(text, 16, 41, 30), "Leonardo Brasil — logotipo"));
}
for (const [name, color] of [["blue", c.blue], ["graphite", c.graphite], ["white", c.white]]) {
  await save(`symbol-${name}.svg`, svg(56, 56, `<g transform="translate(2 0)">${mark(color)}</g>`, "Leonardo Brasil — símbolo"));
}
await save("avatar.svg", svg(512, 512, `<rect width="512" height="512" rx="112" fill="${c.blue}"/><g transform="translate(100 88) scale(6)">${mark(c.white)}</g>`, "Leonardo Brasil — avatar"));
await save("favicon.svg", svg(48, 48, `<rect width="48" height="48" rx="10" fill="${c.blue}"/><g transform="translate(3 2) scale(.85)">${mark(c.white)}</g>`, "Leonardo Brasil"));

// Os modelos mantêm o texto editável e incorporam a Inter para portabilidade.
const fontBase64 = (await readFile(fontPath)).toString("base64");
const style = `<defs><style>@font-face{font-family:Inter;src:url(data:font/ttf;base64,${fontBase64}) format('truetype');font-weight:600}text{font-family:Inter,Arial,sans-serif;font-weight:600}</style></defs>`;
const text = (x, y, value, size = 20, color = c.graphite) => `<text x="${x}" y="${y}" fill="${color}" font-size="${size}">${value}</text>`;
const logo = (x, y, scale = 1, inverse = false) => `<g transform="translate(${x} ${y}) scale(${scale})">${mark(inverse ? c.white : c.blue)}${wordmark(inverse ? c.white : c.graphite, 60, 35, 27)}</g>`;
const line = (x1, y1, x2, y2, color = "#d4dce8") => `<path d="M${x1} ${y1}H${x2}" stroke="${color}"/>`;

await save("template-proposta.svg", svg(800, 566, `${style}<rect width="800" height="566" fill="white"/>${logo(50, 42, .85)}${text(54, 174, "PROPOSTA COMERCIAL / MODELO", 12, c.slate)}${text(50, 250, "Da busca", 60)}${text(50, 317, "à conversa.", 60, c.blue)}${text(54, 369, "Presença e aquisição no Google para negócios locais.", 17, c.slate)}${line(54, 410, 746, 410)}${text(54, 448, "[Nome do cliente]", 18)}${text(54, 478, "[Data] · Versão [01] · Escopo a definir", 13, c.slate)}<circle cx="710" cy="210" r="36" fill="${c.blueLight}"/><path d="M670 290v60h74" fill="none" stroke="${c.blue}" stroke-width="10"/>${text(54, 530, "Atuação independente. Não represento o Google.", 11, c.slate)}`, "Modelo editável de capa de proposta Leonardo Brasil"));

await save("template-social.svg", svg(1080, 1350, `${style}<rect width="1080" height="1350" fill="${c.canvas}"/>${logo(108, 108, 1.4)}${text(108, 306, "PRESENÇA LOCAL / GUIA PRÁTICO", 21, c.blue)}${text(100, 435, "Seu próximo", 82)}${text(100, 535, "cliente começa", 82)}${text(100, 635, "com uma busca.", 82, c.blue)}<rect x="108" y="745" width="864" height="192" rx="24" fill="white"/><circle cx="166" cy="802" r="15" fill="none" stroke="${c.blue}" stroke-width="4"/><path d="m178 814 13 13" stroke="${c.blue}" stroke-width="4"/>${text(218, 811, "Seu serviço + sua região", 30, c.slate)}${line(145, 850, 934, 850)}${text(145, 897, "Informação clara. Próximo passo simples.", 26)}${text(108, 1060, "Eu ajudo a organizar esse caminho.", 30, c.slate)}${text(108, 1194, "@oleonardobrasil", 25)}${text(108, 1232, "Atuação independente · Peça demonstrativa", 17, c.slate)}`, "Modelo editável social Leonardo Brasil 1080 por 1350"));

const metric = (x, title, note) => `<rect x="${x}" y="205" width="274" height="142" rx="14" fill="${c.canvas}"/>${text(x + 22, 240, title, 16, c.slate)}${text(x + 22, 292, "—", 40)}${text(x + 22, 324, note, 11, c.slate)}`;
await save("template-relatorio.svg", svg(1000, 650, `${style}<rect width="1000" height="650" fill="white"/>${logo(54, 35, .9)}${text(54, 132, "O que os dados mostram.", 38)}${text(54, 169, "[Cliente] · [Período] · Modelo demonstrativo, sem dados reais", 15, c.slate)}${metric(54, "Cliques", "Fonte: Google Ads · definir conversões")}${metric(363, "Contatos registrados", "Fonte: atendimento · revisar duplicados")}${metric(672, "Vendas confirmadas", "Fonte: comercial · não informado")}${line(54, 388, 946, 388)}${text(54, 426, "Leitura do período", 22)}${text(54, 458, "[Contexto, comparação equivalente e limitações da medição]", 15, c.slate)}${text(54, 510, "Próximas ações", 22)}${text(54, 542, "[Prioridade] · [Responsável] · [Prazo]", 15, c.slate)}${text(54, 602, "Honorários: [informar] · Verba de mídia: [informar] · Perfil da Empresa em seção separada.", 12, c.slate)}${text(54, 627, "Atuação independente. Não represento o Google. Cliques, contatos e vendas são etapas distintas.", 11, c.slate)}`, "Modelo editável de relatório Leonardo Brasil"));

await save("brandbook-cover.svg", svg(1200, 630, `${style}<rect width="1200" height="630" fill="${c.canvas}"/>${logo(70, 55, 1.2)}${text(76, 230, "IDENTIDADE &amp; DIREÇÃO / 2026", 18, c.blue)}${text(68, 330, "Presença que", 86)}${text(68, 425, "abre caminho.", 86, c.blue)}${text(76, 543, "Leonardo Brasil · Presença e aquisição no Google", 23, c.slate)}<circle cx="1070" cy="235" r="55" fill="${c.blueLight}"/><path d="M1020 340v90h100" fill="none" stroke="${c.blue}" stroke-width="14"/>`, "Brandbook Leonardo Brasil"));

for (const name of ["logo-horizontal-color", "logo-horizontal-white", "logo-horizontal-graphite", "logo-stacked-color", "logo-stacked-white", "logo-wordmark-color", "symbol-blue", "symbol-white", "symbol-graphite", "avatar", "brandbook-cover", "template-proposta", "template-social", "template-relatorio"]) {
  const input = path.join(dir, `${name}.svg`);
  const width = name.startsWith("logo-horizontal") ? 1932 : name.startsWith("logo-stacked") ? 1120 : name.startsWith("symbol") ? 512 : undefined;
  let image = sharp(input);
  if (width) image = image.resize({ width });
  await image.png().toFile(path.join(dir, `${name}.png`));
}
// URLs antigas continuam válidas, agora servindo a mesma marca.
await copyFile(path.join(dir, "symbol-blue.svg"), path.join(root, "public/logo.svg"));
await copyFile(path.join(dir, "symbol-blue.png"), path.join(root, "public/logo.png"));
await copyFile(path.join(dir, "logo-horizontal-color.svg"), path.join(root, "public/logo-completo.svg"));
await copyFile(path.join(dir, "logo-horizontal-color.png"), path.join(root, "public/logo-completo.png"));
await copyFile(path.join(dir, "favicon.svg"), path.join(root, "public/favicon.svg"));
for (const [name, size] of [["favicon-96x96.png", 96], ["apple-touch-icon.png", 180], ["web-app-manifest-192x192.png", 192], ["web-app-manifest-512x512.png", 512]]) {
  await sharp(path.join(dir, "favicon.svg")).resize(size, size).png().toFile(path.join(root, "public", name));
}
const frames = await Promise.all([16, 32, 48].map((size) => sharp(path.join(dir, "favicon.svg")).resize(size, size).png().toBuffer()));
const icoHeader = Buffer.alloc(6 + frames.length * 16);
icoHeader.writeUInt16LE(1, 2); icoHeader.writeUInt16LE(frames.length, 4);
let offset = icoHeader.length;
frames.forEach((frame, i) => {
  const pos = 6 + i * 16;
  icoHeader[pos] = [16, 32, 48][i]; icoHeader[pos + 1] = icoHeader[pos];
  icoHeader.writeUInt16LE(1, pos + 4); icoHeader.writeUInt16LE(32, pos + 6);
  icoHeader.writeUInt32LE(frame.length, pos + 8); icoHeader.writeUInt32LE(offset, pos + 12);
  offset += frame.length;
});
await writeFile(path.join(root, "public/favicon.ico"), Buffer.concat([icoHeader, ...frames]));
console.log("Marca própria: vetores, PNGs, modelos e compatibilidade gerados.");
