interface IListener {
  name: string;
  callback: ListenerFunction;
}

interface ListenerFunction {
  (name: string, payload: any, relay: boolean): void;
}

/**
 * Light weight event emitter class
 */
export class EventEmitter {
  private _listeners: Map<string, IListener[]> = new Map();

  get listeners(): Map<string, IListener[]> {
    return new Map<string, IListener[]>(this._listeners);
  }

  /**
   * Delete a set of listeners once they are not needed
   * Usually used during tests
   * @param name The name of the listener collection to delete
   */
  public removeListeners(name: string): void {
    const exists = this._listeners.get(name);
    if (!exists) return;
    this._listeners.delete(name);
  }

  /**
   * Set a blank listener array for an event
   * @param name The name of the event ot set the blank array for
   * @returns IListener[]
   */
  private setBlankListener(name: string): IListener[] {
    this._listeners.set(name, []);
    return this._listeners.get(name);
  }

  /**
   * Get all of the listeners for an event, and set
   * a blank array if there are none yet
   * @param name The name of the event to get listeners for
   * @returns IListener[]
   */
  private getListeners(name: string): IListener[] {
    return this._listeners.get(name) ?? this.setBlankListener(name);
  }

  /**
   * Add a listener that is executed on an event
   * @param name The name of the event
   * @param cb The function to be executed
   * @returns EventEmitter
   */
  private addListener(name: string, cb: ListenerFunction): EventEmitter {
    const listeners = this.getListeners(name);

    listeners.push({
      name,
      callback: cb,
    });

    return this;
  }

  /**
   * Add a listener for an event
   * @param name The name of the vent
   * @param cb The function to be executed when the event is fired
   * @returns EventEmitter
   */
  public on(name: string, cb: ListenerFunction): EventEmitter {
    this.addListener(name, cb);
    return this;
  }

  /**
   * Runs this function each time an event is executed
   * @param cb The function to execute
   * @returns EventEmitter
   */
  public onAny(cb: ListenerFunction): EventEmitter {
    this.addListener('*', cb);
    return this;
  }

  /**
   * Loop through all of the any listeners and run them
   * @param name The name of the event
   * @param payload The payload to emit with the event
   * @param relay If this event should be emitted on the websocket
   */
  private runOnAnyListeners(name: string, payload: any, relay: boolean) {
    const any = this._listeners.get('*');
    if (!any || !any?.length) return;

    any.forEach(listener => listener.callback(name, payload, relay));
  }

  /**
   * Emit an event on this emitter
   * @param name The name of the event
   * @param payload The data to emit with this event
   * @param relay If this event should be emitted on the websocket (default true)
   * @returns EventEmitter
   */
  public emit(name: string, payload: any, relay: boolean = true): EventEmitter {
    const listeners = this.getListeners(name);

    // run all of the listeners that handle the event
    listeners.forEach(listener => {
      listener.callback(name, payload, relay);
    });

    // run all of the listeners that handle any event
    this.runOnAnyListeners(name, payload, relay);

    return this;
  }

  /**
   * Shorthand for creating an event which is not emitted
   * on the websocket
   * @param name The name of the event
   * @param payload The payload to emit with the event
   * @returns EventEmitter
   */
  public emitNonRelayEvent(name: string, payload: any): EventEmitter {
    return this.emit(name, payload, false);
  }
}
