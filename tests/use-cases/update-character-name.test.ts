import { ICreateAccountUseCase, CreateAccountDto } from '@account';
import {
  ICreateCharacterUseCase,
  IUpdateCharacterNameUseCase,
  CharacterDto,
  CreateCharacterDto,
  UpdateCharacterNameDto,
} from '@character';
import { container, containerTokens } from '@container';
import { IGeneratorPlugin } from '@shared';
import { PlatformTypes } from '@types';
import { expect } from 'chai';

describe('update character name use case', () => {
  const createAcc = container.get<ICreateAccountUseCase>(
    containerTokens.createAccountUseCase
  );
  const createChar = container.get<ICreateCharacterUseCase>(
    containerTokens.createCharacterUseCase
  );
  const updateName = container.get<IUpdateCharacterNameUseCase>(
    containerTokens.updateCharacterNameUseCase
  );
  const generator = container.get<IGeneratorPlugin>(
    containerTokens.generatorPlugin
  );
  let character: CharacterDto;
  let updateToName = 'L@rryTh3Din0saur!'; // will be LrryTh3Din0saur

  before(async () => {
    const account = await createAcc.execute(
      new CreateAccountDto(
        'El Fire Piou 597',
        generator.discordId(),
        PlatformTypes.DISCORD
      )
    );
    expect(account.success).to.be.true;
    const created = await createChar.execute(
      new CreateCharacterDto(generator.username(), account.toValue().id)
    );

    expect(created.success).to.be.true;
    character = created.toValue();
  });

  it('update the character name', async () => {
    const updated = await updateName.execute(
      new UpdateCharacterNameDto(character.id, updateToName)
    );

    expect(updated.success).to.be.true;
  });

  it('fail to update the character name - already used', async () => {
    const updated = await updateName.execute(
      new UpdateCharacterNameDto(character.id, updateToName)
    );

    expect(updated.success).to.be.false;
  });

  it('fail to update the character name - invalid character id', async () => {
    const updated = await updateName.execute(
      new UpdateCharacterNameDto('69420', updateToName)
    );

    expect(updated.success).to.be.false;
  });

  it('fail to update the character name - null', async () => {
    const updated = await updateName.execute(null);

    expect(updated.success).to.be.false;
  });
});
