import { ICreateActionUseCase, CreateActionDto } from '@action';
import { container, containerTokens } from '@container';
import { applicationEmitter } from '@shared';
import { DeferredOperationEntity } from '@def-op';
import { ICreateReminderOperation } from '../../domain';

export {};

applicationEmitter.on(
  'reminderComplete',
  async (_, payload: DeferredOperationEntity<ICreateReminderOperation>) => {
    const createAction = container.get<
      ICreateActionUseCase<ICreateReminderOperation>
    >(containerTokens.createActionUseCase);

    await createAction.execute(
      new CreateActionDto(5, payload.accountId, null, payload.data)
    );
  }
);
