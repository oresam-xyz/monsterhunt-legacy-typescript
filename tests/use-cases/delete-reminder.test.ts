import { AccountDto, ICreateAccountUseCase, CreateAccountDto } from '@account';
import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import {
  IDeleteReminderUseCase,
  ReminderDto,
  ICreateReminderUseCase,
  CreateReminderDto,
  DeleteReminderDto,
} from '@reminder';
import { PlatformTypes } from '@types';
import { expect } from 'chai';
import { DeferredOperationModel } from '@infra';

describe('delete reminder use case', () => {
  const delReminder = container.get<IDeleteReminderUseCase>(
    containerTokens.deleteReminderUseCase
  );
  let account: AccountDto;
  let reminder: ReminderDto;

  before(async () => {
    const createAcc = container.get<ICreateAccountUseCase>(
      containerTokens.createAccountUseCase
    );
    const generator = container.get<IGeneratorPlugin>(
      containerTokens.generatorPlugin
    );
    const createReminder = container.get<ICreateReminderUseCase>(
      containerTokens.createReminderUseCase
    );

    const createdAccount = await createAcc.execute(
      new CreateAccountDto(
        generator.username(),
        generator.discordId(),
        PlatformTypes.DISCORD
      )
    );
    expect(createdAccount.success).to.be.true;
    const accountValue = createdAccount.toValue();
    account = accountValue;
    const createdReminder = await createReminder.execute(
      new CreateReminderDto(accountValue.id, '1d', 'collect daily reward')
    );
    expect(createdReminder.success).to.be.true;

    reminder = createdReminder.toValue();
  });

  it('fail to delete the operation - invalid account id', async () => {
    const deleted = await delReminder.execute(
      new DeleteReminderDto('69420', reminder.operationId)
    );

    expect(deleted.success).to.be.false;
  });

  it('fail to delete the operation - invalid operation id', async () => {
    const deleted = await delReminder.execute(
      new DeleteReminderDto(account.id, '69420')
    );

    expect(deleted.success).to.be.false;
  });

  it('fail to delete the operation - null', async () => {
    const deleted = await delReminder.execute(null);

    expect(deleted.success).to.be.false;
  });

  it('delete the reminder', async () => {
    const deleted = await delReminder.execute(
      new DeleteReminderDto(account.id, reminder.operationId)
    );

    expect(deleted.success).to.be.true;
  });

  after(async () => {
    await DeferredOperationModel.deleteMany({});
  });
});
