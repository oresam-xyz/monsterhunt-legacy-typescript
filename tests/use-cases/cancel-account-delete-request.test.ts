import { container, containerTokens } from '@container';
import { expect } from 'chai';
import { PlatformTypes } from '@types';
import {
  ICancelAccountDeleteRequestUseCase,
  AccountDto,
  ICreateAccountUseCase,
  CreateAccountDto,
  IRequestAccountDeletionUseCase,
} from '@account';
import { IGeneratorPlugin } from '@shared';
import { DeferredOperationModel } from '@infra';

describe('cancel account delete request', async () => {
  const cancelDel = container.get<ICancelAccountDeleteRequestUseCase>(
    containerTokens.cancelAccountDeleteRequestUseCase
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

  it('fail to cancel request - no request', async () => {
    const request = await cancelDel.execute(account.id);

    expect(request.success).to.be.false;
  });

  it('fail to cancel del - null', async () => {
    const cancelled = await cancelDel.execute(null);

    expect(cancelled.success).to.be.false;
  });

  it('fail to cancel del - invalid id', async () => {
    const cancelled = await cancelDel.execute('69420');

    expect(cancelled.success).to.be.false;
  });

  it('cancel deletion request', async () => {
    const reqDel = container.get<IRequestAccountDeletionUseCase>(
      containerTokens.requestAccountDeletionUseCase
    );
    await reqDel.execute(account.id);

    const cancelled = await cancelDel.execute(account.id);

    expect(cancelled.success).to.be.true;
  });

  after(async () => {
    await DeferredOperationModel.deleteMany({});
  });
});
