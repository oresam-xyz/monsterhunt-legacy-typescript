import { Result, DateVo, GameVersionVo } from '@shared';
import {
  CommandLogEntity,
  CommandKeyVo,
  CommandUseResponseVo,
} from '../../domain';

export class CommandLogDto {
  public constructor(
    public readonly id: string,
    public readonly accountId: string,
    public readonly usedAt: Date,
    public readonly key: string,
    public readonly usage: string,
    public readonly responseTime: number,
    public readonly responseResult: number,
    public readonly gameVersion: string,
    public readonly error?: string
  ) {}

  public static from(data: CommandLogDto): Result<CommandLogEntity> {
    const usedAt = DateVo.make(data.usedAt);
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

  public static to(entity: CommandLogEntity): Result<CommandLogDto> {
    const value = new CommandLogDto(
      entity.id.toString(),
      entity.accountId,
      entity.usedAt.toValue(),
      entity.commandKey.toString(),
      entity.usage,
      entity.response.time,
      entity.response.result,
      entity.version.toString()
    );

    return Result.ok(value);
  }
}
