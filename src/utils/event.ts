import { EventEmitter } from 'events';

export const eventEmitter = new EventEmitter();

export const emitEvent = (event: string, data: any) => {
  eventEmitter.emit(event, data);
};

export const subscribeToEvent = (event: string, listener: (...args: any[]) => void) => {
  eventEmitter.on(event, listener);
};