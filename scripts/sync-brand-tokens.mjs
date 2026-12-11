import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const brand = JSON.parse(await readFile(path.join(root, "public/brand/tokens.json"), "utf8"));
const rgb = (hex) => hex.slice(1).match(/../g).map((v) => parseInt(v, 16)).join(" ");
const variables = (theme) => Object.entries(brand.themes[theme]).map(([key, color]) => `  --lb-${key}: ${rgb(brand.colors[color])};`).join("\n");
const block = `/* brand-tokens:start — gerado por npm run brand:sync; fonte: public/brand/tokens.json */
:root {
${variables("light")}
  --lb-line: 24 34 48;
  --lb-line-alpha: 0.12;
  --lb-line-strong: 24 34 48;
  --lb-line-strong-alpha: 0.22;
  --lb-gold: 180 83 9;
  --lb-gold-600: 146 64 14;
  --lb-gold-500: 251 188 4;
  --lb-gold-400: 217 119 6;
  --lb-gold-300: 146 64 14;
  color-scheme: light;
}
html.dark {
${variables("dark")}
  --lb-line: 255 255 255;
  --lb-line-alpha: 0.12;
  --lb-line-strong: 255 255 255;
  --lb-line-strong-alpha: 0.22;
  --lb-gold: 242 183 5;
  --lb-gold-600: 217 158 0;
  --lb-gold-500: 242 183 5;
  --lb-gold-400: 255 203 61;
  --lb-gold-300: 255 221 122;
  color-scheme: dark;
}
/* O manual mantém a apresentação clara sem alterar a preferência de tema do site. */
.lb-brandbook, html.dark .lb-brandbook {
${variables("light")}
  --lb-line: 24 34 48;
  --lb-line-alpha: 0.12;
  --lb-line-strong: 24 34 48;
  --lb-line-strong-alpha: 0.22;
  color-scheme: light;
}
/* brand-tokens:end */`;

const cssPath = path.join(root, "src/index.css");
const css = await readFile(cssPath, "utf8");
const next = css.includes("/* brand-tokens:start")
  ? css.replace(/\/\* brand-tokens:start[\s\S]*?\/\* brand-tokens:end \*\//, block)
  : css.replace(/:root \{[\s\S]*?(?=@layer base)/, `${block}\n\n`);
if (process.argv.includes("--check")) {
  if (next !== css) throw new Error("Tokens fora de sincronia. Execute npm run brand:sync.");
  console.log("Tokens da marca sincronizados.");
} else {
  await writeFile(cssPath, next);
  console.log("Tokens da marca atualizados em src/index.css.");
}
