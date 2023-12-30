import { model, Schema } from 'mongoose';

const collectionName = 'action_type';

export interface IActionTypeModel {
  type_id: number;
  name: string;
  event: string;
  message: string;
}

const actionTypeSchema = new Schema<IActionTypeModel>(
  {
    type_id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    event: { type: String, required: true },
    message: { type: String, required: true },
  },
  { collection: collectionName }
);

export const ActionTypeModel = model(collectionName, actionTypeSchema);
