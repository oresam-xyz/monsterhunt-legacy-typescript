import { model, Schema, Types } from 'mongoose';

const collectionName = 'character';

export interface CharacterModel {
  name: string;
  account_id: Types.ObjectId;
  slot_id: Types.ObjectId;
  created_at: Date;
  game_version: string;
}

const schema = new Schema<CharacterModel>(
  {
    name: { type: String, required: true },
    account_id: { type: Schema.Types.ObjectId, required: true },
    slot_id: { type: Schema.Types.ObjectId, required: true },
    created_at: { type: Date, required: true },
    game_version: { type: String, required: true },
  },
  { collection: collectionName }
);

export const CharacterModel = model(collectionName, schema);
