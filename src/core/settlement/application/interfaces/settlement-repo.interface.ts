import { IRepository } from '@shared';
import { SettlementAggregate } from '../../domain';

export interface ISettlementRepo extends IRepository<SettlementAggregate> {}
