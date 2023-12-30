import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { SettlementDto } from '../dto';
import { ISettlementRepo } from '../interfaces';

export interface IGetSettlementUseCase
  extends IUseCase<string, SettlementDto> {}

@injectable()
export class GetSettlementUseCase implements IGetSettlementUseCase {
  public constructor(
    @inject(containerTokens.mongoSettlementRepo)
    private readonly _settlementRepo: ISettlementRepo
  ) {}

  public async execute(data?: string): Promise<Result<SettlementDto>> {
    const found = await this._settlementRepo.findOne(data);
    if (!found.success) return Result.fail(found.error);

    const mapped = SettlementDto.to(found.toValue());
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
