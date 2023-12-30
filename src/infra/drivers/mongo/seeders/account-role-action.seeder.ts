import { ISeeder } from '@shared';
import { AccountRoleActionModel } from '../models';

export class AccountRoleActionSeeder implements ISeeder {
  public async start(): Promise<void> {
    await AccountRoleActionModel.deleteMany({});

    await AccountRoleActionModel.insertMany([
      {
        name: 'account_force_delete',
        roles: [7, 6],
      },
      {
        name: 'test_perm',
        roles: [2],
      },
    ]);
  }
}
