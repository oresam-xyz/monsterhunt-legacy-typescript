import { IRepository } from '@shared';
import { Result } from '@shared';
import { DeferredOperationEntity } from '../../domain';

export interface IDeferredOperationRepo<OperationData>
  extends IRepository<DeferredOperationEntity<OperationData>> {
  /**
   * Get all of the operations where the completion date is less
   * than now.
   */
  getCompletedOperations(): Promise<Result<DeferredOperationEntity<any>[]>>;

  /**
   * Retrieve an operation by the account holder and type
   * @param accountId The id of the account to find the operation by
   * @param typeId The type of the operation to find for the account
   */
  getByAccountAndType(
    accountId: string,
    typeId: number
  ): Promise<Result<DeferredOperationEntity<any>>>;
}
