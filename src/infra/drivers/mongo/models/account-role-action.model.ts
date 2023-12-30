import { model, Schema } from 'mongoose';

const collectionName = 'account_role_action';

export interface IAccountRoleActionModel {
  name: string;
  roles: number[];
}

const accountRoleActionSchema = new Schema<IAccountRoleActionModel>(
  {
    name: { type: String, required: true, unique: true },
    roles: [{ type: Number, required: true, unique: true }],
  },
  {
    collection: collectionName,
  }
);

export const AccountRoleActionModel = model<IAccountRoleActionModel>(
  collectionName,
  accountRoleActionSchema
);
