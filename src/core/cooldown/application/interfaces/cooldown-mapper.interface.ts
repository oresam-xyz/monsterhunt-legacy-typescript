import { IMapper } from '@shared';
import { CooldownEntity } from '../../domain';
import { CooldownDto } from '../dtos';

export interface ICooldownMapper extends IMapper<CooldownEntity> {}
