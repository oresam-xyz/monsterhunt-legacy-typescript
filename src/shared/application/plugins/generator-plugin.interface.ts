import { UniqueEntityId } from '@shared';

export interface IGeneratorPlugin {
  number(max: number, min: number): number;
  discordId(): string;
  username(): string;
  entityId(): UniqueEntityId;
  uuid(): string;
}
