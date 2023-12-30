import { IEncryptionPlugin, EncryptionException } from '@shared';
import { Result } from '@shared';
import Cryptr from 'cryptr';
import { injectable } from 'inversify';
import md5 from 'md5';

@injectable()
export class EncryptionPlugin implements IEncryptionPlugin {
  private readonly encryptor: Cryptr;

  public constructor() {
    this.encryptor = new Cryptr(process.env.ENCRYPTION_KEY);
  }

  public encrypt(data: string): Result<string> {
    const enc = Result.try<string>(() => this.encryptor.encrypt(data));
    if (!enc.success)
      return Result.fail(new EncryptionException('Failed to encrypt data'));

    return Result.ok(enc.toValue());
  }

  public decrypt(data: string): Result<string> {
    const enc = Result.try<string>(() => this.encryptor.decrypt(data));
    if (!enc.success)
      return Result.fail(new EncryptionException('Failed to decrypt data'));

    return Result.ok(enc.toValue());
  }

  public hash(data: string): Result<string> {
    const hashed = Result.try<string>(() => md5(data));
    if (!hashed.success)
      return Result.fail(
        new EncryptionException('Failed to create a hash for data')
      );

    return Result.ok(hashed.toValue());
  }
}
