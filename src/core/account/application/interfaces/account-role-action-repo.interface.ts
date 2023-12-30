import { IRepository } from '@shared';
import { AccountRoleActionEntity } from '../../domain';

export interface IAccountRoleActionRepo
  extends IRepository<AccountRoleActionEntity> {}
