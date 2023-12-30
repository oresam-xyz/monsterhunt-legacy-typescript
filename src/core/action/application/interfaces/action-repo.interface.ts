import { IRepository } from '@shared';
import { ActionEntity } from '../../domain';

export interface IActionRepo<ActionData>
  extends IRepository<ActionEntity<ActionData>> {}
