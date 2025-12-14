export class Viewport {
  scaleX = 0.0025;
  scaleY = 0.01;
  offsetX = -1;

  timeToX(t: number) {
    return (t * this.scaleX) + this.offsetX;
  }

  priceToY(p: number) {
    return (p * this.scaleY) - 1.0;
  }

  zoom(delta: number) {
    this.scaleX *= delta;
  }

  pan(dx: number) {
    this.offsetX += dx;
  }
}
