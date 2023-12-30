import { IMapper } from '@shared';
import { CommandLogEntity } from '../../domain';
import { CommandLogDto } from '../dtos';

export interface ICommandLogMapper extends IMapper<CommandLogEntity> {}
