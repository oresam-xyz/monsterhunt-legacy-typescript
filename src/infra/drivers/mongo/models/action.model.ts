import { model, Schema, Types } from 'mongoose';

const collectionName = 'action';

export interface IActionModel {
  type_id: number;
  account_id?: Types.ObjectId;
  settlement_id?: Types.ObjectId;
  data: any;
  game_version: string;
}

const actionSchema = new Schema<IActionModel>(
  {
    type_id: { type: Number, required: true },
    account_id: { type: Schema.Types.ObjectId },
    settlement_id: { type: Schema.Types.ObjectId },
    data: { type: Object, required: true },
    game_version: { type: String, required: true },
  },
  { collection: collectionName }
);

export const ActionModel = model(collectionName, actionSchema);
