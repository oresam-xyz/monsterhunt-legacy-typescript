import { container, containerTokens } from '@container';
import { HuntingGroundEntity } from '@settlement';
import {
  DateVo,
  DiscordIdVo,
  IGeneratorPlugin,
  ITimePlugin,
  UniqueEntityId,
} from '@shared';
import { expect } from 'chai';
import { Types } from 'mongoose';

describe('hunting ground entity', () => {
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
  let ground: HuntingGroundEntity;

  it('create a hunting ground', () => {
    const created = HuntingGroundEntity.make({
      settlementId: UniqueEntityId.make(
        new Types.ObjectId().toString()
      ).toValue(),
      discordId: DiscordIdVo.make(generator.discordId()).toValue(),
      createdAt: DateVo.make(timePlugin.createDate()).toValue(),
    });

    expect(created.success).to.be.true;
    const value = created.toValue();
    expect(value).to.be.instanceOf(HuntingGroundEntity);
    ground = value;
  });

  it('fail to create a hunting ground - null', () => {
    const created = HuntingGroundEntity.make(null);

    expect(created.success).to.be.false;
  });

  it('fail to make a huntin ground - partial values', () => {
    const created = HuntingGroundEntity.make({
      settlementId: UniqueEntityId.make(
        new Types.ObjectId().toString()
      ).toValue(),
      discordId: null,
      createdAt: DateVo.make(timePlugin.createDate()).toValue(),
    });

    expect(created.success).to.be.false;
  });
});
