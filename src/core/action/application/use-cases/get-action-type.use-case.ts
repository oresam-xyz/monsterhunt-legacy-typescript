import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { ActionTypeDto } from '../dto';
import { IActionTypeRepo } from '../interfaces';

export interface IGetActionTypeUseCase
  extends IUseCase<number, ActionTypeDto> {}

@injectable()
export class GetActionTypeUseCase implements IGetActionTypeUseCase {
  public constructor(
    @inject(containerTokens.mongoActionTypeRepo)
    private readonly _actionTypeRepo: IActionTypeRepo
  ) {}

  public async execute(data?: number): Promise<Result<ActionTypeDto>> {
    const actionType = await this._actionTypeRepo.findByNumberId(data);
    if (!actionType.success) return Result.fail(actionType.error);

    const dto = ActionTypeDto.to(actionType.toValue());
    if (!dto.success) return Result.fail(dto.error);

    return Result.ok(dto.toValue());
  }
}
