import { Exception } from '@shared';
import { ExceptionTypes } from '@types';

export class InvalidCommandKeyException extends Exception {
  public constructor(message: string) {
    super('Invalid key', message, ExceptionTypes.validation);
  }
}

export class FailedToCreateCommandLogException extends Exception {
  public constructor() {
    super(
      'Failed to create log',
      'Invalid data provided for log',
      ExceptionTypes.persistence
    );
  }
}
