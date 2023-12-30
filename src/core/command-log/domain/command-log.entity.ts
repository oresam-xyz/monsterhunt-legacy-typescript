import { DateVo, Entity, GameVersionVo, UniqueEntityId } from '@shared';
import { Guard, Result } from '@shared';
import { CommandKeyVo, CommandUseResponseVo } from './value-objects';

export interface CommandLogProps {
  accountId: string;
  usedAt: DateVo;
  commandKey: CommandKeyVo;
  usage?: string;
  response: CommandUseResponseVo;
  gameVersion: GameVersionVo;
}

export class CommandLogEntity extends Entity<CommandLogProps> {
  private constructor(props: CommandLogProps, id?: UniqueEntityId) {
    super(props, id);
  }

  get accountId(): string {
    return this.props.accountId;
  }

  get usedAt(): DateVo {
    return this.props.usedAt;
  }

  get commandKey(): CommandKeyVo {
    return this.props.commandKey;
  }

  get usage(): string {
    return this.props.usage;
  }

  get response(): CommandUseResponseVo {
    return this.props.response;
  }

  get version(): GameVersionVo {
    return this.props.gameVersion;
  }

  public static make(
    props: CommandLogProps,
    id?: UniqueEntityId
  ): Result<CommandLogEntity> {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'accountId', arg: props?.accountId, target: 'string' },
      { name: 'usedAt', arg: props?.usedAt, target: DateVo },
      { name: 'commandKey', arg: props?.commandKey, target: CommandKeyVo },
      { name: 'response', arg: props?.response, target: CommandUseResponseVo },
      { name: 'version', arg: props?.gameVersion, target: GameVersionVo },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new CommandLogEntity(props, id);

    return Result.ok(value);
  }

  /**
   * Scrub the usage of a command if the user does not want to be tracked
   */
  public scrubUsage(): void {
    this.props.usage = null;
  }
}
