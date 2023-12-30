import { containerTokens } from '@container';
import { NotImplementedException } from '@shared';
import { IRedisDriver } from '@infra';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import {
  IDeferredOperationTypeRepo,
  IDeferredOperationTypeMapper,
  DeferredOperationTypeEntity,
  OperationTypeNotFoundException,
} from '@def-op';
import { IDeferredOperationTypeModel } from '../models';

@injectable()
export class DeferredOperationTypeRepo implements IDeferredOperationTypeRepo {
  public constructor(
    @inject(containerTokens.mongoDeferredOperationTypeMapper)
    private readonly _deferredOperationTypeMapper: IDeferredOperationTypeMapper,

    @inject(containerTokens.redisDriver)
    private readonly _redisDriver: IRedisDriver
  ) {}

  public async save(
    data: DeferredOperationTypeEntity
  ): Promise<Result<DeferredOperationTypeEntity>> {
    throw new NotImplementedException();
  }

  public async findOneByTypeId(
    id: number
  ): Promise<Result<DeferredOperationTypeEntity>> {
    const types = await this._redisDriver.getKey<IDeferredOperationTypeModel[]>(
      'deferred_operation_type'
    );
    const type = types.find(t => t.type_id === id);
    if (!type)
      return Result.fail(
        new OperationTypeNotFoundException(
          `No operation type with id "${id}" exists`
        )
      );

    const mapped = this._deferredOperationTypeMapper.fromPersistence(type);
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
