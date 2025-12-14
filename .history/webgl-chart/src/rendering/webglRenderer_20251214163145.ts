// TODO: buffer pooling / reuse 가능
// //import { Candle } from "../types/Candle";
// import type { Viewport } from "../core/Viewport";

// import candleVert from "./shaders/candle.vert?raw";
// import candleFrag from "./shaders/candle.frag?raw";
// import lineVert from "./shaders/line.vert?raw";
// import lineFrag from "./shaders/line.frag?raw";

// let candleProgram: WebGLProgram | null = null;
// let lineProgram: WebGLProgram | null = null;

// const createProgram = (
//   gl: WebGLRenderingContext,
//   vsSrc: string,
//   fsSrc: string
// ) => {
//   const vs = gl.createShader(gl.VERTEX_SHADER)!;
//   gl.shaderSource(vs, vsSrc);
//   gl.compileShader(vs);

//   const fs = gl.createShader(gl.FRAGMENT_SHADER)!;
//   gl.shaderSource(fs, fsSrc);
//   gl.compileShader(fs);

//   const program = gl.createProgram()!;
//   gl.attachShader(program, vs);
//   gl.attachShader(program, fs);
//   gl.linkProgram(program);

//   return program;
// };

// export const renderCandles = (
//   gl: WebGLRenderingContext,
//   candles: Candle[],
//   viewport: Viewport
// ) => {
//   if (!candles.length) return;

//   if (!candleProgram) {
//     candleProgram = createProgram(gl, candleVert, candleFrag);
//   }

//   gl.useProgram(candleProgram);

//   const posLoc = gl.getAttribLocation(candleProgram, "a_position");
//   const colorLoc = gl.getAttribLocation(candleProgram, "a_color");

//   const vertices: number[] = [];
//   const colors: number[] = [];

//   for (const c of candles) {
//     const x = viewport.timeToX(c.time);
//     const yh = viewport.priceToY(c.high);
//     const yl = viewport.priceToY(c.low);

//     vertices.push(x, yh, x, yl);

//     const col = c.close >= c.open
//       ? [0.2, 1.0, 0.4, 1]
//       : [1.0, 0.2, 0.4, 1];

//     colors.push(...col, ...col);
//   }

//   const posBuf = gl.createBuffer()!;
//   gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
//   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.DYNAMIC_DRAW);
//   gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
//   gl.enableVertexAttribArray(posLoc);

//   const colBuf = gl.createBuffer()!;
//   gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
//   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.DYNAMIC_DRAW);
//   gl.vertexAttribPointer(colorLoc, 4, gl.FLOAT, false, 0, 0);
//   gl.enableVertexAttribArray(colorLoc);

//   gl.drawArrays(gl.LINES, 0, vertices.length / 2);
// };

// export const renderLines = (
//   gl: WebGLRenderingContext,
//   points: { time: number; value: number }[],
//   viewport: Viewport,
//   color: [number, number, number, number]
// ) => {
//   if (!Array.isArray(points) || points.length < 2) return;

//   if (!lineProgram) {
//     lineProgram = createProgram(gl, lineVert, lineFrag);
//   }

//   gl.useProgram(lineProgram);

//   const posLoc = gl.getAttribLocation(lineProgram, "a_position");
//   const colorLoc = gl.getAttribLocation(lineProgram, "a_color");

//   const vertices: number[] = [];
//   const colors: number[] = [];

//   for (const p of points) {
//     vertices.push(
//       viewport.timeToX(p.time),
//       viewport.priceToY(p.value)
//     );
//     colors.push(...color);
//   }

//   const posBuf = gl.createBuffer()!;
//   gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
//   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.DYNAMIC_DRAW);
//   gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
//   gl.enableVertexAttribArray(posLoc);

//   const colBuf = gl.createBuffer()!;
//   gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
//   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.DYNAMIC_DRAW);
//   gl.vertexAttribPointer(colorLoc, 4, gl.FLOAT, false, 0, 0);
//   gl.enableVertexAttribArray(colorLoc);

//   gl.drawArrays(gl.LINE_STRIP, 0, vertices.length / 2);
// };

// import { Candle } from "../types/Candle";
// // import type { Viewport } from "../core/Viewport";

// // import candleVert from "./shaders/candle.vert?raw";
// // import candleFrag from "./shaders/candle.frag?raw";
// // import lineVert from "./shaders/line.vert?raw";
// // import lineFrag from "./shaders/line.frag?raw";

// // export const initGL = (canvas: OffscreenCanvas): WebGLRenderingContext => {
// //   const gl =
// //     canvas.getContext("webgl") ||
// //     canvas.getContext("webgl2");

// //   if (!gl) throw new Error("WebGL not supported");
// //   return gl as WebGLRenderingContext;
// // };

// // const createProgram = (
// //   gl: WebGLRenderingContext,
// //   vsSrc: string,
// //   fsSrc: string
// // ) => {
// //   const vs = gl.createShader(gl.VERTEX_SHADER)!;
// //   gl.shaderSource(vs, vsSrc);
// //   gl.compileShader(vs);

// //   const fs = gl.createShader(gl.FRAGMENT_SHADER)!;
// //   gl.shaderSource(fs, fsSrc);
// //   gl.compileShader(fs);

// //   const program = gl.createProgram()!;
// //   gl.attachShader(program, vs);
// //   gl.attachShader(program, fs);
// //   gl.linkProgram(program);

// //   return program;
// // };

// // export const renderCandles = (
// //   gl: WebGLRenderingContext,
// //   candles: Candle[],
// //   viewport: Viewport
// // ) => {
// //   if (!candles.length) return;

// //   if (!candleProgram) {
// //     candleProgram = createProgram(gl, candleVert, candleFrag);
// //   }

// //   gl.useProgram(candleProgram);

// //   const posLoc = gl.getAttribLocation(candleProgram, "a_position");
// //   const colorLoc = gl.getAttribLocation(candleProgram, "a_color");

// //   const vertices: number[] = [];
// //   const colors: number[] = [];

// //   for (const c of candles) {
// //     const x = viewport.timeToX(c.time);
// //     const yh = viewport.priceToY(c.high);
// //     const yl = viewport.priceToY(c.low);

// //     vertices.push(x, yh, x, yl);

// //     const isUp = c.close >= c.open;
// //     const col = isUp ? [0.2, 1.0, 0.4, 1] : [1.0, 0.2, 0.4, 1];
// //     colors.push(...col, ...col);
// //   }

// //   gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
// //   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.DYNAMIC_DRAW);
// //   gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
// //   gl.enableVertexAttribArray(posLoc);

// //   gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
// //   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.DYNAMIC_DRAW);
// //   gl.vertexAttribPointer(colorLoc, 4, gl.FLOAT, false, 0, 0);
// //   gl.enableVertexAttribArray(colorLoc);

// //   gl.drawArrays(gl.LINES, 0, vertices.length / 2);
// // };


// // export const renderLines = (
// //   gl: WebGLRenderingContext,
// //   points: { time: number; value: number }[],
// //   viewport: Viewport,
// //   color: [number, number, number, number]
// // ) => {
// //   if (!points || points.length < 2) return;

// //   if (!lineProgram) {
// //     lineProgram = createProgram(gl, lineVert, lineFrag);
// //   }

// //   gl.useProgram(lineProgram);

// //   const posLoc = gl.getAttribLocation(lineProgram, "a_position");
// //   const colorLoc = gl.getAttribLocation(lineProgram, "a_color");

// //   const vertices: number[] = [];
// //   const colors: number[] = [];

// //   for (let i = 0; i < points.length; i++) {
// //     const p = points[i];
// //     if (!p) continue;

// //     vertices.push(
// //       viewport.timeToX(p.time),
// //       viewport.priceToY(p.value)
// //     );
// //     colors.push(...color);
// //   }

// //   if (!vertices.length) return;

// //   gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
// //   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.DYNAMIC_DRAW);
// //   gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
// //   gl.enableVertexAttribArray(posLoc);

// //   gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
// //   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.DYNAMIC_DRAW);
// //   gl.vertexAttribPointer(colorLoc, 4, gl.FLOAT, false, 0, 0);
// //   gl.enableVertexAttribArray(colorLoc);

// //   gl.drawArrays(gl.LINE_STRIP, 0, vertices.length / 2);
// // };
