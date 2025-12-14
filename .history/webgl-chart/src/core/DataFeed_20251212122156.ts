import { EventBus } from "./EventBus";

export interface Tick {
  price: number;
  timestamp: number;
}

export interface Candle {
  time: number; // seconds-based
  open: number;
  high: number;
  low: number;
  close: number;
}

export class DataFeed {
  private bus: EventBus;
  private currentCandle: Candle | null;

  constructor(bus: EventBus) {
    this.bus = bus;
    this.currentCandle = null;
    this.mockStream();
  }

  private mockStream() {
    setInterval(() => {
      const price = 100 + Math.random() * 4 - 2;

      this.handleTick({
        price,
        timestamp: Date.now(),
      });
    }, 100);
  }

  private handleTick(tick: Tick) {
    const time = Math.floor(tick.timestamp / 1000);

    if (!this.currentCandle || this.currentCandle.time !== time) {
      if (this.currentCandle) {
        this.bus.emit<Candle>("candle", this.currentCandle);
      }

      this.currentCandle = {
        time,
        open: tick.price,
        high: tick.price,
        low: tick.price,
        close: tick.price,
      };
    } else {
      this.currentCandle.high = Math.max(this.currentCandle.high, tick.price);
      this.currentCandle.low = Math.min(this.currentCandle.low, tick.price);
      this.currentCandle.close = tick.price;
    }
  }
}
