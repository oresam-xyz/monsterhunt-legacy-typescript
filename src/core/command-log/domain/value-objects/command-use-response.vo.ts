import { ValueObject } from '@shared';
import { Guard, Result } from '@shared';

export interface CommandUseResponseProps {
  error?: string;
  time: number;
}

export class CommandUseResponseVo extends ValueObject<CommandUseResponseProps> {
  private commandResult: number;

  private constructor(props: CommandUseResponseProps) {
    super(props);
  }

  get result(): number {
    return this.commandResult;
  }

  get error(): string {
    return this.props?.error;
  }

  get time(): number {
    return this.props.time;
  }

  public static make(
    props: CommandUseResponseProps
  ): Result<CommandUseResponseVo> {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'error', arg: props?.error, target: 'string', optional: true },
      { name: 'time', arg: props?.time, target: 'number' },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const validRange = Guard.againstInvalidRange(
      'time',
      props?.time,
      1,
      200000
    );
    if (!validRange.success) return Result.fail(validRange.error);

    const value = new CommandUseResponseVo(props);
    // set the command result to failure if if there is an error
    value.commandResult = props?.error ? 0 : 1;

    return Result.ok(value);
  }
}
