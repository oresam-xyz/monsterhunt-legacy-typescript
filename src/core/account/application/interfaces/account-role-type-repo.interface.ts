import { IRepository } from '@shared';
import { AccountRoleTypeEntity } from '../../domain';

export interface IAccountRoleTypeRepo
  extends IRepository<AccountRoleTypeEntity> {}
