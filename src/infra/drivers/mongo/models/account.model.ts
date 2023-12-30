import { model, Schema, Types } from 'mongoose';

const collectionName: string = 'account';

export interface IAccountRoleModel {
  type_id: number;
  given_at: Date;
  given_by: Types.ObjectId;
}

export interface ICharacterSlotModel {
  active: boolean;
  character_id?: Types.ObjectId;
  created_at: Date;
}

export interface IAccountModel {
  username: string;
  discord_id: string;
  signup_platform: string;
  signup_version: string;
  created_at: Date;
  deleted_at: Date;
  settings: {
    general: {
      language: string;
      public_profile: boolean;
      privacy: boolean;
    };
    notifications: {
      monster_level_up: boolean;
      skill_training: boolean;
      structure_deployment: boolean;
    };
  };
  state: string;
  roles: IAccountRoleModel[];
  character_slots: ICharacterSlotModel[];
}

const schema = new Schema<IAccountModel>(
  {
    username: { type: String, required: true },
    // discord ids cannot be unique because they are updated to a blank string during deletion
    discord_id: { type: String, required: true },
    signup_platform: { type: String, required: true },
    signup_version: { type: String, required: true },
    created_at: { type: Date, required: true },
    deleted_at: { type: Date, required: false },
    settings: {
      general: {
        language: { type: String, required: true },
        public_profile: { type: Boolean, required: true },
        privacy: { type: Boolean, required: true },
      },
      notifications: {
        monster_level_up: { type: Boolean, required: true },
        skill_training: { type: Boolean, required: true },
        structure_deployment: { type: Boolean, required: true },
      },
    },
    state: { type: String, required: true },
    roles: [
      {
        type_id: { type: Number, required: true },
        given_at: { type: Date, required: true },
        // sometimes the roles are given by the system
        // TODO: make sytem account
        given_by: { type: Types.ObjectId, required: false },
      },
    ],
    character_slots: [
      {
        active: { type: Boolean, required: true },
        character_id: { type: Types.ObjectId },
        created_at: { type: Date, required: true },
      },
    ],
  },
  {
    collection: collectionName,
  }
);

export const AccountModel = model<IAccountModel>(collectionName, schema);
