import { FailedToMapObjectException, Result } from '@shared';
import { AccountRoleActionEntity } from '../../domain';

export class AccountRoleActionDto {
  public constructor(
    public readonly name: string,
    public readonly roles: number[]
  ) {}

  public static from(
    data: AccountRoleActionDto
  ): Result<AccountRoleActionEntity> {
    if (!data) return Result.fail(new FailedToMapObjectException());

    return AccountRoleActionEntity.make({
      name: data.name,
      roles: data.roles,
    });
  }

  public static to(
    entity: AccountRoleActionEntity
  ): Result<AccountRoleActionDto> {
    const value = new AccountRoleActionDto(entity.name, entity.roles);
    return Result.ok(value);
  }

  public static toMany(
    entities: AccountRoleActionEntity[]
  ): Result<AccountRoleActionDto[]> {
    const value = entities.map(entity =>
      AccountRoleActionDto.to(entity).toValue()
    );

    return Result.ok(value);
  }
}
