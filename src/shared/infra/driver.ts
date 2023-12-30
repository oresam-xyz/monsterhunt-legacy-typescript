/**
 * A generic interface for drivers
 */
export interface IDriver {
  /**
   * Start this driver
   */
  start(mode: string): Promise<void>;

  /**
   * Stop this driver. Not always implemented
   */
  stop?(): Promise<void>;
}
