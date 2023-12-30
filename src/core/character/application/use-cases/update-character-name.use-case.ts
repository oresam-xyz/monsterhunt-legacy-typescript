import { IGetAccountUseCase } from '@account';
import { ICreateActionUseCase, CreateActionDto } from '@action';
import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { injectable, inject } from 'inversify';
import { ICharacterNameUpdateAction } from '../../domain';
import { UpdateCharacterNameDto, CharacterDto } from '../dto';
import { CharacterAlreadyExistsException } from '../../exceptions';
import { ICharacterRepo } from '../interfaces';
import { IGetCharacterUseCase } from './get-character.use-case';

export interface IUpdateCharacterNameUseCase
  extends IUseCase<UpdateCharacterNameDto, CharacterDto> {}

@injectable()
export class UpdateCharacterNameUseCase implements IUpdateCharacterNameUseCase {
  public constructor(
    @inject(containerTokens.getAccountUseCase)
    private readonly _getAccount: IGetAccountUseCase,

    @inject(containerTokens.getCharacterUseCase)
    private _getCharacter: IGetCharacterUseCase,

    @inject(containerTokens.mongoCharacterRepo)
    private readonly _characterRepo: ICharacterRepo,

    @inject(containerTokens.createActionUseCase)
    private readonly _createAction: ICreateActionUseCase<ICharacterNameUpdateAction>
  ) {}

  public async execute(
    data?: UpdateCharacterNameDto
  ): Promise<Result<CharacterDto>> {
    // check that the character exists
    const character = await this._getCharacter.execute(data?.characterId);
    if (!character.success) return Result.fail(character.error);

    const characterEntity = CharacterDto.from(character.toValue());
    if (!characterEntity.success) return Result.fail(characterEntity.error);
    const characterEntityValue = characterEntity.toValue();
    const oldName = characterEntityValue.name;

    const account = await this._getAccount.execute(
      characterEntityValue.accountId
    );
    if (!account.success) return Result.fail(account.error);
    const accountValue = account.toValue();

    const updated = characterEntityValue.updateName(data?.name);
    if (!updated.success) return Result.fail(updated.error);

    const nameExists = await this._characterRepo.findByName(
      updated.toValue().toString()
    );
    if (nameExists.success)
      return Result.fail(new CharacterAlreadyExistsException());

    const saved = await this._characterRepo.updateOne(characterEntityValue);
    if (!saved.success) return Result.fail(saved.error);

    const mapped = CharacterDto.to(characterEntityValue);
    if (!mapped.success) return Result.fail(mapped.error);

    // TODO create update record on character
    const action = await this._createAction.execute(
      new CreateActionDto(7, accountValue.id, null, {
        username: accountValue.username,
        name: [oldName.toString(), characterEntityValue.name.toString()],
      })
    );
    if (!action.success) return Result.fail(action.error);

    return Result.ok(mapped.toValue());
  }
}
