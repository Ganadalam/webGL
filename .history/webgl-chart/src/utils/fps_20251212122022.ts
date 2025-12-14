export class FPSCounter {
  last = performance.now();
  frames = 0;
  fps = 0;

  tick() {
    const now = performance.now();
    this.frames++;
    if (now - this.last >= 1000) {
      this.fps = this.frames;
      this.frames = 0;
      this.last = now;
    }
  }
}
