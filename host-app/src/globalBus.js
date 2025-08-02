if (!window.__GLOBAL_EVENT_BUS__) {
    window.__GLOBAL_EVENT_BUS__ = {
        listeners: {},
        on(eventName, callback) {
            if (!this.listeners[eventName]) {
                this.listeners[eventName] = [];
            }
            this.listeners[eventName].push(callback);
            console.log(`GlobalBus: for '${eventName}'.`);
        },
        off(eventName, callback) {
            if (!this.listeners[eventName])
                return;
            this.listeners[eventName] = this.listeners[eventName].filter((cb) => cb !== callback);
            console.log(`GlobalBus for '${eventName}'.`);
        },
        emit(eventName, data) {
            console.log(`GlobalBus event '${eventName}' data:`, data);
            if (this.listeners[eventName]) {
                this.listeners[eventName].forEach((callback) => callback(data));
            }
        },
    };
}

export const globalBus = window.__GLOBAL_EVENT_BUS__;
