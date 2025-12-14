import { useEffect, useRef } from "react";
import { EventBus } from "../core/EventBus";
import { DataFeed, Candle } from "../core/DataFeed";
import { Viewport } from "../core/Viewport";
import { calcSMA, calcEMA } from "../core/Indicators";

export interface RenderPayload {
  candles: Candle[];
  sma: any[];
  ema: any[];
}

export type WorkerMessage =
  | { type: "init"; canvas: OffscreenCanvas }
  | { type: "render"; data: RenderPayload; viewport: Viewport };

export const useWebGLChart = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const workerRef = useRef<Worker | null>(null);

  // 🔥 핵심 수정: Candle[] 명시
  const candles = useRef<Candle[]>([]);
  const viewport = useRef(new Viewport());

  useEffect(() => {
    const bus = new EventBus();
    const feed = new DataFeed(bus);

    const worker = new Worker(
      new URL("../rendering/renderer.worker.ts", import.meta.url),
      { type: "module" }
    );
    workerRef.current = worker;

    const offscreen = canvasRef.current!.transferControlToOffscreen();

    const initMsg: WorkerMessage = {
      type: "init",
      canvas: offscreen,
    };

    worker.postMessage(initMsg, [offscreen]);

    bus.on<Candle>("candle", (candle) => {
      candles.current.push(candle);

      const sma = calcSMA(candles.current, 20);
      const ema = calcEMA(candles.current, 20);

      const renderMsg: WorkerMessage = {
        type: "render",
        data: {
          candles: candles.current,
          sma,
          ema,
        },
        viewport: viewport.current,
      };

      worker.postMessage(renderMsg);
    });
  }, []);

  return { canvasRef };
};
