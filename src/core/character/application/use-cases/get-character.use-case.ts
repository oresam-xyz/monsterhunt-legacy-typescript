import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { CharacterDto } from '../dto';
import { ICharacterRepo } from '../interfaces';

export interface IGetCharacterUseCase extends IUseCase<string, CharacterDto> {}

@injectable()
export class GetCharacterUseCase implements IGetCharacterUseCase {
  public constructor(
    @inject(containerTokens.mongoCharacterRepo)
    private readonly _characterRepo: ICharacterRepo
  ) {}

  public async execute(data?: string): Promise<Result<CharacterDto>> {
    const character = await this._characterRepo.findOne(data);
    if (!character.success) return Result.fail(character.error);

    const mapped = CharacterDto.to(character.toValue());
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
