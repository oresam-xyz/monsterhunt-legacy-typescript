import { IRepository } from '@shared';
import { CommandLogEntity } from '../../domain';

export interface ICommandLogRepo extends IRepository<CommandLogEntity> {}
