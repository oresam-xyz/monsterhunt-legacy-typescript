export interface ITracerPlugin {
  /**
   * Returns the id of this current execution context
   */
  execute(): string;

  /**
   * Configures the server middleware of the tracer library
   */
  configureMiddleware(): any;
}
