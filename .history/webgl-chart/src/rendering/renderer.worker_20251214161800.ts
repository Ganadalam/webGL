import { renderCandles } from "./webglRenderer";

let gl: WebGLRenderingContext;
let canvas: OffscreenCanvas;

onmessage = (e) => {
  if (e.data.type === "init") {
    canvas = e.data.canvas;
    canvas.width = e.data.width;
    canvas.height = e.data.height;

    gl = canvas.getContext("webgl")!;
    gl.viewport(0, 0, canvas.width, canvas.height);

    return;
  }

  if (e.data.type === "render") {
    const candles = e.data.candles;

    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    renderCandles(gl, candles);
  }
};

// import { renderCandles, renderLines } from "./webglRenderer";
// import { Viewport } from "../core/Viewport";

// let gl: WebGLRenderingContext | null = null;
// let canvas!: OffscreenCanvas;
// const viewport = new Viewport();

// onmessage = (e) => {
//   const { type } = e.data;

//   if (type === "init") {
//     canvas = e.data.canvas;
//     gl = canvas.getContext("webgl");

//     if (!gl) return;

//     viewport.setSize(canvas.width, canvas.height);
//     return;
//   }

//   if (type === "render") {
//     if (!gl || !canvas) return;

//     const { candles = [], sma = [], ema = [] } = e.data;

//     // 🛑 계약 방어 (면접에서 매우 중요)
//     if (!Array.isArray(candles)) return;

//     viewport.updateFromCandles(candles);

//     gl.viewport(0, 0, canvas.width, canvas.height);
//     gl.clearColor(0, 0, 0, 1);
//     gl.clear(gl.COLOR_BUFFER_BIT);

//     renderCandles(gl, candles, viewport);

//     if (Array.isArray(sma) && sma.length > 1) {
//       renderLines(gl, sma, viewport, [1, 1, 0, 1]);
//     }

//     if (Array.isArray(ema) && ema.length > 1) {
//       renderLines(gl, ema, viewport, [0, 1, 1, 1]);
//     }
//   }
// };
// // import { renderCandles, renderLines } from "./webglRenderer";
// // import { Viewport } from "../core/Viewport";

// // let gl: WebGLRenderingContext | null = null;
// // let canvas!: OffscreenCanvas;
// // const viewport = new Viewport();

// // onmessage = (e) => {
// //   if (e.data.type === "init") {
// //     canvas = e.data.canvas;
// //     gl = canvas.getContext("webgl")!;
// //     viewport.setSize(canvas.width, canvas.height);
// //     return;
// //   }

// //   if (e.data.type === "render") {
// //     if (!gl) return;

// //     const { candles, sma, ema } = e.data;

// //     viewport.updateFromCandles(candles);

// //     gl.viewport(0, 0, canvas.width, canvas.height);
// //     gl.clearColor(0, 0, 0, 1);
// //     gl.clear(gl.COLOR_BUFFER_BIT);

// //     renderCandles(gl, candles, viewport);
// //     renderLines(gl, sma, viewport, [1, 1, 0, 1]);
// //     renderLines(gl, ema, viewport, [0, 1, 1, 1]);
// //   }
// // };
// // // import { initGL, renderCandles, renderLines } from "./webglRenderer";
// // // import { Viewport } from "../core/Viewport";
// // // import { Candle } from "../types/Candle";

// // // let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
// // // let canvas: OffscreenCanvas | null = null;

// // // // Worker 내부에서 직접 Viewport 생성
// // // let viewport = new Viewport();

// // // onmessage = (e) => {
// // //   const { type } = e.data;

// // //   // ---------------------------
// // //   // 1) 초기화 처리
// // //   // ---------------------------
// // //   if (type === "init") {
// // //   canvas = e.data.canvas;

// // //   if (!canvas) {
// // //     console.error("OffscreenCanvas not received");
// // //     return;
// // //   }

// // //   gl =
// // //     canvas.getContext("webgl") ||
// // //     canvas.getContext("webgl2");

// // //   if (!gl) {
// // //     console.error("WebGL not supported in worker");
// // //     return;
// // //   }

// // //   return;
// // // }

// // //   // ---------------------------
// // //   // 2) 렌더 처리
// // //   // ---------------------------
// // //   if (type === "render") {
// // //     if (!canvas || !gl) return;

// // //     const { candles, sma, ema } = e.data.data;

// // //     // 메인 스레드에서 받은 viewport 값을 worker viewport에 업데이트
// // //     const received = e.data.viewport;

// // //     viewport.minTime = received.minTime;
// // //     viewport.maxTime = received.maxTime;
// // //     viewport.minPrice = received.minPrice;
// // //     viewport.maxPrice = received.maxPrice;

// // //     viewport.updateRanges();

// // //     gl.viewport(0, 0, canvas.width, canvas.height);
// // //     gl.clearColor(0, 0, 0, 1);
// // //     gl.clear(gl.COLOR_BUFFER_BIT);

// // //     renderCandles(gl, candles, viewport);

// // //     const smaPoints = sma
// // //       .map((v: number | null, i: number) =>
// // //         v !== null ? { time: candles[i].time, value: v } : null
// // //       )
// // //       .filter(Boolean);

// // //     const emaPoints = ema
// // //       .map((v: number | null, i: number) =>
// // //         v !== null ? { time: candles[i].time, value: v } : null
// // //       )
// // //       .filter(Boolean);

// // //     renderLines(gl, smaPoints as any, viewport, [1, 1, 0, 1]);
// // //     renderLines(gl, emaPoints as any, viewport, [0, 1, 1, 1]);
// // //   }
// // // };
