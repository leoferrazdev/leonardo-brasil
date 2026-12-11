# Prévia e validação da identidade

Entrega de 11/12/2026. Referência editorial: `docs/brand-guidelines.md`. Página: `/brandbook`.

- `brandbook-desktop.png`: apresentação em 1440 × 1000.
- `brandbook-mobile.png`: apresentação em 390 × 844.
- `home-light.png` / `home-dark.png`: integração do símbolo e tokens nos dois temas.
- `validation.json`: verificações no navegador, reproduzíveis com `scripts/verify-brandbook.mjs`.
- PDF: `public/brand/brandbook-leonardo-brasil.pdf`, 21 páginas com texto selecionável.
- ZIP: `public/brand/leonardo-brasil-brand-kit.zip`, 37 arquivos; integridade do arquivo verificada.

## Resultado

- TypeScript: passou.
- Build cliente/SSR: passou; 1.128 rotas pré-renderizadas. Brandbook com oito seções, canonical correto e sem faixa comercial global.
- Contraste e integridade dos ativos: 3 testes passaram.
- Suíte completa após o build: **92/93 passaram**. A única falha é anterior à tarefa: `server/crm-rodada05-integrity.test.mjs` espera 72 contatos, mas a base contém 391. A falha foi reproduzida na cópia original da main; os dados e o teste do CRM não foram modificados.
- Navegador: imagens carregadas, cópia de cores com sucesso e erro, menu mobile/Escape/âncoras, tema claro do manual sem apagar tema global, temas da home e links WhatsApp. Sem erros JavaScript e sem overflow horizontal em 320, 390, 768, 1024 e 1440 px.
- SVG, JSON, PDF e ZIP: downloads HTTP 200 com tipos MIME corretos no servidor local.
- Diff: sem erros de whitespace. Nenhuma dependência nova no site.

As alterações automáticas de `dist` e sitemaps produzidas pelo build foram retiradas do diff para não incorporar uma atualização de SEO alheia a esta tarefa. A build de publicação recria esses arquivos. As capturas e downloads foram validados localmente; este relatório não comprova implantação no domínio público.
