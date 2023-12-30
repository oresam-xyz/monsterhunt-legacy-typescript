import { containerTokens } from '@container';
import { IUseCase, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { IAccountRoleTypeRepo } from '..';
import { AccountRoleTypeDto } from '../dto';

export interface IGetAccountRoleTypesUseCase
  extends IUseCase<null, AccountRoleTypeDto[]> {}

@injectable()
export class GetAccountRoleTypesUseCase implements IGetAccountRoleTypesUseCase {
  public constructor(
    @inject(containerTokens.mongoAccountRoleTypeRepo)
    private readonly _accountRoleTypeRepo: IAccountRoleTypeRepo
  ) {}

  public async execute(): Promise<Result<AccountRoleTypeDto[]>> {
    // list all role types
    const types = await this._accountRoleTypeRepo.listAll();
    if (!types.success) return Result.fail(types.error);

    // convert to dtos
    const typeDtos = AccountRoleTypeDto.toMany(types.toValue());
    if (!typeDtos.success) return Result.fail(typeDtos.error);

    // send dtos
    return Result.ok(typeDtos.toValue());
  }
}
