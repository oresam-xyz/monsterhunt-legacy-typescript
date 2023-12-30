import { DeferredOperationDto } from '@def-op';
import { Result } from '@shared';
import { ICreateReminderOperation } from '../../domain';

export class ReminderDto {
  public constructor(
    public readonly accountId: string,
    public readonly operationId: string,
    public readonly message: string,
    public readonly completesAt: Date
  ) {}

  public static from(
    operation: DeferredOperationDto<ICreateReminderOperation>
  ): Result<ReminderDto> {
    const value = new ReminderDto(
      operation?.accountId,
      operation.id.toString(),
      operation.data.message,
      operation?.completesAt
    );

    return Result.ok(value);
  }

  public static fromMany(
    operations: DeferredOperationDto<any>[]
  ): Result<ReminderDto[]> {
    const dtos: ReminderDto[] = [];

    for (const operation of operations) {
      const dto = ReminderDto.from(operation);
      if (!dto.success) return Result.fail(dto.error);
      dtos.push(dto.toValue());
    }

    return Result.ok(dtos);
  }
}
