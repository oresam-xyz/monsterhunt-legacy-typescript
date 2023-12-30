import { RequestHandler } from 'express';

/**
 * i do realise it is not the best solution to have request handler type here directly
 * but i spent hours on this problem and i kinda dont care since its in the infra layer.
 */
export interface IMiddleware<Options> {
  use(data?: Options): RequestHandler;
}
