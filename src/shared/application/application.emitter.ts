import { EventEmitter } from '@shared';

/**
 * Emit events for the application. Events elay
 * on the websocket by default
 */
export const applicationEmitter = new EventEmitter();
