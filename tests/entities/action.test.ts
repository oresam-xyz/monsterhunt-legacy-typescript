import { ActionEntity, ActionTypeEntity } from '@action';
import { DateVo, GameVersionVo } from '@shared';
import { expect } from 'chai';

interface ITestData {
  test: string;
}

describe('action aggregate', () => {
  let action: ActionEntity<ITestData>;
  let actionType: ActionTypeEntity;

  it('make an action', () => {
    const created = ActionEntity.make({
      typeId: 1,
      accountId: '3290ir9i3r90i20r932ir09i',
      data: {
        test: 'testing',
      },
      createdAt: DateVo.make(new Date()).toValue(),
      gameVersion: GameVersionVo.make().toValue(),
    });

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(ActionEntity);

    action = createdValue;
  });

  it('set an action type', () => {
    const created = ActionTypeEntity.make({
      typeId: 1,
      name: 'Test',
      event: 'testEvent',
      message: '{test} is cool',
    });

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(ActionTypeEntity);

    action.setActionType(createdValue);
    actionType = createdValue;
  });

  it('fail to set action type - already exists', () => {
    expect(action.setActionType.call(this, actionType)).to.throw;
  });

  it('fail to make an action - null', () => {
    const created = ActionEntity.make(null);

    expect(created.success).to.be.false;
  });
});
