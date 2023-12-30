import {
  ICharacterMapper,
  CharacterAggregate,
  CharacterNameVo,
  CharacterDto,
} from '@character';
import { containerTokens } from '@container';
import { ITimePlugin, DateVo, GameVersionVo, UniqueEntityId } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { Types } from 'mongoose';
import { CharacterModel } from '../models';

@injectable()
export class MongoCharacterMapper implements ICharacterMapper {
  public constructor(
    @inject(containerTokens.timePlugin)
    private readonly _timePlugin: ITimePlugin
  ) {}

  public toPersistence(data: CharacterAggregate): Result<CharacterModel> {
    const value: CharacterModel = {
      name: data?.name.toString(),
      account_id: new Types.ObjectId(data?.accountId),
      slot_id: new Types.ObjectId(data?.slotId),
      created_at: data?.createdAt.toValue(),
      game_version: data?.gameVersion.number,
    };

    return Result.ok(value);
  }

  public fromPersistence(data: any, id?: string): Result<CharacterAggregate> {
    const name = CharacterNameVo.make(data?.name);
    const createdAt = DateVo.make(data?.created_at);
    const gameVersion = GameVersionVo.make(data?.game_version);

    const combined = Result.combine(name, createdAt, gameVersion);
    if (!combined.success) return Result.fail(combined.error);

    return CharacterAggregate.make(
      {
        slotId: data?.slot_id?.toString(),
        accountId: data?.account_id?.toString(),
        name: name.toValue(),
        createdAt: createdAt.toValue(),
        gameVersion: gameVersion.toValue(),
      },
      UniqueEntityId.make(id).toValue()
    );
  }

  public fromManyPersistence(data: any[]): Result<CharacterAggregate[]> {
    let characters: CharacterAggregate[] = [];

    for (const character of data) {
      const ent = this.fromPersistence(character, character?._id.toString());
      if (!ent.success) return Result.fail(ent.error);
      characters.push(ent.toValue());
    }

    return Result.ok(characters);
  }
}
