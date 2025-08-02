// host-app/src/globalBus.ts

type EventCallback = (data: any) => void;

interface GlobalEventBus {
  listeners: { [key: string]: EventCallback[] };
  on: (eventName: string, callback: EventCallback) => void;
  off: (eventName: string, callback: EventCallback) => void;
  emit: (eventName: string, data: any) => void;
}

if (!window.__GLOBAL_EVENT_BUS__) {
  window.__GLOBAL_EVENT_BUS__ = {
    listeners: {},
    on(eventName, callback) {
      if (!this.listeners[eventName]) {
        this.listeners[eventName] = [];
      }
      this.listeners[eventName].push(callback);
      console.log(`GlobalBus for '${eventName}'.`);
    },
    off(eventName, callback) {
      if (!this.listeners[eventName]) return;
      this.listeners[eventName] = this.listeners[eventName].filter(
        (cb) => cb !== callback
      );
      console.log(`GlobalBus for '${eventName}'.`);
    },
    emit(eventName, data) {
      console.log(`GlobalBus evnt '${eventName}' data:`, data);
      if (this.listeners[eventName]) {
        this.listeners[eventName].forEach((callback) => callback(data));
      }
    },
  };
}

export const globalBus = window.__GLOBAL_EVENT_BUS__;

declare global {
  interface Window {
    __GLOBAL_EVENT_BUS__?: GlobalEventBus;
  }
}