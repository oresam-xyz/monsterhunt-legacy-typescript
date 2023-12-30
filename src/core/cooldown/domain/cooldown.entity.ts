import { DateVo, Entity } from '@shared';
import { Guard, Result } from '@shared';
import { CooldownKeyVo } from './value-objects';

export interface CooldownProps {
  key: CooldownKeyVo;
  accountId: string;
  lastUsedAt: DateVo;
}

export class CooldownEntity extends Entity<CooldownProps> {
  private constructor(props: CooldownProps) {
    super(props);
  }

  get key(): CooldownKeyVo {
    return this.props.key;
  }

  get accountId(): string {
    return this.props.accountId;
  }

  get lastUsedAt(): DateVo {
    return this.props.lastUsedAt;
  }

  public static make(props: CooldownProps): Result<CooldownEntity> {
    const validProps = Guard.againstInvalidTypeBulk([
      {
        name: 'accountId',
        arg: props?.accountId,
        target: 'string',
      },
      {
        name: 'key',
        arg: props?.key,
        target: CooldownKeyVo,
      },
      {
        name: 'lastUsedAt',
        arg: props?.lastUsedAt,
        target: DateVo,
      },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new CooldownEntity(props);

    return Result.ok(value);
  }
}
