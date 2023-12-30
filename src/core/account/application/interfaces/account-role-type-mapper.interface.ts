import { IMapper } from '@shared';
import { AccountRoleTypeEntity } from '../../domain';
import { AccountRoleTypeDto } from '../dto';

export interface IAccountRoleTypeMapper
  extends IMapper<AccountRoleTypeEntity> {}
