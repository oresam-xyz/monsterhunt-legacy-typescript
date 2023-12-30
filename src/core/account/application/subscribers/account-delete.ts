import { IActionRepo } from '@action';
import { container, containerTokens } from '@container';
import { applicationEmitter } from '@shared';
import { DeferredOperationEntity } from '@def-op';
import { IReuqestAccountDeleteOperation } from '../../domain';
import { IAnonymizeAccountUseCase } from '../use-cases';

export default {};

applicationEmitter.on(
  'accountDelete',
  async (
    _,
    payload: DeferredOperationEntity<IReuqestAccountDeleteOperation>
  ) => {
    if (process.env.NODE_ENV === 'test') return;

    const anonAccount = container.get<IAnonymizeAccountUseCase>(
      containerTokens.anonymizeAccountUseCase
    );
    const actionRepo = container.get<IActionRepo<any>>(
      containerTokens.mongoActionRepo
    );

    await anonAccount.execute(payload.accountId);
    await actionRepo.deleteManyByAccount(payload.accountId);
  }
);
