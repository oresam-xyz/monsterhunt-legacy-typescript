import { LanguageVo } from '@shared';
import { Result } from '@shared';
import { InvalidSettingValue } from '../../exceptions';
import { SettingVo } from './setting-vo';

export class LanguageSettingProps {
  value: LanguageVo;
}

export class LanguageSettingVo extends SettingVo<LanguageSettingProps, string> {
  public constructor(props: LanguageSettingProps) {
    super(props);
  }

  get raw(): string {
    return this.props.value.toValue();
  }

  public toValue(): LanguageVo {
    return this.props.value;
  }

  public update(value: string): Result<LanguageSettingVo> {
    const isValid = LanguageVo.make(value);
    if (!isValid.success) return Result.fail(isValid.error);

    if (value === this.toValue().toValue())
      return Result.fail(
        new InvalidSettingValue(
          `The language setting is already ${this.toValue().toValue()}`
        )
      );

    this.props.value = isValid.toValue();

    return Result.ok(this);
  }

  public static make(value?: string): Result<LanguageSettingVo> {
    const isValid = LanguageVo.make(value ?? 'en');
    if (!isValid.success) return Result.fail(isValid.error);

    const created = new LanguageSettingVo({
      value: isValid.toValue(),
    });

    return Result.ok(created);
  }
}
