import { Result } from '@shared';
import { ActionTypeEntity } from '../../domain';

export class ActionTypeDto {
  public constructor(
    public readonly typeId: number,
    public readonly name: string,
    public readonly event: string,
    public readonly message: string
  ) {}

  public static to(data: ActionTypeEntity): Result<ActionTypeDto> {
    const value = new ActionTypeDto(
      data?.typeId,
      data?.name,
      data?.event,
      data?.message
    );

    return Result.ok(value);
  }

  public static from(data: any): Result<ActionTypeEntity> {
    return ActionTypeEntity.make({
      typeId: data?.typeId,
      name: data?.name,
      event: data?.event,
      message: data?.message,
    });
  }
}
