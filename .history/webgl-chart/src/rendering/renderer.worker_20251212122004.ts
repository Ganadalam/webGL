import { initGL, renderCandles, renderLines } from "./webglRenderer";

let gl: WebGLRenderingContext;
let w = 0;
let h = 0;

onmessage = (e) => {
  const { type, canvas, data, viewport } = e.data;

  if (type === "init") {
    gl = initGL(canvas);
    w = canvas.width;
    h = canvas.height;
    return;
  }

  if (type === "render") {
    if (!gl) return;

    gl.viewport(0, 0, w, h);
    gl.clearColor(0.07, 0.07, 0.12, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    renderCandles(gl, data.candles, viewport);
    renderLines(gl, data.sma, "#77baff", viewport);
    renderLines(gl, data.ema, "#ffb05e", viewport);
  }
};
