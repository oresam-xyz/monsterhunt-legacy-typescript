import { ICacher } from '@shared';
import { ActionTypeModel } from '../../mongo/models';
import { IRedisDriver } from '../redis.driver';

export class ActionTypeCacher implements ICacher {
  public async start(driverContext: IRedisDriver): Promise<void> {
    await driverContext.setKey('action-type', '');

    const data = await ActionTypeModel.find();

    await driverContext.setKey('action-type', data);
  }
}
