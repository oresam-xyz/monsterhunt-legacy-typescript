import { model, Schema } from 'mongoose';

const collectionName = 'deferred_operation_type';

export interface IDeferredOperationTypeModel {
  type_id: number;
  name: string;
  event: string;
}

const schema = new Schema<IDeferredOperationTypeModel>(
  {
    type_id: { type: Number, required: true },
    name: { type: String, required: true },
    event: { type: String, required: true },
  },
  { collection: collectionName }
);

export const DeferredOperationTypeModel = model(collectionName, schema);
