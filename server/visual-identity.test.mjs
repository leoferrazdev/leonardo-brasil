import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [stylesheet, tailwind, html, announcement, toggle] = await Promise.all([
  readFile(new URL('../src/index.css', import.meta.url), 'utf8'),
  readFile(new URL('../tailwind.config.js', import.meta.url), 'utf8'),
  readFile(new URL('../index.html', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/AnnouncementBar.tsx', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/ThemeToggle.tsx', import.meta.url), 'utf8'),
]);

test('global visual identity uses Google Light theme by default with Dark (#080d18) toggle and Inter', () => {
  assert.match(tailwind, /darkMode:\s*"class"/, 'Tailwind must configure darkMode: "class"');
  assert.match(tailwind, /--lb-ink/, 'Tailwind ink color must use --lb-ink token');
  assert.match(tailwind, /--lb-panel/, 'Tailwind panel color must use --lb-panel token');
  assert.match(tailwind, /gblue:\s*"#1a73e8"/, 'Tailwind must expose Google Blue');
  assert.match(tailwind, /gred:\s*"#ea4335"/, 'Tailwind must expose Google Red');
  assert.match(tailwind, /gyellow:\s*"#fbbc04"/, 'Tailwind must expose Google Yellow');
  assert.match(tailwind, /ggreen:\s*"#188038"/, 'Tailwind must expose Google Green');
  assert.match(tailwind, /fontFamily:[\s\S]*Inter/, 'Tailwind sans font should be Inter');
  assert.match(stylesheet, /:root\s*\{[\s\S]*--lb-ink:\s*255 255 255/, ':root must define light background #ffffff');
  assert.match(stylesheet, /html\.dark\s*\{[\s\S]*--lb-ink:\s*8 13 24/, 'html.dark must preserve #080d18 dark theme');
  assert.match(stylesheet, /html\.dark\s*\{[\s\S]*--lb-panel:\s*13 21 38/, 'html.dark must preserve #0d1526 dark panel');
  assert.match(stylesheet, /@apply bg-ink text-text font-sans antialiased/, 'body should apply bg-ink and text-text');
  assert.match(html, /family=Inter/, 'Inter should be loaded in index.html');
  assert.match(html, /lb_theme/, 'index.html should bootstrap saved lb_theme');
  assert.match(announcement, /bg-gold text-ink/, 'the announcement CTA uses gold background');
  assert.match(announcement, /ThemeToggle/, 'AnnouncementBar exposes the Light/Dark ThemeToggle');
  assert.match(toggle, /lb_theme/, 'ThemeToggle persists preference in lb_theme');
});

test('niche directory exposes every Brazilian UF and accessible selected filter styling', async () => {
  const [locationSource, locationData] = await Promise.all([
    readFile(new URL('../src/pages/GoogleMeuNegocioNicheHub.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/data/seoLocations.json', import.meta.url), 'utf8'),
  ]);
  const cities = JSON.parse(locationData).TARGET_CITIES;
  const states = new Set(cities.map((city) => city.estado.toUpperCase()));

  assert.equal(states.size, 27, 'location data should include all 26 states and the Federal District');
  assert.match(locationSource, /statesList\.map\(\(uf\)/, 'the page should render every state filter');
  assert.doesNotMatch(locationSource, /statesList\.slice\(/, 'the page should not truncate the state list');
  assert.match(locationSource, /selectedState === uf\s*\?\s*"bg-accent text-white"/, 'selected filters should use white text');
  assert.match(locationSource, /WhatsAppIcon className="w-5 h-5 text-white"/, 'the WhatsApp icon on the primary CTA should be white');
});
