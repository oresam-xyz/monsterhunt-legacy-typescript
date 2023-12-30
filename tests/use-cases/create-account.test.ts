import { ICreateAccountUseCase, CreateAccountDto, AccountDto } from '@account';
import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('create account use case', () => {
  const createAccount = container.get<ICreateAccountUseCase>(
    containerTokens.createAccountUseCase
  );
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  const discordId = generator.discordId();

  it('create an account', async () => {
    const created = await createAccount.execute(
      new CreateAccountDto(
        generator.username(),
        discordId,
        PlatformTypes.DISCORD
      )
    );

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(AccountDto);
  });

  it('fail to create an account - already exists', async () => {
    const created = await createAccount.execute(
      new CreateAccountDto(
        generator.username(),
        discordId,
        PlatformTypes.DISCORD
      )
    );

    expect(created.success).to.be.false;
  });

  it('fail to make an account - null', async () => {
    const created = await createAccount.execute(null);

    expect(created.success).to.be.false;
  });
});
