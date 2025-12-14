export const calcSMA = (candles, period) => {
  const result = [];

  for (let i = period - 1; i < candles.length; i++) {
    const slice = candles.slice(i - period + 1, i + 1);
    const avg = slice.reduce((acc, c) => acc + c.close, 0) / period;

    result.push({ time: candles[i].time, value: avg });
  }
  return result;
};

export const calcEMA = (candles, period) => {
  const k = 2 / (period + 1);
  const result = [];
  let prev = null;

  candles.forEach((c, i) => {
    if (i < period) return;
    if (prev == null) prev = c.close;

    const val = c.close * k + prev * (1 - k);
    result.push({ time: c.time, value: val });
    prev = val;
  });

  return result;
};
