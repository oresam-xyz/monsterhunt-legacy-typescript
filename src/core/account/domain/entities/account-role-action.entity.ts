import { Entity, Guard, Result } from '@shared';

export interface AccountRoleActionProps {
  name: string;
  roles: number[];
}

export class AccountRoleActionEntity extends Entity<AccountRoleActionProps> {
  private constructor(props: AccountRoleActionProps) {
    super(props);
  }

  public toValue(): AccountRoleActionProps {
    return this.props;
  }

  /**
   * @returns The name of this role type
   */
  public toString() {
    return this.props.name;
  }

  get name(): string {
    return this.props.name;
  }

  get roles(): number[] {
    return this.props.roles;
  }

  public static make(
    props: AccountRoleActionProps
  ): Result<AccountRoleActionEntity> {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'name', arg: props?.name, target: 'string' },
      { name: 'role', arg: props?.roles[0], target: 'number' },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new AccountRoleActionEntity(props);

    return Result.ok(value);
  }
}
