export class DataFeed {
  constructor(bus: EventBus) {
    setInterval(() => {
      bus.emit("candle", candle);
    }, 300);
  }
}
