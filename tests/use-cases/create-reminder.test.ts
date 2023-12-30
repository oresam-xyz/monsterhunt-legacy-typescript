import { AccountDto, ICreateAccountUseCase, CreateAccountDto } from '@account';
import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import {
  ICreateReminderUseCase,
  IListRemindersByAccountUseCase,
  CreateReminderDto,
  ReminderDto,
  MaxActiveRemindersException,
} from '@reminder';
import { PlatformTypes } from '@types';
import { expect } from 'chai';
import { DeferredOperationModel } from '@infra';

describe('create reminder use case', () => {
  const createReminder = container.get<ICreateReminderUseCase>(
    containerTokens.createReminderUseCase
  );
  const listReminders = container.get<IListRemindersByAccountUseCase>(
    containerTokens.listRemindersByAccountUseCase
  );
  let account: AccountDto;

  before(async () => {
    const createAcc = container.get<ICreateAccountUseCase>(
      containerTokens.createAccountUseCase
    );
    const generator = container.get<IGeneratorPlugin>(
      containerTokens.generatorPlugin
    );
    const created = await createAcc.execute(
      new CreateAccountDto(
        generator.username(),
        generator.discordId(),
        PlatformTypes.DISCORD
      )
    );

    expect(created.success).to.be.true;
    account = created.toValue();
  });

  it('create a reminder', async () => {
    const created = await createReminder.execute(
      new CreateReminderDto(account.id, '1d', 'collect daily reward')
    );

    expect(created.success).to.be.true;
    expect(created.toValue()).to.be.instanceOf(ReminderDto);
  });

  it('fail to create a reminder - invalid time', async () => {
    const created = await createReminder.execute(
      new CreateReminderDto(account.id, '1j', 'collect daily reward')
    );

    expect(created.success).to.be.false;
  });

  it('fail to create a reminder - invalid account id', async () => {
    const created = await createReminder.execute(
      new CreateReminderDto('69420', '1j', 'collect daily reward')
    );

    expect(created.success).to.be.false;
  });

  it('fail to create a reminder - null', async () => {
    const created = await createReminder.execute(null);

    expect(created.success).to.be.false;
  });

  it('fail to create a reminder - short message', async () => {
    const created = await createReminder.execute(
      new CreateReminderDto('69420', '1d', 'co')
    );

    expect(created.success).to.be.false;
  });

  it('fail to create a reminder - long message', async () => {
    const created = await createReminder.execute(
      new CreateReminderDto(
        '69420',
        '1d',
        'tikwo0e-di-0i0-3i0-i0-2ir0i32rpoj32rj;kjaiojdiowajiadj90awdiwa90di0-i-032op3kjrklaskadkpowakpoawkdawd'
      )
    );

    expect(created.success).to.be.false;
  });

  it('fail to create reminders - too many', async () => {
    // there will already be one reminder from previous tests, so this will always fail
    for (let i = 0; i <= +process.env.MAX_ACTIVE_REMINDERS; i++) {
      const reminder = await createReminder.execute(
        new CreateReminderDto(account.id, '1d', 'useful reminder')
      );
      if (i !== 15) continue;
      // once it reaches the last once, expect the result to be a failure because it has reached the max
      expect(reminder.success).to.be.false;
      expect(reminder.error).to.be.instanceOf(MaxActiveRemindersException);
    }
  });

  it('list reminders by account', async () => {
    const found = await listReminders.execute(account.id);

    expect(found.success).to.be.true;
    const foundValues = found.toValue();
    expect(foundValues.length).to.greaterThanOrEqual(1);

    for (const value of foundValues) {
      expect(value).to.be.instanceOf(ReminderDto);
    }
  });

  it('fail to list reminders - invalid id', async () => {
    const found = await listReminders.execute('69420');

    expect(found.success).to.be.false;
  });

  it('fail to list reminders - null', async () => {
    const found = await listReminders.execute(null);

    expect(found.success).to.be.false;
  });

  after(async () => {
    await DeferredOperationModel.deleteMany({});
  });
});
