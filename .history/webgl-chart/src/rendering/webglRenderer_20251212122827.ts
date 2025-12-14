// ─────────────────────────────────────────
// Shader Helper
// ─────────────────────────────────────────
const createShader = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error("Shader compile error: " + gl.getShaderInfoLog(shader));
  }
  return shader;
};

const createProgram = (gl: WebGLRenderingContext, vsSource: string, fsSource: string) => {
  const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
  const program = gl.createProgram()!;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error("Program link error: " + gl.getProgramInfoLog(program));
  }
  return program;
};

// ─────────────────────────────────────────
// Candle Renderer
// ─────────────────────────────────────────
let candleProgram: WebGLProgram | null = null;

export const renderCandles = (
  gl: WebGLRenderingContext,
  candles: any[],
  viewport: any
) => {
  if (!candleProgram) {
    // ─────────────── create shader program ───────────────
    candleProgram = createProgram(
      gl,
      `
      attribute vec2 a_position;
      attribute vec4 a_color;
      varying vec4 v_color;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
        v_color = a_color;
      }
      `,
      `
      precision mediump float;
      varying vec4 v_color;
      void main() {
        gl_FragColor = v_color;
      }
      `
    );
  }

  const positions: number[] = [];
  const colors: number[] = [];

  for (const c of candles) {
    const x = viewport.timeToX(c.time);
    const y1 = viewport.priceToY(c.high);
    const y2 = viewport.priceToY(c.low);

    // NDC 변환
    const nx = (x / viewport.width) * 2 - 1;
    const ny1 = (1 - y1 / viewport.height) * 2 - 1;
    const ny2 = (1 - y2 / viewport.height) * 2 - 1;

    positions.push(nx, ny1, nx, ny2);

    const isUp = c.close >= c.open;
    const col = isUp ? [0.2, 1.0, 0.4, 1] : [1.0, 0.2, 0.4, 1];
    colors.push(...col, ...col);
  }

  gl.useProgram(candleProgram);

  // ─────────────── position buffer ───────────────
  const posBuffer = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(candleProgram, "a_position");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  // ─────────────── color buffer ───────────────
  const colBuffer = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, colBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW);

  const aColor = gl.getAttribLocation(candleProgram, "a_color");
  gl.enableVertexAttribArray(aColor);
  gl.vertexAttribPointer(aColor, 4, gl.FLOAT, false, 0, 0);

  // draw
  gl.drawArrays(gl.LINES, 0, positions.length / 2);
};

// export const initGL = (canvas: OffscreenCanvas): WebGLRenderingContext => {
//   const gl = canvas.getContext("webgl", { antialias: false });
//   if (!gl) throw new Error("WebGL not supported");
//   return gl;
// };

// export const renderCandles = (
//   gl: WebGLRenderingContext,
//   candles,
//   viewport
// ) => {
//   // vertex positions 생성
//   const vertices = [];
//   const colors = [];

//   for (let c of candles) {
//     const x = viewport.timeToX(c.time);
//     const y1 = viewport.priceToY(c.high);
//     const y2 = viewport.priceToY(c.low);

//     // 바디
//     vertices.push(x, y1, x, y2);

//     const isUp = c.close >= c.open;
//     const color = isUp ? [0.2, 1.0, 0.4, 1] : [1.0, 0.2, 0.4, 1];
//     colors.push(...color, ...color);
//   }

//   // 버퍼 연결 & draw
//   const pos = gl.createBuffer();
//   gl.bindBuffer(gl.ARRAY_BUFFER, pos);
//   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

//   const col = gl.createBuffer();
//   gl.bindBuffer(gl.ARRAY_BUFFER, col);
//   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW);

//   gl.drawArrays(gl.LINES, 0, vertices.length / 2);
// };
