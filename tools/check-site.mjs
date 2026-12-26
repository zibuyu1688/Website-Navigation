import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import calc from '../js/calculators.js';

import { tools } from './calculators.mjs';
const example = tools.profit.fields.map(f=>f[2]);
const set = (array,index,value) => array.map((item,i) => i === index ? value : item);
const estimate = calc.profit(example);
assert.equal(estimate[0].toFixed(2),'8.49');
assert.equal(estimate[6],8);
assert.equal(estimate[5],26.16);
assert.equal(estimate[4],20);
assert.equal(estimate[0]-calc.profit(example,'fbm')[0],1);
assert.equal(estimate[15].toFixed(3),'1.149');
assert.equal(calc.profit([1,...example.slice(1)])[7],0.30);
assert.equal(calc.profit([1,...example.slice(1)])[14],null);
assert.equal(calc.profit(set(example,15,90))[5],null);
for (const minimum of [0,0.3,8]) for (const shipping of [0,3]) {
  const args = set(set(example,1,shipping),14,minimum);
  for (const mode of ['fba','fbm']) {
    const result = calc.profit(args,mode);
    for (const [index,margin] of [[4,0],[5,20]]) {
      const price = result[index];
      assert(calc.profit(set(args,0,price),mode)[1] >= margin - 1e-8);
      assert(calc.profit(set(args,0,price-0.01),mode)[1] < margin);
    }
  }
}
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
  assert(!/calc-links|1688-cost-calculator|roas-calculator/.test(html), url);
  const sidebar = html.match(/<aside[^>]*>([\s\S]*?)<\/aside>/)?.[1];
  if (sidebar) {
    const groups = [...sidebar.matchAll(/<details name="seller-navigation"( open)?>([\s\S]*?)<\/details>/g)];
    assert(groups.length > 1 && groups.length === sidebar.match(/<details/g).length, url);
    const opened = groups.filter(group => group[1]);
    const home = ['/', '/en'].includes(new URL(url).pathname);
    assert.equal(opened.length, home ? 0 : 1, url);
    if (!home) assert(opened[0][2].includes('class="on"'), url);
  }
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
  const toolbox = renderPage('toolbox');
  assert(toolbox.includes('seller-profit-calculator') && toolbox.includes('volumetric-weight-calculator'));
  const cards = Array.from(renderPage('home').matchAll(/class="entry" href="([^"]+)"/g), m => m[1]);
  assert.equal(cards.length, new Set(cards).size);
}
console.log('Passed bilingual channel, ranking, search and homepage checks.');

// Exercise the actual inline handler without native details grouping or toggle events.
for (const file of ['store-builders.html','en-store-builders.html']) {
  const html = read(file);
  const script = html.match(/<\/aside>\s*<script>([\s\S]*?)<\/script>/)[1];
  const groups = Array.from(html.matchAll(/<details name="seller-navigation"( open)?><summary>([^<]+)/g),
    match => ({ open: !!match[1], label: match[2] }));
  let click;
  const nav = { querySelectorAll: () => groups, addEventListener: (type, cb) => { if (type === 'click') click = cb; } };
  runInContext(script, createContext({ document: { querySelector: () => nav }, window: { addEventListener() {} } }));
  const current = groups.findIndex(group => group.open);
  assert(current >= 0);
  for (const index of [current+1,current,current,1,2,6,5,6]) {
    const group = groups[index];
    const expected = group.open ? [] : [group.label];
    let prevented = false;
    click({ target: { closest: () => ({parentElement: group}) }, preventDefault() { prevented = true; } });
    assert(prevented);
    assert.deepEqual(groups.filter(g => g.open).map(g => g.label),expected);
  }
}
console.log('Passed sidebar click sequence in Chinese and English.');

for (const prefix of ['', 'en-']) {
  const path = prefix + 'random-us-address-generator';
  const page = read(path + '.html');
  const places = JSON.parse(page.match(/id="places">(.+?)<\/script>/)[1]);
  assert.equal(new Set(places.map(row => row[0])).size, 51);
  for (const [code, state, city, zip, area] of places) {
    assert.match(code, /^[A-Z]{2}$/);
    assert(state && city);
    assert.match(zip, /^\d{5}$/);
    assert.match(area, /^\d{3}$/);
  }
  for (const file of [prefix ? 'en' : 'index', prefix+'us-address', prefix+'postal-codes']) {
    assert(read(file+'.html').includes('href="/'+path+'"'), file);
  }
}
