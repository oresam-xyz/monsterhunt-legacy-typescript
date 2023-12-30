import { inject, injectable } from 'inversify';
import { IMiddleware, ProblemDetailsMapper, TooManyRequestsError } from '..';
import { Request, Response, NextFunction } from 'express';
import { RateLimiterMemory } from 'rate-limiter-flexible';
import { containerTokens } from '@container';
import { ILoggerPlugin, IAuthPlugin } from '@shared';
import { getRequestToken } from '../lib';

export interface IRateLimitMiddleware extends IMiddleware<null> {}

@injectable()
export class RateLimitMiddleware implements IRateLimitMiddleware {
  private limiter = new RateLimiterMemory({
    points: +process.env.USER_REQUESTS_LIMIT_PER_HOUR,
    duration: 3600, // 1hr
  });
  private readonly exempt: string[] = [];

  public constructor(
    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin,

    @inject(containerTokens.problemDetailsMapper)
    private readonly _problemDetailsStrategy: ProblemDetailsMapper,

    @inject(containerTokens.authPlugin)
    private readonly _authPlugin: IAuthPlugin
  ) {
    this.exempt = ['/auth/service'];
  }

  public use() {
    return async (req: Request, res: Response, next: NextFunction) => {
      // check if the route is exempt from rate limits
      if (this.exempt.includes(req.url)) return next();
      const token = getRequestToken(req);
      // services are exempt from rate limits
      const isService = await this._authPlugin.requesterIsService(token);
      if (isService.success) return next();

      /**
       * This code could probably use some refactoring. Essentially, this
       * checks if the requester has available points to consume within the reset time.
       * If they do not, it will tell them they dont and set some headers which can be used.
       */
      await this.limiter
        .consume(req.cookies.token, 1)
        .then(rateLimiterRes => next())
        .catch(rateLimiterRes => {
          this._logger.error('Too many requests');

          res.setHeader('Retry-After', rateLimiterRes.msBeforeNext / 1000);
          res.setHeader(
            'X-RateLimit-Limit',
            +process.env.USER_POINTS_PER_REQUEST
          );
          res.setHeader(
            'X-RateLimit-Remaining',
            rateLimiterRes.remainingPoints
          );
          res.setHeader(
            'X-RateLimit-Reset',
            Date.now() + rateLimiterRes.msBeforeNext
          );

          return res
            .status(429)
            .send(
              this._problemDetailsStrategy.detailOnly(
                new TooManyRequestsError()
              )
            );
        });
    };
  }
}
