import { DateVo, GameVersionVo, Entity, UniqueEntityId } from '@shared';
import { Guard, Result } from '@shared';
import { ActionTypeEntity } from './entities';

export interface ActionProps<ActionData> {
  typeId: number;
  accountId?: string;
  settlementId?: string;
  data: ActionData;
  createdAt: DateVo;
  gameVersion: GameVersionVo;
}

export class ActionEntity<ActionData> extends Entity<ActionProps<ActionData>> {
  private dataType: ActionTypeEntity;

  private constructor(props: ActionProps<ActionData>, id?: UniqueEntityId) {
    super(props, id);
  }

  get typeId(): number {
    return this.props.typeId;
  }

  get accountId(): string {
    return this.props?.accountId;
  }

  get settlementId(): string {
    return this.props?.settlementId;
  }

  get data(): ActionData {
    return this.props.data;
  }

  get createdAt(): DateVo {
    return this.props.createdAt;
  }

  get gameVersion(): GameVersionVo {
    return this.props.gameVersion;
  }

  get actionType(): ActionTypeEntity {
    return this.dataType;
  }

  /**
   * Assign this action its type
   * @param type The type to assign
   */
  public setActionType(type: ActionTypeEntity): void {
    if (this.actionType)
      throw new Error('Action already has a type at this point');
    this.dataType = type;
  }

  public static make<T>(
    props: ActionProps<T>,
    id?: UniqueEntityId
  ): Result<ActionEntity<T>> {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'typeId', arg: props?.typeId, target: 'number' },
      {
        name: 'accountId',
        arg: props?.accountId,
        target: 'string',
        optional: true,
      },
      {
        name: 'settlementId',
        arg: props?.settlementId,
        target: 'string',
        optional: true,
      },
      { name: 'data', arg: props?.data, target: 'object' },
      { name: 'createdAt', arg: props?.createdAt, target: DateVo },
      { name: 'gameVersion', arg: props?.gameVersion, target: GameVersionVo },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const hasOne = Guard.atleastOneProperty(props, [
      'accountId',
      'settlementId',
    ]);
    if (!hasOne.success) return Result.fail(hasOne.error);

    const action = new ActionEntity<T>(props, id);

    return Result.ok(action);
  }
}
