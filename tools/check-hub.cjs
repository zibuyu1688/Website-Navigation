// Run with jsdom available in NODE_PATH.
const { JSDOM } = require('jsdom'),
  assert = require('node:assert/strict'),
  fs = require('fs');
process.chdir(__dirname + '/..');
let w;
const $ = (id) => w.document.getElementById(id),
  read = (f) => fs.readFileSync(f, 'utf8');
function go(page) {
  w?.close();
  w = new JSDOM(read(page + '.html'), {
    url: 'https://www.aitool365.com/' + page,
    runScripts: 'outside-only',
  }).window;
  w.scrollTo = () => {};
  w.matchMedia = () => ({ matches: false, addEventListener() {} });
  w.eval(
    [...w.document.scripts]
      .filter((e) => e.src)
      .map((el) => read(el.getAttribute('src').split('?')[0]))
      .join('\n;\n'),
  );
}
function set(id, value) {
  let el = $(id);
  el.value = value;
  for (let type of ['input', 'change']) el.dispatchEvent(new w.Event(type, { bubbles: true }));
}
const result = () => $('result').textContent;
(async () => {
  for (const lang of ['', 'en-']) {
    for (const name of ['linkfox', 'sorftime', 'pagepilot', 'lingxing', 'pixian', 'canva']) {
      go(lang + name);
      assert.equal(w.document.querySelectorAll('article li').length, 3);
    }
    go(lang + 'country-codes');
    assert(w.document.querySelectorAll('.line').length > 230);
    set('query', '0086');
    assert.match(result(), /中国/);
    set('query', '+1');
    assert.match(result(), /Canada/);
    set('query', '+65');
    assert.match(result(), /新加坡/);
    go(lang + 'unit-converter');
    set('amount', '2.54');
    assert.match(result(), /= 1 in/);
    set('kind', 'weight');
    set('amount', '0.45359237');
    assert.match(result(), /= 1 lb/);
    set('kind', 'temp');
    set('amount', '-40');
    assert.match(result(), /= -40 °F/);
    go(lang + 'us-address');
    assert.match(result(), /02108/);
    $('clearAddr').click();
    assert($('copy').disabled);
    $('sample').click();
    set('zipcode', '10001-2222');
    assert.match(result(), /10001-2222/);
    go(lang + 'postal-codes');
    const submit = () => w.document.querySelector('form').onsubmit({ preventDefault() {} });
    set('zip', '10001');
    await submit();
    assert.match(result(), /New York/);
    w.fetch = async (url) => ({
      ok: true,
      json: async () => ({ places: [{ 'place name': 'Seattle', state: 'Washington' }] }),
    });
    set('zip', '98101');
    await submit();
    assert.match(result(), /Seattle/);
    w.fetch = async () => {
      throw Error();
    };
    await submit();
    assert.match(result(), /不可用|unavailable/);
    go(lang + 'world-time');
    set('time', '2026-07-01T08:00');
    assert.match(result(), /2026-06-30 17:00/);
    set('time', '2026-01-01T08:00');
    assert.match(result(), /2025-12-31 16:00/);
    set('zone', 'America/New_York');
    set('time', '2026-03-08T02:30');
    assert.match(result(), /夏令时|skipped/);
    set('time', '2026-11-01T01:30');
    assert(!$('repeat').hidden);
    let before = result();
    set('fold', '1');
    assert.notEqual(before, result());
    go(lang ? 'en' : 'index');
    set('q', 'linkfox');
    assert($('content').querySelector('a[href="/' + lang + 'linkfox"]'));
  }
  console.log(
    'PASS both languages, 22 pages, search, conversions, phone codes, ZIP lookup, address fields, DST gaps and folds',
  );
})().finally(() => w?.close());
