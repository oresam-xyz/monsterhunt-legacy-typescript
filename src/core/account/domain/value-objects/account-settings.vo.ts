import { ValueObject } from '@shared';
import { Guard, Result } from '@shared';
import { IterableProps } from '@types';
import { InvalidSettingIdentifierException } from '../../exceptions';
import { BooleanSettingVo } from './boolean-setting.vo';
import { LanguageSettingVo } from './language-setting.vo';
import { SettingVo } from './setting-vo';

export interface AccountSettingsProps extends IterableProps {
  general: {
    language: LanguageSettingVo;
    publicProfile: BooleanSettingVo;
    privacy: BooleanSettingVo;
  };
  notifications: {
    monsterLevelUp: BooleanSettingVo;
    skillTraining: BooleanSettingVo;
    structureDeployment: BooleanSettingVo;
  };
}

export class AccountSettingsVo extends ValueObject<AccountSettingsProps> {
  private constructor(props?: AccountSettingsProps) {
    super(props);
  }

  public toValue(): AccountSettingsProps {
    return this.props;
  }

  get language(): LanguageSettingVo {
    return this.props.general.language;
  }

  get publicProfile(): BooleanSettingVo {
    return this.props.general.publicProfile;
  }

  get privacy(): BooleanSettingVo {
    return this.props.general.privacy;
  }

  get monsterLevelUp(): BooleanSettingVo {
    return this.props.notifications.monsterLevelUp;
  }

  get skillTraining(): BooleanSettingVo {
    return this.props.notifications.skillTraining;
  }

  get structureDeployment(): BooleanSettingVo {
    return this.props.notifications.structureDeployment;
  }

  private static makeDefaultSettings(): AccountSettingsVo {
    return new AccountSettingsVo({
      general: {
        language: LanguageSettingVo.make().toValue(),
        publicProfile: BooleanSettingVo.make().toValue(),
        privacy: BooleanSettingVo.make().toValue(),
      },
      notifications: {
        monsterLevelUp: BooleanSettingVo.make().toValue(),
        skillTraining: BooleanSettingVo.make().toValue(),
        structureDeployment: BooleanSettingVo.make().toValue(),
      },
    });
  }

  public static make(
    settings?: AccountSettingsProps
  ): Result<AccountSettingsVo> {
    if (!settings) return Result.ok(this.makeDefaultSettings());

    const validProps = Guard.againstInvalidTypeBulk([
      {
        name: 'language',
        arg: settings?.general?.language,
        target: LanguageSettingVo,
      },
      {
        name: 'publicProfile',
        arg: settings?.general?.publicProfile,
        target: BooleanSettingVo,
      },
      {
        name: 'privacy',
        arg: settings?.general?.privacy,
        target: BooleanSettingVo,
      },
      {
        name: 'monsterLevelUp',
        arg: settings?.notifications?.monsterLevelUp,
        target: BooleanSettingVo,
      },
      {
        name: 'skillTraining',
        arg: settings?.notifications?.skillTraining,
        target: BooleanSettingVo,
      },
      {
        name: 'structureDeployment',
        arg: settings?.notifications?.structureDeployment,
        target: BooleanSettingVo,
      },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const value = new AccountSettingsVo(settings);

    return Result.ok(value);
  }

  /**
   * Retrieves the expected setting type from the settings object
   * @param identifier The full setting identifier string
   * @returns The expected setting
   */
  private getSettingFromIdentifier(
    identifier: string
  ): Result<SettingVo<any, any>> {
    if (!identifier)
      return Result.fail(
        new InvalidSettingIdentifierException('No identifier presented')
      );

    // get the category and the specific setting
    const strings = identifier.split('.');
    // check to see if the identifier follows the format
    if (strings.length !== 2)
      return Result.fail(
        new InvalidSettingIdentifierException(
          'Setting identifier does not follow the category.setting notation'
        )
      );
    const [categoryId, settingId] = strings;

    // get the category with the id
    const category = this.props[categoryId];
    if (category == null)
      return Result.fail(
        new InvalidSettingIdentifierException(
          'Setting identifier category is invalid'
        )
      );

    // get the setting from the category using the settingId
    const setting: SettingVo<any, any> = category[settingId];
    if (setting == null)
      return Result.fail(
        new InvalidSettingIdentifierException('Setting not found')
      );

    return Result.ok(setting);
  }

  /**
   * Update a setting on this account
   * @param identifier The identifier. Must be category.setting (general.language)
   * @param value The value of the setting. Usually a string or a boolean
   */
  public update(identifier: string, value: any): Result<SettingVo<any, any>> {
    const identified = this.getSettingFromIdentifier(identifier);
    if (!identified.success) return Result.fail(identified.error);
    const identifiedValue = identified.toValue();

    const updated = identifiedValue.update(value);
    if (!updated.success) return Result.fail(updated.error);

    return Result.ok(updated.toValue());
  }
}
