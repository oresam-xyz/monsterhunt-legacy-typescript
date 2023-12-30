import { Exception } from '@shared';
import { ExceptionTypes } from '@types';

export class InvalidCooldownKeyException extends Exception {
  public constructor() {
    super(
      'Invalid cooldown key',
      'The cooldown key does not follow the correct format',
      ExceptionTypes.validation
    );
  }
}

export class CooldownNotFoundException extends Exception {
  public constructor() {
    super('Not found', 'Cooldowns not found', ExceptionTypes.persistence);
  }
}

export class FailedToUpdateCooldownException extends Exception {
  public constructor() {
    super(
      'Failed to update cooldown',
      'Problem with request',
      ExceptionTypes.persistence
    );
  }
}
