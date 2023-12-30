import { IRepository } from '@shared';
import { Result } from '@shared';
import { CharacterAggregate } from '../../domain';

export interface ICharacterRepo extends IRepository<CharacterAggregate> {
  findByName(name: string): Promise<Result<CharacterAggregate>>;
}
