import { HttpProblemDetails } from '.';

export class TooManyRequestsError extends HttpProblemDetails {
  public constructor() {
    super(
      'Too many requests',
      'The user sent too many requests in a short amount of time',
      429,
      'too-many-requests'
    );
  }
}
