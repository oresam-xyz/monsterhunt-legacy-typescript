import {
  IDeferredOperationTypeMapper,
  DeferredOperationTypeEntity,
  DeferredOperationTypeDto,
} from '@def-op';
import { NotImplementedException } from '@shared';
import { Result } from '@shared';
import { injectable } from 'inversify';
import { IDeferredOperationTypeModel } from '../models/deferred-operation-type.model';

@injectable()
export class MongoDeferredOperationTypeMapper
  implements IDeferredOperationTypeMapper
{
  public toPersistence(data: DeferredOperationTypeEntity): Result<any> {
    throw new NotImplementedException();
  }

  public fromPersistence(
    data: IDeferredOperationTypeModel,
    id?: string
  ): Result<DeferredOperationTypeEntity> {
    return DeferredOperationTypeEntity.make({
      typeId: data.type_id,
      name: data.name,
      event: data.event,
    });
  }
}
