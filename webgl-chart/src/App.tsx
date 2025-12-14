import { useWebGLChart } from "./hooks/useWebGLChart";

export default function App() {
  const { canvasRef } = useWebGLChart();

  return (
    <canvas
      ref={canvasRef}
      width={900}
      height={500}
      style={{ background: "#000" }}
    />
  );
}
// import { useEffect, useRef } from "react";
// import { ChartEngine } from "./core/ChartEngine";
// import "./App.css";

// export default function App() {
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     if (!canvasRef.current) return;

//     const engine = new ChartEngine(canvasRef.current);
//     engine.start();

//     return () => engine.stop();
//   }, []);

//   return (
//     <div style={{ background: "#111", height: "100vh" }}>
//       <h2 style={{ color: "white", padding: 12 }}>
//         WebGL Candlestick Chart
//       </h2>

//       <canvas
//         ref={canvasRef}
//         width={window.innerWidth}
//         height={window.innerHeight - 60}
//       />
//     </div>
//   );
// }
// // import { useEffect, useRef } from "react";
// // import { ChartEngine } from "./core/ChartEngine";

// // export default function App() {
// //   const canvasRef = useRef<HTMLCanvasElement>(null);

// //   useEffect(() => {
// //     if (!canvasRef.current) return;

// //     const engine = new ChartEngine(canvasRef.current);

// //     let raf = 0;
// //     const loop = () => {
// //       engine.render();
// //       raf = requestAnimationFrame(loop);
// //     };
// //     loop();

// //     return () => cancelAnimationFrame(raf);
// //   }, []);

// //   return (
// //     <div style={{ width: "100vw", height: "100vh" }}>
// //       <h2 style={{ color: "white" }}>WebGL Chart</h2>
// //       <canvas
// //         ref={canvasRef}
// //         width={window.innerWidth}
// //         height={window.innerHeight - 40}
// //         style={{ display: "block", background: "#111" }}
// //       />
// //     </div>
// //   );
// // }

// // // import React from "react";
// // // import { useWebGLChart } from "./hooks/useWebGLChart";

// // // export default function App() {
// // //   const { canvasRef } = useWebGLChart();

// // //   return (
// // //     <div style={{ width: "100%", padding: "20px" }}>
// // //       <h1 style={{ color: "white" }}>WebGL Candlestick Chart</h1>

// // //       <canvas
// // //         ref={canvasRef}
// // //         style={{
// // //           width: "100%",
// // //           height: "500px",
// // //           display: "block",
// // //           background: "black",
// // //         }}
// // //       />
// // //     </div>
// // //   );
// // // }
