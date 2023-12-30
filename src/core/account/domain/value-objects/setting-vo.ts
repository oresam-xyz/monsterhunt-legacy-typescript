import { ValueObject } from '@shared';
import { Result } from '@shared';

export abstract class SettingVo<
  SettingProps,
  UpdateType
> extends ValueObject<SettingProps> {
  public constructor(props: SettingProps) {
    super(props);
  }

  public abstract update(
    value: UpdateType
  ): Result<SettingVo<SettingProps, UpdateType>>;
}
