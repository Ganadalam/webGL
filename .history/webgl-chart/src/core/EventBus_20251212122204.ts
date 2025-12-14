type Listener<T> = (payload: T) => void;

export class EventBus {
  private listeners: Record<string, Listener<any>[]> = {};

  on<T>(event: string, fn: Listener<T>): void {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(fn);
  }

  emit<T>(event: string, data: T): void {
    if (!this.listeners[event]) return;
    this.listeners[event].forEach((fn: Listener<T>) => fn(data));
  }
}
