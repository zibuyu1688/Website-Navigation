import { addressPage, slug as addressSlug } from './address.mjs';
import { addHub } from './seller-hub.mjs';
import { calculatorPage, tools } from './calculators.mjs';
// Regenerate both language versions and the sitemap together. No browser or network needed.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createContext, runInContext } from 'node:vm';
import { pageHTML } from './page.mjs';
import { topics } from './topics.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const config = JSON.parse(read('seo.config.json'));
const origin = new URL(process.env.SITE_URL || config.siteUrl).origin;
if (!/^https?:\/\//.test(origin)) throw Error('Invalid site URL');
const assets = new Map();
function asset(file) {
  if (!assets.has(file)) {
    const version = createHash('sha256').update(read(file)).digest('hex').slice(0, 12);
    assets.set(file, file + '?v=' + version);
  }
  return assets.get(file);
}

const output = new Map();
const urls = [];
const guide = [
  '# AI365 (AITool365)', '',
  '> A bilingual directory of e-commerce and AI tools for online sellers. Each guide includes a worked example and links to the listed services.',
];
for (const en of [false, true]) {
  // Isolate the two classic scripts' top-level declarations. Legacy catalog files
  // register a DOMContentLoaded handler which is only needed in the browser.
  const context = createContext({
    URL, innerWidth: 1440, module: { exports: {} },
    document: { documentElement: { lang: en ? 'en' : 'zh-CN', dataset: {} }, addEventListener() {} },
  });
  for (const name of [en ? 'sites-data-en' : 'sites-data', 'seller-tools', 'site-icons', 'directory']) {
    const filename = 'js/' + name + '.js';
    runInContext(read(filename), context, { filename });
  }
  const directory = context.module.exports;
  if (Object.keys(directory.slugs).length !== Object.keys(topics).length) throw Error('Check topic routes');
  guide.push('', en ? '## English guides' : '## 中文指南', '');
  for (const key of ['home', ...Object.keys(topics)]) {
    const route = directory.href(key);
    if (route.includes('#') || urls.includes(origin + route)) throw Error('Invalid route ' + key);
    urls.push(origin + route);
    const [label, summary] = key === 'home'
      ? (en ? ['Seller directory', 'Search tools and browse seller workflows.'] : ['电商导航', '按卖家日常任务查找工具。'])
      : topics[key][en ? 'en' : 'zh'];
    guide.push(`- [${label}](${origin + route}) — ${summary.replace(/[\[\]]/g, '')}`);
    const file = (route.slice(1) || 'index') + '.html';
    output.set(file, pageHTML(directory, key, en, origin, asset));
  }
  for (const [key, tool] of Object.entries(tools)) {
    const slug = (en ? 'en-' : '') + tool.slug;
    const [title, description] = tool[en ? 'en' : 'zh'];
    if (output.has(slug + '.html')) throw Error('Duplicate URL ' + slug);
    urls.push(origin + '/' + slug);
    output.set(slug + '.html', calculatorPage(key, en, origin, directory, asset));
    guide.push(`- [${title}](${origin}/${slug}) — ${description}`);
  }
  const address = addressPage(en,origin,asset,directory);
  output.set((en?'en-':'') + addressSlug + '.html', address.html);
  urls.push(address.url);
  guide.push(`- [${address.name}](${address.url}) — ${address.description}`);
  addHub({en,asset,origin,urls,output,guide});
}
output.set('llms.txt', guide.join('\n') + '\n');
output.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n')}
</urlset>
`);
output.set('robots.txt', `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`);
for (const [file, content] of output) {
  if (process.argv.includes('--check')) {
    if (read(file) !== content) throw Error('Outdated file: ' + file);
  } else {
    writeFileSync(new URL(file, root), content);
  }
}
console.log(urls.length + ' pages, llms.txt, sitemap.xml and robots.txt for ' + origin);
