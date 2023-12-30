import {
  ICharacterMapper,
  ICharacterRepo,
  ICreateCharacterUseCase,
  CreateCharacterUseCase,
  IGetCharacterUseCase,
  GetCharacterUseCase,
  IUpdateCharacterNameUseCase,
  UpdateCharacterNameUseCase,
  IGetAccountCharactersUseCase,
  GetAccountCharactersUseCase,
} from '@character';
import { MongoCharacterRepo } from '@infra';
import { ContainerModule, interfaces } from 'inversify';
import { MongoCharacterMapper } from 'src/infra/drivers/mongo/mappers/character.mapper';
import { characterTokens } from '../tokens';

export const characterModule = new ContainerModule((bind: interfaces.Bind) => {
  bind<ICharacterMapper>(characterTokens.mongoCharacterMapper).to(
    MongoCharacterMapper
  );

  bind<ICharacterRepo>(characterTokens.mongoCharacterRepo).to(
    MongoCharacterRepo
  );

  bind<ICreateCharacterUseCase>(characterTokens.createCharacterUseCase).to(
    CreateCharacterUseCase
  );

  bind<IGetCharacterUseCase>(characterTokens.getCharacterUseCase).to(
    GetCharacterUseCase
  );

  bind<IUpdateCharacterNameUseCase>(
    characterTokens.updateCharacterNameUseCase
  ).to(UpdateCharacterNameUseCase);

  bind<IGetAccountCharactersUseCase>(
    characterTokens.getAccountCharactersUseCase
  ).to(GetAccountCharactersUseCase);
});
