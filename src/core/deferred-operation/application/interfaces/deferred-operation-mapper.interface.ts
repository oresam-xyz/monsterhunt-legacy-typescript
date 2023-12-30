import { IMapper } from '@shared';
import { DeferredOperationEntity } from '../../domain';
import { DeferredOperationDto } from '../dto';

export interface IDeferredOperationMapper<OperationData>
  extends IMapper<DeferredOperationEntity<OperationData>> {}
