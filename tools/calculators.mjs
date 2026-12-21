import calculations from '../js/calculators.js';

export const tools = {
  profit: {
    slug: 'seller-profit-calculator', related: 'finance',
    fields: [
      ['单件售价','Selling price',100,0.01], ['采购成本','Product cost',38],
      ['单件运费','Shipping',12], ['平台费率 (%)','Platform fee (%)',15,0,100],
      ['单件广告费','Ad cost per item',10], ['其他单件成本','Other costs per item',4],
    ],
    results: [['单件贡献利润','Contribution per item'],['贡献利润率','Contribution margin','%'],['平台费用','Platform fees'],['合计成本','Total cost']],
    zh: ['电商单件利润计算器','按单件售价、采购成本、运费、平台费率和广告费估算贡献利润。金额请统一币种，未填入的税费、退货及固定开支不计入结果。','单件贡献利润 = 售价 × (1 − 平台费率) − 采购成本 − 运费 − 广告费 − 其他成本。贡献利润率 = 单件贡献利润 ÷ 售价。','售价 100 元，平台费率 15%，采购、物流、广告和其他费用共 64 元。每件剩余 21 元用于覆盖固定开支和产生利润。'],
    en: ['E-commerce profit calculator','Estimate contribution per item after product, shipping, platform and ad costs. Use one currency. Only costs entered here are included.','Contribution = price × (1 − fee rate) − product cost − shipping − ads − other costs. Divide by price for the contribution margin.','On a sale of 100 with a 15% fee and 64 in other costs, 21 remains to cover overhead and profit.'],
  },
  sourcing: {
    slug: '1688-cost-calculator', related: 'sourcing',
    fields: [['采购件数','Units ordered',500,1,100000000,1],['采购单价','Unit price',3.2],['整批运费','Batch freight',80],['打样等整批费用','Samples and setup',60],['不可售件数','Unsellable units',10,0,100000000,1]],
    results: [['每件可售商品成本','Cost per sellable unit'],['整批总成本','Batch total'],['可售件数','Sellable units','',0]],
    zh: ['1688 采购成本计算器','比较供应商报价时，把整批运费、打样费和损耗分摊到可售商品。统一使用同一种货币，不可售件数须小于采购件数。','每件可售商品成本 =（采购件数 × 单价 + 整批运费 + 打样等费用）÷（采购件数 − 不可售件数）。','订购 500 件，每件 3.2 元，加运费 80 元、打样费 60 元，共 1740 元。若有 10 件无法销售，每件可售商品实际约为 3.55 元。'],
    en: ['1688 sourcing cost calculator','Compare supplier quotes after allocating freight, samples and losses. Use a single currency. Unsellable units must be fewer than units ordered.','Cost per sellable unit = (quantity × unit price + freight + setup) ÷ (quantity − unsellable units).','500 units at 3.20 plus 80 freight and 60 setup cost 1,740. With 10 rejected units, the cost is about 3.55 per sellable unit.'],
  },
  roas: {
    slug: 'roas-calculator', related: 'marketing',
    fields: [['广告归因销售额','Attributed revenue',5000],['广告花费','Ad spend',1000,0.01],['广告前贡献利润率 (%)','Pre-ad contribution margin (%)',30,0.01,100]],
    results: [['广告支出回报率','Return on ad spend','×'],['百分比','As a percentage','%'],['保本 ROAS','Break-even ROAS','×'],['扣广告后贡献利润','Contribution after ads']],
    source: ['Google Ads','https://support.google.com/google-ads/answer/6268637'],
    zh: ['广告 ROAS 与保本点计算器','用同一归因周期的销售额与广告花费计算 ROAS。广告前贡献利润率需先扣除采购、运费和平台费等变动成本。','ROAS = 广告归因销售额 ÷ 广告费。保本 ROAS = 1 ÷ 广告前贡献利润率。此处保本只考虑已计入的变动成本和广告费。','广告费 1000 元带来 5000 元销售额，ROAS 为 5 倍。广告前贡献利润率为 30% 时，保本线约 3.33 倍，扣除广告后还剩 500 元。'],
    en: ['ROAS and break-even calculator','Use sales and spend from the same attribution window. Deduct variable costs such as product, shipping and marketplace fees before entering the pre-ad margin.','ROAS = attributed revenue ÷ ad spend. Break-even ROAS = 1 ÷ pre-ad contribution margin. This threshold excludes fixed overhead.','Spend of 1,000 on sales of 5,000 yields 5× ROAS. A 30% pre-ad margin implies a 3.33× break-even point and 500 in contribution after ads.'],
  },
  weight: {
    slug: 'volumetric-weight-calculator', related: 'fulfillment',
    fields: [['长 (cm)','Length (cm)',40,0.01],['宽 (cm)','Width (cm)',30,0.01],['高 (cm)','Height (cm)',25,0.01],['实重 (kg)','Actual weight (kg)',4,0.001],['体积系数 (cm³/kg)','Divisor (cm³/kg)',5000,1]],
    results: [['预估计费重','Estimated chargeable weight',' kg',3],['体积重','Volumetric weight',' kg',3],['实重','Actual weight',' kg',3]],
    source: ['DHL Express','https://www.dhl.com/discover/en-gb/ship-with-dhl/products-and-services/weight-and-dimensions'],
    zh: ['跨境物流体积重计算器','输入单箱包装后的外尺寸与重量，比较实重和体积重。示例采用 5000，实际系数、最低计费重和进位方式以承运商报价为准。','体积重 (kg) = 长 × 宽 × 高 (cm) ÷ 体积系数。预估计费重取实重和体积重中的较大值，未应用承运商进位。','外箱 40 × 30 × 25 厘米，实重 4 千克。按系数 5000 算，体积重为 6 千克。若把箱高降至 20 厘米，体积重降至 4.8 千克。'],
    en: ['Volumetric weight calculator','Compare actual and dimensional weight for one packed parcel. The example uses 5,000. Check the divisor, minimum and rounding rules with your carrier.','Volumetric weight (kg) = length × width × height in cm ÷ divisor. The estimate takes the greater of actual and volumetric weight before carrier rounding.','A 40 × 30 × 25 cm parcel weighing 4 kg has a dimensional weight of 6 kg at a divisor of 5,000. Reducing height to 20 cm brings it down to 4.8 kg.'],
  },
};

export function links(en, current) {
  return `<div class="calc-links" data-page-only>${Object.entries(tools).filter(([k]) => k !== current).map(([,tool]) =>
    `<a href="/${en?'en-':''}${tool.slug}">${tool[en?'en':'zh'][0]}</a>`).join('')}</div>`;
}
export function calculatorPage(key,en,origin,d,asset) {
  const tool=tools[key], lang=en?'en':'zh-CN', t=(a,b)=>en?b:a;
  const [heading,desc,formula,example]=tool[t('zh','en')];
  const url=english=>origin+'/'+(english?'en-':'')+tool.slug;
  const home=d.href('home'), title=heading+' | AI365';
  const defaults=calculations[key](tool.fields.map(f=>f[2]));
  const schema={'@context':'https://schema.org','@type':'WebApplication',name:heading,url:url(en),description:desc,inLanguage:lang,applicationCategory:'BusinessApplication',operatingSystem:'Web'};
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url(en)}">
<link rel="alternate" hreflang="zh-CN" href="${url(false)}">
<link rel="alternate" hreflang="en" href="${url(true)}">
<link rel="alternate" hreflang="x-default" href="${url(false)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url(en)}">
<meta property="og:image" content="${origin}/assets/directory/share-${t('zh','en')}.png">
<link rel="icon" href="assets/directory/plane.svg">
<link rel="stylesheet" href="${asset('css/directory.css')}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script defer src="${asset('js/calculators.js')}"></script>
</head>
<body class="worksheet">
<header><a class="brand" href="${home}"><img alt="" src="assets/directory/plane.svg"><span>AI<b>365</b></span></a>
<a href="${home}">${t('卖家导航','Seller tools')}</a><a hreflang="${t('en','zh-CN')}" href="${url(!en).slice(origin.length)}">${t('EN','中文')}</a></header>
<main><h1>${heading}</h1><p>${desc}</p>
<noscript>${t('请启用 JavaScript 试算其他数值。','Enable JavaScript to change the example values.')}<style>.calculator{display:none}</style></noscript>
<div class="calculator" data-calc="${key}">
<div class="numbers">${tool.fields.map(([zh,english,value,min=0,max=1e9,step='any'])=>`<label>${t(zh,english)}<input required type="number" min="${min}" max="${max}" step="${step}" value="${value}"></label>`).join('')}
<div><button type="button">${t('恢复示例','Reset example')}</button>
<span role="alert" hidden>${t('请检查数值范围与数量。','Check amounts and quantities.')}</span></div></div>
<dl aria-live="polite">${tool.results.map(([zh,english,unit='',digits=2],i)=>`<dt>${t(zh,english)}</dt><dd><output data-unit="${unit}" data-precision="${digits}">${defaults[i].toFixed(digits)+unit}</output></dd>`).join('')}</dl>
</div>
<h2>${t('计算公式','Formula')}</h2><p>${formula}</p>
<h2>${t('计算示例','Worked example')}</h2><p>${example}</p>
${tool.source?`<p>${t('参考资料','Reference')} <a href="${tool.source[1]}">${tool.source[0]} ↗</a></p>`:''}
<p><a href="${d.href(tool.related)}">${t('相关指南','Related guide')} · ${d.esc(d.cats[tool.related][0])}</a></p>
${links(en,key)}</main></body></html>
`;
}
