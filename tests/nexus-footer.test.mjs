import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';

const root = new URL('../redesign/static/', import.meta.url);

async function publicPages(dir = root) {
  const entries = await readdir(dir, { withFileTypes: true });
  const pages = [];
  for (const entry of entries) {
    const next = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dir);
    if (entry.isDirectory()) pages.push(...await publicPages(next));
    else if (entry.name === 'index.html') pages.push(next);
  }
  return pages;
}

test('every public page footer links to Novik Nexus in the page language', async () => {
  const pages = await publicPages();
  assert.equal(pages.length, 30);
  for (const page of pages) {
    const html = await readFile(page, 'utf8');
    const lang = html.match(/<html lang="([^"]+)"/)?.[1];
    const href = lang === 'es' ? 'https://noviknexus.com/es/' : 'https://noviknexus.com/';
    const text = lang === 'es' ? 'Desarrollado por Novik Nexus SL' : 'Developed by Novik Nexus SL';
    assert.match(html, new RegExp(`<a class="nexus-credit" href="${href}">${text}</a>`), page.pathname);
    assert.match(html, /<footer>[\s\S]*nexus-credit[\s\S]*<\/footer>/, page.pathname);
    assert.equal(html.includes('rel="nofollow"'), false, page.pathname);
    assert.match(html, /name="robots" content="index,follow/, page.pathname);
  }
});

test('existing organization and product JSON-LD point to Novik Nexus', async () => {
  const pages = await publicPages();
  for (const page of pages) {
    const html = await readFile(page, 'utf8');
    const raw = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(raw, page.pathname);
    const data = JSON.parse(raw);
    const graph = data['@graph'];
    if (!graph) continue;
    const org = graph.find(node => node['@id'] === 'https://novik.ai/#organization');
    const product = graph.find(node => node['@id'] === 'https://novik.ai/#software');
    const nexus = graph.find(node => node['@id'] === 'https://noviknexus.com/#organization');
    if (org || product || html.includes('https://novik.ai/#organization')) {
      assert.equal(nexus?.url, 'https://noviknexus.com/', page.pathname);
      assert.equal(org?.parentOrganization?.['@id'], 'https://noviknexus.com/#organization', page.pathname);
    }
    if (product) {
      assert.equal(product.publisher?.['@id'], 'https://novik.ai/#organization', page.pathname);
    }
  }
});

test('the 404 page and app indexing files stay unchanged', async () => {
  const notFound = await readFile(new URL('404.html', root), 'utf8');
  assert.equal(notFound.includes('noviknexus.com'), false);
  assert.match(notFound, /name="robots" content="noindex"/);
  const robots = await readFile(new URL('robots.txt', root), 'utf8');
  assert.equal(robots.includes('app.novik.ai'), false);
});
