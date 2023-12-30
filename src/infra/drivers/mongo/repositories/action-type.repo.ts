import { containerTokens } from '@container';
import { NotImplementedException } from '@shared';
import { IRedisDriver } from '@infra';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import {
  IActionTypeRepo,
  IActionTypeMapper,
  ActionTypeEntity,
  ActionTypeNotFoundException,
} from '@action';

@injectable()
export class MongoActionTypeRepo implements IActionTypeRepo {
  public constructor(
    @inject(containerTokens.redisDriver) private readonly _redis: IRedisDriver,

    @inject(containerTokens.mongoActionTypeMapper)
    private readonly _actionTypeMapper: IActionTypeMapper
  ) {}

  public async save(data: ActionTypeEntity): Promise<Result<ActionTypeEntity>> {
    throw new NotImplementedException();
  }

  public async findByNumberId(id: number): Promise<Result<ActionTypeEntity>> {
    const actionType = await Result.tryAsync<any[]>(async () =>
      this._redis.getKey('action-type')
    );
    if (!actionType.success) return Result.fail(actionType.error);

    const value = actionType.toValue();

    const typeValue = value.find(v => v.type_id === id);
    if (!typeValue)
      return Result.fail(
        new ActionTypeNotFoundException(
          'Could not find action type with given ID'
        )
      );

    const convertedType = this._actionTypeMapper.fromPersistence(typeValue);
    if (!convertedType.success) return Result.fail(convertedType.error);
    const convertedTypeValue = convertedType.toValue();

    return Result.ok(convertedTypeValue);
  }
}
