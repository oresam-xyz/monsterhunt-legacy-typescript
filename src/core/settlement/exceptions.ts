import { Exception } from '@shared';
import { ExceptionTypes } from '@types';

export class SettlementAlreadyExistsException extends Exception {
  public constructor(message: string) {
    super('Settlement already exists', message, ExceptionTypes.persistence);
  }
}

export class FailedToCreateSettlementException extends Exception {
  public constructor(message: string) {
    super('Failed to create settlement', message, ExceptionTypes.persistence);
  }
}

export class SettlementNotFoundException extends Exception {
  public constructor(message: string) {
    super('Settlement not found', message, ExceptionTypes.persistence);
  }
}
