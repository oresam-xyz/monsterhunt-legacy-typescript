import { Application } from 'express';

/**
 * A generic interface for an application service.
 *
 */
export interface INetwork {
  _app: Application;

  /**
   * Start this network
   */
  start(): Promise<void>;

  /**
   * Stop this service. Optional implementation
   */
  stop?(): Promise<void>;

  /**
   * Restart this service. Optional implementation
   */
  restart?(): Promise<void>;
}
