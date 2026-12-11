import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import test from "node:test";
import { contrastRatio } from "../src/lib/brand-contrast.ts";

const root = new URL("../", import.meta.url);
const tokens = JSON.parse(await readFile(new URL("public/brand/tokens.json", root), "utf8"));

test("combinações de marca atendem AA para texto normal", () => {
  // Valores de referência WCAG; previnem aprovação por um cálculo incorreto.
  assert.equal(contrastRatio("#000000", "#ffffff"), 21);
  assert.equal(contrastRatio("#ffffff", "#ffffff"), 1);
  assert.ok(Math.abs(contrastRatio("#777777", "#ffffff") - 4.478) < 0.001);
  for (const pair of tokens.contrastPairs) {
    assert.ok(contrastRatio(tokens.colors[pair.foreground], tokens.colors[pair.background]) >= 4.5, pair.use);
  }
});

test("CSS de produção permanece sincronizado aos tokens", () => {
  execFileSync(process.execPath, ["scripts/sync-brand-tokens.mjs", "--check"], { cwd: root });
});

test("assinaturas vetoriais são portáteis e não incorporam imagens externas", async () => {
  for (const file of ["logo-horizontal-color.svg", "logo-horizontal-white.svg", "logo-horizontal-graphite.svg", "logo-stacked-color.svg", "symbol-blue.svg", "favicon.svg"]) {
    const svg = await readFile(new URL(`public/brand/${file}`, root), "utf8");
    assert.match(svg, /<path/);
    assert.match(svg, /viewBox=/);
    assert.doesNotMatch(svg, /<text\b|<image\b|<script\b|href=["']https?:/);
  }
  for (const file of ["template-proposta.svg", "template-social.svg", "template-relatorio.svg", "Inter-SemiBold.ttf", "Inter-OFL.txt"]) {
    await access(new URL(`public/brand/${file}`, root));
  }
});
