import { IRepository } from '@shared';
import { AccountAggregate } from '../../domain';

export interface IAccountRepo extends IRepository<AccountAggregate> {}
