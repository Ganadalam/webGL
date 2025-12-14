type Handler<T> = (payload: T) => void;

export class EventBus {
  private handlers = new Map<string, Handler<any>[]>();

  on<T>(event: string, handler: Handler<T>) {
    const list = this.handlers.get(event) ?? [];
    list.push(handler);
    this.handlers.set(event, list);
  }

  emit<T>(event: string, payload: T) {
    this.handlers.get(event)?.forEach(h => h(payload));
  }
}
// type Listener<T> = (payload: T) => void;

// export class EventBus {
//   private listeners: Record<string, Listener<any>[]> = {};

//   on<T>(event: string, fn: Listener<T>): void {
//     if (!this.listeners[event]) {
//       this.listeners[event] = [];
//     }
//     this.listeners[event].push(fn);
//   }

//   emit<T>(event: string, data: T): void {
//     if (!this.listeners[event]) return;
//     this.listeners[event].forEach((fn: Listener<T>) => fn(data));
//   }
// }
