import { Result, NotImplementedException } from '@shared';
import { injectable } from 'inversify';
import { AccountRoleActionEntity, IAccountRoleActionMapper } from '@account';

@injectable()
export class MongoAccountRoleActionMapper implements IAccountRoleActionMapper {
  public toPersistence(data: AccountRoleActionEntity): Result<any> {
    throw new NotImplementedException('No CMS for account roles yet');
  }

  public fromPersistence(data: any): Result<AccountRoleActionEntity> {
    return AccountRoleActionEntity.make({
      name: data.name,
      roles: data.roles,
    });
  }

  public fromManyPersistence(data: any[]): Result<AccountRoleActionEntity[]> {
    const value = data.map(action => this.fromPersistence(action).toValue());

    return Result.ok(value);
  }
}
