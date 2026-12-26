import { footer } from './footer.mjs';
import calculations from '../js/calculators.js';

export const tools = {
  profit: {
    slug: 'seller-profit-calculator', related: 'finance',
    fields: [
      ['商品售价 ($)','Item price ($)',29.99,0.01], ['买家支付运费 ($)','Shipping collected ($)',0],
      ['汇率 · 1 美元兑人民币','CNY per USD',7,0.0001,1000], ['采购单价 (¥)','Purchase price (¥)',42],
      ['包装费 (¥)','Packaging (¥)',2], ['头程运费 (¥)','Inbound freight (¥)',8],
      ['关税及清关 (¥)','Duty & clearance (¥)',4], ['FBA 配送费 ($)','FBA fulfillment ($)',4.5],
      ['自发货运费及处理费 ($)','FBM shipping & handling ($)',6], ['FBA 仓储及入库费 ($)','FBA storage & placement ($)',0.5],
      ['每单广告费 ($)','Ads per order ($)',3], ['退货损失分摊 ($)','Expected return loss ($)',0.5],
      ['其他费用 ($)','Other expenses ($)',0.5], ['销售佣金率 (%)','Referral fee (%)',15,0,99.99],
      ['最低佣金 ($)','Minimum referral fee ($)',0.3], ['目标利润率 (%)','Target margin (%)',20,0,99.99],
      ['广告转化率 (%)','Ad conversion (%)',10,0,100], ['预计月销量 (件)','Monthly units',300,1,1e8,1],
    ],
    results: [
      ['单件预估利润','Profit per unit',' USD'],['利润率','Margin','%'],['折合人民币','Profit in CNY',' CNY'],
      ['预计月利润','Monthly profit',' USD'],['保本售价','Break-even price',' USD'],['目标利润率所需售价','Target selling price',' USD'],
      ['到岸成本','Landed cost',' USD'],['销售佣金','Referral fee',' USD'],['履约与仓储','Fulfillment & storage',' USD'],
      ['单件总成本','Total cost',' USD'],['FBA 单件利润','FBA profit',' USD'],['自发货单件利润','FBM profit',' USD'],
      ['每单广告费上限','Ad budget per sale',' USD'],['保本 ACoS','Break-even ACoS','%'],
      ['保本 ROAS','Break-even ROAS','×'],['保本点击单价','Break-even CPC',' USD',3],
    ],
    source: ['Amazon US · Selling fees','https://sell.amazon.com/pricing'],
    zh: ['亚马逊利润计算器','美国站 · 比较 FBA 与自发货的单件利润，按目标利润率反推售价。金额按每单一件填写，汇率、费用和销量均为可修改的示例。','利润 = 售价 + 买家支付运费 − 到岸成本 − 佣金 − 履约仓储 − 广告 − 退货损失 − 其他费用。利润率按含运费收入计算。佣金取比例金额与最低佣金中的较高值。反推售价时保持单件成本不变，向上取整到美分。','按示例，采购、包装、头程和关税共 56 元，折合 8 美元。售价 29.99 美元，FBA 配送和仓储共 5 美元，扣除佣金、广告、退货和其他费用后，单件约赚 8.49 美元。'],
    en: ['Amazon profit calculator','US store · Compare FBA and merchant fulfillment and solve for a target margin. Assume one unit per order. Exchange rates, fees and volumes are editable examples.','Profit is price plus shipping collected less landed cost, the higher of percentage or minimum commission, fulfillment, storage, advertising, returns and other costs. Margin includes shipping revenue. Required prices assume fixed unit costs and round up to cents.','The example converts CNY 56 to USD 8. With a $29.99 price and $5 FBA fulfillment and storage, profit after referral fees, ads, returns and other costs is about $8.49.'],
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

export function calculatorPage(key,en,origin,d,asset) {
  const tool=tools[key], lang=en?'en':'zh-CN', t=(a,b)=>en?b:a;
  const [heading,desc,formula,example]=tool[t('zh','en')];
  const url=english=>origin+'/'+(english?'en-':'')+tool.slug;
  const home=d.href('home'), title=heading+' | AI365';
  const defaults=calculations[key](tool.fields.map(f=>f[2]));
  const amazon = key === 'profit';
  const groups = {
    0: t('售价与汇率','Price & exchange rate'), 3: t('采购与头程','Landed cost'),
    7: t('履约方案','Fulfillment'), 10: t('运营成本','Operating expenses'),
    13: t('美国站佣金','US referral fee'), 15: t('销售目标','Sales goals'),
  };
  const categories = [
    ['家居与厨房','Home and Kitchen',15], ['办公用品','Office Products',15],
    ['玩具与游戏','Toys and Games',15], ['电脑','Computers',8],
    ['消费电子','Consumer Electronics',8], ['自定义费率','Custom',null],
  ];
  function group(i) {
    if (!amazon || !groups[i]) return '';
    let html = `<h2>${groups[i]}</h2>`;
    if (i === 7) html += `<label class="wide">${t('主方案 · 下方两种报价均可填写','Primary method · enter both quotes to compare')}
      <select id="mode"><option value="fba">FBA · ${t('亚马逊配送','Amazon fulfillment')}</option><option value="fbm">FBM · ${t('卖家自发货','Merchant fulfillment')}</option></select></label>`;
    if (i === 13) html += `<label class="wide">${t('商品类目 · 仅预设固定费率类目','Category · flat-rate examples only')}
      <select id="category">${categories.map(([zh,eng,rate])=>`<option value="${rate===null?'custom':eng}" data-rate="${rate}">${t(zh,eng)}${rate===null?'':' · '+rate+'%'}</option>`).join('')}</select></label>`;
    return html;
  }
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
${amazon?`<a class="jump-results" href="#results">${t('查看单件利润 ↓','View profit ↓')}<b id="quick-profit">${defaults[0].toFixed(2)} USD</b></a>`:''}
<div class="calculator" data-calc="${key}">
<div class="numbers">${tool.fields.map(([zh,english,value,min=0,max=1e9,step='any'],i)=>`${group(i)}<label>${t(zh,english)}<input required type="number" min="${min}" max="${max}" step="${step}" value="${value}"></label>`).join('')}
<div><button type="button">${t('恢复示例','Reset example')}</button>
<span role="alert" hidden>${t('请检查数值范围与数量。','Check amounts and quantities.')}</span></div></div>
<div class="summary" id="results"><dl aria-live="polite">${tool.results.map(([zh,english,unit='',digits=2],i)=>`${amazon && [6,10,12].includes(i)?'<dt class="result-group">'+({6:t('成本明细','Unit costs'),10:t('履约对比','Fulfillment comparison'),12:t('广告保本线','Advertising limits')})[i]+'</dt>':''}<dt>${t(zh,english)}</dt><dd><output data-unit="${unit}" data-precision="${digits}">${defaults[i].toFixed(digits)+unit}</output></dd>`).join('')}</dl>${amazon?'<p id="ad-note" role="status"></p>':''}</div>
</div>
${amazon?`<h2>${t('如何使用广告保本线','Reading ad limits')}</h2>
<p>${t('按一单一件、广告归因销售额不含运费估算。每单可承担的广告费为广告前利润，除以商品售价得到保本 ACoS，倒数为保本 ROAS。保本点击单价等于广告前利润乘以广告转化率。没有正利润空间时，比例显示为破折号。','Assumes one unit per attributed order, excluding shipping from ad revenue. Break-even ACoS is pre-ad profit divided by item price. ROAS is its reciprocal. CPC equals pre-ad profit times conversion rate. A dash means no positive threshold.')}</p>
<p>${t('两种履约方案共用到岸成本。请按实际账单填写配送与仓储报价，有差异的物流费用计入各方案。未填的税费和固定开支不计入。分段计费类目请另行核对，预设不含优惠或附加费。','Both options share landed cost. Enter actual quotes and include route differences in the respective fulfillment costs. Unentered overhead and taxes are excluded. Verify tiered categories separately. Presets exclude promotions and surcharges.')}</p>`:''}
<h2>${t('计算公式','Formula')}</h2><p>${formula}</p>
<h2>${t('计算示例','Worked example')}</h2><p>${example}</p>
${tool.source?`<p>${t('参考资料','Reference')} <a href="${tool.source[1]}">${tool.source[0]} ↗</a></p>`:''}
<p><a href="${d.href(tool.related)}">${t('相关指南','Related guide')} · ${d.esc(d.cats[tool.related][0])}</a></p>
${footer(t)}
</main></body></html>
`;
}
