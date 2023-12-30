import { createClient } from 'redis';
import { AccountRoleActionCacher, ActionTypeCacher } from '.';
import { DeferredOperationTypeCacher, GameStatsCacher } from './cacher';
import { containerTokens } from '@container';
import { IDriver, ICacher, ILoggerPlugin } from '@shared';
import { injectable, inject } from 'inversify';

export interface IRedisDriver extends IDriver {
  connection: any;
  /**
   * Set a key on the redis instance
   * @param key The key to set
   * @param value The value to sore (will be stringified)
   */
  setKey(key: string, value: any): Promise<void>;

  /**
   * Gets the value a key. This will throw an error if the key is never defined
   * A type for the retrieved object must be set
   * @param key The key to retrieve
   */
  getKey<T>(key: string): Promise<T>;
}

@injectable()
export class RedisDriver implements IRedisDriver {
  private readonly connectionUri: string;
  public connection: any;
  private readonly prefix: string;
  private readonly cachers: ICacher[] = [
    new AccountRoleActionCacher(),
    new ActionTypeCacher(),
    new DeferredOperationTypeCacher(),
    new GameStatsCacher(),
  ];

  public constructor(
    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin
  ) {
    this.connectionUri = process.env.REDIS_URI;
    this.prefix = process.env.REDIS_PREFIX;
  }

  public async start(mode: string): Promise<void> {
    const client = createClient({
      url: this.connectionUri,
    });

    await client.connect().catch(e => this._logger.error(e.message, e));
    this._logger.info('Redis has connected');
    this.connection = client;

    await this.startCachers();
  }

  public async stop(): Promise<void> {
    this.connection.close();
  }

  public async setKey(key: string, value: any): Promise<void> {
    this.connection.set(`${this.prefix}${key}`, JSON.stringify(value));
  }

  public async getKey<T>(key: string): Promise<T> {
    const data = await this.connection.get(`${this.prefix}${key}`);
    if (!data) return null;

    return JSON.parse(data);
  }

  public async startCachers() {
    await Promise.all(this.cachers.map(c => c.start(this)));

    this._logger.info('Caching completed');
  }
}
