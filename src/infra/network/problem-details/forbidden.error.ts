import { RequesterNotService } from '@auth';
import { HttpProblemDetails } from './problem-details';
import { ProblemExceptionStore } from './problem-exception-store';

export class ForbiddenError extends HttpProblemDetails {
  public constructor(title: string, details: string, type: string) {
    super(title, details, 403, type);
  }
}

export const forbiddenErrorStore = new ProblemExceptionStore(ForbiddenError, [
  RequesterNotService,
]);
