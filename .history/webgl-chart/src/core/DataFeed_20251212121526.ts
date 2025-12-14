import { EventBus } from "./EventBus";

export class DataFeed {
  private bus: EventBus;
  private currentCandle;

  constructor(bus: EventBus) {
    this.bus = bus;
    this.currentCandle = null;

    this.mockStream();
  }

  mockStream() {
    setInterval(() => {
      const price = 100 + Math.random() * 5;

      this.handleTick({
        price,
        timestamp: Date.now()
      });
    }, 80);
  }

  handleTick(tick) {
    const time = Math.floor(tick.timestamp / 1000);

    if (!this.currentCandle || this.currentCandle.time !== time) {
      if (this.currentCandle) this.bus.emit("candle", this.currentCandle);

      this.currentCandle = {
        time,
        open: tick.price,
        high: tick.price,
        low: tick.price,
        close: tick.price
      };
    } else {
      this.currentCandle.high = Math.max(this.currentCandle.high, tick.price);
      this.currentCandle.low = Math.min(this.currentCandle.low, tick.price);
      this.currentCandle.close = tick.price;
    }

    this.bus.emit("tick", tick);
  }
}
