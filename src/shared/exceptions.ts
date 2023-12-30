import { ExceptionTypes } from '@types';
import { Exception } from './lib';

export class DateConflictException extends Exception {
  public constructor(message: string) {
    super('Date conflict', message, ExceptionTypes.validation);
  }
}

// TODO this shouldnt be here / maybe it should be replace with failed to anon discord id
export class FailedToAnonymizeAccountException extends Exception {
  public constructor(message: string) {
    super('Failed to anonymize account', message, ExceptionTypes.validation);
  }
}

export class ValidationException extends Exception {
  public constructor(message: string) {
    super('Invalid input', message, ExceptionTypes.validation);
  }
}

export class EncryptionException extends Exception {
  public constructor(message: string) {
    super('Encryption failure', message, ExceptionTypes.process);
  }
}

export class InvalidEntityIdException extends Exception {
  public constructor() {
    super(
      'Invalid id',
      'The provided id is invalid',
      ExceptionTypes.validation
    );
  }
}

export class FailedToMapObjectException extends Exception {
  public constructor(message?: string) {
    super(
      'Failed to map object',
      message ?? 'Invalid object provided',
      ExceptionTypes.mapping
    );
  }
}

export class NotImplementedException extends Exception {
  public constructor(
    message: string = 'This feature has not been implemented yet'
  ) {
    super('Not implemented yet', message, ExceptionTypes.impl);
  }
}

export class TokenAlreadyBlacklistedException extends Exception {
  public constructor() {
    super(
      'Already blacklisted',
      'The token has already been blacklisted',
      ExceptionTypes.persistence
    );
  }
}

export class FailedToCreateGameVersionException extends Exception {
  public constructor(message: string) {
    super('Failed to make game version', message, ExceptionTypes.validation);
  }
}

export class InvalidTimeStringException extends Exception {
  public constructor() {
    super(
      'Invalid time string',
      'You entered an incorrect time string value',
      ExceptionTypes.validation
    );
  }
}
