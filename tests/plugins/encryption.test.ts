import { container, containerTokens } from '@container';
import { IEncryptionPlugin, EncryptionException } from '@shared';
import { expect } from 'chai';

describe('encryption plugin tests', () => {
  const encryptionPlugin = container.get<IEncryptionPlugin>(
    containerTokens.encryptionPlugin
  );
  const testData = 'Ashe has smelly feet';
  let encData: string;

  it('encrypt some data', () => {
    const enc = encryptionPlugin.encrypt(testData);

    expect(enc.success).to.be.true;
    const encrypted = enc.toValue();
    expect(encrypted).to.not.equal(testData);
    encData = encrypted;
  });

  it('decrypt some data', () => {
    const enc = encryptionPlugin.decrypt(encData);

    expect(enc.success).to.be.true;
    expect(enc.toValue()).to.equal(testData);
  });

  it('hash some data', () => {
    const hash = encryptionPlugin.hash(testData);

    expect(hash.success).to.be.true;
    expect(hash.toValue()).to.not.equal(testData);
  });

  it('fail to encrypt data - null', () => {
    const hash = encryptionPlugin.encrypt(null);

    expect(hash.success).to.be.false;
    expect(hash.error).to.be.instanceOf(EncryptionException);
  });

  it('fail to dencrypt data - null', () => {
    const hash = encryptionPlugin.decrypt(null);

    expect(hash.success).to.be.false;
    expect(hash.error).to.be.instanceOf(EncryptionException);
  });

  it('fail to deencrypt data - not encrypted', () => {
    const hash = encryptionPlugin.decrypt('69420');

    expect(hash.success).to.be.false;
    expect(hash.error).to.be.instanceOf(EncryptionException);
  });
});
