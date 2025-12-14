import { EventBus } from "./EventBus";
import { Candle } from "../types/Candle";
Module '../core/DataFeed' declares 'Candle' locally, but it is not exported.

export class DataFeed {
  constructor(private bus: EventBus) {
    let t = Date.now();
    let price = 100;

    setInterval(() => {
      const open = price;
      const close = price + (Math.random() - 0.5) * 2;
      const high = Math.max(open, close) + Math.random();
      const low = Math.min(open, close) - Math.random();

      price = close;

      const c: Candle = {
        time: t,
        open, high, low, close
      };

      t += 1000;
      bus.emit("candle", c);
    }, 300);
  }
}
