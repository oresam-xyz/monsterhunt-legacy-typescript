import {
  DateVo,
  DiscordIdVo,
  Entity,
  Guard,
  Result,
  UniqueEntityId,
} from '@shared';

export interface HuntingGroundProps {
  settlementId: UniqueEntityId;
  discordId: DiscordIdVo;
  createdAt: DateVo;
}

/**
 * A hunting ground is a location which allows characters to hunt for monsters.
 * Monsters spawn in these hunting grounds.
 * Hunting grounds are directly related to settlements and "channels" on the chat platforms
 */
export class HuntingGroundEntity extends Entity<HuntingGroundProps> {
  private constructor(props: HuntingGroundProps, id?: UniqueEntityId) {
    super(props, id);
  }

  public static make(
    props: HuntingGroundProps,
    id?: UniqueEntityId
  ): Result<HuntingGroundEntity> {
    const validProps = Guard.againstInvalidTypeBulk([
      {
        name: 'settlementId',
        arg: props?.settlementId,
        target: UniqueEntityId,
      },
      { name: 'discordId', arg: props?.discordId, target: DiscordIdVo },
      { name: 'createdAt', arg: props?.createdAt, target: DateVo },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new HuntingGroundEntity(props, id);

    return Result.ok(value);
  }
}
