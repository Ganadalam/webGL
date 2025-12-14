import { useWebGLChart } from "./hooks/useWebGLChart";

export default function App() {
  const { canvasRef } = useWebGLChart();

  return (
    <div style={{ background: "#0c0f16", padding: 20, height: "100vh" }}>
      <h2 style={{ color: "white" }}>WebGL Chart Engine – Final Portfolio Version</h2>

      <canvas
        ref={canvasRef}
        width={1400}
        height={700}
        style={{
          width: "1400px",
          height: "700px",
          display: "block",
          border: "1px solid #222",
          background: "#0c0f16",
        }}
      />
    </div>
  );
}
