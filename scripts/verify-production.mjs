import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { load } from 'cheerio';

const root = process.cwd();

async function read(relativePath) {
  return readFile(path.join(root, relativePath), 'utf8');
}

async function assertFileExists(relativePath) {
  const info = await stat(path.join(root, relativePath));
  if (!info.isFile() || info.size === 0) {
    throw new Error(`${relativePath} is missing or empty.`);
  }
}

const requiredFiles = [
  'index.html',
  'landing-v11.source.jsx',
  'landing-v11.jsx',
  'landing-v11.loader.js',
  'landing-v11.bootstrap.js',
  'landing-v11.bundle.js',
  'mobile-responsive.css',
  'founder-education-fix.js',
  'chat-language-override.js',
  'Request.html',
  'faq.html',
  'faq-data.js',
  'terms.html',
  'privacy.html',
  'eula.html',
  'package-lock.json'
];

for (const relativePath of requiredFiles) {
  await assertFileExists(relativePath);
}

const [index, sourceLoader, productionLoader, bootstrap, bundle] = await Promise.all([
  read('index.html'),
  read('landing-v11.jsx'),
  read('landing-v11.loader.js'),
  read('landing-v11.bootstrap.js'),
  read('landing-v11.bundle.js')
]);

if (sourceLoader !== productionLoader) {
  throw new Error('landing-v11.loader.js must remain byte-identical to the verified website loader.');
}

if (!index.includes('<script src="landing-v11.loader.js?v=20261223-errors"></script>')) {
  throw new Error('index.html does not load the production website loader.');
}

if (!bootstrap.includes('data-previsio-production-bundle')) {
  throw new Error('landing-v11.bootstrap.js does not load the production bundle.');
}

const forbiddenRuntimeDependencies = [
  'react.development.js',
  'react-dom.development.js',
  '@babel/standalone',
  'babel.min.js',
  'Babel.transform',
  'text/babel'
];

for (const forbidden of forbiddenRuntimeDependencies) {
  if (index.includes(forbidden) || bootstrap.includes(forbidden) || bundle.includes(forbidden)) {
    throw new Error(`Production output contains forbidden runtime dependency: ${forbidden}`);
  }
}

if (bootstrap.includes("fetch(sourceUrl, { cache: 'no-cache' })")) {
  throw new Error('The website is still fetching JSX for runtime compilation.');
}

// Test the real source formatter using the production React renderer.
const source = await read('landing-v11.source.jsx');
const formatterStart = source.indexOf('function pxFormatAnswer(text) {');
const formatterEnd = source.indexOf('\nfunction PrevisioChatBot()', formatterStart);
assert.ok(formatterStart >= 0 && formatterEnd > formatterStart);
assert.ok(!/px-chat-msg bot rich[^\n]*dangerouslySetInnerHTML/.test(source));
assert.ok(!/className:"px-chat-msg bot rich"\s*,\s*dangerouslySetInnerHTML/.test(bundle));
const formatter = new Function('React', 'PX_DOCS_URL',
  source.slice(formatterStart, formatterEnd) + ';return pxFormatAnswer;'
)(React, 'Request.html#docs');
const render = (value) => load(renderToStaticMarkup(
  React.createElement(React.Fragment, null, formatter(value))
), null, false);
for (const attack of [
  '<img src=x onerror=alert(1)>',
  '<svg onload=alert(1)>',
  'https://example.com/"onmouseover="alert(1)',
  "https://example.com/' onclick='alert(1)",
  'javascript:alert(1)',
  '`<script>alert(1)</script>`',
  '**<img src=x onerror=alert(1)>**'
]) {
  const $ = render(attack);
  assert.equal($('img,svg,script,[onerror],[onload],[onmouseover],[onclick]').length, 0);
  $('a').each((_, el) => {
    assert.match($(el).attr('href'), /^(https?:\/\/|mailto:|Request\.html#docs$)/i);
  });
}
const $ = render('**Title**\n- first\n- second\n1. third\n2. fourth\nhttps://example.com/?a=1&b=2\nRequest.html#docs\na@example.com');
assert.equal($('strong').text(), 'Title');
assert.equal($('ul li').length, 2);
assert.equal($('ol li').length, 2);
assert.equal($('a').eq(0).attr('href'), 'https://example.com/?a=1&b=2');
assert.equal($('a').eq(1).attr('href'), 'Request.html#docs');
assert.equal($('a').eq(2).attr('href'), 'mailto:a@example.com');
// The formula filter must remove formulas and leave ordinary sentences and lists alone.
const stripStart = source.indexOf('const PX_MATH_CHARS');
const stripEnd = source.indexOf('/* Render untrusted chat text', stripStart);
assert.ok(stripStart >= 0 && stripEnd > stripStart);
const strip = new Function(source.slice(stripStart, stripEnd) + ';return pxStripFormulas;')();
for (const kept of [
  'From $100 to $120 the forecast rises.',
  '- Settings → Speed',
  '- 3 × Live Forecast',
  '- Short: ≤ 91 days',
  '- PI 80% · H20'
]) {
  assert.deepEqual(strip(kept), { text: kept, removed: false });
}
for (const formula of ['\\[ x = \\frac{a}{b} \\]', '$x^2 + y$', 'w = 1 / e', '∑ w']) {
  assert.deepEqual(strip(formula), { text: '', removed: true });
}
// The suggested questions are questions of the FAQ, word for word, in every language.
const faqWindow = {};
new Function('window', await read('faq-data.source.js'))(faqWindow);
const faqQuestions = faqWindow.FAQ_DATA.categories.flatMap((category) => category.questions.map((item) => item.q));
const suggested = new Function('return {' + source.slice(source.indexOf('  suggestions: {'), source.indexOf('  suggestionsLabel:')) + '};')().suggestions;
for (const language of ['en', 'it', 'fr', 'de']) {
  assert.equal(suggested[language].length, 4);
  for (const question of suggested[language]) {
    assert.ok(faqQuestions.some((item) => item[language] === question), `Not a question of the FAQ: ${question}`);
  }
}
// Codes of the service are never shown to a visitor.
assert.ok(!source.includes('result.error'));
console.log('Chat rendering regression checks passed.');
console.log('Production verification passed. React is bundled and no runtime JSX compiler is loaded.');
