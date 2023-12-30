import { AccountDto, ICreateAccountUseCase, CreateAccountDto } from '@account';
import { IAuthenticateAccountUseCase, AuthenticateAccountDto } from '@auth';
import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('authenticate account use case', () => {
  const authAccount = container.get<IAuthenticateAccountUseCase>(
    containerTokens.authAccountUseCase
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

  it('authenticate an existing account', async () => {
    const auth = await authAccount.execute(
      new AuthenticateAccountDto(
        account.discordId,
        account.username,
        PlatformTypes.DISCORD
      )
    );

    expect(auth.success).to.be.true;
    expect(auth.toValue()).to.not.be.null;
  });

  it('authenticate new account', async () => {
    const auth = await authAccount.execute(
      new AuthenticateAccountDto(
        generator.discordId(),
        generator.username(),
        PlatformTypes.WEBSITE
      )
    );

    expect(auth.success).to.be.true;
  });

  it('fail to auth an account - null', async () => {
    const auth = await authAccount.execute(null);

    expect(auth.success).to.be.false;
  });

  it('fail to auth an account - partial details', async () => {
    const auth = await authAccount.execute(
      new AuthenticateAccountDto(
        generator.discordId(),
        null,
        PlatformTypes.DISCORD
      )
    );

    expect(auth.success).to.be.false;
  });
});
