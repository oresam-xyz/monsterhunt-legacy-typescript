import { container } from './container/container';
import { containerTokens } from './container/container-tokens';
import { IEndCompletedOperationsUseCase } from './core/deferred-operation/application';
import { GameStatsCacher, IMongoDriver, IRedisDriver } from './infra/drivers';
import { INetwork } from './infra/network';
import { ILoggerPlugin, applicationEmitter } from './shared/application';
import { IDriver } from './shared/infra';

export interface IClientOptions {
  mode: string;
  seeding?: boolean;
  resetDbBeforeStart?: boolean;
  network?: boolean;
}

/**
 * This is the center of the entire application
 * Everything starts from here, and is initialized here.
 * I will murder you if you create other starting points.
 */
export default class Client {
  private _drivers;
  private readonly _logger: ILoggerPlugin = container.get<ILoggerPlugin>(
    containerTokens.loggerPlugin
  );
  private readonly options: IClientOptions;

  private constructor(options: IClientOptions) {
    this._drivers = [
      // the redis mongo driver should always start before the redis driver because of seeding and caching
      container.get<IMongoDriver>(containerTokens.mongoDriver),
      container.get<IRedisDriver>(containerTokens.redisDriver),
    ];
    this.options = options;
    process.env.DATABASE_SEEDING = options.seeding ? '1' : '0';
    process.env.DATABASE_RESET = options.resetDbBeforeStart ? '1' : '0';
  }

  /**
   * The primary starting function It configures all of the
   * services, drivers, and everything else the app relies on.
   */
  public static async start(opts: IClientOptions): Promise<void> {
    const client = new Client(opts);

    // it would make sense to start the internal stuff first, before starting the network
    await client.startDrivers();
    client.startTimers();

    // now only outside stuff should be started once everything inside has
    if (client.options.network) {
      const network = container.get<INetwork>(containerTokens.network);
      await network.start();
    }

    client._logger.info('Client has started');
    applicationEmitter.emit('backendStart', null, false);
  }

  private async startDrivers(): Promise<void> {
    // we do not use a promise with a map here because it needs to be in order
    for (const driver of this._drivers) {
      await driver.start(this.options.mode);
    }

    this._logger.info('All drivers have been started');
  }

  /**
   * Initiate all time related functions
   */
  private startTimers(): void {
    this.startOperationCycle();
    this.startGameStatsUpdater();
  }

  /**
   * Starts the process of running all completed operations
   */
  private startOperationCycle(): void {
    this._logger.info('Setting up operation cycle');
    const endCompletedOps = container.get<IEndCompletedOperationsUseCase>(
      containerTokens.endCompletedOperationsUseCase
    );
    setInterval(async () => {
      const ops = await endCompletedOps.execute();
      if (!ops.success) return;
      const operations = ops.toValue();
      if (operations === 0) return;
      this._logger.info(`Completed ${operations} operation(s) in this cycle`);
    }, 60000);
  }

  private startGameStatsUpdater() {
    setInterval(async () => {
      const cacher = new GameStatsCacher();
      await cacher.start(
        container.get<IRedisDriver>(containerTokens.redisDriver)
      );
    }, 3600000);
  }
}
