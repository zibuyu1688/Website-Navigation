import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import calc from '../js/calculators.js';

assert.deepEqual(calc.profit([100,38,12,15,10,4]),[21,21,15,79]);
assert.equal(calc.profit([80,90,0,0,0,0])[0],-10);
assert.equal(calc.sourcing([500,3.2,80,60,10])[0].toFixed(2),'3.55');
assert.equal(calc.sourcing([10,3,0,0,10]),null);
assert.deepEqual(calc.roas([5000,1000,30]),[5,500,100/30,500]);
assert.equal(calc.weight([40,30,25,4,5000])[0],6);
assert.equal(calc.weight([40,30,25,8,6000])[0],8);

const root = new URL('../',import.meta.url);
const read = file => readFileSync(new URL(file,root),'utf8');
const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const titles = new Set();
const guides = read('llms.txt');
const alternates = new Map();
assert(urls.length > 0);
for (const url of urls) {
  const html = read((new URL(url).pathname.slice(1) || 'index') + '.html');
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  assert(!titles.has(title), title);
  titles.add(title);
  assert.equal(html.match(/<h1>/g).length,1);
  assert(html.includes('rel="canonical" href="'+url+'"'), url);
  assert(guides.includes(']('+url+')'),url);
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
  assert.equal((schema['@graph']?.[1] || schema).url,url);
  const pair = [...html.matchAll(/rel="alternate" hreflang="(.*?)" href="(.*?)"/g)].map(m=>m[2]);
  assert.equal(pair.length,3);
  assert.equal(pair[0],pair[2]);
  assert(pair.includes(url));
  alternates.set(url,pair);
  for (const [,target] of html.matchAll(/href="(\/[^"]*)"/g)) {
    assert(urls.includes(new URL(target,url).href.split('#')[0]),target);
  }
  for (const [,src] of html.matchAll(/(?:src|href)="((?:js|css|assets|favicon)\/[^"]*)"/g)) {
    assert(existsSync(new URL(src,root)),src);
  }
}
for (const pair of alternates.values()) for (const url of pair) assert.deepEqual(alternates.get(url),pair);
console.log('Passed calculator examples, metadata, local assets and internal links for',urls.length,'pages.');

// Exercise the same catalog and search used in both static pages and the browser.
const { createContext, runInContext } = await import('node:vm');
for (const lang of ['zh-CN', 'en']) {
  const ctx = createContext({ URL, innerWidth: 1440, module: { exports: {} },
    document: { documentElement: { lang, dataset: {} }, addEventListener() {} } });
  for (const file of [lang === 'en' ? 'sites-data-en' : 'sites-data', 'seller-tools', 'site-icons', 'directory']) {
    runInContext(readFileSync(new URL('../js/' + file + '.js', import.meta.url), 'utf8'), ctx);
  }
  const { inCat, search, renderPage } = ctx.module.exports;
  for (const key of ['hot','local_market','global_market','popular_ai','toolbox']) {
    assert.equal(new Set(inCat(key).map(a => a.u)).size, 16, key);
  }
  for (const [key,host] of Object.entries({ sourcing:'www.1688.com', ai_chat:'chatgpt.com',
    ecommerce_zone:'jimeng.jianying.com', seller_hubs:'myseller.taobao.com', ai_coding:'cursor.com' })) {
    assert.equal(new URL(inCat(key)[0].u).host,host);
  }
  assert.equal(new Set(inCat('seller_ai').map(a => a.s)).size,6);
  assert.equal(search('找塑料袋厂家')[0].u, 'https://www.1688.com/');
  assert.equal(search('做主图')[0].u, inCat('seller_ai')[0].u);
  assert.equal(search('写标题')[0].u, 'https://chatgpt.com/');
  assert.equal(search('去掉图片背景')[0].u, 'https://www.remove.bg/');
  const cards = Array.from(renderPage('home').matchAll(/class="entry" href="([^"]+)"/g), m => m[1]);
  assert.equal(cards.length, new Set(cards).size);
}
console.log('Passed bilingual channel, ranking, search and homepage checks.');
