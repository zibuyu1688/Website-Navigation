// Inputs stay in the browser. The same formulas run in the static build and the live controls.
const calculations = {
  profit: ([price, cost, shipping, rate, ads, other]) => {
    const fees = price * rate / 100;
    const total = cost + shipping + fees + ads + other;
    return [price - total, (price - total) / price * 100, fees, total];
  },
  sourcing: ([qty, price, freight, setup, loss]) => {
    const total = price * qty + freight + setup;
    const usable = qty - loss;
    return usable <= 0 ? null : [total / usable, total, usable];
  },
  roas: ([sales, spend, margin]) => [
    sales / spend, sales / spend * 100, 100 / margin, sales * margin / 100 - spend,
  ],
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
  function update() {
    const values = inputs.every(i => i.validity.valid)
      ? calculations[box.dataset.calc](inputs.map(i => i.valueAsNumber)) : null;
    const valid = values && values.every(Number.isFinite);
    box.querySelector('[role=alert]').hidden = !!valid;
    outputs.forEach((out, i) => {
      out.value = valid ? values[i].toFixed(+out.dataset.precision) + out.dataset.unit : '—';
    });
  }
  box.addEventListener('input', update);
  box.querySelector('button').onclick = () => {
    inputs.forEach(i => i.value = i.defaultValue);
    update();
  };
  update();
}
if (typeof location !== 'undefined' && location.protocol === 'file:') {
  for (const a of document.querySelectorAll('a[href^="/"]')) {
    a.href = (a.getAttribute('href').slice(1) || 'index') + '.html';
  }
}
