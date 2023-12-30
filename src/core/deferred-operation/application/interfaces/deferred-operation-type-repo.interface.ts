import { IRepository } from '@shared';
import { DeferredOperationTypeEntity } from '../../domain';

export interface IDeferredOperationTypeRepo
  extends IRepository<DeferredOperationTypeEntity> {}
