/** Validação visual/autoria, com Playwright externo ao bundle do site.
 * node scripts/verify-brandbook.mjs <diretório de ferramentas> [URL base]
 */
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import assert from "node:assert/strict";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.resolve(process.argv[2] || root, "package.json"));
const { chromium } = require("playwright");
const base = process.argv[3] || "http://127.0.0.1:5173";
const output = path.join(root, "docs/brand-preview");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: ["clipboard-read", "clipboard-write"], reducedMotion: "reduce" });
await context.route(/googletagmanager\.com|google-analytics\.com/, (route) => route.abort());
const page = await context.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
try {
  await page.goto(`${base}/brandbook`, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    document.querySelectorAll("img").forEach((img) => { img.loading = "eager"; });
    await document.fonts.ready;
    await Promise.all([...document.images].map((img) => img.decode()));
  });
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator("main section").count(), 8);
  assert.equal(await page.getByRole("button", { name: "Fechar aviso", exact: true }).count(), 0);
  await page.screenshot({ path: path.join(output, "brandbook-desktop.png") });
  await page.getByRole("button", { name: "Copiar Azul direção: #2563eb", exact: true }).click();
  await page.waitForFunction(() => document.querySelector('[role="status"]')?.textContent?.includes("copiado"));
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "#2563eb");
  // A página continua clara sem apagar o tema escuro do restante do site.
  await page.evaluate(() => document.documentElement.classList.add("dark"));
  assert.equal(await page.locator(".lb-brandbook").evaluate((element) => getComputedStyle(element).backgroundColor), "rgb(255, 255, 255)");
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains("dark")), true);
  await page.evaluate(() => document.documentElement.classList.remove("dark"));
  const widths = [];
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const actual = await page.evaluate(() => document.documentElement.scrollWidth);
    assert.ok(actual <= width, `Overflow horizontal em ${width}px: ${actual}px`);
    widths.push(width);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole("button", { name: "Abrir índice" }).click();
  assert.equal(await page.getByRole("button", { name: "Fechar índice" }).getAttribute("aria-expanded"), "true");
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("button", { name: "Abrir índice" }).getAttribute("aria-expanded"), "false");
  await page.goto(`${base}/brandbook`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(output, "brandbook-mobile.png") });
  await page.getByRole("button", { name: "Abrir índice" }).click();
  await page.getByRole("navigation", { name: "Índice do brandbook" }).getByRole("link", { name: "03 Cores & contraste" }).click();
  assert.equal(await page.getByRole("button", { name: "Abrir índice" }).getAttribute("aria-expanded"), "false");
  assert.ok(page.url().endsWith("#cores"));
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("clipboard indisponível"); } } }));
  await page.getByRole("button", { name: "Copiar Grafite: #182230", exact: true }).click();
  await page.waitForFunction(() => document.querySelector('[role="status"]')?.textContent?.includes("Não foi possível copiar"));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${base}/brandbook`, { waitUntil: "networkidle" });
  await page.evaluate(async () => { document.querySelectorAll("img").forEach((img) => { img.loading = "eager"; }); await document.fonts.ready; await Promise.all([...document.images].map((img) => img.decode())); });
  await page.emulateMedia({ media: "print" });
  await page.pdf({ path: path.join(root, "public/brand/brandbook-leonardo-brasil.pdf"), format: "A4", printBackground: true, margin: { top: "14mm", bottom: "14mm", left: "14mm", right: "14mm" }, displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: '<div style="font-size:8px;color:#526075;width:100%;padding:0 14mm;display:flex;justify-content:space-between"><span>Leonardo Brasil · Brandbook 1.0.0</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>' });
  await page.emulateMedia({ media: "screen" });
  await page.goto(base, { waitUntil: "networkidle" });
  assert.equal(await page.locator('a[href^="https://wa.me/"]').count() > 0, true);
  await page.getByRole("button", { name: "Ativar tema escuro" }).first().click();
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains("dark")), true);
  await page.screenshot({ path: path.join(output, "home-dark.png") });
  await page.getByRole("button", { name: "Ativar tema claro" }).first().click();
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains("dark")), false);
  await page.screenshot({ path: path.join(output, "home-light.png") });
  assert.deepEqual(errors, []);
  const result = { checkedAt: "2026-12-11", base, widths, assertions: ["8 seções e um h1", "imagens decodificadas", "clipboard: sucesso e falha", "menu mobile: abrir, Escape, navegação", "tema claro do manual preserva o tema global", "sem overflow de 320 a 1440px", "home: WhatsApp e alternância de tema", "sem erros JavaScript"], screenshots: ["brandbook-desktop.png", "brandbook-mobile.png", "home-light.png", "home-dark.png"], pdf: "public/brand/brandbook-leonardo-brasil.pdf" };
  await writeFile(path.join(output, "validation.json"), `${JSON.stringify(result, null, 2)}\n`);
  console.log(JSON.stringify(result));
} finally { await browser.close(); }
