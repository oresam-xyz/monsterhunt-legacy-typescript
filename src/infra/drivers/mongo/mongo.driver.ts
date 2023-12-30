import mongoose from 'mongoose';
import { inject, injectable } from 'inversify';
import {
  AccountRoleActionSeeder,
  AccountRoleTypeSeeder,
  ActionTypeSeeder,
  DeferredOperationTypeSeeder,
} from './seeders';
import { containerTokens } from '@container';
import { IDriver, ILoggerPlugin, ISeeder } from '@shared';

export interface IMongoDriver extends IDriver {
  resetDatabase(): Promise<void>;
}

/**
 * A driver which manages the connection between the app
 * and the mongo db server
 */
@injectable()
export class MongoDriver implements IMongoDriver {
  // the name of the database
  private readonly databaseName: string;
  // the connection string to the mongo db
  private readonly connectionUri: string;
  // the full connection string with the connection uri and the db name
  private readonly fullConnectionUri: string;
  // the seeders which insert data into the db on start
  private readonly seeders: ISeeder[] = [
    new AccountRoleTypeSeeder(),
    new AccountRoleActionSeeder(),
    new ActionTypeSeeder(),
    new DeferredOperationTypeSeeder(),
  ];

  public constructor(
    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin
  ) {
    this.databaseName = process.env.DATABASE_NAME;
    this.connectionUri = process.env.DATABASE_URI;
    // eg, mongodb://127.0.0.1:2700/secconia
    this.fullConnectionUri = `${this.connectionUri}/${this.databaseName}`;
  }

  public async start(mode: string): Promise<void> {
    // see client constructor for how this variable is set
    if (process.env.DATABASE_RESET === '1') await this.resetDatabase();

    await new Promise((resolve: Function, reject: Function) => {
      // connect to the mongo db server using mongoose with the connection uri
      mongoose.connect(this.fullConnectionUri);

      // when the driver connects to the server, create an info log
      mongoose.connection.on('connected', async () => {
        this._logger.info('MongoDb has connected');
        // see client constructor for how this variable is set
        if (process.env.DATABASE_SEEDING === '1') await this.seedDatabase();
        resolve();
      });

      // if there are any errors on the connection, log it
      mongoose.connection.on('error', e => {
        this._logger.error(e.message, e);
        reject();
      });
    });
  }

  public async seedDatabase() {
    // starts all seeders in parallel
    await Promise.all(this.seeders.map(seeder => seeder.start()));

    this._logger.info('All seeding complete');
  }

  public async stop(): Promise<void> {
    // safely close this mongo connection
    mongoose.connection.close();
  }

  public async resetDatabase(): Promise<void> {
    await mongoose.connect(this.fullConnectionUri);
    await mongoose.connection.db.dropDatabase();
    await mongoose.connection.close();
  }
}
