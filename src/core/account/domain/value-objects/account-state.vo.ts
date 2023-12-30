import { ValueObject } from '@shared';
import { Guard, Result } from '@shared';
import { InvalidAccountStateException } from '../../exceptions';

export enum AccountStateType {
  /**
   * The account is open, and the user is free
   * to use their account as they wish
   */
  OPEN = 'OPEN',

  /**
   * The account is in the process of being closed,
   * and will be closed once the operation has completed
   */
  CLOSING = 'CLOSING',

  /**
   * The account is closed and the user can no longer
   * use it.
   */
  CLOSED = 'CLOSED',
}

export interface AccountStateProps {
  state: AccountStateType;
}

export class AccountStateVo extends ValueObject<AccountStateProps> {
  private constructor(state: AccountStateType) {
    super({ state });
  }

  private setState(state: AccountStateType): void {
    this.props.state = state;
  }

  /**
   * Change the state of this account to be open
   */
  public setOpen(): void {
    this.setState(AccountStateType.OPEN);
  }

  /**
   * Change the state of this accoutn to be closing
   */
  public setClosing(): void {
    this.setState(AccountStateType.CLOSING);
  }

  /**
   * Change the state of this account to be closed
   */
  public setClosed(): void {
    this.setState(AccountStateType.CLOSED);
  }

  get raw(): AccountStateType {
    return this.props.state;
  }

  public toString() {
    return this.props.state;
  }

  public toValue(): AccountStateType {
    return this.props.state;
  }

  /**
   * Create a new instance of an account state. The entered
   * state must be a string and a valid value of StateType
   * @param state The state to create this instance with
   * @returns AccountStateVo
   */
  public static make(state?: AccountStateType): Result<AccountStateVo> {
    // create a default state to open
    const createState = state ?? AccountStateType.OPEN;
    const isValid = Guard.againstInvalidType('state', createState, 'string');
    if (!isValid.success) return Result.fail(isValid.error);

    if (!AccountStateType[createState])
      return Result.fail(new InvalidAccountStateException());

    const value = new AccountStateVo(createState);

    return Result.ok(value);
  }
}
