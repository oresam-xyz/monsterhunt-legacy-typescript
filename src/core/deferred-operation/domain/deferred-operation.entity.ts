import { DateVo, Entity, UniqueEntityId } from '@shared';
import { Guard, Result } from '@shared';
import { DeferredOperationTypeEntity } from './entities';

export interface DeferredOperationProps<OperationData> {
  type?: DeferredOperationTypeEntity;
  typeId: number;
  accountId: string;
  characterId?: string;
  data: OperationData;
  startedAt: DateVo;
  completesAt: DateVo;
}

export class DeferredOperationEntity<OperationData> extends Entity<
  DeferredOperationProps<OperationData>
> {
  private constructor(
    props: DeferredOperationProps<OperationData>,
    id?: UniqueEntityId
  ) {
    super(props, id);
  }

  get type(): DeferredOperationTypeEntity {
    return this.props.type;
  }

  get typeId(): number {
    return this.props.typeId;
  }

  get accountId(): string {
    return this.props.accountId;
  }

  get characterId(): string {
    return this.props?.characterId;
  }

  get data(): OperationData {
    return this.props.data;
  }

  get startedAt(): DateVo {
    return this.props.startedAt;
  }

  get completesAt(): DateVo {
    return this.props.completesAt;
  }

  public toValue(): DeferredOperationProps<OperationData> {
    return this.props;
  }

  public toData(): OperationData {
    return this.props.data;
  }

  /**
   * Make a new instance of a deferred operation
   * @param props The properties of this operation
   * @returns DeferredOperation
   */
  public static make<OperationData>(
    props: DeferredOperationProps<OperationData>,
    id?: UniqueEntityId
  ): Result<DeferredOperationEntity<OperationData>> {
    const validProps = Guard.againstInvalidTypeBulk([
      {
        name: 'accountId',
        arg: props?.accountId,
        target: 'string',
      },
      {
        name: 'characterId',
        arg: props?.characterId,
        target: 'string',
        optional: true,
      },
      { name: 'startedAt', arg: props?.startedAt, target: DateVo },
      { name: 'completesAt', arg: props?.completesAt, target: DateVo },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new DeferredOperationEntity(props, id);

    return Result.ok(value);
  }

  /**
   * Update the data for this operation
   * @param data The new data to replace the old data with
   * @returns OperationData
   */
  public updateData(data: OperationData): Result<OperationData> {
    const validData = Guard.againstNullOrUndefined('data', data);
    if (!validData.success) return Result.fail(validData.error);

    this.props.data = data;

    return Result.ok(data);
  }

  /**
   * Assign the type for this deferred operation
   * @param type The type to assign to the operation
   */
  public setType(type: DeferredOperationTypeEntity): void {
    this.props.type = type;
  }
}
