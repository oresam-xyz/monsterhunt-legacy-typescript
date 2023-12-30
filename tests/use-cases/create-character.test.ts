import {
  ICreateAccountUseCase,
  IGetAccountUseCase,
  AccountDto,
  CreateAccountDto,
} from '@account';
import {
  ICreateCharacterUseCase,
  IGetCharacterUseCase,
  IGetAccountCharactersUseCase,
  CharacterDto,
  CreateCharacterDto,
  NoSlotsRemainingException,
  CharacterAlreadyExistsException,
} from '@character';
import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('create character use case', () => {
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  const createAcc = container.get<ICreateAccountUseCase>(
    containerTokens.createAccountUseCase
  );
  const getAcc = container.get<IGetAccountUseCase>(
    containerTokens.getAccountUseCase
  );
  const createCharacter = container.get<ICreateCharacterUseCase>(
    containerTokens.createCharacterUseCase
  );
  const getCharacter = container.get<IGetCharacterUseCase>(
    containerTokens.getCharacterUseCase
  );
  const listChars = container.get<IGetAccountCharactersUseCase>(
    containerTokens.getAccountCharactersUseCase
  );
  let account: AccountDto;
  let account2: AccountDto;
  let character: CharacterDto;

  before(async () => {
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

  it('create a character', async () => {
    const created = await createCharacter.execute(
      new CreateCharacterDto(generator.username(), account.id)
    );

    expect(created.success).to.be.true;
    const value = created.toValue();
    expect(value).to.be.instanceOf(CharacterDto);
    character = value;

    const found = await getCharacter.execute(character.id);
    expect(found.success).to.be.true;
  });

  it('list all account characters', async () => {
    const found = await listChars.execute(account.id);

    expect(found.success).to.be.true;
    expect(found.toValue().length).to.equal(1);
  });

  it('fail list all account characters - invalid id', async () => {
    const found = await listChars.execute('69420');

    expect(found.success).to.be.false;
  });

  it('fail to create a character - not enough slots', async () => {
    const created = await createCharacter.execute(
      new CreateCharacterDto(generator.username(), account.id)
    );

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(NoSlotsRemainingException);
  });

  before(async () => {
    const created = await createAcc.execute(
      new CreateAccountDto(
        generator.username(),
        generator.discordId(),
        PlatformTypes.DISCORD
      )
    );

    expect(created.success).to.be.true;
    account2 = created.toValue();
  });

  it('fail to create a character - already exists (same case)', async () => {
    const created = await createCharacter.execute(
      new CreateCharacterDto(character.name, account2.id)
    );

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(CharacterAlreadyExistsException);
  });

  it('fail to create a character - already exists (lower case)', async () => {
    const created = await createCharacter.execute(
      new CreateCharacterDto(character.name.toLowerCase(), account2.id)
    );

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(CharacterAlreadyExistsException);
  });

  it('fail to create a character - already exists (upper case)', async () => {
    const created = await createCharacter.execute(
      new CreateCharacterDto(character.name.toUpperCase(), account2.id)
    );

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(CharacterAlreadyExistsException);
  });

  it('fail to create a character - invalid account id', async () => {
    const created = await createCharacter.execute(
      new CreateCharacterDto(generator.username(), '69420')
    );

    expect(created.success).to.be.false;
  });

  it('fail to create a character - null', async () => {
    const created = await createCharacter.execute(null);

    expect(created.success).to.be.false;
  });
});
