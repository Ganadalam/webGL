export class ChartEngine {
  private gl: WebGLRenderingContext;

  constructor(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl");
    if (!gl) throw new Error("WebGL not supported");
    this.gl = gl;

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0.1, 0.1, 0.1, 1);
  }

  render() {
    const gl = this.gl;
    gl.clear(gl.COLOR_BUFFER_BIT);

    // 테스트용: 흰색 선 하나
    const vertices = new Float32Array([
      -0.8, 0,
       0.8, 0,
    ]);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const vsSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      void main() {
        gl_FragColor = vec4(1.0);
      }
    `;

    const program = this.createProgram(vsSource, fsSource);
    gl.useProgram(program);

    const posLoc = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    gl.drawArrays(gl.LINES, 0, 2);
  }

  private createProgram(vs: string, fs: string) {
    const gl = this.gl;

    const vsShader = gl.createShader(gl.VERTEX_SHADER)!;
    gl.shaderSource(vsShader, vs);
    gl.compileShader(vsShader);

    const fsShader = gl.createShader(gl.FRAGMENT_SHADER)!;
    gl.shaderSource(fsShader, fs);
    gl.compileShader(fsShader);

    const program = gl.createProgram()!;
    gl.attachShader(program, vsShader);
    gl.attachShader(program, fsShader);
    gl.linkProgram(program);

    return program;
  }
}
