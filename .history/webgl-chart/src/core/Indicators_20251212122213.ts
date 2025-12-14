import { Candle } from "./DataFeed";

export interface IndicatorPoint {
  time: number;
  value: number;
}

export const calcSMA = (candles: Candle[], period: number): IndicatorPoint[] => {
  const result: IndicatorPoint[] = [];

  for (let i = period - 1; i < candles.length; i++) {
    const slice = candles.slice(i - period + 1, i + 1);
    const avg =
      slice.reduce((acc: number, c: Candle) => acc + c.close, 0) / period;

    result.push({
      time: candles[i].time,
      value: avg,
    });
  }

  return result;
};

export const calcEMA = (candles: Candle[], period: number): IndicatorPoint[] => {
  const k = 2 / (period + 1);
  const result: IndicatorPoint[] = [];
  let prev: number | null = null;

  candles.forEach((c: Candle, i: number) => {
    if (i === 0 || prev === null) {
      prev = c.close;
    } else {
      prev = c.close * k + prev * (1 - k);
    }

    result.push({
      time: c.time,
      value: prev,
    });
  });

  return result;
};
