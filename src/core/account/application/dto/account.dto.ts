import { CooldownDto } from '@cooldown';
import {
  BooleanVo,
  cast,
  DateVo,
  DiscordIdVo,
  FailedToMapObjectException,
  GameVersionVo,
  PlatformVo,
  Result,
  UniqueEntityId,
} from '@shared';
import { AccountRoleDto } from '.';
import {
  AccountAggregate,
  AccountRoleVo,
  AccountSettingsVo,
  AccountStateVo,
  BooleanSettingVo,
  CharacterSlotEntity,
  LanguageSettingVo,
  UsernameVo,
} from '../../domain';

interface AccountSettings {
  general: {
    language: string;
    publicProfile: boolean;
    privacy: boolean;
  };
  notifications: {
    monsterLevelUp: boolean;
    skillTraining: boolean;
    structureDeployment: boolean;
  };
}

interface CharacterSlot {
  id: string;
  active: boolean;
  characterId: string;
  createdAt: Date;
}

export class AccountDto {
  public constructor(
    public readonly id: string,
    public readonly username: string,
    public readonly discordId: string,
    public readonly signupPlatform: string,
    public readonly signupVersion: string,
    public readonly createdAt: Date,
    public readonly settings: AccountSettings,
    public readonly state: string,
    public readonly roles: AccountRoleDto[],
    public readonly slots: CharacterSlot[],
    public readonly cooldowns: CooldownDto[]
  ) {}

  private static mapSlotsTo(
    slots: CharacterSlotEntity[]
  ): Result<CharacterSlot[]> {
    if (!slots || !Array.isArray(slots))
      return Result.fail(new FailedToMapObjectException());

    let dtos: CharacterSlot[] = [];
    for (const slot of slots) {
      const dto: CharacterSlot = {
        id: slot?.id.toString(),
        active: slot?.active.toValue(),
        createdAt: slot?.createdAt.toValue(),
        characterId: slot?.characterId,
      };
      dtos.push(dto);
    }

    return Result.ok(dtos);
  }

  public static to(data: AccountAggregate): Result<AccountDto> {
    if (!data) return Result.fail(new FailedToMapObjectException());
    const slots = AccountDto.mapSlotsTo(data?.slots);

    const combined = Result.combine(slots);
    if (!combined.success) return Result.fail(combined.error);

    const settings: AccountSettings = {
      general: {
        language: data.settings.language.raw,
        publicProfile: data.settings.publicProfile.raw,
        privacy: data.settings.privacy.raw,
      },
      notifications: {
        monsterLevelUp: data.settings.monsterLevelUp.raw,
        skillTraining: data.settings.skillTraining.raw,
        structureDeployment: data.settings.skillTraining.raw,
      },
    };

    const value = new AccountDto(
      data.id.toString(),
      data.username.toString(),
      data.discordId.toString(),
      data.signupPlatform.toString(),
      data.signupVersion.number,
      data.createdAt.toValue(),
      settings,
      data.state.toString(),
      data.roles.map(role => {
        return {
          typeId: role.typeId,
          givenAt: role.givenAt.toValue(),
          givenBy: role.givenBy,
        };
      }),
      slots.toValue(),
      data.cooldowns.map(cooldown => {
        return {
          accountId: cooldown.accountId,
          key: cooldown.key.toString(),
          lastUsedAt: cooldown.lastUsedAt.toValue(),
        };
      })
    );

    return Result.ok(value);
  }

  private static mapSlotsFrom(
    slots: CharacterSlot[]
  ): Result<CharacterSlotEntity[]> {
    const slotEntites: CharacterSlotEntity[] = [];

    for (const slot of slots) {
      const ent = CharacterSlotEntity.make(
        {
          active: BooleanVo.make(slot.active).toValue(),
          createdAt: DateVo.make(slot.createdAt).toValue(),
          characterId: slot?.characterId,
        },
        UniqueEntityId.make(slot.id).toValue()
      );
      if (!ent.success) return Result.fail(ent.error);
      slotEntites.push(ent.toValue());
    }

    return Result.ok(slotEntites);
  }

  public static from(data: AccountDto): Result<AccountAggregate> {
    const username = UsernameVo.make(data?.username);
    const discordId = DiscordIdVo.make(data?.discordId);
    const signupPlatform = PlatformVo.make(data?.signupPlatform);
    const version = GameVersionVo.make(data?.signupVersion);
    const createdAt = DateVo.make(data?.createdAt);
    const state = AccountStateVo.make(cast(data?.state));

    const language = LanguageSettingVo.make(data?.settings.general?.language);
    const publicProfile = BooleanSettingVo.make(
      data?.settings.general?.publicProfile
    );
    const privacy = BooleanSettingVo.make(data?.settings.general?.privacy);
    const monsterLevelUp = BooleanSettingVo.make(
      data?.settings.notifications?.monsterLevelUp
    );
    const skillTraining = BooleanSettingVo.make(
      data?.settings.notifications?.skillTraining
    );
    const structureDeployment = BooleanSettingVo.make(
      data?.settings.notifications?.structureDeployment
    );
    const slots = AccountDto.mapSlotsFrom(data?.slots);
    const id = UniqueEntityId.make(data?.id);

    const combined = Result.combine(
      createdAt,
      username,
      discordId,
      signupPlatform,
      version,
      state,
      language,
      publicProfile,
      privacy,
      monsterLevelUp,
      skillTraining,
      structureDeployment,
      slots,
      id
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
    if (!settings.success) return Result.fail(settings.error);

    const role = AccountRoleVo.make().toValue();

    const value = AccountAggregate.make(
      {
        username: username.toValue(),
        discordId: discordId.toValue(),
        signupPlatform: signupPlatform.toValue(),
        signupVersion: version.toValue(),
        createdAt: createdAt.toValue(),
        roles: [role],
        settings: settings.toValue(),
        state: state.toValue(),
        slots: slots.toValue(),
      },
      id.toValue()
    );

    return value;
  }
}
