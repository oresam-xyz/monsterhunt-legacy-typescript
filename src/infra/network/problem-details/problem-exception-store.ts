import { Constructor } from '@types';
import { HttpProblemDetails } from '.';

export class ProblemExceptionStore {
  public constructor(
    public readonly problem: Constructor<HttpProblemDetails>,
    public readonly exceptions: Constructor<Error>[]
  ) {}
}
