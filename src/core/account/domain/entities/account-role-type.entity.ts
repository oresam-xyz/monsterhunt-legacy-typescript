import { Entity, Guard, Result } from '@shared';

export interface AccountRoleTypeProps {
  typeId: number;
  name: string;
}

export class AccountRoleTypeEntity extends Entity<AccountRoleTypeProps> {
  private constructor(props: AccountRoleTypeProps) {
    super(props);
  }

  public toValue(): AccountRoleTypeProps {
    return this.props;
  }

  /**
   * @returns The name of this role type
   */
  public toString() {
    return this.props.name;
  }

  get typeId(): number {
    return this.props.typeId;
  }

  get name(): string {
    return this.props.name;
  }

  public static make(
    role: AccountRoleTypeProps
  ): Result<AccountRoleTypeEntity> {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'typeId', arg: role?.typeId, target: 'number' },
      { name: 'name', arg: role?.name, target: 'string' },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new AccountRoleTypeEntity(role);

    return Result.ok(value);
  }
}
