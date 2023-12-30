import { Exception } from '@shared';
import { ExceptionTypes } from '@types';

export class MaxActiveRemindersException extends Exception {
  public constructor() {
    super(
      'Max limit reached',
      'You cannot add any more reminders',
      ExceptionTypes.validation
    );
  }
}

export class ReminderNotFoundException extends Exception {
  public constructor() {
    super(
      'Not found',
      'There is no reminder for this account with that id',
      ExceptionTypes.persistence
    );
  }
}
