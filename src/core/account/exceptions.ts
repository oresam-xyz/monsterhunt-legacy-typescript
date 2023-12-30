import { Exception } from '@shared';
import { ExceptionTypes } from '@types';

export class AlreadyRequestedAccountDeletionException extends Exception {
  public constructor() {
    super(
      'Invalid request',
      'You  have already requested to delete your account',
      ExceptionTypes.persistence
    );
  }
}

export class NoDeleteRequestException extends Exception {
  public constructor() {
    super(
      'Failed to cancel delete request',
      'You must request to delete your account first',
      ExceptionTypes.persistence
    );
  }
}

export class InvalidAccountStateException extends Exception {
  public constructor() {
    super(
      'Invalid account state',
      'This action would cause the account to have an invalid state',
      ExceptionTypes.validation
    );
  }
}

export class InvalidSettingIdentifierException extends Exception {
  public constructor(message: string) {
    super('Invalid setting identifier', message, ExceptionTypes.validation);
  }
}

export class InvalidSettingValue extends Exception {
  public constructor(message: string) {
    super('Invalid setting value', message, ExceptionTypes.validation);
  }
}
export class FailedToCreateAccountException extends Exception {
  public constructor(message: string) {
    super('Failed to create account', message, ExceptionTypes.persistence);
  }
}

export class FailedToGetAccountRoleActionsException extends Exception {
  public constructor(message: string) {
    super(
      'Failed to get account role actions',
      message,
      ExceptionTypes.persistence
    );
  }
}

export class FailedToGetAccountRoleTypesException extends Exception {
  public constructor(message: string) {
    super(
      'Failed to get account role types',
      message,
      ExceptionTypes.persistence
    );
  }
}

export class FailedToGetAccountException extends Exception {
  public constructor(message: string) {
    super('Failed to fetch account', message, ExceptionTypes.persistence);
  }
}

export class FailedToUpdateAccountException extends Exception {
  public constructor(message: string) {
    super('Failed to update account', message, ExceptionTypes.persistence);
  }
}

export class AccountAlreadyExistsExcpetion extends Exception {
  public constructor() {
    super(
      'Failed to create account',
      'Account already exists',
      ExceptionTypes.persistence
    );
  }
}
