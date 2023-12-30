import { container, containerTokens } from '@container';
import { expect } from 'chai';
import { PlatformTypes } from '@types';
import {
  IRequestAccountDeletionUseCase,
  AccountDto,
  ICreateAccountUseCase,
  CreateAccountDto,
  AlreadyRequestedAccountDeletionException,
} from '@account';
import { ITimePlugin, IGeneratorPlugin } from '@shared';
import {
  IEndCompletedOperationsUseCase,
  IGetCompletedOperationsUseCase,
} from '@def-op';
import { DeferredOperationModel } from '@infra';

describe('request account delete use case', () => {
  const reqDel = container.get<IRequestAccountDeletionUseCase>(
    containerTokens.requestAccountDeletionUseCase
  );
  const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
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

  it('request to delete an account', async () => {
    const request = await reqDel.execute(account.id);

    expect(request.success).to.be.true;
  });

  it('fail to request delete - already has a request', async () => {
    const request = await reqDel.execute(account.id);

    expect(request.success).to.be.false;
    expect(request.error).to.be.instanceOf(
      AlreadyRequestedAccountDeletionException
    );
  });

  it('fail to request delete - null', async () => {
    const request = await reqDel.execute(null);

    expect(request.success).to.be.false;
  });

  it('end the operation after the deletion period', async () => {
    const endCompleted = container.get<IEndCompletedOperationsUseCase>(
      containerTokens.endCompletedOperationsUseCase
    );

    timePlugin.setOffset(+process.env.REQUEST_DELETE_ACCOUNT_TIME);
    const ended = await endCompleted.execute();
    expect(ended.success).to.be.true;

    const getCompleted = container.get<IGetCompletedOperationsUseCase>(
      containerTokens.getCompletedOperationsUseCase
    );
    const completed = await getCompleted.execute();
    expect(completed.success).to.be.false;
    timePlugin.resetOffset();
  });

  after(async () => {
    await DeferredOperationModel.deleteMany({});
  });
});
