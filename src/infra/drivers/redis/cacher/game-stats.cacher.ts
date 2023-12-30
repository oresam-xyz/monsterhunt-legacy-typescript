import { IAccountRepo } from '@account';
import { ICharacterRepo } from '@character';
import { container, containerTokens } from '@container';
import { ISettlementRepo } from '@settlement';
import { ICacher } from '@shared';
import { IRedisDriver } from '../redis.driver';

export interface IGameStats {
  accounts: number;
  characters: number;
  settlements: number;
}

export class GameStatsCacher implements ICacher {
  public async start(driverContext: IRedisDriver): Promise<void> {
    const characterRepo = container.get<ICharacterRepo>(
      containerTokens.mongoCharacterRepo
    );
    const settlementRepo = container.get<ISettlementRepo>(
      containerTokens.mongoSettlementRepo
    );
    const accountRepo = container.get<IAccountRepo>(
      containerTokens.mongoAccountRepo
    );

    const characters = await characterRepo.count();
    const settlements = await settlementRepo.count();
    const accounts = await accountRepo.count();

    const stats: IGameStats = { characters, settlements, accounts };

    await driverContext.setKey('stats', stats);
  }
}
