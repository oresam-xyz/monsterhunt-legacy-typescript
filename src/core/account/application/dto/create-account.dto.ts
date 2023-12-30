import { container, containerTokens } from '@container';
import {
  BooleanVo,
  cast,
  DateVo,
  DiscordIdVo,
  FailedToMapObjectException,
  GameVersionVo,
  ITimePlugin,
  PlatformVo,
  Result,
  UniqueEntityId,
} from '@shared';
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
import { AccountDto } from './account.dto';

export class CreateAccountDto {
  public constructor(
    public readonly username: string,
    public readonly discordId: string,
    // the platform they are signing up on
    public readonly platform: string
  ) {}

  public static from(data: CreateAccountDto): Result<AccountAggregate> {
    const timePlugin = container.get<ITimePlugin>(containerTokens.timePlugin);
    const username = UsernameVo.make(data?.username);
    const discordId = DiscordIdVo.make(data?.discordId);
    const signupPlatform = PlatformVo.make(data?.platform);
    const createdAt = DateVo.make(timePlugin.createDate());

    const combined = Result.combine(
      createdAt,
      username,
      discordId,
      signupPlatform
    );
    if (!combined.success) return Result.fail(combined.error);

    return AccountAggregate.make({
      username: username.toValue(),
      discordId: discordId.toValue(),
      signupPlatform: signupPlatform.toValue(),
      signupVersion: GameVersionVo.make().toValue(),
      createdAt: createdAt.toValue(),
      roles: [AccountRoleVo.make().toValue()],
      settings: AccountSettingsVo.make().toValue(),
      state: AccountStateVo.make().toValue(),
      slots: [CharacterSlotEntity.make().toValue()],
    });
  }
}
