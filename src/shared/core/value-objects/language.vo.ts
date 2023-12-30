import { Guard, Result } from '@shared';
import { ValueObject } from '../base';

interface LanguageVoProps {
  value: string;
}

/**
 * A common language value object. Used to determine the language of the content
 * that a user sees.
 */
export class LanguageVo extends ValueObject<LanguageVoProps> {
  private constructor(props: LanguageVoProps) {
    super(props);
  }

  /**
   * @returns The supported language types
   */
  public static supported(): string[] {
    return process.env.SUPPORTED_LANGUAGES.split(',');
  }

  /**
   * @returns The language as a string
   */
  public toString(): string {
    return this.props.value;
  }

  /**
   * @returns The language as a string
   */
  public toValue(): string {
    return this.props.value;
  }

  get code(): string {
    return this.props.value;
  }

  /**
   * Create a language value object
   * @param language The language to create (en/fr)
   * @returns LanguageVo
   */
  public static make(language: string): Result<LanguageVo> {
    const validType = Guard.againstInvalidType(
      LanguageVo.getName(),
      language,
      'string'
    );
    if (!validType.success) return Result.fail(validType.error);

    // TODO make a normalizer class Normalizer.make(value).lower().trim()
    const normalized = language.toLowerCase().trim();
    const validOption = Guard.againstInvalidOptions<string>(
      LanguageVo.getName(),
      normalized,
      LanguageVo.supported()
    );
    if (!validOption.success) return Result.fail(validOption.error);

    const value = new LanguageVo({
      value: normalized,
    });

    return Result.ok(value);
  }
}
