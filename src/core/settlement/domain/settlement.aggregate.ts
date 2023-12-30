import { DiscordIdVo, DateVo, AggregateRoot, UniqueEntityId } from '@shared';
import { Guard, Result } from '@shared';
import { SettlementNameVo } from './value-objects';

export interface SettlementProps {
  name: SettlementNameVo;
  discordId: DiscordIdVo;
  createdAt: DateVo;
}

export class SettlementAggregate extends AggregateRoot<SettlementProps> {
  private constructor(props: SettlementProps, id?: UniqueEntityId) {
    super(props, id);
  }

  get name(): SettlementNameVo {
    return this.props.name;
  }

  get discordId(): DiscordIdVo {
    return this.props.discordId;
  }

  get createdAt(): DateVo {
    return this.props.createdAt;
  }

  public toString(): string {
    return this.props.name.toString();
  }

  public static make(props: SettlementProps, id?: UniqueEntityId) {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'name', arg: props?.name, target: SettlementNameVo },
      { name: 'discordId', arg: props?.discordId, target: DiscordIdVo },
      { name: 'createdAt', arg: props?.createdAt, target: DateVo },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new SettlementAggregate(props, id);

    return Result.ok(value);
  }
}
