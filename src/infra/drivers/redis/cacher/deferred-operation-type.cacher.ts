import { ICacher } from '@shared';
import { DeferredOperationTypeModel } from '../../mongo/models';
import { IRedisDriver } from '../redis.driver';

export class DeferredOperationTypeCacher implements ICacher {
  public async start(driverContext: IRedisDriver): Promise<void> {
    await driverContext.setKey('deferred_operation_type', '');

    const data = await DeferredOperationTypeModel.find({});

    await driverContext.setKey('deferred_operation_type', data);
  }
}
