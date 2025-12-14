import type { Candle } from "./DataFeed";

// SMA 계산
export function calcSMA(candles: Candle[], period: number) {
  const result = [];

  for (let i = 0; i < candles.length; i++) {
    if (i < period - 1) {
      result.push(null);
      continue;
    }
    const slice = candles.slice(i - period + 1, i + 1);

    const avg =
      slice.reduce((s: number, c: Candle) => s + c.close, 0) / period;

    result.push(avg);
  }

  return result;
}

// EMA 계산
export function calcEMA(candles: Candle[], period: number) {
  const result: (number | null)[] = [];
  let prevEMA: number | null = null;
  const k = 2 / (period + 1);

  candles.forEach((c: Candle, idx: number) => {
    if (idx < period - 1) {
      result.push(null);
      return;
    }

    if (prevEMA === null) {
      const slice = candles.slice(idx - period + 1, idx + 1);
      prevEMA =
        slice.reduce((s: number, c2: Candle) => s + c2.close, 0) / period;
    } else {
      prevEMA = c.close * k + prevEMA * (1 - k);
    }

    result.push(prevEMA);
  });

  return result;
}
