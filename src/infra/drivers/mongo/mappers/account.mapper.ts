import {
  IAccountMapper,
  CharacterSlotEntity,
  AccountAggregate,
  UsernameVo,
  AccountStateVo,
  LanguageSettingVo,
  BooleanSettingVo,
  AccountSettingsVo,
  AccountRoleVo,
  AccountDto,
  AccountRoleDto,
  AccountStateType,
} from '@account';
import { AccountTokenDto } from '@auth';
import { containerTokens } from '@container';
import { ICooldownMapper } from '@cooldown';
import {
  BooleanVo,
  DateVo,
  DiscordIdVo,
  GameVersionVo,
  ITimePlugin,
  PlatformVo,
  UniqueEntityId,
} from '@shared';
import { cast, Result } from '@shared';
import { inject, injectable } from 'inversify';
import { Types } from 'mongoose';
import { IAccountModel } from '../models';

@injectable()
export class MongoAccountMapper implements IAccountMapper {
  public constructor(
    @inject(containerTokens.mongoCooldownMapper)
    private readonly cdMapper: ICooldownMapper
  ) {}

  public toPersistence(data: AccountAggregate): Result<IAccountModel> {
    const settings = data?.settings;

    const value: IAccountModel = {
      username: data?.username.toString(),
      discord_id: data?.discordId.toString(),
      signup_platform: data?.signupPlatform.toString(),
      signup_version: data?.signupVersion.number,
      created_at: data?.createdAt.toValue(),
      deleted_at: data?.deletedAt?.toValue(),
      settings: {
        general: {
          language: settings?.language.raw,
          public_profile: settings?.publicProfile.raw,
          privacy: settings?.privacy.raw,
        },
        notifications: {
          monster_level_up: settings?.monsterLevelUp.raw,
          skill_training: settings?.skillTraining.raw,
          structure_deployment: settings?.structureDeployment.raw,
        },
      },
      state: data?.state.toString(),
      roles: data?.roles.map(r => {
        return {
          type_id: r?.typeId,
          given_at: r?.givenAt.toValue(),
          given_by: r?.givenBy ? new Types.ObjectId(r.givenBy) : null,
        };
      }),
      character_slots: data?.slots.map(slot => {
        return {
          active: slot?.active.toValue(),
          character_id: slot?.characterId
            ? new Types.ObjectId(slot.characterId)
            : null,
          created_at: slot?.createdAt.toValue(),
        };
      }),
    };

    return Result.ok(value);
  }

  public fromPersistence(data: any, id: any): Result<AccountAggregate> {
    const { general, notifications } = data?.settings;

    const username = UsernameVo.make(data?.username);
    const discordId = DiscordIdVo.make(data?.discord_id);
    const platform = PlatformVo.make(data?.signup_platform);
    const version = GameVersionVo.make();

    const language = LanguageSettingVo.make(general?.language);
    const publicProfile = BooleanSettingVo.make(general?.public_profile);
    const privacy = BooleanSettingVo.make(general?.privacy);
    const monsterLevelUp = BooleanSettingVo.make(
      notifications?.monster_level_up
    );
    const skillTraining = BooleanSettingVo.make(notifications?.skill_training);
    const structureDeployment = BooleanSettingVo.make(
      notifications?.structure_deployment
    );

    const state = AccountStateVo.make(cast<AccountStateType>(data?.state));
    const cooldowns = this.cdMapper.fromManyPersistence(data?.cooldowns);

    const combined = Result.combine(
      username,
      discordId,
      platform,
      version,
      language,
      publicProfile,
      privacy,
      monsterLevelUp,
      skillTraining,
      structureDeployment,
      state,
      cooldowns
    );
    if (!combined.success) return Result.fail(combined.error);

    const settings = AccountSettingsVo.make({
      general: {
        language: language.toValue(),
        publicProfile: publicProfile.toValue(),
        privacy: privacy.toValue(),
      },
      notifications: {
        monsterLevelUp: monsterLevelUp.toValue(),
        skillTraining: skillTraining.toValue(),
        structureDeployment: structureDeployment.toValue(),
      },
    });
    // settings relies on the other setting values being valid
    if (!settings.success) return Result.fail(settings.error);

    return AccountAggregate.make(
      {
        username: username.toValue(),
        discordId: discordId.toValue(),
        signupPlatform: platform.toValue(),
        signupVersion: version.toValue(),
        createdAt: DateVo.make(data.created_at).toValue(),
        settings: settings.toValue(),
        state: state.toValue(),
        roles: data.roles.map(
          (r: any) =>
            AccountRoleVo.make({
              typeId: r.type_id,
              givenAt: DateVo.make(r.given_at).toValue(),
              givenBy: r.given_by || null,
            }).toValue() // it should always be valid coming from persistence, if not well fuck you
        ),
        slots: data.character_slots.map((slot: any) =>
          CharacterSlotEntity.make({
            active: BooleanVo.make(slot.active).toValue(),
            characterId: slot.character_id?.toString(),
            createdAt: DateVo.make(slot.created_at).toValue(),
          }).toValue()
        ),
        cooldowns: cooldowns.toValue(),
      },
      UniqueEntityId.make(id.toString()).toValue()
    );
  }

  public toToken(account: AccountDto): AccountTokenDto {
    return {
      id: account.id,
      username: account.username,
      roles: account.roles.map(r => r.typeId),
    };
  }
}
