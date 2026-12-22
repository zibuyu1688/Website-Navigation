// Inputs stay in the browser. The same formulas run in the static build and the live controls.
const calculations = {
  // Per-unit amounts in USD except landed purchase costs entered in CNY.
  profit: ([price, shipping, fx, product, packaging, freight, duty, fba, fbm, storage,
            ads, returns, other, rate, minimum, target, conversion, units], mode = 'fba') => {
    const revenue = price + shipping;
    const landed = (product + packaging + freight + duty) / fx;
    const delivery = mode === 'fba' ? fba + storage : fbm;
    const fixed = landed + delivery + ads + returns + other;
    const commission = Math.max(minimum, revenue * rate / 100);
    const profit = revenue - fixed - commission;
    const beforeAds = profit + ads;
    // Solve both branches of max(minimum, rate * revenue), rounding prices UP to cents.
    function requiredPrice(margin) {
      const share = (100 - margin - rate) / 100;
      if (share <= 0) return null;
      const total = Math.max(fixed / share, (fixed + minimum) / (1 - margin / 100));
      return Math.max(0.01, Math.ceil((total - shipping) * 100 - 1e-8) / 100);
    }
    const base = profit + delivery;
    return [profit, profit / revenue * 100, profit * fx, profit * units,
      requiredPrice(0), requiredPrice(target), landed, commission, delivery, fixed + commission,
      base - fba - storage, base - fbm, beforeAds > 0 ? beforeAds : 0,
      beforeAds > 0 ? beforeAds / price * 100 : null,
      beforeAds > 0 ? price / beforeAds : null,
      Math.max(0, beforeAds) * conversion / 100];
  },
  weight: ([l, w, h, kg, divisor]) => {
    const volume = l * w * h / divisor;
    return [Math.max(volume, kg), volume, kg];
  },
};
if (typeof module !== 'undefined') module.exports = calculations;
else {
  const box = document.querySelector('.calculator');
  const inputs = [...box.querySelectorAll('input')];
  const outputs = [...box.querySelectorAll('output')];
  const category = box.querySelector('#category');
  const mode = box.querySelector('#mode');
  const en = document.documentElement.lang === 'en';
  function preset() {
    if (category.value !== 'custom') {
      inputs[13].value = category.selectedOptions[0].dataset.rate;
      inputs[14].value = '0.30';
    }
  }
  function update() {
    const values = inputs.every(i => i.validity.valid)
      ? calculations[box.dataset.calc](inputs.map(i => i.valueAsNumber), mode?.value) : null;
    const valid = values && values.every(v => v === null || Number.isFinite(v));
    box.querySelector('[role=alert]').hidden = !!valid;
    outputs.forEach((out, i) => {
      const v = valid ? values[i] : null;
      out.value = v === null ? '—' : v.toFixed(+out.dataset.precision) + out.dataset.unit;
      out.classList.toggle('loss', v !== null && v < 0);
    });
    if (category) {
      document.querySelector('#quick-profit').textContent = outputs[0].value;
      const status = box.querySelector('#ad-note');
      status.textContent = !valid ? '' : [
        values[13] === null ? (en ? 'No positive ad budget at this price.' : '广告前已无利润，请先提价或降本。') : '',
        values[5] === null ? (en ? 'Target margin plus commission must be below 100%.' : '目标利润率与佣金率之和需小于 100%。') : ''
      ].join(' ').trim();
    }
  }
  box.addEventListener('input', event => {
    if (event.target === category) preset();
    if (category && [inputs[13], inputs[14]].includes(event.target)) category.value = 'custom';
    update();
  });
  box.querySelector('button').onclick = () => {
    inputs.forEach(i => i.value = i.defaultValue);
    if (category) { category.selectedIndex = 0; mode.selectedIndex = 0; preset(); }
    update();
  };
  update();
}
if (typeof location !== 'undefined' && location.protocol === 'file:') {
  for (const a of document.querySelectorAll('a[href^="/"]')) {
    a.href = (a.getAttribute('href').slice(1) || 'index') + '.html';
  }
}
