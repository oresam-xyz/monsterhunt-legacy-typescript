import { Result } from 'src/shared';

/**
 * A generic use use interface
 */
export interface IUseCase<Input, Output> {
  /**
   * Run the use case
   * @param data The data to execute this use case with
   */
  execute(data?: Input): Promise<Result<Output>>;
}
