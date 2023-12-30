import { HttpProblemDetails } from '.';
import { ProblemExceptionStore } from './problem-exception-store';

export class InternalServerError extends HttpProblemDetails {
  public constructor(title: string, details: string, type: string) {
    super(title, details, 500, type);
  }
}

export const internalErrorStore = new ProblemExceptionStore(
  InternalServerError,
  []
);
