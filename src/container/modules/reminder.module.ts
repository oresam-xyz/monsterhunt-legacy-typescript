import {
  ICreateReminderUseCase,
  CreateReminderUseCase,
  IListRemindersByAccountUseCase,
  ListRemindersByAccountUseCase,
  IDeleteReminderUseCase,
  DeleteReminderUseCase,
} from '@reminder';
import { ContainerModule, interfaces } from 'inversify';
import { reminderTokens } from '../tokens';

export const reminderModule = new ContainerModule((bind: interfaces.Bind) => {
  bind<ICreateReminderUseCase>(reminderTokens.createReminderUseCase).to(
    CreateReminderUseCase
  );

  bind<IListRemindersByAccountUseCase>(
    reminderTokens.listRemindersByAccountUseCase
  ).to(ListRemindersByAccountUseCase);

  bind<IDeleteReminderUseCase>(reminderTokens.deleteReminderUseCase).to(
    DeleteReminderUseCase
  );
});
