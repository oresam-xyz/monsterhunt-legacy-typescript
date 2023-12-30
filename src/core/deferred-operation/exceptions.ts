import { Exception } from '@shared';
import { ExceptionTypes } from '@types';

export class FailedToCreateOperationException extends Exception {
  public constructor(message: string) {
    super('Failed to create operation', message, ExceptionTypes.persistence);
  }
}

export class FailedToDeleteOperationException extends Exception {
  public constructor(message: string) {
    super('Failed to delete operation', message, ExceptionTypes.persistence);
  }
}

export class NoCompletedOperationsException extends Exception {
  public constructor(
    message: string = 'There are no completed operations at this time'
  ) {
    super('No completed operations', message, ExceptionTypes.persistence);
  }
}

export class OperationNotFoundException extends Exception {
  public constructor(message: string) {
    super('Operation not found', message, ExceptionTypes.persistence);
  }
}

export class OperationTypeNotFoundException extends Exception {
  public constructor(message: string) {
    super('Operation type not found', message, ExceptionTypes.persistence);
  }
}
