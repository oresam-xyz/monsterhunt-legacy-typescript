import {
  ICharacterRepo,
  CharacterAggregate,
  CharacterNameVo,
} from '@character';
import { container, containerTokens } from '@container';
import { ITimePlugin, DateVo, GameVersionVo } from '@shared';
import { expect } from 'chai';
import { Types } from 'mongoose';

describe('character repo', () => {
  const repo = container.get<ICharacterRepo>(
    containerTokens.mongoCharacterRepo
  );
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  const accountId = new Types.ObjectId().toString();
  let character: CharacterAggregate;
  const charName = CharacterNameVo.make('Deliquolein').toValue();

  it('create a character', async () => {
    const created = CharacterAggregate.make({
      name: charName,
      accountId,
      createdAt: DateVo.make(timePlugin.createDate()).toValue(),
      gameVersion: GameVersionVo.make().toValue(),
    });
    expect(created.success).to.be.true;

    const saved = await repo.save(created.toValue());
    expect(saved.success).to.be.true;
    character = created.toValue();
  });

  it('fail to make a character - null', async () => {
    const character = CharacterAggregate.make(null);

    expect(character.success).to.be.false;
  });

  it('fail to make a character - partial data', async () => {
    const character = CharacterAggregate.make({
      name: null,
      accountId: new Types.ObjectId().toString(),
      createdAt: null,
      gameVersion: GameVersionVo.make().toValue(),
    });

    expect(character.success).to.be.false;
  });

  it('find a character by name', async () => {
    const found = await repo.findByName(charName.toString());

    expect(found.success).to.be.true;
  });

  it('fail to find a character by name - doesnt exist', async () => {
    const found = await repo.findByName('SkyTheSkipper');

    expect(found.success).to.be.false;
  });

  it('update a character name', async () => {
    character.updateName('Goliathsboy');
    const updated = await repo.updateOne(character);

    expect(updated.success).to.be.true;
  });

  it('fail to update a character name - null', async () => {
    const updated = await repo.updateOne(null);

    expect(updated.success).to.be.false;
  });
});
