import { ISeeder } from '@shared';
import { DeferredOperationTypeModel } from '../models';

export class DeferredOperationTypeSeeder implements ISeeder {
  public async start(): Promise<void> {
    await DeferredOperationTypeModel.deleteMany();

    await DeferredOperationTypeModel.insertMany([
      {
        type_id: 1,
        name: 'Skill Queue',
        event: 'skillComplete',
      },
      {
        type_id: 2,
        name: 'Reminder',
        event: 'reminderComplete',
      },
      {
        type_id: 3,
        name: 'Lure Deployment',
        event: 'lureDeployed',
      },
      {
        type_id: 4,
        name: 'Alert System Deployment',
        event: 'alertSystemDeployed',
      },
      {
        type_id: 5,
        name: 'Request Account Deletion',
        event: 'requestAccountDeletion',
      },
      {
        type_id: 6,
        name: 'Account Deleted',
        event: 'accountDelete',
      },
    ]);
  }
}
