import { LanguageVo } from '@shared';
import { ValidationException } from '@shared';
import { expect } from 'chai';

describe('language vo', () => {
  let language: LanguageVo;

  it('get the supported languages', () => {
    const supported = LanguageVo.supported();
    const supportedFromEnv = process.env.SUPPORTED_LANGUAGES.split(',');

    expect(supported.length).to.equal(supportedFromEnv.length);
    expect(supported.includes('en')).to.be.true;
  });

  it('make a language', () => {
    const created = LanguageVo.make('en');

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(LanguageVo);
    expect(createdValue.code).to.equal('en');

    language = createdValue;
  });

  it('get the string value of the language', () => {
    const stringValue = language.toString();

    expect(stringValue).to.equal('en');
  });

  it('fail to make a language - null', () => {
    const created = LanguageVo.make(null);

    expect(created.success).to.be.false;
  });

  it('normalize the code', () => {
    const created = LanguageVo.make('EN');

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue.code).to.equal('en');
  });

  it('fail to make a code - invalid option', () => {
    // ba = bashkir (some language that will never be supported)
    const created = LanguageVo.make('ba');

    expect(created.success).to.be.false;
    expect(created.error).to.be.instanceOf(ValidationException);
  });
});
