import {
  IGetAccountUseCase,
  AccountDto,
  ICreateAccountUseCase,
  CreateAccountDto,
} from '@account';
import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('get account use case', async () => {
  const getAccount = container.get<IGetAccountUseCase>(
    containerTokens.getAccountUseCase
  );
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  let account: AccountDto;

  before(async () => {
    const createAccount = container.get<ICreateAccountUseCase>(
      containerTokens.createAccountUseCase
    );
    const created = await createAccount.execute(
      new CreateAccountDto(
        generator.username(),
        generator.discordId(),
        PlatformTypes.DISCORD
      )
    );

    expect(created.success).to.be.true;
    account = created.toValue();
  });

  it('find an account by service id', async () => {
    const found = await getAccount.execute(account.id);

    expect(found.success).to.be.true;
    const foundValue = found.toValue();
    expect(foundValue).to.be.instanceOf(AccountDto);
    expect(foundValue.id).to.equal(account.id);
  });

  it('find an account by discord id', async () => {
    const found = await getAccount.execute(account.discordId);

    expect(found.success).to.be.true;
    const foundValue = found.toValue();
    expect(foundValue).to.be.instanceOf(AccountDto);
    expect(foundValue.discordId).to.equal(account.discordId);
  });

  it('fail to find account - not exist', async () => {
    const found = await getAccount.execute('69420');

    expect(found.success).to.be.false;
  });

  it('fail to find an account - null', async () => {
    const found = await getAccount.execute(null);

    expect(found.success).to.be.false;
  });
});
