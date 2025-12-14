import { initGL, renderCandles, renderLines } from "./webglRenderer";

let gl: WebGLRenderingContext;

onmessage = (e) => {
  const { type, canvas, data, viewport } = e.data;

  if (type === "init") {
    gl = initGL(canvas);
    return;
  }

  if (!gl) return;

  if (type === "render") {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0.07, 0.07, 0.12, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    renderCandles(gl, data.candles, viewport);
    renderLines(gl, data.sma, viewport, [0.2, 0.7, 1.0, 1]);
    renderLines(gl, data.ema, viewport, [1.0, 0.8, 0.2, 1]);
  }
};
