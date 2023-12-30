import { container, containerTokens } from '@container';
import { Result, DateVo, GameVersionVo, ITimePlugin } from '@shared';
import {
  CommandLogEntity,
  CommandKeyVo,
  CommandUseResponseVo,
} from '../../domain';

export class CreateCommandLogDto {
  public constructor(
    public readonly accountId: string,
    public readonly key: string,
    public readonly usage: string,
    public readonly responseTime: number,
    public readonly error?: string
  ) {}

  public static from(data: CreateCommandLogDto): Result<CommandLogEntity> {
    const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
    const usedAt = DateVo.make(timePlugin.createDate());
    const commandKey = CommandKeyVo.make(data?.key);
    const response = CommandUseResponseVo.make({
      error: data?.error,
      time: data?.responseTime,
    });

    const combined = Result.combine(usedAt, commandKey, response);
    if (!combined.success) return Result.fail(combined.error);

    return CommandLogEntity.make({
      accountId: data?.accountId,
      usedAt: usedAt.toValue(),
      commandKey: commandKey.toValue(),
      usage: data?.usage,
      response: response.toValue(),
      gameVersion: GameVersionVo.make().toValue(),
    });
  }
}
