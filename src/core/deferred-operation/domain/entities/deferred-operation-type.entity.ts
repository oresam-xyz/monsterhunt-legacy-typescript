import { Entity } from '@shared';
import { Guard, Result } from '@shared';

export interface DeferredOperationTypeProps {
  typeId: number;
  name: string;
  event: string;
}

export class DeferredOperationTypeEntity extends Entity<DeferredOperationTypeProps> {
  private constructor(props: DeferredOperationTypeProps) {
    super(props);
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

  public toValue(): DeferredOperationTypeProps {
    return this.props;
  }

  /**
   * @returns The name of the type
   */
  public toString(): string {
    return this.props.name;
  }

  public static make(
    props: DeferredOperationTypeProps
  ): Result<DeferredOperationTypeEntity> {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'typeId', arg: props?.typeId, target: 'number' },
      { name: 'name', arg: props?.name, target: 'string' },
      { name: 'event', arg: props?.event, target: 'string' },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new DeferredOperationTypeEntity(props);

    return Result.ok(value);
  }
}
