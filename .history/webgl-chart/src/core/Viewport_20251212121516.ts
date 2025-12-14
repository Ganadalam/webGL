export class Viewport {
  scaleX = 5;
  scaleY = 0.001;
  offsetX = 0;

  constructor() {}

  timeToX(t: number) {
    return (t * this.scaleX + this.offsetX);
  }

  priceToY(p: number) {
    return p * this.scaleY - 1.0; // normalize
  }

  zoom(delta: number) {
    this.scaleX *= delta;
  }

  pan(dx: number) {
    this.offsetX += dx;
  }
}
