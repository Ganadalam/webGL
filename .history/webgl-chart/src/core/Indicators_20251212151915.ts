export const calcSMA = (candles, period) => {
  if (candles.length < period) return [];

  const out = [];
  for (let i = period - 1; i < candles.length; i++) {
    const slice = candles.slice(i - period + 1, i + 1);
    const avg = slice.reduce((s, c) => s + c.close, 0) / period;

    out.push({ time: candles[i].time, value: avg });
  }
  return out;
};

export const calcEMA = (candles, period) => {
  if (candles.length < period) return [];

  const k = 2 / (period + 1);
  let ema = candles[period - 1].close;

  const out = [
    { time: candles[period - 1].time, value: ema },
  ];

  for (let i = period; i < candles.length; i++) {
    ema = candles[i].close * k + ema * (1 - k);
    out.push({ time: candles[i].time, value: ema });
  }

  return out;
};
