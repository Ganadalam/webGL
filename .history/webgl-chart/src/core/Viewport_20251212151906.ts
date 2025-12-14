export class Viewport {
  constructor(
    public width = 1200,
    public height = 500,
    public minPrice = 90,
    public maxPrice = 110
  ) {}

  timeToX(t: number) {
    return ((t % 30000) / 30000) * 2 - 1;
  }

  priceToY(p: number) {
    return ((p - this.minPrice) / (this.maxPrice - this.minPrice)) * 2 - 1;
  }
}
