import {
  IAccountRoleTypeMapper,
  AccountRoleTypeEntity,
  AccountRoleTypeDto,
  AccountRoleTypeProps,
} from '@account';
import { NotImplementedException, Result } from '@shared';
import { injectable } from 'inversify';
import { IAccountRoleTypeModel } from '../models';

@injectable()
export class MongoAccountRoleTypeMapper implements IAccountRoleTypeMapper {
  public toPersistence(
    data: AccountRoleTypeEntity
  ): Result<AccountRoleTypeProps> {
    throw new NotImplementedException('No CMS for account roles yet');
  }

  public fromPersistence(
    data: IAccountRoleTypeModel
  ): Result<AccountRoleTypeEntity> {
    return AccountRoleTypeEntity.make({
      typeId: data.type_id,
      name: data.name,
    });
  }

  public fromManyPersistence(data: any[]): Result<AccountRoleTypeEntity[]> {
    const value = data.map(role => this.fromPersistence(role).toValue());
    return Result.ok(value);
  }
}
