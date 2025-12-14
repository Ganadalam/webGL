import { calcSMA, calcEMA } from "../core/Indicators";

bus.on<Candle>("candle", (c) => {
  candles.push(c);
  if (candles.length > 200) candles.shift();

  const sma = calcSMA(candles, 14)
    .map((v, i) => v === null ? null : { time: candles[i].time, value: v })
    .filter(Boolean);

  const ema = calcEMA(candles, 14)
    .map((v, i) => v === null ? null : { time: candles[i].time, value: v })
    .filter(Boolean);

  worker.postMessage({
    type: "render",
    candles,
    indicators: { sma, ema },
  });
});
// import { useEffect, useRef } from "react";
// import { EventBus } from "../core/EventBus";
// import { DataFeed } from "../core/DataFeed";
// import { Candle } from "../types/Candle";

// export function useWebGLChart() {
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     const canvas = canvasRef.current!;
//     canvas.width = window.innerWidth;
//     canvas.height = 400;

//     const worker = new Worker(
//       new URL("../rendering/renderer.worker.ts", import.meta.url),
//       { type: "module" }
//     );

//     const offscreen = canvas.transferControlToOffscreen();
//     worker.postMessage(
//       {
//         type: "init",
//         canvas: offscreen,
//         width: canvas.width,
//         height: canvas.height,
//       },
//       [offscreen]
//     );

//     const bus = new EventBus();
//     new DataFeed(bus);

//     const candles: Candle[] = [];

//     bus.on<Candle>("candle", (c) => {
//       candles.push(c);
//       if (candles.length > 200) candles.shift();

//       worker.postMessage({
//         type: "render",
//         candles,
//       });
//     });

//     return () => worker.terminate();
//   }, []);

//   return { canvasRef };
// }
// // import { useEffect, useRef } from "react";
// // import { EventBus } from "../core/EventBus";
// // import { DataFeed } from "../core/DataFeed";
// // import { Candle } from "../types/Candle";

// // export function useWebGLChart() {
// //   const canvasRef = useRef<HTMLCanvasElement>(null);

// //   useEffect(() => {
// //     const worker = new Worker(
// //       new URL("../rendering/renderer.worker.ts", import.meta.url),
// //       { type: "module" }
// //     );

// //     const offscreen = canvasRef.current!.transferControlToOffscreen();
// //     worker.postMessage({ type: "init", canvas: offscreen }, [offscreen]);

// //     const bus = new EventBus();
// //     new DataFeed(bus);

// //     const candles: Candle[] = [];

// //     bus.on<Candle>("candle", (c) => {
// //       candles.push(c);
// //       worker.postMessage({ type: "render", candles });
// //     });

// //     return () => worker.terminate();
// //   }, []);

// //   return { canvasRef };
// // }
// // // import { useEffect, useRef } from "react";
// // // import { EventBus } from "../core/EventBus";
// // // import { DataFeed } from "../core/DataFeed";
// // // import { Candle } from "../types/Candle";
// // // import { Viewport } from "../core/Viewport";
// // // import { calcSMA, calcEMA } from "../core/Indicators";

// // // export const useWebGLChart = () => {
// // //   const canvasRef = useRef<HTMLCanvasElement | null>(null);
// // //   const workerRef = useRef<Worker | null>(null);
// // //   const viewport = useRef(new Viewport());
// // //   const candles = useRef<Candle[]>([]);

// // // useEffect(() => {
// // //   const worker = new Worker(
// // //     new URL("../rendering/renderer.worker.ts", import.meta.url),
// // //     { type: "module" }
// // //   );
// // //   workerRef.current = worker;

// // //   const offscreen = canvasRef.current!.transferControlToOffscreen();

// // //   worker.postMessage(
// // //     { type: "init", canvas: offscreen },
// // //     [offscreen]
// // //   );

// // //   // ---------------------------
// // //   // ★ Viewport 사이즈 설정
// // //   // ---------------------------
// // //   viewport.current.setSize(
// // //     canvasRef.current!.width,
// // //     canvasRef.current!.height
// // //   );

// // //   const bus = new EventBus();
// // //   const feed = new DataFeed(bus);

// // //   bus.on<Candle>("candle", (candle) => {
// // //     candles.current.push(candle);

// // //     worker.postMessage({
// // //       type: "render",
// // //       data: {
// // //         candles: candles.current,
// // //         sma: calcSMA(candles.current, 20),
// // //         ema: calcEMA(candles.current, 20),
// // //       },
// // //       viewport: viewport.current,
// // //     });
// // //   });

// // //   return () => {
// // //     worker.terminate();
// // //   };
// // // }, []);

// // //   return { canvasRef };
// // // };
