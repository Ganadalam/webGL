// ─────────────────────────────────────────
// Shader Helpers
// ─────────────────────────────────────────
const createShader = (gl: WebGLRenderingContext, type: number, src: string) => {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    throw new Error("Shader compile failed: " + gl.getShaderInfoLog(sh));
  }
  return sh;
};

const createProgram = (
  gl: WebGLRenderingContext,
  vs: string,
  fs: string
): WebGLProgram => {
  const v = createShader(gl, gl.VERTEX_SHADER, vs);
  const f = createShader(gl, gl.FRAGMENT_SHADER, fs);
  const p = gl.createProgram()!;
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);

  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error("Program link failed: " + gl.getProgramInfoLog(p));
  }
  return p;
};

// ─────────────────────────────────────────
// WebGL Init
// ─────────────────────────────────────────
export const initGL = (canvas: OffscreenCanvas): WebGLRenderingContext => {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) throw new Error("WebGL not supported");
  return gl;
};

// ─────────────────────────────────────────
// Candle Renderer (색상 포함 shader)
// ─────────────────────────────────────────
let candleProgram: WebGLProgram | null = null;

export const renderCandles = (
  gl: WebGLRenderingContext,
  candles: any[],
  viewport: any
) => {
  if (!candleProgram) {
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

  for (let c of candles) {
    const x = viewport.timeToX(c.time);
    const y1 = viewport.priceToY(c.high);
    const y2 = viewport.priceToY(c.low);

    const nx = (x / viewport.width) * 2 - 1;
    const ny1 = (1 - y1 / viewport.height) * 2 - 1;
    const ny2 = (1 - y2 / viewport.height) * 2 - 1;

    positions.push(nx, ny1, nx, ny2);

    const up = c.close >= c.open;
    const rgba = up ? [0.2, 1.0, 0.4, 1] : [1.0, 0.2, 0.4, 1];
    colors.push(...rgba, ...rgba);
  }

  gl.useProgram(candleProgram);

  // position buffer
  const posBuf = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(candleProgram, "a_position");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  // color buffer
  const colBuf = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW);
  const aColor = gl.getAttribLocation(candleProgram, "a_color");
  gl.enableVertexAttribArray(aColor);
  gl.vertexAttribPointer(aColor, 4, gl.FLOAT, false, 0, 0);

  gl.drawArrays(gl.LINES, 0, positions.length / 2);
};

// ─────────────────────────────────────────
// SMA / EMA Line Renderer
// ─────────────────────────────────────────
let lineProgram: WebGLProgram | null = null;

export const renderLines = (
  gl: WebGLRenderingContext,
  points: any[],
  viewport: any
) => {
  if (!points || points.length < 2) return;

  if (!lineProgram) {
    lineProgram = createProgram(
      gl,
      `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
      `,
      `
      precision mediump float;
      uniform vec4 u_color;
      void main() {
        gl_FragColor = u_color;
      }
      `
    );
  }

  const positions: number[] = [];

  for (const p of points) {
    const x = viewport.timeToX(p.time);
    const y = viewport.priceToY(p.value);

    const nx = (x / viewport.width) * 2 - 1;
    const ny = (1 - y / viewport.height) * 2 - 1;

    positions.push(nx, ny);
  }

  gl.useProgram(lineProgram);

  // buffer
  const buf = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(lineProgram, "a_position");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  // set color (light blue)
  const uColor = gl.getUniformLocation(lineProgram, "u_color");
  gl.uniform4f(uColor, 0.47, 0.73, 1.0, 1);

  gl.drawArrays(gl.LINE_STRIP, 0, positions.length / 2);
};
