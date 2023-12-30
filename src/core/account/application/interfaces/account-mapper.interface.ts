import { AccountTokenDto } from '@auth';
import { IMapper } from '@shared';
import { AccountAggregate } from '../../domain';
import { AccountDto } from '../dto';

export interface IAccountMapper extends IMapper<AccountAggregate> {
  toToken(account: AccountDto): AccountTokenDto;
}
