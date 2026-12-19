import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

test('privacy: lastmod in de sitemap = PRIVACY_UPDATED (2026-12-19), niet SITE.updated', async () => {
  const { PRIVACY_UPDATED } = await import('../src/privacy-avg.mjs');
  assert.equal(PRIVACY_UPDATED, '2026-12-19');
  assert.match(readFileSync('src/pages.mjs', 'utf8'), /path: '\/privacy\/'[^\n]*lastmod: PRIVACY_UPDATED/);
  assert.match(readFileSync('src/pages.mjs', 'utf8'), /dateModified: PRIVACY_UPDATED/);
  if (existsSync('dist/sitemap.xml')) assert.match(readFileSync('dist/sitemap.xml', 'utf8'), /<loc>https:\/\/kassamatch\.nl\/privacy\/<\/loc><lastmod>2026-12-19<\/lastmod>/);
  if (existsSync('dist/privacy/index.html')) {
    const p = readFileSync('dist/privacy/index.html', 'utf8');
    assert.match(p, /"dateModified":"2026-12-19"/);
    assert.match(p, /Laatst bijgewerkt <time datetime="2026-12-19">19 december 2026<\/time>/);
  }
});
