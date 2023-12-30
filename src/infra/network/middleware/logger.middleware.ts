import { containerTokens } from '@container';
import { ILoggerPlugin, IDateFormatPlugin } from '@shared';
import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'inversify';
import { IMiddleware } from '../common';

export interface ILoggerMiddleware extends IMiddleware<null> {}

/**
 * This middleware logs requests once a response has been
 * sent back to the client.
 */
@injectable()
export class LoggerMiddleware implements ILoggerMiddleware {
  public constructor(
    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin,

    @inject(containerTokens.dateFormatPlugin)
    private readonly _dateFormat: IDateFormatPlugin
  ) {}

  public use() {
    const useFunction = (req: Request, res: Response, next: NextFunction) => {
      const start = Date.now();

      // this is fired when the response is sent
      res.on('finish', () => {
        const completeTime = Date.now();
        const { ip, method, url, body } = req;
        const { statusCode: status } = res;
        const timeMs = completeTime - start;
        const time = this._dateFormat.prettyMilliseconds(timeMs);
        const logMessage = `${ip} ${method} ${url} ${status} ${time}`;

        this._logger.http(logMessage, {
          ip,
          method,
          url,
          status,
          time_in_ms: timeMs,
          body,
          hostname: req.headers['x-forwarded-for'] || req.hostname,
        });
      });
      next();
    };

    return useFunction;
  }
}
