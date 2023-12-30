import { ISeeder } from '@shared';
import { ActionTypeModel } from '../models';

export class ActionTypeSeeder implements ISeeder {
  public async start(): Promise<void> {
    await ActionTypeModel.deleteMany({});

    await ActionTypeModel.insertMany([
      {
        type_id: 1,
        name: 'ACCOUNT_CREATE',
        event: 'accountCreate',
        message: '{username} created an account',
      },
      {
        type_id: 2,
        name: 'ACCOUNT_SETTING_UPDATE',
        event: 'accountSettingUpdate',
        message: '{username} updated the setting {identifier} to {value}',
      },
      {
        type_id: 3,
        name: 'ACCOUNT_DELETE_REQUEST',
        event: 'requestAccountDelete',
        message: '{username} requested to delete their account',
      },
      {
        type_id: 4,
        name: 'CANCEL_ACCOUNT_DELETE_REQUEST',
        event: 'cancelAccountDeleteRequest',
        message: '{username} cancelled their account delete request',
      },
      {
        type_id: 5,
        name: 'REMINDER_COMPLETE',
        event: 'reminderComplete',
        message: '{message}',
      },
      {
        type_id: 6,
        name: 'CHARACTER_CREATE',
        event: 'characterCreate',
        message: '{username} created {name}',
      },
      {
        type_id: 7,
        name: 'CHARACTER_NAME_UPDATE',
        event: 'characterNameUpdate',
        message: '{username} updated {name} to {name}',
      },
      {
        type_id: 8,
        name: 'SETTLEMENT_CREATE',
        event: 'settlementCreate',
        message: '{settlement} was founded!',
      },
    ]);
  }
}
