import { DateVo, Result } from '@shared';
import { AccountRoleVo } from '../../domain';

export class AccountRoleDto {
  public constructor(
    public readonly typeId: number,
    public readonly givenAt: Date,
    public readonly givenBy: string
  ) {}

  public static from(data: AccountRoleDto): Result<AccountRoleVo> {
    const givenAt = DateVo.make(data?.givenAt);
    if (!givenAt.success) return Result.fail(givenAt.error);

    return AccountRoleVo.make({
      typeId: data?.typeId,
      givenAt: givenAt.toValue(),
      givenBy: data.givenBy,
    });
  }

  public static fromMany(data: AccountRoleDto[]): Result<AccountRoleVo[]> {
    let objs: AccountRoleVo[] = [];

    for (const role of data) {
      const obj = AccountRoleDto.from(role);
      if (!obj.success) return Result.fail(obj.error);
      objs.push(obj.toValue());
    }

    return Result.ok(objs);
  }
}
