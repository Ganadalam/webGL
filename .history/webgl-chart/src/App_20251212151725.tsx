import React from "react";
import { useWebGLChart } from "./hooks/useWebGLChart";

export default function App() {
  const { canvasRef } = useWebGLChart();

  return (
    <div style={{ width: "100%", padding: "20px" }}>
      <h1 style={{ color: "white" }}>WebGL Candlestick Chart</h1>

      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "500px",
          display: "block",
          background: "black",
        }}
      />
    </div>
  );
}
