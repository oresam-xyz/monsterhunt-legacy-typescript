import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { IGetAccountUseCase } from '@account';
import { CreateOrUpdateCooldownDto, CooldownDto } from '../dtos';
import { ICooldownMapper, ICooldownRepo } from '../interfaces';

export interface IUpdateCooldownUseCase
  extends IUseCase<CreateOrUpdateCooldownDto, CooldownDto> {}

@injectable()
export class UpdateCooldownUseCase implements IUpdateCooldownUseCase {
  public constructor(
    @inject(containerTokens.mongoCooldownMapper)
    private readonly _cooldownMapper: ICooldownMapper,

    @inject(containerTokens.mongoCooldownRepo)
    private readonly _cooldownRepo: ICooldownRepo,

    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccountUseCase: IGetAccountUseCase
  ) {}

  public async execute(
    data?: CreateOrUpdateCooldownDto
  ): Promise<Result<CooldownDto>> {
    const account = await this._getAccountUseCase.execute(data?.accountId);
    if (!account.success) return Result.fail(account.error);

    const cooldown = CreateOrUpdateCooldownDto.from(data);
    if (!cooldown.success) return Result.fail(cooldown.error);
    const cooldownValue = cooldown.toValue();

    const saved = await this._cooldownRepo.save(cooldownValue);
    if (!saved.success) return Result.fail(saved.error);

    const mapped = CooldownDto.to(cooldownValue);
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
