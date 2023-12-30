import { Entity } from '@shared';
import { Guard, Result } from '@shared';

export class ActionTypeEntityProps {
  typeId: number;
  name: string;
  event: string;
  message: string;
}

export class ActionTypeEntity extends Entity<ActionTypeEntityProps> {
  private constructor(props: ActionTypeEntityProps) {
    super(props);
  }

  /**
   * @returns The name of this action type
   */
  public toString() {
    return this.props.name;
  }

  public toValue(): ActionTypeEntityProps {
    return this.props;
  }

  get typeId(): number {
    return this.props.typeId;
  }

  get name(): string {
    return this.props.name;
  }

  get event(): string {
    return this.props.event;
  }

  get message(): string {
    return this.props.message;
  }

  public static make(props: ActionTypeEntityProps): Result<ActionTypeEntity> {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'typeId', arg: props.typeId, target: 'number' },
      { name: 'name', arg: props.name, target: 'string' },
      { name: 'message', arg: props.message, target: 'string' },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new ActionTypeEntity(props);

    return Result.ok(value);
  }
}
