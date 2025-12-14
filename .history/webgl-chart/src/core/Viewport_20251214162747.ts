export class Viewport {
  width = 1;
  height = 1;

  minTime = 0;
  maxTime = 1;
  minPrice = 0;
  maxPrice = 1;

  setSize(w: number, h: number) {
    this.width = w;
    this.height = h;
  }

  updateFromCandles(candles: { time: number; high: number; low: number }[]) {
    if (!candles.length) return;

    this.minTime = candles[0].time;
    this.maxTime = candles[candles.length - 1].time;

    this.minPrice = Math.min(...candles.map(c => c.low));
    this.maxPrice = Math.max(...candles.map(c => c.high));
  }

  timeToX(time: number) {
  const dt = this.maxTime - this.minTime || 1;
  return ((time - this.minTime) / dt) * 2 - 1;
}

priceToY(price: number) {
  const dp = this.maxPrice - this.minPrice || 1;
  return ((price - this.minPrice) / dp) * 2 - 1;
}

}
// // src/core/Viewport.ts
// export class Viewport {
//   width: number = 1200;
//   height: number = 600;

//   minTime: number = 0;
//   maxTime: number = 1;
//   minPrice: number = 0;
//   maxPrice: number = 1;

//   timeRange: number = 1;
//   priceRange: number = 1;

//   constructor() {}

//   updateRanges() {
//     this.timeRange = this.maxTime - this.minTime;
//     this.priceRange = this.maxPrice - this.minPrice;
//   }

//   // X 좌표 변환
//   timeToX(time: number): number {
//     return ((time - this.minTime) / this.timeRange) * this.width;
//   }

//   // Y 좌표 변환
//   priceToY(price: number): number {
//     return this.height - ((price - this.minPrice) / this.priceRange) * this.height;
//   }

//   // 차트 크기 업데이트
//   setSize(width: number, height: number) {
//     this.width = width;
//     this.height = height;
//   }
// }
