import { IMapper } from '@shared';
import { CharacterAggregate } from '../../domain';
import { CharacterDto } from '../dto';

export interface ICharacterMapper extends IMapper<CharacterAggregate> {}
