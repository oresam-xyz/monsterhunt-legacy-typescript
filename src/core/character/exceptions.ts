import { Exception } from '@shared';
import { ExceptionTypes } from '@types';

export class CharacterAlreadyExistsException extends Exception {
  public constructor() {
    super(
      'Character already exists',
      'A character with that name already exists',
      ExceptionTypes.validation
    );
  }
}

export class NoSlotsRemainingException extends Exception {
  public constructor() {
    super(
      'No slots remianing',
      'You have already used all of your character slots',
      ExceptionTypes.validation
    );
  }
}

export class CharacterNotExistException extends Exception {
  public constructor(message: string) {
    super('Could not find character', message, ExceptionTypes.persistence);
  }
}

export class FailedToCreateCharacterException extends Exception {
  public constructor(message: string) {
    super('Failed to create character', message, ExceptionTypes.persistence);
  }
}

export class FailedToUpdateCharacterException extends Exception {
  public constructor(message: string) {
    super('Failed to update', message, ExceptionTypes.persistence);
  }
}
