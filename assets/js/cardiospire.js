const lag = document.querySelector('#signal-lag');
const align = document.querySelector('#signal-align');
const lagValue = document.querySelector('#lag-value');
const result = document.querySelector('#signal-result');

function signalPath(delay, amplitude) {
  return Array.from({ length: 401 }, (_, i) => {
    const time = i / 100 - delay;
    const phase = ((time % 1) + 1) % 1;
    const pulse = Math.exp(-((phase - .25) ** 2) / .006)
      + .25 * Math.exp(-((phase - .52) ** 2) / .013);
    return `${i ? 'L' : 'M'}${(30 + i * 1.175).toFixed(2)},${(135 - amplitude * pulse).toFixed(2)}`;
  }).join(' ');
}

function updateAlignment() {
  const delay = Number(lag.value);
  const remaining = align.checked ? 0 : delay;
  lagValue.value = `${delay} ms`;
  document.querySelector('#signal-delayed').setAttribute('d', signalPath(remaining / 1000, 69));
  document.querySelector('#plot-desc').textContent =
    `Synthetic signal peaks are ${remaining} milliseconds apart. The delayed signal is dashed.`;
  result.textContent = `Peak timing difference: ${remaining} ms`;
}

document.querySelector('#signal-reference').setAttribute('d', signalPath(0, 88));
lag.addEventListener('input', updateAlignment);
align.addEventListener('change', updateAlignment);
updateAlignment();
