export const initGL = (canvas: OffscreenCanvas): WebGLRenderingContext => {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) throw new Error("WebGL not supported");
  return gl;
};

export const renderCandles = (gl, candles, viewport) => {
  const vertices = [];
  const colors = [];

  for (let c of candles) {
    const x = viewport.timeToX(c.time);
    const y1 = viewport.priceToY(c.high);
    const y2 = viewport.priceToY(c.low);

    vertices.push(x, y1, x, y2);

    const up = c.close >= c.open;
    const color = up ? [0.2, 1.0, 0.4, 1] : [1.0, 0.3, 0.4, 1];
    colors.push(...color, ...color);
  }

  const pos = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pos);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

  const col = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, col);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW);

  gl.drawArrays(gl.LINES, 0, vertices.length / 2);
};

export const renderLines = (gl, points, viewport) => {
  if (!points || points.length < 2) return;

  const vertices = [];
  for (let p of points) {
    vertices.push(viewport.timeToX(p.time));
    vertices.push(viewport.priceToY(p.value));
  }

  const pos = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pos);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

  gl.drawArrays(gl.LINE_STRIP, 0, vertices.length / 2);
};
