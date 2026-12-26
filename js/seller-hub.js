(() => {
  'use strict';
  if (location.protocol === 'file:')
    document.querySelectorAll('a[href^="/"]').forEach((a) => {
      const [slug, hash] = a.getAttribute('href').slice(1).split('#');
      a.href = (slug || 'index') + '.html' + (hash ? '#' + hash : '');
    });
  const box = document.querySelector('#desk');
  if (!box) return;
  const en = document.documentElement.lang === 'en',
    t = (a, b) => (en ? b : a),
    $ = (id) => document.getElementById(id);
  const label = (name, html) => `<label>${name}${html}</label>`;
  const input = (id, name, attrs = '') => label(name, `<input id="${id}" ${attrs}>`);
  const select = (id, name, opts, value) =>
    label(name, `<select id="${id}">${options(opts, value)}</select>`);
  function options(opts, value) {
    return Object.entries(opts)
      .map(([k, v]) => `<option value="${k}" ${value === k ? 'selected' : ''}>${v}</option>`)
      .join('');
  }
  const result = '<output id="result" aria-live="polite"></output>';
  const names = new Intl.DisplayNames([t('zh', 'en')], { type: 'region' }),
    other = new Intl.DisplayNames([t('en', 'zh')], { type: 'region' });
  const regions =
    `CN86 US1 CA1 GB44 JP81 DE49 FR33 AU61 SG65 HK852 MO853 TW886 KR82 IN91 RU7 KZ7 BR55 MX52 IT39 ES34 NL31 AE971 VN84 TH66 MY60 ID62 PH63 NZ64 TR90 SA966 ZA27 IL972
AF93 AL355 DZ213 AS1684 AD376 AO244 AI1264 AG1268 AR54 AM374 AW297 AT43 AZ994 BS1242 BH973 BD880 BB1246 BY375 BE32 BZ501 BJ229 BM1441 BT975 BO591 BA387 BW267 BN673 BG359 BF226 BI257 KH855 CM237 CV238 KY1345 CF236 TD235 CL56 CO57 KM269 CD243 CG242 CK682 CR506 CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1767 DO1809 DO1829 DO1849 EC593 EG20 SV503 GQ240 ER291 EE372 SZ268 ET251 FK500 FO298 FJ679 FI358 GF594 PF689 GA241 GM220 GE995 GH233 GI350 GR30 GL299 GD1473 GP590 GU1671 GT502 GN224 GW245 GY592 HT509 HN504 HU36 IS354 IR98 IQ964 IE353 JM1876 JM1658 JO962 KE254 KI686 KP850 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MG261 MW265 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 YT262 FM691 MD373 MC377 MN976 ME382 MS1664 MA212 MZ258 MM95 NA264 NR674 NP977 NC687 NI505 NE227 NG234 NU683 NF672 MK389 MP1670 NO47 OM968 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PL48 PT351 PR1787 PR1939 QA974 RE262 RO40 RW250 BL590 SH290 KN1869 LC1758 MF590 PM508 VC1784 WS685 SM378 ST239 SN221 RS381 SC248 SL232 SX1721 SK421 SI386 SB677 SO252 SS211 LK94 SD249 SR597 SE46 CH41 SY963 TJ992 TZ255 TL670 TG228 TK690 TO676 TT1868 TN216 TM993 TC1649 TV688 UG256 UA380 UY598 UZ998 VU678 VA39 VE58 VG1284 VI1340 WF681 YE967 ZM260 ZW263 AX358 BQ599 CC61 CX61 GG44 IM44 JE44 SJ47 XK383 IO246 EH212`
      .split(/\s+/)
      .map((x) => [x.slice(0, 2), x.slice(2)]);
  const countries = Object.fromEntries(regions.map(([k]) => [k, names.of(k) + ' · ' + k]));
  function copy(get) {
    $('copy').onclick = async () => {
      const text = get();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        $('copy').textContent = t('已复制', 'Copied');
        setTimeout(() => ($('copy').textContent = t('复制结果', 'Copy result')), 1500);
      } catch {
        prompt(t('请手动复制', 'Copy manually'), text);
      }
    };
  }
  const copyBtn = `<button id="copy" type="button">${t('复制结果', 'Copy result')}</button>`;
  function phone() {
    box.innerHTML =
      input(
        'query',
        t('国家、地区或国际区号', 'Country, territory or code'),
        'type="search" placeholder="中国 / US / +86 / 0065"',
      ) +
      '<div class="chips">' +
      ['+86', '+1', '+44', '+65', '+81', '+49'].map((c) => `<button>${c}</button>`).join('') +
      '</div>' +
      result +
      `<p>${t('共享区号可能对应多个地区。北美部分地区显示 +1 和三位地区码，结果不代表来电真实位置。', 'Shared prefixes can match multiple territories. Some entries include the area code after +1. A prefix does not verify caller location.')}</p>`;
    function render() {
      const q = $('query').value.trim().toLowerCase(),
        digits = q.replace(/[ ()+.-]/g, '').replace(/^00/, '');
      const numeric = /^\d+$/.test(digits);
      let list = regions.filter(([k, c]) =>
        numeric
          ? c.startsWith(digits) || digits.startsWith(c)
          : !q ||
            [k, names.of(k), other.of(k), k === 'GB' ? 'UK' : '', k === 'US' ? 'USA' : ''].some((x) =>
              x.toLowerCase().includes(q),
            ),
      );
      if (numeric && digits.length > 1 && list.some(([, c]) => digits.startsWith(c) && c.length >= 4))
        list = list.filter(([, c]) => c.length >= 4);
      if (numeric)
        list.sort(
          (a, b) =>
            Number(digits.startsWith(b[1])) * b[1].length - Number(digits.startsWith(a[1])) * a[1].length,
        );
      $('result').innerHTML =
        list
          .map(
            ([k, c]) =>
              `<div class="line"><strong>+${c}</strong><span>${names.of(k)} <small>${other.of(k)}</small></span><small>${k}</small></div>`,
          )
          .join('') || t('未找到，请检查国家名或区号。', 'No matches. Check the name or prefix.');
    }
    box.querySelectorAll('button').forEach(
      (b) =>
        (b.onclick = () => {
          $('query').value = b.textContent;
          render();
        }),
    );
    $('query').oninput = render;
    render();
  }
  function units() {
    const groups = {
      length: { cm: 1, mm: 0.1, m: 100, in: 2.54, ft: 30.48, yd: 91.44 },
      weight: { kg: 1, g: 0.001, lb: 0.45359237, oz: 0.028349523125, t: 1000 },
      area: { 'm²': 1, 'cm²': 0.0001, 'ft²': 0.09290304, 'in²': 0.00064516 },
      volume: {
        L: 1,
        mL: 0.001,
        'm³': 1000,
        'ft³': 28.316846592,
        'in³': 0.016387064,
        'US gal': 3.785411784,
        'US fl oz': 0.0295735295625,
      },
      temp: { '°C': 1, '°F': 1 },
    };
    box.innerHTML = `<div class="fields">${select('kind', t('类型', 'Measure'), { length: t('长度', 'Length'), weight: t('重量', 'Weight'), area: t('面积', 'Area'), volume: t('体积', 'Volume'), temp: t('温度', 'Temperature') })}${input('amount', t('数值', 'Value'), 'type="number" step="any" value="30"')}${select('from', t('从', 'From'), {})}${select('to', t('换算为', 'To'), {})}</div><div class="chips"><button id="swap">⇄ ${t('交换单位', 'Swap units')}</button>${copyBtn}</div>${result}<p id="factor"></p>`;
    function update() {
      const k = $('kind').value,
        g = groups[k],
        a = $('from').value,
        b = $('to').value,
        x = $('amount').valueAsNumber;
      const calc = (x) =>
        k !== 'temp' ? (x * g[a]) / g[b] : a === b ? x : a === '°C' ? x * 1.8 + 32 : (x - 32) / 1.8;
      const valid = Number.isFinite(calc(x)) && (k === 'temp' || x >= 0);
      $('result').textContent = valid
        ? x + ' ' + a + ' = ' + Number(calc(x).toPrecision(10)) + ' ' + b
        : t('请输入有效数值，只有温度可为负数。', 'Enter a valid value. Only temperature can be negative.');
      $('copy').disabled = !valid;
      $('factor').textContent =
        k === 'temp' ? '°F = °C × 1.8 + 32' : '1 ' + a + ' = ' + Number(calc(1).toPrecision(10)) + ' ' + b;
    }
    function reset() {
      const k = $('kind').value,
        u = Object.keys(groups[k]);
      for (const id of ['from', 'to']) $(id).innerHTML = options(Object.fromEntries(u.map((v) => [v, v])));
      $('to').value = { length: 'in', weight: 'lb', area: 'ft²', volume: 'm³', temp: '°F' }[k];
      update();
    }
    $('kind').onchange = reset;
    box.oninput = (e) => {
      if (e.target.id !== 'kind') update();
    };
    $('swap').onclick = () => {
      const a = $('from').value;
      $('from').value = $('to').value;
      $('to').value = a;
      update();
    };
    copy(() => $('result').textContent);
    reset();
  }
  function postal() {
    const supported = new Set(
      'AD AR AS AT AU BD BE BG BR CA CH CZ DE DK DO ES FI FO FR GB GF GG GL GP GT GU HR HU IM IN IS IT JE JP LI LK LT LU MC MD MH MK MP MQ MX MY NL NO NZ PH PK PL PM PR PT RE RU SE SI SJ SK SM TH TR US VA VI YT ZA'.split(
        ' ',
      ),
    );
    const directory = {
      US: 'https://tools.usps.com/zip-code-lookup.htm',
      GB: 'https://www.royalmail.com/find-a-postcode',
      JP: 'https://www.post.japanpost.jp/zipcode/',
      CN: 'https://worldpostalcode.com/china/',
      CA: 'https://www.canadapost-postescanada.ca/cpc/en/tools/find-a-postal-code.page',
      AU: 'https://auspost.com.au/postcode',
    };
    const examples = {
      US: '90210',
      CA: 'M5V',
      JP: '100-0001',
      GB: 'SW1A',
      DE: '10115',
      CN: '100000',
      FR: '75001',
      AU: '2000',
    };
    const local = {
      US90210: 'Beverly Hills, CA',
      US10001: 'New York, NY',
      US94105: 'San Francisco, CA',
      US02108: 'Boston, MA',
      DE10115: 'Berlin',
      FR75001: 'Paris',
      AU2000: 'Sydney, NSW',
      'JP100-0001': '千代田区千代田 · Tokyo',
      CN100000: '北京 · Beijing',
      CN200000: '上海 · Shanghai',
      CN610000: '成都 · Chengdu',
      CN518000: '深圳 · Shenzhen',
      CN510000: '广州 · Guangzhou',
      CN310000: '杭州 · Hangzhou',
    };
    box.innerHTML = `<form><div class="fields">${select('country', t('国家或地区', 'Country or territory'), countries, 'US')}${input('zip', t('邮政编码', 'Postal code'), 'maxlength="16" required autocomplete="off"')}</div><div class="chips"><button class="action">${t('查询邮编', 'Look up')}</button><a id="local" target="_blank" rel="noopener noreferrer">${t('按地址查邮编', 'Find by address')} ↗</a></div></form>${result}<p>${t('常用示例在本地匹配，其他支持地区通过 Zippopotam.us 查询，只发送地区代码和邮编。加拿大查前三位，英国查邮区。城市级结果不能用于确认街道可投递性。', 'Examples are stored locally. Online lookups send only region and postal code to Zippopotam.us. Canada uses the first three characters and the UK uses outward codes. City matches do not verify delivery.')}</p><a href="https://www.geonames.org/postal-codes/" target="_blank" rel="noopener">GeoNames ↗</a>`;
    let version = 0;
    const localLink = () => {
      const region = $('country').value;
      $('local').href =
        directory[region] ||
        (supported.has(region)
          ? 'https://www.geonames.org/postal-codes/' + region + '/'
          : 'https://worldpostalcode.com/');
    };
    function reset() {
      version++;
      const c = $('country').value;
      localLink();
      $('zip').value = '';
      $('zip').placeholder = examples[c] || '';
      $('result').textContent = supported.has(c)
        ? t('输入邮编后查询。', 'Enter a postal code.')
        : t('在线接口未覆盖该地区，请使用地址查询入口。', 'No API coverage. Use the directory above.');
    }
    $('country').onchange = reset;
    $('zip').oninput = () => {
      version++;
      $('result').textContent = '';
    };
    box.querySelector('form').onsubmit = async (e) => {
      e.preventDefault();
      const id = ++version,
        c = $('country').value,
        r = $('result');
      let code = $('zip').value.trim().toUpperCase();
      if (!/^[A-Z0-9][A-Z0-9 -]{0,14}$/.test(code) || (c === 'US' && !/^\d{5}(-\d{4})?$/.test(code))) {
        r.textContent = t('请检查邮编格式。', 'Check postal code format.');
        return;
      }
      if (c === 'US') code = code.slice(0, 5);
      if (c === 'CA') code = code.slice(0, 3);
      if (c === 'GB') code = code.replace(/\s/g, '').replace(/^(.{2,4})\d[A-Z]{2}$/, '$1');
      if (c === 'JP') code = code.replace(/^(\d{3})(\d{4})$/, '$1-$2');
      const show = (s) => {
        if (id === version) r.textContent = code + ' · ' + s;
      };
      if (local[c + code]) return show(local[c + code]);
      if (!supported.has(c)) return show(t('请使用上方入口核对当地邮编。', 'Check the directory above.'));
      r.textContent = t('正在查询…', 'Looking up…');
      try {
        const res = await fetch('https://api.zippopotam.us/' + c + '/' + encodeURIComponent(code), {
          signal: AbortSignal.timeout(9000),
          referrerPolicy: 'no-referrer',
        });
        if (res.status === 404)
          return show(t('未找到记录，请核对格式或按地址查询。', 'No match. Try the address directory.'));
        if (!res.ok) throw Error();
        const data = await res.json();
        if (!data.places?.length) throw Error();
        show(
          [...new Set(data.places.map((p) => [p['place name'], p.state].filter(Boolean).join(', ')))].join(
            '\n',
          ),
        );
      } catch {
        show(
          t(
            '在线查询暂不可用，请使用上方地址查询入口。',
            'Lookup unavailable. Use the address directory above.',
          ),
        );
      }
    };
    reset();
    $('zip').value = '90210';
    $('result').textContent = '90210 · Beverly Hills, CA';
  }
  function address() {
    const states =
      'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY AS GU MP PR VI AA AE AP'.split(
        ' ',
      );
    const keys = ['recipient', 'street', 'apt', 'city', 'state', 'zipcode'];
    const titles = ['收件人', '街道门牌', '公寓或套房（选填）', '城市', '州或地区', '邮编'],
      english = ['Full name', 'Address line 1', 'Apt / Suite (optional)', 'City', 'State', 'ZIP code'];
    box.innerHTML = `<div class="fields">${keys
      .map((k, i) => {
        const name = t(titles[i] + ' · ', '') + english[i];
        return k === 'state'
          ? select(k, name, { '': '—', ...Object.fromEntries(states.map((s) => [s, s])) })
          : input(k, name, 'maxlength="90" autocomplete="off"');
      })
      .join(
        '',
      )}</div><div class="chips"><button id="sample">${t('填入示例', 'Load example')}</button><button id="clearAddr">${t('清空', 'Clear')}</button>${copyBtn}</div>${result}<p>${t('虚构示例，仅演示格式。Street 填门牌和街道，Apt 填房号。邮编用五位或 ZIP+4，保留开头的 0。数据只在本机处理，不核验地址真实性。', 'Fictional example. Enter the street number and name on line 1, unit on line 2. Keep leading zeros. Data stays in the browser. Formatting does not verify delivery.')}</p>`;
    function update() {
      const [name, line, apt, city, state, zip] = keys.map((k) => $(k).value.trim());
      const valid = name && line && city && state && /^\d{5}(-\d{4})?$/.test(zip);
      $('copy').disabled = !valid;
      $('result').textContent = valid
        ? [name, line, apt, city + ' ' + state + ' ' + zip, 'UNITED STATES']
            .filter(Boolean)
            .join('\n')
            .toUpperCase()
        : t(
            '请补齐必填项并检查邮编，例如 02108 或 02108-1234。',
            'Complete all required fields. ZIP example: 02108 or 02108-1234.',
          );
    }
    function fill(arr) {
      keys.forEach((k, i) => ($(k).value = arr[i] || ''));
      update();
    }
    $('sample').onclick = () => fill(['Alex Example', '123 Example St', 'Apt 4B', 'Boston', 'MA', '02108']);
    $('clearAddr').onclick = () => fill([]);
    box.oninput = update;
    copy(() => $('result').textContent);
    $('sample').click();
  }
  function clock() {
    const zones = {
      'Asia/Shanghai': '北京',
      'America/Los_Angeles': '洛杉矶',
      'America/New_York': '纽约',
      'Europe/London': '伦敦',
      'Europe/Berlin': '柏林',
      'Asia/Tokyo': '东京',
      'Asia/Singapore': '新加坡',
      'Australia/Sydney': '悉尼',
      'America/Chicago': '芝加哥',
      'America/Denver': '丹佛',
      'America/Toronto': '多伦多',
      'America/Vancouver': '温哥华',
      'Asia/Kolkata': '新德里',
      'Asia/Dubai': '迪拜',
      'Europe/Paris': '巴黎',
      'Asia/Seoul': '首尔',
      'Asia/Bangkok': '曼谷',
      'America/Mexico_City': '墨西哥城',
      'America/Sao_Paulo': '圣保罗',
      'Pacific/Auckland': '奥克兰',
      UTC: '协调世界时',
    };
    const cities = Object.fromEntries(
      Object.entries(zones).map(([k, v]) => [
        k,
        en ? (k === 'Asia/Shanghai' ? 'Beijing' : k.split('/').pop().replaceAll('_', ' ')) : v,
      ]),
    );
    const fmt = {};
    function wall(ms, z) {
      fmt[z] ??= new Intl.DateTimeFormat('sv-SE', {
        timeZone: z,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
      });
      return fmt[z].format(ms).replace(' ', 'T');
    }
    function offset(ms, z) {
      return Date.parse(wall(ms, z) + 'Z') - ms;
    }
    box.innerHTML = `<div class="fields">${select('zone', t('基准城市', 'From'), cities)}${input('time', t('当地日期和时间', 'Local date and time'), 'type="datetime-local" min="1970-01-01T00:00" max="2099-12-31T23:59"')}${select('target', t('对比城市', 'To'), cities, 'America/Los_Angeles')}<div id="repeat" hidden>${select('fold', t('重复时刻', 'Repeated hour'), { 0: t('第一次', 'First'), 1: t('第二次', 'Second') })}</div></div><div class="chips"><button id="now">${t('回到当前时间', 'Use current time')}</button><button id="reverse">⇄ ${t('交换城市', 'Swap cities')}</button></div>${result}<div id="times"></div>`;
    let live = true,
      instant;
    function update() {
      const z = $('zone').value,
        d = $('target').value,
        r = $('result'),
        now = Math.floor(Date.now() / 60000) * 60000;
      if (live) $('time').value = wall(now, z);
      const s = $('time').value,
        base = Date.parse(s + 'Z');
      $('repeat').hidden = true;
      $('reverse').disabled = true;
      $('times').replaceChildren();
      if (!s || !Number.isFinite(base) || !$('time').checkValidity()) {
        r.textContent = t(
          '请输入 1970 至 2099 年间的有效时间。',
          'Choose a valid time between 1970 and 2099.',
        );
        return;
      }
      const candidates = [...new Set([-1, 0, 1].map((i) => base - offset(base + i * 86400000, z)))]
        .filter((x) => wall(x, z) === s)
        .sort((a, b) => a - b);
      if (!candidates.length) {
        r.textContent = t(
          '夏令时切换跳过了该时刻，请选择其他时间。',
          'This time is skipped by a clock change. Choose another time.',
        );
        return;
      }
      $('repeat').hidden = candidates.length < 2;
      if (live) $('fold').value = String(candidates.indexOf(now));
      instant = live ? now : (candidates[Number($('fold').value)] ?? candidates[0]);
      $('reverse').disabled = false;
      function row(city) {
        const delta = (offset(instant, city) - offset(instant, z)) / 3600000;
        return [cities[city], wall(instant, city).replace('T', ' '), (delta > 0 ? '+' : '') + delta + ' h'];
      }
      r.textContent = row(d).join('  ·  ');
      $('times').innerHTML = Object.keys(cities)
        .filter((k) => k !== d)
        .map((k) => {
          const [city, date, diff] = row(k);
          return `<div class="line"><b>${city}</b><span>${date}</span><small>${diff}</small></div>`;
        })
        .join('');
    }
    $('now').onclick = () => {
      live = true;
      update();
    };
    $('time').oninput = () => {
      live = false;
      $('fold').value = '0';
      update();
    };
    $('fold').onchange = () => {
      live = false;
      update();
    };
    $('zone').onchange = () => {
      $('fold').value = '0';
      update();
    };
    $('target').onchange = update;
    $('reverse').onclick = () => {
      const z = $('zone').value,
        prev = instant;
      $('zone').value = $('target').value;
      $('target').value = z;
      $('time').value = wall(prev, $('zone').value);
      $('fold').value = '0';
      update();
      if (instant !== prev && !live) {
        $('fold').value = '1';
        update();
      }
    };
    update();
    setInterval(() => {
      if (live) update();
    }, 15000);
  }
  ({
    'country-codes': phone,
    'unit-converter': units,
    'postal-codes': postal,
    'us-address': address,
    'world-time': clock,
  })[box.dataset.tool]();
})();
