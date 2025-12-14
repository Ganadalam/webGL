import { initGL, renderCandles, renderLines } from "./webglRenderer";

let gl: WebGLRenderingContext;
let width = 0;
let height = 0;

onmessage = (e) => {
  const { type, canvas, data, viewport } = e.data;

  if (type === "init") {
    gl = initGL(canvas);
    width = canvas.width;
    height = canvas.height;
  }

  if (type === "render") {
    if (!gl) return;
    gl.viewport(0, 0, width, height);
    gl.clearColor(0.05, 0.05, 0.1, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    renderCandles(gl, data.candles, viewport);
    renderLines(gl, data.sma, viewport);
    renderLines(gl, data.ema, viewport);
  }
};
