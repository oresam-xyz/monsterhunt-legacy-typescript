import { DateVo, ValueObject } from '@shared';
import { Guard, Result } from '@shared';

export interface AccountRoleProps {
  typeId: number;
  givenAt: DateVo;
  givenBy: string;
}

export class AccountRoleVo extends ValueObject<AccountRoleProps> {
  private constructor(props: AccountRoleProps) {
    super(props);
  }

  public toValue(): AccountRoleProps {
    return this.props;
  }

  get typeId(): number {
    return this.props.typeId;
  }

  get givenAt(): DateVo {
    return this.props.givenAt;
  }

  get givenBy(): string {
    return this.props.givenBy;
  }

  private static makeDefaultRole(): AccountRoleVo {
    return new AccountRoleVo({
      typeId: 1,
      givenAt: DateVo.make(new Date()).toValue(),
      givenBy: null,
    });
  }

  public static make(role?: AccountRoleProps): Result<AccountRoleVo> {
    // this is likely because its a new user. no validation needed here
    if (!role) return Result.ok(AccountRoleVo.makeDefaultRole());

    // when the user has roles validate them
    const validProps = Guard.againstNullOrUndefinedBulk([
      { name: 'typeId', arg: role.typeId },
      { name: DateVo.getName(), arg: role.givenAt },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new AccountRoleVo(role);
    return Result.ok(value);
  }
}
