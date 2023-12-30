import { Exception } from '@shared';
import { ExceptionTypes } from '@types';

export class FailedToCreateActionException extends Exception {
  public constructor(message: string) {
    super('Failed to creat action', message, ExceptionTypes.persistence);
  }
}

export class ActionTypeNotFoundException extends Exception {
  public constructor(message: string) {
    super('Action type not found', message, ExceptionTypes.persistence);
  }
}

export class FailedToDeleteActionsException extends Exception {
  public constructor() {
    super(
      'Couldnt delete actions',
      'Something went wrong while deleting actions',
      ExceptionTypes.persistence
    );
  }
}
