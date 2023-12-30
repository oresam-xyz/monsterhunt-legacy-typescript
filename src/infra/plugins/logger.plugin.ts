import { containerTokens } from '@container';
import { ILoggerPlugin, ITracerPlugin } from '@shared';
import { inject, injectable } from 'inversify';
import { createLogger, format, transports, Logger } from 'winston';
const { combine, colorize, timestamp, errors, printf, json } = format;
import 'winston-mongodb';

@injectable()
export class LoggerPlugin implements ILoggerPlugin {
  private readonly logger: Logger;
  // if the client should be logging or not
  private readonly shouldLog: boolean;

  public constructor(
    @inject(containerTokens.tracerPlugin)
    private readonly _tracer: ITracerPlugin
  ) {
    this.shouldLog = process.env.NODE_ENV !== 'test';
    this.logger = this.createLogger();
  }

  /**
   * Create a new instance of a winstone logger
   * @returns Logger
   */
  private createLogger(): Logger {
    if (!this.shouldLog) return;

    return createLogger({
      format: combine(
        json(),
        printf(info => info.metadata)
      ),
      defaultMeta: { service: process.env.SERVICE_NAME },
      transports: [
        new transports.Console({
          level: process.env.LOGGING_LEVEL,
          format: combine(
            colorize(),
            errors({ stack: true }),
            timestamp({ format: process.env.LOGGING_DATETIME_FORMAT }),
            printf(({ level, message, stack, timestamp }) => {
              const requestId = this._tracer.execute();
              return requestId
                ? `${timestamp} [${level}] [trace-id:${requestId}] - ${
                    message || stack
                  }`
                : `${timestamp} [${level}] - ${message || stack}`;
            })
          ),
        }),
        new transports.MongoDB({
          level: process.env.LOGGING_LEVEL,
          db: `${process.env.DATABASE_URI}/${process.env.DATABASE_NAME}`,
          options: {
            useUnifiedTopology: true,
            useNewUrlParser: true,
          },
          collection: process.env.LOG_COLLECTION_NAME,
          storeHost: true,
          decolorize: true,
          silent: false,
        }),
      ],
    });
  }

  public execute(level: string, message: string, ...params: any[]) {
    if (!this.shouldLog) return;

    /**
     * destructure the params array. the params is an array because of the rest operator
     * and the first array item is another arary, so hence the double destructure like [[]]
     */
    const data = params[0];

    this.logger.log({
      level,
      message,
      metadata: {
        trace_id: this._tracer.execute(),
        service: process.env.SERVICE_NAME,
        data,
      },
    });
  }

  public info(message: string, ...params: any[]) {
    this.execute('info', message, params);
  }

  public debug(message: string, ...params: any[]) {
    const debugMessage = `${message} ${JSON.stringify(params)}`;
    this.execute('debug', debugMessage, params);
  }

  public error(message: string, ...params: any[]) {
    this.execute('error', message, params);
  }

  public http(message: string, ...params: any[]) {
    this.execute('http', message, params);
  }

  public warn(message: string, ...params: any[]): void {
    this.execute('warn', message, params);
  }
}
