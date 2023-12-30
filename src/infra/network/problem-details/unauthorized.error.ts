import { UnauthorizedException } from '@auth';
import { HttpProblemDetails } from '.';
import { ProblemExceptionStore } from './problem-exception-store';

export class UnauthorizedError extends HttpProblemDetails {
  public constructor(title: string, details: string, type: string) {
    super(title, details, 401, type);
  }
}

export const unauthorizedErrorStore = new ProblemExceptionStore(
  UnauthorizedError,
  [UnauthorizedException]
);
