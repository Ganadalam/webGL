// import { DataFeed } from "./DataFeed";
// import { Candle } from "../types/Candle";

// export class ChartEngine {
//   private gl: WebGLRenderingContext;
//   private candles: Candle[] = [];
//   private feed = new DataFeed();
//   private raf = 0;

//   constructor(private canvas: HTMLCanvasElement) {
//     const gl = canvas.getContext("webgl");
//     if (!gl) throw new Error("WebGL not supported");
//     this.gl = gl;

//     gl.viewport(0, 0, canvas.width, canvas.height);
//     gl.clearColor(0, 0, 0, 1);
//   }

//   start() {
//     this.loop();
//   }

//   stop() {
//     cancelAnimationFrame(this.raf);
//   }

//   private loop = () => {
//     this.update();
//     this.render();
//     this.raf = requestAnimationFrame(this.loop);
//   };

//   private update() {
//     if (this.candles.length > 30) this.candles.shift();
//     this.candles.push(this.feed.next());
//   }

//   private render() {
//     const gl = this.gl;
//     gl.clear(gl.COLOR_BUFFER_BIT);

//     const verts: number[] = [];

//     const max = Math.max(...this.candles.map(c => c.high));
//     const min = Math.min(...this.candles.map(c => c.low));
//     const range = max - min || 1;

//     this.candles.forEach((c, i) => {
//       const x = -0.9 + i * 0.06;

//       const yOpen = (c.open - min) / range * 1.8 - 0.9;
//       const yClose = (c.close - min) / range * 1.8 - 0.9;

//       verts.push(x, yOpen, x, yClose);
//     });

//     const buffer = gl.createBuffer();
//     gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
//     gl.bufferData(
//       gl.ARRAY_BUFFER,
//       new Float32Array(verts),
//       gl.STATIC_DRAW
//     );

//     const vs = gl.createShader(gl.VERTEX_SHADER)!;
//     gl.shaderSource(vs, `
//       attribute vec2 position;
//       void main() {
//         gl_Position = vec4(position, 0.0, 1.0);
//       }
//     `);
//     gl.compileShader(vs);

//     const fs = gl.createShader(gl.FRAGMENT_SHADER)!;
//     gl.shaderSource(fs, `
//       precision mediump float;
//       void main() {
//         gl_FragColor = vec4(0.0, 1.0, 0.0, 1.0);
//       }
//     `);
//     gl.compileShader(fs);

//     const program = gl.createProgram()!;
//     gl.attachShader(program, vs);
//     gl.attachShader(program, fs);
//     gl.linkProgram(program);
//     gl.useProgram(program);

//     const pos = gl.getAttribLocation(program, "position");
//     gl.enableVertexAttribArray(pos);
//     gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

//     gl.drawArrays(gl.LINES, 0, verts.length / 2);
//   }
// }
// // export class ChartEngine {
// //   private gl: WebGLRenderingContext;

// //   constructor(canvas: HTMLCanvasElement) {
// //     const gl = canvas.getContext("webgl");
// //     if (!gl) throw new Error("WebGL not supported");
// //     this.gl = gl;

// //     gl.viewport(0, 0, canvas.width, canvas.height);
// //     gl.clearColor(0.1, 0.1, 0.1, 1);
// //   }

// //   render() {
// //     const gl = this.gl;
// //     gl.clear(gl.COLOR_BUFFER_BIT);

// //     // 테스트용: 흰색 선 하나
// //     const vertices = new Float32Array([
// //       -0.8, 0,
// //        0.8, 0,
// //     ]);

// //     const buffer = gl.createBuffer();
// //     gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
// //     gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

// //     const vsSource = `
// //       attribute vec2 position;
// //       void main() {
// //         gl_Position = vec4(position, 0.0, 1.0);
// //       }
// //     `;

// //     const fsSource = `
// //       precision mediump float;
// //       void main() {
// //         gl_FragColor = vec4(1.0);
// //       }
// //     `;

// //     const program = this.createProgram(vsSource, fsSource);
// //     gl.useProgram(program);

// //     const posLoc = gl.getAttribLocation(program, "position");
// //     gl.enableVertexAttribArray(posLoc);
// //     gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

// //     gl.drawArrays(gl.LINES, 0, 2);
// //   }

// //   private createProgram(vs: string, fs: string) {
// //     const gl = this.gl;

// //     const vsShader = gl.createShader(gl.VERTEX_SHADER)!;
// //     gl.shaderSource(vsShader, vs);
// //     gl.compileShader(vsShader);

// //     const fsShader = gl.createShader(gl.FRAGMENT_SHADER)!;
// //     gl.shaderSource(fsShader, fs);
// //     gl.compileShader(fsShader);

// //     const program = gl.createProgram()!;
// //     gl.attachShader(program, vsShader);
// //     gl.attachShader(program, fsShader);
// //     gl.linkProgram(program);

// //     return program;
// //   }
// // }
