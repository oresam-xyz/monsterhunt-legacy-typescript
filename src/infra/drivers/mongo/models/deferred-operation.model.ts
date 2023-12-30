import { model, Schema, Types } from 'mongoose';

const collectionName = 'deferred_operation';

export interface IDeferredOperationModel {
  type_id: number;
  account_id: Types.ObjectId;
  character_id: Types.ObjectId;
  data: any;
  started_at: Date;
  completes_at: Date;
}

const schema = new Schema<IDeferredOperationModel>(
  {
    type_id: { type: Number, required: true },
    account_id: { type: Schema.Types.ObjectId, required: true },
    character_id: { type: Schema.Types.ObjectId, required: false },
    data: { type: Object, required: true },
    started_at: { type: Date, required: true },
    completes_at: { type: Date, required: true },
  },
  { collection: collectionName }
);

export const DeferredOperationModel = model(collectionName, schema);
