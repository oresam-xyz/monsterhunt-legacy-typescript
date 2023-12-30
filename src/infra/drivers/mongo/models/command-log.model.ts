import { model, Schema, Types } from 'mongoose';

const collectionName = 'command_log';

export interface ICommandLogModel {
  account_id: Types.ObjectId;
  used_at: Date;
  key: string;
  usage: string;
  response_result: number;
  response_time: number;
  error: string;
  game_version: string;
}

const schema = new Schema<ICommandLogModel>(
  {
    account_id: { type: Schema.Types.ObjectId, required: true },
    used_at: { type: Date, required: true },
    key: { type: String, required: true },
    usage: { type: String },
    response_result: { type: Number, required: true },
    response_time: { type: Number, required: true },
    error: { type: String },
    game_version: { type: String, required: true },
  },
  { collection: collectionName }
);

export const CommandLogModel = model(collectionName, schema);
