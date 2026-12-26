import { footer } from './footer.mjs';

import { profiles } from './tool-profiles.mjs';
export const utilities = {
  'country-codes': [
    '国际电话区号查询',
    'International calling codes',
    '输入国家、地区或号码前缀，查找国际拨号代码。',
    'Find dialing prefixes by country, territory or phone number.',
  ],
  'unit-converter': [
    '跨境电商单位换算器',
    'Shipping unit converter',
    '换算包装尺寸、重量、面积、容积和温度。',
    'Convert packaging dimensions, weight, area, volume and temperature.',
  ],
  'postal-codes': [
    '全球邮政编码查询',
    'International postal code lookup',
    '输入邮编查城市和州省，或按地区查找当地邮政入口。',
    'Look up cities and regions by postal code or find a local postal directory.',
  ],
  'us-address': [
    '美国地址填写及示例',
    'US address examples',
    '按字段整理英文收货地址，生成可复制的美国地址格式。',
    'Format a US delivery address from individual checkout fields.',
  ],
  'world-time': [
    '世界时间与时差计算器',
    'World clock and time difference',
    '选择城市和当地时间，查看各地对应日期、时差与跨日情况。',
    'Compare local dates and times across cities, including daylight saving changes.',
  ],
};
const examples = {
  'country-codes': [
    '中国 +86，新加坡 +65，英国 +44。美国和加拿大均使用 +1。',
    'China uses +86, Singapore +65 and the UK +44. The US and Canada share +1.',
  ],
  'postal-codes': [
    '美国邮编 02108 对应波士顿，输入时保留首位 0。',
    'US ZIP code 02108 is in Boston. Keep the leading zero.',
  ],
  'unit-converter': [
    '30 × 20 厘米的包装袋约为 11.81 × 7.87 英寸。请逐边换算。',
    'A 30 × 20 cm bag measures about 11.81 × 7.87 inches. Convert each side separately.',
  ],
  'us-address': [
    '波士顿地址末行示例为 BOSTON MA 02108。州名使用两位缩写。',
    'Example city line: BOSTON MA 02108. Use the two-letter state abbreviation.',
  ],
  'world-time': [
    '北京时间 2026 年 7 月 1 日 08:00 对应洛杉矶 6 月 30 日 17:00。',
    '08:00 in Beijing on July 1, 2026 is 17:00 in Los Angeles on June 30.',
  ],
};
const all = { ...profiles, ...utilities };
export function hubLinks(en, skip = '', type = 'all') {
  return Object.entries(all)
    .filter(([k]) => k !== skip && (type === 'all' || (type === 'tools' ? utilities[k] : profiles[k])))
    .map(([k, v]) => `<a data-keywords="${v[0]} ${v[1]} ${k}" href="/${en ? 'en-' : ''}${k}">${v[+en]}</a>`)
    .join('');
}
export function addHub({ en, asset, origin, urls, output, guide }) {
  const t = (z, e) => (en ? e : z),
    lang = t('zh-CN', 'en'),
    home = en ? '/en' : '/';
  for (const [key, v] of Object.entries(all)) {
    const path = (e) => '/' + (e ? 'en-' : '') + key,
      url = origin + path(en),
      title = v[+en],
      desc = v[2 + Number(en)],
      profile = profiles[key];
    const schema = {
      '@context': 'https://schema.org',
      '@type': profile ? 'Article' : 'WebApplication',
      url,
      name: title,
      description: desc,
      inLanguage: lang,
      ...(profile
        ? { headline: title, about: { '@type': 'SoftwareApplication', name: v[1].split(' ')[0], url: v[4] } }
        : { applicationCategory: 'BusinessApplication', operatingSystem: 'Web' }),
    };
    const related = (type) => `<div class="hub-links">${hubLinks(en, key, type)}</div>`;
    const content = profile
      ? `<article>
 <div class="demo"><strong>${t('操作示例', 'Worked example')}</strong><p>${v[5][+en]}</p><a class="action" target="_blank" rel="noopener noreferrer" href="${v[4]}">${t('访问官网', 'Visit website')} ↗</a></div>
 <h2>${t('操作步骤', 'How to use it')}</h2><ol>${v
   .slice(6, 9)
   .map((s) => `<li>${s[+en]}</li>`)
   .join('')}</ol>
 <h2>${v[9][+en]}</h2><p>${v[10][+en]}</p></article>`
      : `<section id="desk" data-tool="${key}"><noscript>${t('请启用 JavaScript 使用此工具。', 'Enable JavaScript to use this tool.')}</noscript></section><p>${examples[key][+en]}</p>`;
    if (urls.includes(url)) throw Error('Duplicate ' + url);
    urls.push(url);
    guide.push(`- [${title}](${url}) — ${desc}`);
    output.set(
      path(en).slice(1) + '.html',
      `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | AI365</title><meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
${['zh-CN', 'en', 'x-default'].map((l) => `<link rel="alternate" hreflang="${l}" href="${origin + path(l === 'en')}">`).join('')}
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/assets/directory/share-${t('zh', 'en')}.png">
<link rel="icon" href="assets/directory/plane.svg"><link rel="stylesheet" href="${asset('css/directory.css')}"><link rel="stylesheet" href="${asset('css/seller-hub.css')}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script defer src="${asset('js/seller-hub.js')}"></script></head>
<body class="worksheet hub"><header><a class="brand" href="${home}"><img src="assets/directory/plane.svg" alt=""><span>AI<b>365</b></span></a><a href="${home}">${t('卖家导航', 'Seller tools')}</a><a href="${path(!en)}">${t('EN', '中文')}</a></header>
<main><div class="overline">AI365　/　${profile ? t('工具指南', 'TOOL GUIDE') : t('跨境实用工具', 'SELLER TOOLS')}</div>
<h1>${title}</h1><p>${desc}</p>${key === 'us-address' || key === 'postal-codes' ? `<p><a href="/${en?'en-':''}random-us-address-generator">${t('生成美国随机测试地址 →','Random US Address Generator →')}</a></p>` : ''}${content}
<div class="hub-related"><h2>${t('跨境实用工具', 'Seller tools')}</h2>${related('tools')}<div class="hub-links"><a href="/${en ? 'en-' : ''}seller-profit-calculator">${t('亚马逊利润计算器', 'Amazon profit calculator')}</a><a href="/${en ? 'en-' : ''}volumetric-weight-calculator">${t('体积重计算器', 'Volumetric weight calculator')}</a></div>
<h2>${t('工具使用指南', 'Tool guides')}</h2>${related('profiles')}</div>${footer(t)}</main></body></html>`,
    );
  }
}
