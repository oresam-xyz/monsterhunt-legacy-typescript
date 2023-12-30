import { containerTokens } from '@container';
import { Request, Response } from 'express';
import { inject } from 'inversify';
import { Controller, controller, httpGet } from 'inversify-express-utils';
import pms from 'pretty-ms';
import { IGameStats, IRedisDriver } from 'src/infra/drivers';
const started = new Date();

@controller('/')
export class MainController implements Controller {
  public constructor(
    @inject(containerTokens.redisDriver)
    private readonly _redisDriver: IRedisDriver
  ) {}

  @httpGet('/')
  public async index(req: Request, res: Response) {
    const now = new Date();
    const { accounts, characters, settlements } =
      await this._redisDriver.getKey<IGameStats>('stats');

    return {
      version: process.env.GAME_VERSION,
      uptime: now.getTime() - started.getTime(),
      accounts,
      characters,
      settlements,
    };
  }
}
