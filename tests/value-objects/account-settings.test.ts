import {
  LanguageSettingVo,
  BooleanSettingVo,
  AccountSettingsVo,
  InvalidSettingValue,
  InvalidSettingIdentifierException,
} from '@account';
import { expect } from 'chai';

describe('account settings vo', () => {
  let languageSetting: LanguageSettingVo;
  let booleanSetting: BooleanSettingVo;
  let accountSettings: AccountSettingsVo;

  it('make a language setting', () => {
    const created = LanguageSettingVo.make('en');

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(LanguageSettingVo);
    expect(createdValue.raw).to.equal('en');

    languageSetting = createdValue;
  });

  it('update the language', () => {
    const updated = languageSetting.update('fr');

    expect(updated.success).to.be.true;
    expect(languageSetting.raw).to.equal('fr');
  });

  it('fail to update the language - same value', () => {
    const updated = languageSetting.update('fr');

    expect(updated.success).to.be.false;
    expect(updated.error).to.be.instanceOf(InvalidSettingValue);
  });

  it('make a boolean setting', () => {
    const created = BooleanSettingVo.make();

    expect(created.success).to.be.true;
    const createdValue = created.toValue();
    expect(createdValue).to.be.instanceOf(BooleanSettingVo);
    expect(createdValue.raw).to.be.true;

    booleanSetting = createdValue;
  });

  it('update the boolean setting', () => {
    const updated = booleanSetting.update(false);

    expect(updated.success).to.be.true;
    expect(booleanSetting.raw).to.be.false;
  });

  it('fail to update the boolean setting - same value', () => {
    const updated = booleanSetting.update(false);

    expect(updated.success).to.be.false;
    expect(updated.error).to.be.instanceOf(InvalidSettingValue);
  });

  it('make default settings', () => {
    const created = AccountSettingsVo.make();

    expect(created.success).to.be.true;
    const value = created.toValue();
    expect(value).to.be.instanceOf(AccountSettingsVo);
    accountSettings = value;
  });

  it('fail to update - no identifier', () => {
    const updated = accountSettings.update(null, true);

    expect(updated.success).to.be.false;
    expect(updated.error).to.be.instanceOf(InvalidSettingIdentifierException);
  });

  it('fail to update - invalid identifier format', () => {
    const updated = accountSettings.update('bad', 'vbad');

    expect(updated.success).to.be.false;
    expect(updated.error).to.be.instanceOf(InvalidSettingIdentifierException);
  });

  it('fail to update - invalid category', () => {
    const updated = accountSettings.update('shineral.language', 'fr');

    expect(updated.success).to.be.false;
    expect(updated.error).to.be.instanceOf(InvalidSettingIdentifierException);
  });

  it('fail to update - invalid setting', () => {
    const updated = accountSettings.update('general.langooge', 'fr');

    expect(updated.success).to.be.false;
    expect(updated.error).to.be.instanceOf(InvalidSettingIdentifierException);
  });
});
