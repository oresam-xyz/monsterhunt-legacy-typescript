import { IGetAccountUseCase } from '@account';
import { containerTokens } from '@container';
import { IUpdateCooldownUseCase, CreateOrUpdateCooldownDto } from '@cooldown';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { CreateCommandLogDto, CommandLogDto } from '../dtos';
import { ICommandLogRepo } from '../interfaces';

export interface ICreateCommandLogUseCase
  extends IUseCase<CreateCommandLogDto, CommandLogDto> {}

@injectable()
export class CreateCommandLogUseCase implements ICreateCommandLogUseCase {
  public constructor(
    @inject(containerTokens.getAccountUseCase)
    private readonly getAccount: IGetAccountUseCase,

    @inject(containerTokens.mongoCommandLogRepo)
    private readonly _commandLogRepo: ICommandLogRepo,

    @inject(containerTokens.updateCooldownUseCase)
    private readonly _updateCooldown: IUpdateCooldownUseCase
  ) {}

  public async execute(
    data?: CreateCommandLogDto
  ): Promise<Result<CommandLogDto>> {
    const account = await this.getAccount.execute(data?.accountId);
    if (!account.success) return Result.fail(account.error);
    const accountValue = account.toValue();

    const cmdLog = CreateCommandLogDto.from(data);
    if (!cmdLog.success) return Result.fail(cmdLog.error);
    const logValue = cmdLog.toValue();

    // scrub the usage of a command before storing it
    if (accountValue.settings.general.privacy) logValue.scrubUsage();

    const saved = await this._commandLogRepo.save(logValue);
    if (!saved.success) return Result.fail(saved.error);

    // update the cooldown for this command
    const updatedCooldown = await this._updateCooldown.execute(
      new CreateOrUpdateCooldownDto(
        accountValue.id,
        logValue.commandKey.toString()
      )
    );
    if (!updatedCooldown.success) return Result.fail(updatedCooldown.error);

    const mapped = CommandLogDto.to(logValue);
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
