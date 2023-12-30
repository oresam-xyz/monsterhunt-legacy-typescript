import {
  IAccountRoleTypeRepo,
  IAccountRoleTypeMapper,
  AccountRoleTypeEntity,
  FailedToCreateAccountException,
} from '@account';
import { containerTokens } from '@container';
import {
  IDatabaseErrorsPlugin,
  ILoggerPlugin,
  NotImplementedException,
  Result,
} from '@shared';
import { inject, injectable } from 'inversify';
import { AccountRoleTypeModel } from '../models';

@injectable()
export class MongoAccountRoleTypeRepo implements IAccountRoleTypeRepo {
  public constructor(
    @inject(containerTokens.loggerPlugin)
    private readonly _logger: ILoggerPlugin,
    @inject(containerTokens.mongoAccountRoleTypeMapper)
    private readonly _accountRoleTypeMapper: IAccountRoleTypeMapper,
    @inject(containerTokens.databaseErrorsPlugin)
    private readonly _databaseErrors: IDatabaseErrorsPlugin
  ) {}

  public async save(
    data: AccountRoleTypeEntity
  ): Promise<Result<AccountRoleTypeEntity>> {
    throw new NotImplementedException('No CMS for account roles yet');
  }

  public async listAll(): Promise<Result<AccountRoleTypeEntity[]>> {
    const cb = async () => await AccountRoleTypeModel.find({});
    const list = await Result.tryAsync<any>(cb);
    if (!list.success) {
      this._logger.error(list.error.message, list.error);
      return Result.fail(
        new FailedToCreateAccountException(
          this._databaseErrors.execute(list.error) || list.error.message
        )
      );
    }
    const listValue = list.toValue();

    const mapped = this._accountRoleTypeMapper.fromManyPersistence(listValue);
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
