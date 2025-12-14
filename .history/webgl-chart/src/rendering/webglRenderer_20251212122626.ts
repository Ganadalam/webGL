export const initGL = (canvas: OffscreenCanvas): WebGLRenderingContext => {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) throw new Error("WebGL not supported");
  return gl;
};

export const renderCandles = (
  gl: WebGLRenderingContext,
  candles,
  viewport
) => {
  // vertex positions 생성
  const vertices = [];
  const colors = [];

  for (let c of candles) {
    const x = viewport.timeToX(c.time);
    const y1 = viewport.priceToY(c.high);
    const y2 = viewport.priceToY(c.low);

    // 바디
    vertices.push(x, y1, x, y2);

    const isUp = c.close >= c.open;
    const color = isUp ? [0.2, 1.0, 0.4, 1] : [1.0, 0.2, 0.4, 1];
    colors.push(...color, ...color);
  }

  // 버퍼 연결 & draw
  const pos = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pos);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

  const col = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, col);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW);

  gl.drawArrays(gl.LINES, 0, vertices.length / 2);
};
