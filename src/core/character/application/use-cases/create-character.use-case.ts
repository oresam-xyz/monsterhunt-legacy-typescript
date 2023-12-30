import { IGetAccountUseCase, IAccountRepo, AccountDto } from '@account';
import { ICreateActionUseCase, CreateActionDto } from '@action';
import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { injectable, inject } from 'inversify';
import { ICharacterCreateAction } from '../../domain';
import { CreateCharacterDto, CharacterDto } from '../dto';
import {
  NoSlotsRemainingException,
  CharacterAlreadyExistsException,
} from '../../exceptions';
import { ICharacterRepo } from '../interfaces';

export interface ICreateCharacterUseCase
  extends IUseCase<CreateCharacterDto, CharacterDto> {}

@injectable()
export class CreateCharacterUseCase implements ICreateCharacterUseCase {
  public constructor(
    @inject(containerTokens.getAccountUseCase)
    private readonly _getAcc: IGetAccountUseCase,

    @inject(containerTokens.mongoAccountRepo)
    private readonly accountRepo: IAccountRepo,

    @inject(containerTokens.mongoCharacterRepo)
    private readonly _characterRepo: ICharacterRepo,

    @inject(containerTokens.createActionUseCase)
    private readonly _createAction: ICreateActionUseCase<ICharacterCreateAction>
  ) {}

  public async execute(
    data?: CreateCharacterDto
  ): Promise<Result<CharacterDto>> {
    // get the user account and convert it to an entity
    const account = await this._getAcc.execute(data?.accountId);
    if (!account.success) return Result.fail(account.error);
    const accountEntity = AccountDto.from(account.toValue());
    if (!accountEntity.success) return Result.fail(accountEntity.error);
    const accountEntityValue = accountEntity.toValue();

    // check if the account has a slot available to take
    const availableSlot = accountEntityValue.findUnusedSlot();
    if (!availableSlot) return Result.fail(new NoSlotsRemainingException());

    // get the character and set the new slot id
    const character = CreateCharacterDto.from(data);
    if (!character.success) return Result.fail(character.error);
    const characterValue = character.toValue();
    characterValue.setSlotId(availableSlot?.id?.toString());

    // check if a character with that name already exists
    const exists = await this._characterRepo.findByName(
      characterValue.name.toString()
    );
    if (exists.success)
      return Result.fail(new CharacterAlreadyExistsException());

    // save the new character
    const saved = await this._characterRepo.save(characterValue);
    if (!saved.success) return Result.fail(saved.error);
    availableSlot.setCharacterId(characterValue?.id?.toString());

    // save the change to the accounts character slots
    const accountSave = await this.accountRepo.updateOne(accountEntityValue);
    if (!accountSave.success) return Result.fail(accountSave.error);

    // map the character to a dto
    const mapped = CharacterDto.to(characterValue);
    if (!mapped.success) return Result.fail(mapped.error);

    // create a character create action
    const action = await this._createAction.execute(
      new CreateActionDto(6, accountEntityValue?.id?.toString(), null, {
        username: accountEntityValue?.username?.toString(),
        name: characterValue?.name?.toString(),
      })
    );
    if (!action.success) return Result.fail(action.error);

    return Result.ok(mapped.toValue());
  }
}
