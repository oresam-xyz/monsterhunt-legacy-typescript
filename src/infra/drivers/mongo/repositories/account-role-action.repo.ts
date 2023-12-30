import { containerTokens } from '@container';
import {
  IDatabaseErrorsPlugin,
  ILoggerPlugin,
  NotImplementedException,
} from '@shared';
import { IRedisDriver } from '@infra';

import { Result } from '@shared';
import { inject, injectable } from 'inversify';
import {
  IAccountRoleActionRepo,
  IAccountRoleActionMapper,
  AccountRoleActionEntity,
  FailedToGetAccountRoleActionsException,
} from '@account';

@injectable()
export class MongoAccountRoleActionRepo implements IAccountRoleActionRepo {
  public constructor(
    @inject(containerTokens.redisDriver)
    private readonly _redisDriver: IRedisDriver,

    @inject(containerTokens.mongoAccountRoleActionMapper)
    private readonly _accountRoleActionMapper: IAccountRoleActionMapper,

    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin,

    @inject(containerTokens.databaseErrorsPlugin)
    private readonly _dbErrors: IDatabaseErrorsPlugin
  ) {}

  public async save(
    data: AccountRoleActionEntity
  ): Promise<Result<AccountRoleActionEntity>> {
    throw new NotImplementedException('No CMS for account roles yet');
  }

  public async listAll(): Promise<Result<AccountRoleActionEntity[]>> {
    const list = await Result.tryAsync<any[]>(async () =>
      this._redisDriver.getKey<any>('account-role-action')
    );

    if (!list.success) {
      this._logger.error(list.error.message, list.error);
      return Result.fail(
        new FailedToGetAccountRoleActionsException(
          this._dbErrors.execute(list.error)
        )
      );
    }
    const listValue = list.toValue();

    const mapped = this._accountRoleActionMapper.fromManyPersistence(listValue);
    if (!mapped.success) return Result.fail(mapped.error);
    return Result.ok(mapped.toValue());
  }
}
