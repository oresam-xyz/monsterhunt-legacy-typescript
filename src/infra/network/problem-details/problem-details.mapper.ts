import { Exception } from '@shared';
import {
  badRequestErrorStore,
  notFoundErrorStore,
  HttpProblemDetails,
  unauthorizedErrorStore,
  internalErrorStore,
  conflictErrorStore,
  forbiddenErrorStore,
  ProblemExceptionStore,
} from '.';
import { Response } from 'express';
import { inject, injectable } from 'inversify';
import { containerTokens } from '@container';
import { ITracerPlugin, ILoggerPlugin } from '@shared';

export interface IProblemDetailMapepr {
  stores: ProblemExceptionStore[];

  send(res: Response, excpetion: Exception): void;
  detailOnly(detail: HttpProblemDetails): HttpProblemDetails;
}

/**
 * This 'strategy' allows for easy mapping from exceptions to problem details
 */
@injectable()
export class ProblemDetailsMapper implements IProblemDetailMapepr {
  public readonly stores: ProblemExceptionStore[] = [
    badRequestErrorStore,
    conflictErrorStore,
    internalErrorStore,
    notFoundErrorStore,
    unauthorizedErrorStore,
    forbiddenErrorStore,
  ];

  public constructor(
    @inject(containerTokens.tracerPlugin)
    private readonly _tracer: ITracerPlugin,

    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin
  ) {}

  /**
   * Finds a problem store and throws an error if that exception has no
   * store associated with it
   * @param exception Find a store based on the exception
   * @returns ProblemExceptionStore
   */
  private findStore(exception: Exception): ProblemExceptionStore {
    const store = this.stores.find(store =>
      store.exceptions.find(
        e =>
          e.constructor.name === exception?.constructor.name ||
          exception instanceof e
      )
    );
    // this is usually thown if you have not added the new exception to a store yet
    if (!store)
      throw new Error(
        'This exception is not linked to a problem detail, or it is not a valid exception.'
      );

    return store;
  }

  /**
   * Maps the exception using the store
   * @param store
   * @param exception
   * @returns HttpProblemDetails
   */
  private mapException(
    store: ProblemExceptionStore,
    exception: Exception
  ): HttpProblemDetails {
    const problem = new store.problem(
      exception.title,
      exception.message,
      exception.type
    ).addTrace(this._tracer.execute());

    this._logger.debug('There was a problem with this request', problem);

    return problem;
  }

  /**
   * Map an exception to a problem detail
   * @param exception The exception to map
   * @returns ProblemDetails
   */
  public send(res: Response, exception: Exception): void {
    // finds the storage device where the exception is the exception being searched for
    const store = this.findStore(exception);

    // construct a new problem detail and add the trace id to it
    const problem = this.mapException(store, exception);

    if (res.headersSent) return;
    this._logger.debug(problem.details, problem);
    res
      .setHeader('Content-Type', 'application/problem+json')
      .status(problem.status)
      .send(problem);
  }

  /**
   * If there are no exceptions associated with this detail, return it with
   * the assigned trace id
   * @param detail The detail to assign the id to
   * @returns ProblemDetail
   */
  public detailOnly(detail: HttpProblemDetails): HttpProblemDetails {
    return detail.addTrace(this._tracer.execute());
  }
}
