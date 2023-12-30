import { Result } from '@shared';
import { DeferredOperationTypeEntity } from '../../domain';

export class DeferredOperationTypeDto {
  public constructor(
    public readonly typeId: number,
    public readonly name: string,
    public readonly event: string
  ) {}

  public static to(
    entity: DeferredOperationTypeEntity
  ): Result<DeferredOperationTypeDto> {
    const value = new DeferredOperationTypeDto(
      entity.typeId,
      entity.name,
      entity.event
    );

    return Result.ok(value);
  }
}
