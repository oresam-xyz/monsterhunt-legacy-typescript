import { IActionTypeMapper, ActionTypeEntity, ActionTypeDto } from '@action';
import { NotImplementedException } from '@shared';
import { Result } from '@shared';
import { injectable } from 'inversify';
import { IActionTypeModel } from '../models';

@injectable()
export class MongoActionTypeMapper implements IActionTypeMapper {
  public toPersistence(data: ActionTypeEntity): Result<any> {
    throw new NotImplementedException();
  }

  public fromPersistence(
    data: IActionTypeModel,
    id?: string
  ): Result<ActionTypeEntity> {
    return ActionTypeEntity.make({
      typeId: data.type_id,
      name: data.name,
      event: data.event,
      message: data.message,
    });
  }
}
