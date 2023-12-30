import { Guard, Result } from '@shared';
import { ValueObject } from '../base';

interface PlatformProps {
  value: string;
}

export class PlatformVo extends ValueObject<PlatformProps> {
  private constructor(props: PlatformProps) {
    super(props);
  }

  public toString() {
    return this.props.value;
  }

  public static supportedPlatforms(): string[] {
    return process.env.SUPPORTED_PLATFORMS.split(',');
  }

  get value(): string {
    return this.props.value;
  }

  public static make(platform: string): Result<PlatformVo> {
    const validType = Guard.againstInvalidType(
      PlatformVo.getName(),
      platform,
      'string'
    );
    if (!validType.success) return Result.fail(validType.error);

    const validRange = Guard.againstInvalidRange(
      PlatformVo.getName(),
      platform,
      2,
      10
    );
    if (!validRange.success) return Result.fail(validRange.error);

    const validOption = Guard.againstInvalidOptions<string>(
      this.name,
      platform,
      PlatformVo.supportedPlatforms()
    );
    if (!validOption.success) return Result.fail(validOption.error);

    const value = new PlatformVo({
      value: platform,
    });

    return Result.ok(value);
  }
}
