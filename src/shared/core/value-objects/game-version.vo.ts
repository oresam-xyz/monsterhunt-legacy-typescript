import { FailedToCreateGameVersionException, Guard, Result } from '@shared';
import { ValueObject } from '../base';

export interface GameVersionProps {
  value: string;
}

const semVerRegex = new RegExp(
  /^([0-9]|[1-9][0-9]*)\.([0-9]|[1-9][0-9]*)\.([0-9]|[1-9][0-9]*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z-]+)?$/
);

/**
 * The main reason this is a VO is because it is a commonly
 * accessed environment variable and it makes sense to do it this way
 */
export class GameVersionVo extends ValueObject<GameVersionProps> {
  private constructor(props: GameVersionProps) {
    super(props);
  }

  get number(): string {
    return this.props.value;
  }

  public toString(): string {
    return `v${this.number}`;
  }

  /**
   * Tests to see if the version string follows the
   * semantic versioning standards
   * @param version The version to validate
   * @returns boolean
   */
  private static isSemVer(version: string): boolean {
    return semVerRegex.test(version);
  }

  /**
   * This does not return a result because the value
   * does not change very often and will always be populated
   */
  public static make(version?: string): Result<GameVersionVo> {
    // if the version is given, validate that or use the env
    const selectedVersion = version ?? process.env.GAME_VERSION;
    const validString = Guard.againstInvalidType(
      'gameVersion',
      selectedVersion,
      'string'
    );
    if (!validString.success) return Result.fail(validString.error);

    // check to see if the version follows semver
    if (!GameVersionVo.isSemVer(selectedVersion))
      return Result.fail(
        new FailedToCreateGameVersionException(
          'The version number does not follow semantic versioning'
        )
      );

    const value = new GameVersionVo({
      value: selectedVersion,
    });

    return Result.ok(value);
  }
}
