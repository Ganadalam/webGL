import { initGL, renderCandles, renderLines } from "./webglRenderer";
import { Viewport } from "../core/Viewport";
import { Candle } from "../types/Candle";

let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
let canvas: OffscreenCanvas | null = null;

onmessage = (e) => {
  const { type } = e.data;

  // ---------------------------
  // 1) 초기화 처리
  // ---------------------------
  if (type === "init") {
    canvas = e.data.canvas;
    gl = canvas.getContext("webgl") || canvas.getContext("webgl2");

    if (!gl) {
      console.error("WebGL not supported in worker");
      return;
    }

    return;
  }

  // ---------------------------
  // 2) 렌더 처리
  // ---------------------------
  if (type === "render") {
    if (!canvas || !gl) return; // ❗ 방어 코드 (여기 없으면 width 에러남)

    const { candles, sma, ema } = e.data.data;
    const viewport: Viewport = e.data.viewport;

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    renderCandles(gl, candles, viewport);

    const smaPoints = sma
      .map((v, i) => v !== null ? { time: candles[i].time, value: v } : null)
      .filter(Boolean);

    const emaPoints = ema
      .map((v, i) => v !== null ? { time: candles[i].time, value: v } : null)
      .filter(Boolean);

    renderLines(gl, smaPoints, viewport, [1, 1, 0, 1]);
    renderLines(gl, emaPoints, viewport, [0, 1, 1, 1]);
  }
};
