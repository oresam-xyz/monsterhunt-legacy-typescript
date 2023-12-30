import { IMapper } from '@shared';
import { ActionTypeEntity } from '../../domain';
import { ActionTypeDto } from '../dto';

export interface IActionTypeMapper extends IMapper<ActionTypeEntity> {}
