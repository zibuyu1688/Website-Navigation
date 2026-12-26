// City, ZIP and telephone area code are selected together. Keep ZIPs as strings.
export const places = `AL|Alabama|Birmingham|35203|205
AK|Alaska|Anchorage|99501|907
AZ|Arizona|Phoenix|85004|602
AR|Arkansas|Little Rock|72201|501
CA|California|Los Angeles|90012|213
CA|California|San Francisco|94105|415
CA|California|San Diego|92101|619
CO|Colorado|Denver|80202|303
CT|Connecticut|Hartford|06103|860
DE|Delaware|Wilmington|19801|302
DC|District of Columbia|Washington|20001|202
FL|Florida|Miami|33131|305
FL|Florida|Orlando|32801|407
GA|Georgia|Atlanta|30303|404
HI|Hawaii|Honolulu|96813|808
ID|Idaho|Boise|83702|208
IL|Illinois|Chicago|60601|312
IN|Indiana|Indianapolis|46204|317
IA|Iowa|Des Moines|50309|515
KS|Kansas|Wichita|67202|316
KY|Kentucky|Louisville|40202|502
LA|Louisiana|New Orleans|70112|504
ME|Maine|Portland|04101|207
MD|Maryland|Baltimore|21202|410
MA|Massachusetts|Boston|02108|617
MI|Michigan|Detroit|48226|313
MN|Minnesota|Minneapolis|55401|612
MS|Mississippi|Jackson|39201|601
MO|Missouri|Kansas City|64106|816
MT|Montana|Billings|59101|406
NE|Nebraska|Omaha|68102|402
NV|Nevada|Las Vegas|89101|702
NH|New Hampshire|Manchester|03101|603
NJ|New Jersey|Newark|07102|973
NM|New Mexico|Albuquerque|87102|505
NY|New York|New York|10001|212
NY|New York|Buffalo|14202|716
NC|North Carolina|Charlotte|28202|704
ND|North Dakota|Fargo|58102|701
OH|Ohio|Columbus|43215|614
OK|Oklahoma|Oklahoma City|73102|405
OR|Oregon|Portland|97204|503
PA|Pennsylvania|Philadelphia|19103|215
RI|Rhode Island|Providence|02903|401
SC|South Carolina|Charleston|29401|843
SD|South Dakota|Sioux Falls|57104|605
TN|Tennessee|Nashville|37203|615
TX|Texas|Austin|78701|512
TX|Texas|Dallas|75201|214
TX|Texas|Houston|77002|713
UT|Utah|Salt Lake City|84101|801
VT|Vermont|Burlington|05401|802
VA|Virginia|Richmond|23219|804
WA|Washington|Seattle|98101|206
WA|Washington|Spokane|99201|509
WV|West Virginia|Charleston|25301|304
WI|Wisconsin|Milwaukee|53202|414
WY|Wyoming|Cheyenne|82001|307`.split('\n').map(row=>row.split('|'));

export const slug='random-us-address-generator';
export function addressPage(en,origin,asset,d){
  const t=(zh,eng)=>en?eng:zh;
  const path=english=>'/'+(english?'en-':'')+slug;
  const url=origin+path(en);
  const name=t('美国随机地址生成器','Random US Address Generator');
  const title=name+t('｜跨境电商测试地址与邮编 · AI365',' with ZIP Codes | AI365');
  const description=t('生成美国 50 州和华盛顿特区的模拟收货地址。按州和城市筛选，复制单个字段或批量导出 CSV、JSON，用于结账和订单导入测试。','Generate US shipping address samples across all 50 states and DC. Filter by city, copy checkout fields or export test orders as CSV or JSON.');
  const states=[...new Map(places.map(([code,state])=>[code,state]))].sort((a,b)=>a[1].localeCompare(b[1]));
  const labels=t(['收件人','地址行 1','地址行 2','城市','州缩写','邮编','国家代码','电话','邮箱'],['Full name','Address line 1','Address line 2','City','State code','ZIP code','Country code','Phone','Email']);
  const schema={'@context':'https://schema.org','@type':'WebApplication',name,description,url,inLanguage:t('zh-CN','en'),applicationCategory:'BusinessApplication',operatingSystem:'Web'};
  const html=`<!doctype html>
<html lang="${schema.inLanguage}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="zh-CN" href="${origin+path(false)}">
<link rel="alternate" hreflang="en" href="${origin+path(true)}">
<link rel="alternate" hreflang="x-default" href="${origin+path(false)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${origin}/assets/directory/share-${t('zh','en')}.png">
<link rel="icon" href="assets/directory/plane.svg">
<link rel="stylesheet" href="${asset('css/address.css')}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script type="application/json" id="places">${JSON.stringify(places)}</script>
<script defer src="${asset('js/address.js')}"></script>
</head>
<body>
<header><div><a class="brand" href="${d.href('home')}"><img src="assets/directory/plane.svg" width="32" height="32" alt="">AI<b>365</b></a>
<a href="${d.href('toolbox')}">${t('电商工具箱','Seller toolkit')}</a><a class="lang" href="${path(!en)}">${t('English','中文')}</a></div></header>
<main>
<h1>${name}</h1>
<p>${t('为结账表单、运费分区和订单导入生成测试数据。覆盖美国 50 州及华盛顿特区。','Test checkout forms, shipping zones and order imports with samples from all 50 states and DC.')}</p>
<noscript>${t('启用 JavaScript 后可在浏览器中生成地址。','Enable JavaScript to generate samples locally.')}<style>.desk{display:none}</style></noscript>
<div class="desk">
<section class="controls">
<h2>${t('地址设置','Address settings')}</h2>
<label>${t('州 / 地区','State or district')}<select id="state"><option value="">${t('随机州','Random state')}</option>${states.map(([code,state])=>`<option value="${code}">${state} (${code})</option>`).join('')}</select></label>
<label>${t('城市','City')}<select id="city"></select></label>
<label>${t('地址类型','Address type')}<select id="type"><option value="APT">${t('公寓 · APT','Apartment · APT')}</option><option value="">${t('住宅 · 无第二行','House · No unit')}</option><option value="STE">${t('办公室 · STE','Office · STE')}</option></select></label>
<label>${t('生成数量','Batch size')}<select id="size">${[1,5,10,50,100].map(n=>`<option value="${n}">${n} ${t('条',n===1?'address':'addresses')}</option>`).join('')}</select></label>
<button id="generate">${d.ic('shuffle')}${t('重新生成','Generate again')}</button>
<small>${t('更改设置即时生成。所有数据仅在本机处理。','Settings refresh samples instantly. Data stays in your browser.')}</small>
</section>
<section class="result">
<div class="bar"><h2>${t('测试面单','Shipping preview')}</h2><div id="pager"><button id="prev" aria-label="${t('上一条','Previous')}">‹</button><output id="position"></output><button id="next" aria-label="${t('下一条','Next')}">›</button></div></div>
<div class="label"><div><small>SHIP TO</small><pre id="preview"></pre></div><div class="stamp"><img src="assets/directory/plane.svg" width="30" height="30" alt="">TEST ONLY</div></div>
<div class="actions"><button id="copy">${t('复制完整地址','Copy address')}</button><button id="csv">↓ CSV</button><button id="json">↓ JSON</button></div>
<div class="bar"><h2>${t('表单字段','Form fields')}</h2><small>${t('点击复制','Click to copy')}</small></div>
<div id="fields">${labels.map(l=>`<button><small>${l}</small><strong></strong><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M15 6V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h1"/></svg></button>`).join('')}</div>
</section></div>
<p class="warning">${t('仅供测试。街道、姓名和联系方式为模拟数据，未验证投递能力。请勿用于真实发货或身份验证。','Test data only. Streets, names and contact details are simulated. Delivery is unverified. Do not use for real shipments or identity verification.')}</p>
<section class="guide"><h2>${t('如何测试美国收货地址？','How to test a US shipping address')}</h2>
<p>${t('以波士顿为例，第一行填写 128 Sample Harbor Rd，第二行填写 APT 4。城市填 Boston，州缩写填 MA，邮编填 02108。导入 CSV 时把邮编列设为文本，避免丢失开头的 0。','Try 128 Sample Harbor Rd on line 1 and APT 4 on line 2. Enter Boston, MA and 02108 separately. Import ZIP codes as text to preserve the leading zero.')}</p>
<p>${t('选择住宅可测试空地址行，选择公寓或办公室可检查单元号是否保留。每个城市提供一个示例邮编，导出包含当前整批记录。请在沙盒中测试，不要触发实际配送。','Choose House to test an empty second line or Apartment and Office to check unit numbers. Each city has one sample ZIP. Downloads include the whole batch. Use a sandbox with fulfillment disabled.')}</p>
<a href="/${en?'en-':''}us-address">${t('填写自己的美国地址','Format your own address')}</a>
<a href="https://tools.usps.com/zip-code-lookup.htm">${t('USPS 邮编查询','USPS ZIP lookup')} ↗</a>
<a href="${d.href('fulfillment')}">${t('订单与物流工具','Shipping tools')}</a>
<a href="/${en?'en-':''}volumetric-weight-calculator">${t('体积重计算器','Volumetric weight calculator')}</a></section>
</main><div role="status" id="status"></div></body></html>
`;
  return {name,description,html,url};
}
