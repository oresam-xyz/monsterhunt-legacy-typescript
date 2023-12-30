import { Result } from '@shared';
import { AccountRoleTypeEntity } from '../../domain';

export class AccountRoleTypeDto {
  public constructor(
    public readonly typeId: number,
    public readonly name: string
  ) {}

  public static from(data: AccountRoleTypeDto): Result<AccountRoleTypeEntity> {
    return AccountRoleTypeEntity.make({
      typeId: data?.typeId,
      name: data?.name,
    });
  }

  public static fromMany(
    data: AccountRoleTypeDto[]
  ): Result<AccountRoleTypeEntity[]> {
    let roles: AccountRoleTypeEntity[] = [];

    for (const role of data) {
      const entity = AccountRoleTypeDto.from(role);
      if (!entity.success) return Result.fail(entity.error);
      roles.push(entity.toValue());
    }

    return Result.ok(roles);
  }

  public static to(data: AccountRoleTypeEntity): Result<AccountRoleTypeDto> {
    const value = new AccountRoleTypeDto(data.typeId, data.name);

    return Result.ok(value);
  }

  public static toMany(
    data: AccountRoleTypeEntity[]
  ): Result<AccountRoleTypeDto[]> {
    const dtos: AccountRoleTypeDto[] = [];

    for (const role of data) {
      const dto = AccountRoleTypeDto.to(role);
      if (!dto.success) return Result.fail(dto.error);
      dtos.push(dto.toValue());
    }

    return Result.ok(dtos);
  }
}
