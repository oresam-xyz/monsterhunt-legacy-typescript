import {
  IAnonymizeAccountUseCase,
  IGetAccountUseCase,
  AccountDto,
  ICreateAccountUseCase,
  CreateAccountDto,
} from '@account';
import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('anonymize account use case', () => {
  const anonAcc = container.get<IAnonymizeAccountUseCase>(
    containerTokens.anonymizeAccountUseCase
  );
  const getAcc = container.get<IGetAccountUseCase>(
    containerTokens.getAccountUseCase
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

  it('anonymize account', async () => {
    const anon = await anonAcc.execute(account.id);

    expect(anon.success).to.be.true;
  });

  it('fail to anon - account already anonymized', async () => {
    const anon = await anonAcc.execute(account.id);

    expect(anon.success).to.be.false;
  });

  it('fail to anon - null', async () => {
    const anon = await anonAcc.execute(null);

    expect(anon.success).to.be.false;
  });

  it('fail to anon - invalid id', async () => {
    const anon = await anonAcc.execute('69420');

    expect(anon.success).to.be.false;
  });
});
