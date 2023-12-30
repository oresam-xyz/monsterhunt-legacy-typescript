import { ICreateActionUseCase, CreateActionDto } from '@action';
import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { injectable, inject } from 'inversify';
import { ICreateSettlmentAction } from '../../domain';
import { CreateSettlementDto, SettlementDto } from '../dto';
import { SettlementAlreadyExistsException } from '../../exceptions';
import { ISettlementRepo } from '../interfaces';

export interface ICreateSettlementUseCase
  extends IUseCase<CreateSettlementDto, SettlementDto> {}

@injectable()
export class CreateSettlementUseCase implements ICreateSettlementUseCase {
  public constructor(
    @inject(containerTokens.mongoSettlementRepo)
    private readonly _settlementRepo: ISettlementRepo,

    @inject(containerTokens.createActionUseCase)
    private readonly _createAction: ICreateActionUseCase<ICreateSettlmentAction>
  ) {}

  public async execute(
    data?: CreateSettlementDto
  ): Promise<Result<SettlementDto>> {
    // map from the dto
    const settlement = CreateSettlementDto.from(data);
    if (!settlement.success) return Result.fail(settlement.error);
    const settlementValue = settlement.toValue();

    // check that a settlement with the same discord id doesnt exist already
    const exists = await this._settlementRepo.findOne(data.discordId);
    if (exists.success)
      return Result.fail(
        new SettlementAlreadyExistsException(
          'A settlment with that discord ID already exists'
        )
      );

    // save the new settlement
    const saved = await this._settlementRepo.save(settlementValue);
    if (!saved.success) return Result.fail(saved.error);

    // create a "settlement created" action
    const action = await this._createAction.execute(
      new CreateActionDto(8, null, settlementValue.id.toString(), {
        name: settlementValue.name.toString(),
      })
    );
    if (!action.success) return Result.fail(action.error);

    // map to a dto
    const mapped = SettlementDto.to(settlementValue);
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }
}
