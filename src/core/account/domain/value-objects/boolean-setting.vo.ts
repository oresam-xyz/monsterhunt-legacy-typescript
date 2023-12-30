import { BooleanVo } from '@shared';
import { Result } from '@shared';
import { InvalidSettingValue } from '../../exceptions';
import { SettingVo } from './setting-vo';

export interface BooleanSettingProps {
  value: BooleanVo;
}

export class BooleanSettingVo extends SettingVo<BooleanSettingProps, boolean> {
  private constructor(props: BooleanSettingProps) {
    super(props);
  }

  public toValue(): BooleanVo {
    return this.props.value;
  }

  get raw(): boolean {
    return this.props.value.toValue();
  }

  private setValue(value: boolean): void {
    this.props.value.setValue(value);
  }

  public update(value: boolean): Result<BooleanSettingVo> {
    const isValid = BooleanVo.make(value);
    if (!isValid.success) return Result.fail(isValid.error);

    if (value === this.toValue().toValue())
      return Result.fail(
        new InvalidSettingValue(
          `The boolean setting is already ${this.toValue()}`
        )
      );

    this.setValue(value);

    return Result.ok(this);
  }

  public static make(value?: boolean): Result<BooleanSettingVo> {
    const isValid = BooleanVo.make(value);
    if (!isValid.success) return Result.fail(isValid.error);

    const created = new BooleanSettingVo({
      value: isValid.toValue(),
    });

    return Result.ok(created);
  }
}
