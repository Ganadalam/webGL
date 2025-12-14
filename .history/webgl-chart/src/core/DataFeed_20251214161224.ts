import { Candle } from "../types/Candle";

export class DataFeed {
  private t = Date.now();
  private price = 100;

  next(): Candle {
    const open = this.price;
    const close = open + (Math.random() - 0.5) * 4;
    const high = Math.max(open, close) + Math.random();
    const low = Math.min(open, close) - Math.random();

    this.price = close;
    this.t += 1000;

    return { time: this.t, open, high, low, close };
  }
}

// import { EventBus } from "./EventBus";
// import { Candle } from "../types/Candle";

// export class DataFeed {
//   constructor(bus: EventBus) {
//     let time = Date.now();
//     let price = 100;

//     setInterval(() => {
//       const open = price;
//       const close = open + (Math.random() - 0.5) * 4;
//       const high = Math.max(open, close) + Math.random();
//       const low = Math.min(open, close) - Math.random();

//       price = close;

//       const candle: Candle = { time, open, high, low, close };
//       time += 1000;

//       bus.emit("candle", candle);
//     }, 300);
//   }
// }
// // import { Candle } from "../types/Candle";

// // export class DataFeed {
// //   price = 100;

// //   next(): Candle {
// //     const open = this.price;
// //     const close = open + (Math.random() - 0.5) * 4;
// //     const high = Math.max(open, close) + Math.random() * 2;
// //     const low = Math.min(open, close) - Math.random() * 2;

// //     this.price = close;

// //     return { open, high, low, close, time: Date.now() };
// //   }
// // }
// // // // src/core/DataFeed.ts
// // // import { EventBus } from "./EventBus";
// // // import { Candle } from "../types/Candle";   // ✔ 이것만 사용

// // // export class DataFeed {
// // //   constructor(private bus: EventBus) {
// // //     let t = Date.now();
// // //     let price = 100;

// // //     setInterval(() => {
// // //       const open = price;
// // //       const close = price + (Math.random() - 0.5) * 2;
// // //       const high = Math.max(open, close) + Math.random();
// // //       const low = Math.min(open, close) - Math.random();

// // //       price = close;

// // //       const c: Candle = {
// // //         time: t,
// // //         open, high, low, close
// // //       };

// // //       t += 1000;
// // //       bus.emit("candle", c);
// // //     }, 300);
// // //   }
// // // }
