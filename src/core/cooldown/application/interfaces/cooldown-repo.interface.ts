import { IRepository } from '@shared';
import { CooldownEntity } from '../../domain';

export interface ICooldownRepo extends IRepository<CooldownEntity> {}
