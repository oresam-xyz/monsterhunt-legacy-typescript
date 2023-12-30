import { model, Schema } from 'mongoose';

const collectionName: string = 'account_role_type';

export interface IAccountRoleTypeModel {
  type_id: number;
  name: string;
}

const schema = new Schema<IAccountRoleTypeModel>(
  {
    type_id: { type: Number, unique: true, required: true },
    name: { type: String, unique: true, required: true },
  },
  {
    collection: collectionName,
  }
);

export const AccountRoleTypeModel = model<IAccountRoleTypeModel>(
  collectionName,
  schema
);
