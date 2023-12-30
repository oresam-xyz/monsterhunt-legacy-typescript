import { containerTokens } from '@container';
import { applicationEmitter, IUseCase } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { IDeferredOperationRepo } from '../interfaces';
import { IGetCompletedOperationsUseCase } from './get-completed-operations.use-case';

export interface IEndCompletedOperationsUseCase
  extends IUseCase<null, number> {}

@injectable()
export class EndCompletedOperationsUseCase
  implements IEndCompletedOperationsUseCase
{
  public constructor(
    @inject(containerTokens.getCompletedOperationsUseCase)
    private readonly _getCompletedOperationsUseCase: IGetCompletedOperationsUseCase,

    @inject(containerTokens.mongoDeferredOperationRepo)
    private readonly _deferredOperationRepo: IDeferredOperationRepo<any>
  ) {}

  public async execute(): Promise<Result<number>> {
    // get all of the operations that have completed now
    const operations = await this._getCompletedOperationsUseCase.execute();
    if (!operations.success) return Result.fail(operations.error);
    const operationValues = operations.toValue();

    // loop all of the operations and fire their completed event (locally)
    for (const operation of operationValues) {
      // locally emit the event so that the subscriber can handle it
      // this needs to have the entire operation rather than just the data because it
      // needs to have the context of the operation
      applicationEmitter.emitNonRelayEvent(operation.type.event, operation);
    }

    // delete all of the completed operations
    // this method is better than deleting all individually like it was before
    await this._deferredOperationRepo.deleteMany();

    return Result.ok(operationValues.length);
  }
}
