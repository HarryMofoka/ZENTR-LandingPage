import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { isValidEmail } from '../src/services/forms.js';

const root = process.cwd();

test('no placeholder href="#" links remain in navigation, cards, footer, or connect page', () => {
  const files = [
    'src/components/Navbar.jsx',
    'src/components/AreasOfExploration/ExplorationCard.jsx',
    'src/components/Footer/FooterLinks.jsx',
    'src/pages/ConnectPage.jsx',
  ];
  for (const rel of files) {
    const src = fs.readFileSync(path.join(root, rel), 'utf8');
    assert.ok(!src.includes('href="#"'), `${rel} must not contain href="#"`);
  }
});

test('App.jsx defines 404 fallback route and Suspense loader, and vercel.json exists', () => {
  const app = fs.readFileSync(path.join(root, 'src/App.jsx'), 'utf8');
  assert.ok(app.includes('path="*"'), 'App.jsx must include catch-all 404 route');
  assert.ok(!app.includes('fallback={null}'), 'Suspense should render a visible fallback');
  assert.ok(fs.existsSync(path.join(root, 'vercel.json')), 'vercel.json should exist');
  assert.ok(!fs.existsSync(path.join(root, 'digital design agency.html')), 'legacy prototype HTML should be removed');
});

test('shooting star rotation wrapper, reduced-motion, and Google Fonts link are configured', () => {
  const bg = fs.readFileSync(path.join(root, 'src/components/Background.jsx'), 'utf8');
  assert.ok(bg.includes('shooting-star-wrapper'), 'Background should wrap shooting stars in rotated container');
  assert.ok(bg.includes('prefers-reduced-motion'), 'Background should honor prefers-reduced-motion');

  const css = fs.readFileSync(path.join(root, 'src/index.css'), 'utf8');
  assert.ok(!css.includes('@import url('), 'Google Fonts should be loaded via index.html, not CSS @import');
  assert.ok(css.includes('prefers-reduced-motion'), 'index.css should include prefers-reduced-motion');

  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(html.includes('fonts.googleapis.com/css2'), 'index.html should load Google Fonts via <link>');
  assert.ok(html.includes('rel="icon"'), 'index.html should define a favicon');
});

test('forms email validator works properly', () => {
  assert.equal(isValidEmail('team@zentr.co.za'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail(''), false);
});
