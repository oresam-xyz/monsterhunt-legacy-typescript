import { CharacterSlotEntity } from '@account';
import { BooleanVo, DateVo } from '@shared';
import { ValidationException } from '@shared';
import { expect } from 'chai';

describe('character slot vo', () => {
  let slot: CharacterSlotEntity;

  it('make a character slot', () => {
    const created = CharacterSlotEntity.make({
      active: BooleanVo.make().toValue(),
      createdAt: DateVo.make(new Date()).toValue(),
    });

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(CharacterSlotEntity);
    slot = createdValue;
  });

  it('make a default character slot', () => {
    const created = CharacterSlotEntity.make(null);

    expect(created.success).to.be.true;
    expect(created.toValue()).to.be.instanceOf(CharacterSlotEntity);
  });

  it('fail to make a character slot - partial values', () => {
    const created = CharacterSlotEntity.make({
      active: BooleanVo.make().toValue(),
      createdAt: null,
    });

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });
});
