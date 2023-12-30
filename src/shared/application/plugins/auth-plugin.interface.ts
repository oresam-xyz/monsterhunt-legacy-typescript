import { Result } from '@shared';

export interface IAuthPlugin {
  /**
   * Sign an object that can be used in authentication
   * @param data The data to sign
   */
  execute(data: any): Promise<Result<string>>;

  /**
   * Verify that a token was signed by this server
   * @param token The token to sign
   */
  verify(token: any): Promise<Result<boolean>>;

  /**
   * Returns the data associated with the token
   * @param token The token to parse
   */
  parse(token: string): Promise<Result<any>>;

  /**
   * Checks to see if the requester token is a service
   * @param token The token to check
   */
  requesterIsService(token: string): Promise<Result<boolean>>;

  /**
   * Checks to see if the requester is an account
   * @param token The token to check
   */
  requesterIsAccount(token: string): Promise<Result<boolean>>;

  /**
   * Asserts if the requesting token has the required permission
   * @param token The token to assert the permission on
   * @param permission The permission to assert
   */
  assertPermission(token: string, permission: string): Promise<Result<boolean>>;

  /**
   * Manually expire a token. It should no longer work as intended
   * @param token The token to expire
   */
  expire(token: string): Promise<Result<boolean>>;
}
