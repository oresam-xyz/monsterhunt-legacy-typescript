import { AuthenticateAccountDto } from '@auth';
import { Result } from '@shared';

export interface IAuthPlatformPlugin {
  /**
   * Utility function which helps to avoid repeating code in the
   * authentication handler for platforms
   * @param account The account to authenticate
   */
  auth(account: AuthenticateAccountDto): Promise<Result<string>>;

  /**
   * Sets up the platform authenticators and makes it so that
   * it only needs one function call on the server setup
   */
  setupAuthenticators(): void;
}
