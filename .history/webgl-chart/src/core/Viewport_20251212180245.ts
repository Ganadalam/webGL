// src/core/Viewport.ts
export class Viewport {
  width: number = 1200;
  height: number = 600;

  minTime: number = 0;
  maxTime: number = 1;
  minPrice: number = 0;
  maxPrice: number = 1;

  timeRange: number = 1;
  priceRange: number = 1;

  constructor() {}

  updateRanges() {
    this.timeRange = this.maxTime - this.minTime;
    this.priceRange = this.maxPrice - this.minPrice;
  }

  // X 좌표 변환
  timeToX(time: number): number {
    return ((time - this.minTime) / this.timeRange) * this.width;
  }

  // Y 좌표 변환
  priceToY(price: number): number {
    return this.height - ((price - this.minPrice) / this.priceRange) * this.height;
  }

  // 차트 크기 업데이트
  setSize(width: number, height: number) {
    this.width = width;
    this.height = height;
  }
}
