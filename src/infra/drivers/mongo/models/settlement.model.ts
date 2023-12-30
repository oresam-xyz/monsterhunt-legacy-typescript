import { model, Schema } from 'mongoose';

const collectionName = 'settlement';

export interface ISettlementModel {
  name: string;
  discord_id: string;
  created_at: Date;
}

const schema = new Schema<ISettlementModel>(
  {
    name: { type: String, required: true },
    discord_id: { type: String, required: true },
    created_at: { type: Date, required: true },
  },
  { collection: collectionName }
);

export const SettlementModel = model(collectionName, schema);
