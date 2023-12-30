import { IMapper } from '@shared';
import { DeferredOperationTypeEntity } from '../../domain';
import { DeferredOperationTypeDto } from '../dto';

export interface IDeferredOperationTypeMapper
  extends IMapper<DeferredOperationTypeEntity> {}
