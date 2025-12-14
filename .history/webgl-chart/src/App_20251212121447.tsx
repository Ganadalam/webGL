import { useWebGLChart } from "./hooks/useWebGLChart";

export default function App() {
  const { canvasRef } = useWebGLChart();

  return (
    <div style={{ background: "#0c0f16", padding: 20 }}>
      <h2 style={{ color: "white" }}>WebGL Chart Engine (Portfolio Final)</h2>

      <canvas
        ref={canvasRef}
        width={1200}
        height={600}
        style={{
          width: "1200px",
          height: "600px",
          display: "block",
          border: "1px solid #333",
          background: "#111"
        }}
      />
    </div>
  );
}
