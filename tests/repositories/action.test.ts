import {
  IActionRepo,
  IActionTypeRepo,
  ActionEntity,
  ActionTypeEntity,
} from '@action';
import { container, containerTokens } from '@container';
import { DateVo, GameVersionVo } from '@shared';
import { expect } from 'chai';
import { Types } from 'mongoose';

interface ITestData {
  test: string;
}

describe('action repositories', () => {
  const actionRepo = container.get<IActionRepo<ITestData>>(
    containerTokens.mongoActionRepo
  );
  const actionTypeRepo = container.get<IActionTypeRepo>(
    containerTokens.mongoActionTypeRepo
  );
  let action: ActionEntity<ITestData>;
  let accountId = new Types.ObjectId().toString();

  it('create a new action', async () => {
    const created = ActionEntity.make<ITestData>({
      typeId: 1,
      accountId,
      data: {
        test: 'testing',
      },
      createdAt: DateVo.make(new Date()).toValue(),
      gameVersion: GameVersionVo.make().toValue(),
    });

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    createdValue.setActionType(
      ActionTypeEntity.make({
        typeId: 1,
        name: 'Test Event',
        event: 'testEvent',
        message: '{test} is cool',
      }).toValue()
    );

    const saved = await actionRepo.save(createdValue);
    expect(saved.success).to.be.true;
    const savedValue = saved.toValue();
    expect(savedValue).to.be.instanceOf(ActionEntity);
    expect(savedValue.isNew).to.be.false;

    action = createdValue;
  });

  it('fail to create entity - already exists', async () => {
    const saved = await actionRepo.save(action);

    expect(saved.success).to.be.false;
  });

  it('find action type', async () => {
    const actionType = await actionTypeRepo.findByNumberId(1);

    expect(actionType.success).to.be.true;
  });

  it('fail to find action type - id not exist', async () => {
    const actionType = await actionTypeRepo.findByNumberId(99999);

    expect(actionType.success).to.be.false;
  });

  it('fail to find action type - null', async () => {
    const actionType = await actionTypeRepo.findByNumberId(null);

    expect(actionType.success).to.be.false;
  });

  it('delete all account actions', async () => {
    const deleted = await actionRepo.deleteManyByAccount(accountId);

    expect(deleted.success).to.be.true;
    expect(deleted.toValue()).to.equal(1);
  });

  it('fail delete all account actions - invalid account id', async () => {
    const deleted = await actionRepo.deleteManyByAccount('69420');

    expect(deleted.success).to.be.false;
  });
});
