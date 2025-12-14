import { useEffect, useRef } from "react";
import { EventBus } from "../core/EventBus";
import { DataFeed } from "../core/DataFeed";
import { Viewport } from "../core/Viewport";
import { calcSMA, calcEMA } from "../core/Indicators";

export const useWebGLChart = () => {
  const workerRef = useRef<Worker | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const candles = useRef([]);
  const viewport = useRef(new Viewport());

  useEffect(() => {
    const bus = new EventBus();
    new DataFeed(bus);

    const worker = new Worker(
      new URL("../rendering/renderer.worker.ts", import.meta.url),
      { type: "module" }
    );

    workerRef.current = worker;

    const offCanvas = canvasRef.current!.transferControlToOffscreen();

    worker.postMessage({ type: "init", canvas: offCanvas }, [offCanvas]);

    bus.on("candle", (c) => {
      candles.current.push(c);

      const sma = calcSMA(candles.current, 20);
      const ema = calcEMA(candles.current, 20);

      worker.postMessage({
        type: "render",
        data: {
          candles: candles.current,
          sma,
          ema
        },
        viewport: viewport.current
      });
    });
  }, []);

  return { canvasRef };
};
