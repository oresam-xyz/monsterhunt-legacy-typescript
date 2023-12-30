import { CooldownEntity } from '@cooldown';
import {
  AggregateRoot,
  DateVo,
  DiscordIdVo,
  GameVersionVo,
  PlatformVo,
  UniqueEntityId,
} from '@shared';
import { DeferredOperationEntity } from '@def-op';
import { Guard, Result } from '@shared';
import { AccountRoleVo } from '.';
import { CharacterSlotEntity } from './entities';
import { AccountSettingsVo, AccountStateVo, UsernameVo } from './value-objects';

export interface AccountProps {
  username: UsernameVo;
  discordId: DiscordIdVo;
  signupPlatform: PlatformVo;
  signupVersion: GameVersionVo;
  createdAt: DateVo;
  deletedAt?: DateVo;
  settings: AccountSettingsVo;
  state: AccountStateVo;
  roles: AccountRoleVo[];
  slots: CharacterSlotEntity[];
  cooldowns?: CooldownEntity[];
  operations?: DeferredOperationEntity<any>[];
}

/**
 * The Account entity
 */
export class AccountAggregate extends AggregateRoot<AccountProps> {
  private constructor(props: AccountProps, id?: UniqueEntityId) {
    super(props, id);
  }

  get username(): UsernameVo {
    return this.props.username;
  }

  get discordId(): DiscordIdVo {
    return this.props.discordId;
  }

  get signupPlatform(): PlatformVo {
    return this.props.signupPlatform;
  }

  get signupVersion(): GameVersionVo {
    return this.props.signupVersion;
  }

  get createdAt(): DateVo {
    return this.props.createdAt;
  }

  get settings(): AccountSettingsVo {
    return this.props.settings;
  }

  get state(): AccountStateVo {
    return this.props.state;
  }

  get roles(): AccountRoleVo[] {
    return this.props.roles;
  }

  get slots(): CharacterSlotEntity[] {
    return this.props.slots;
  }

  get deletedAt(): DateVo {
    return this.props?.deletedAt ?? null;
  }

  get cooldowns(): CooldownEntity[] {
    return this.props.cooldowns ?? [];
  }

  get operations(): DeferredOperationEntity<any>[] {
    return this.props.operations ?? [];
  }

  /**
   * Build a new account entity based on the props received from a mapper
   * @param props The props for this entity (validated)
   * @param id  The id of this entity
   * @returns Account
   */
  public static make(
    props: AccountProps,
    id?: UniqueEntityId
  ): Result<AccountAggregate> {
    const validProps = Guard.againstInvalidTypeBulk([
      { name: 'username', arg: props?.username, target: UsernameVo },
      { name: 'discordId', arg: props?.discordId, target: DiscordIdVo },
      {
        name: 'signupPlatform',
        arg: props?.signupPlatform,
        target: PlatformVo,
      },
      {
        name: 'signupVersion',
        arg: props?.signupVersion,
        target: GameVersionVo,
      },
      { name: 'createdAt', arg: props?.createdAt, target: DateVo },
      { name: 'settings', arg: props?.settings, target: AccountSettingsVo },
      { name: 'state', arg: props?.state, target: AccountStateVo },
      { name: 'roles', arg: props?.roles[0], target: AccountRoleVo },
      { name: 'slots', arg: props?.slots[0], target: CharacterSlotEntity },
      {
        name: 'cooldowns',
        arg: props?.cooldowns ? props.cooldowns[0] : null,
        target: CooldownEntity,
        optional: true,
      },
      {
        name: 'operations',
        arg: props?.operations ? props.cooldowns[0] : null,
        target: DeferredOperationEntity,
        optional: true,
      },
    ]);
    if (!validProps.success) return Result.fail(validProps.error);

    const account = new AccountAggregate(props, id);

    return Result.ok(account);
  }

  /**
   * Perform operations which make this account anonymous
   * @returns Result
   */
  public anonymizeAccount(): Result<any> {
    const username = this.username.setDeleted();
    const discordId = this.discordId.setAnonymous();
    const deletedAt = DateVo.make(new Date());

    const combined = Result.combine(username, discordId, deletedAt);

    if (!combined.success) return Result.fail(combined.error);

    this.settings.publicProfile.update(false); // they wont show up in leaderboards anymore
    this.props.deletedAt = deletedAt.toValue();
    this.props.roles = []; // remove all of their roles
    this.state.setClosed();

    return Result.ok(true);
  }

  /**
   * Filter the operations of this account by a certain type
   * @param typeId The type to filter the operations by
   */
  public filterOperationsByTypeId<T>(
    typeId: number
  ): DeferredOperationEntity<T>[] {
    return this.operations.filter(op => op.typeId === typeId);
  }

  public findUnusedSlot(): CharacterSlotEntity {
    return this.slots.find(slot => slot.characterId == null);
  }
}
