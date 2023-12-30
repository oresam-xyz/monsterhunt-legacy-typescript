import { ExceptionTypes } from '@types';
import { Exception } from '@shared';

export class RequesterNotService extends Exception {
  public constructor() {
    super(
      'Unauthorized user',
      'The requester is not a service',
      ExceptionTypes.auth
    );
  }
}

export class UnauthorizedException extends Exception {
  public constructor(
    message: string = 'The user did not present a valid token signed by the server'
  ) {
    super('Unauthorized user', message, ExceptionTypes.auth);
  }
}
