import { model, Schema, Types } from 'mongoose';

const collectionName = 'cooldown';

export interface CooldownModel {
  account_id: Types.ObjectId;
  key: string;
  lastUsedAt: Date;
}

const schema = new Schema<CooldownModel>(
  {
    account_id: { type: Schema.Types.ObjectId, required: true },
    key: { type: String, required: true },
    lastUsedAt: { type: Date, required: true },
  },
  {
    collection: collectionName,
  }
);

export const CooldownModel = model(collectionName, schema);
