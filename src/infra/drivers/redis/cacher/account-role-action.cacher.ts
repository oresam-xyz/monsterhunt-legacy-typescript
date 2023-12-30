import { ICacher } from '@shared';
import { AccountRoleActionModel } from '../../mongo/models';
import { IRedisDriver } from '../redis.driver';

export class AccountRoleActionCacher implements ICacher {
  public async start(driverContext: IRedisDriver): Promise<void> {
    await driverContext.setKey('account-role-action', '');

    const roleActions = await AccountRoleActionModel.find();

    await driverContext.setKey('account-role-action', roleActions);
  }
}
