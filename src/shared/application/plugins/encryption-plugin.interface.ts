import { Result } from '@shared';

export interface IEncryptionPlugin {
  /**
   * Encrypt some data so that it cannot be read directly on the db
   * @param data The data to encrypt
   */
  encrypt(data: string): Result<string>;

  /**
   * Decrypted some data that was encrypted
   * @param data The encrypted data to decrypt
   */
  decrypt(data: string): Result<string>;

  /**
   * Changes data into unreadable text, but provides a
   * 'unique' identifier for that content.
   *
   * Can be used to hide things like passwords.
   * @param data The data to hash
   */
  hash(data: string): Result<string>;
}
