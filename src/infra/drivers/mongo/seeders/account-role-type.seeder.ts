import { ISeeder } from '@shared';
import { AccountRoleTypeModel } from '../models';

/**
 * Seeds all role types on application start
 */
export class AccountRoleTypeSeeder implements ISeeder {
  public async start(): Promise<void> {
    // this will need to change when adding custom role types is supported (maybe make a json file which is synced)
    await AccountRoleTypeModel.deleteMany({});

    await AccountRoleTypeModel.insertMany([
      {
        type_id: 1,
        name: 'User',
      },
      {
        type_id: 2,
        name: 'Tester',
      },
      {
        type_id: 3,
        name: 'Customer Support',
      },
      {
        type_id: 4,
        name: 'Moderator',
      },
      {
        type_id: 5,
        name: 'Developer',
      },
      {
        type_id: 6,
        name: 'Admin',
      },
      {
        type_id: 7,
        name: 'Super User',
      },
    ]);
  }
}
