import { IMapper } from '@shared';
import { Result } from '@shared';
import { ActionEntity } from '../../domain';
import { ActionDto } from '../dto';

export interface IActionMapper<ActionData>
  extends IMapper<ActionEntity<ActionData>> {
  toGeneralAction(action: ActionDto<ActionData>): Result<ActionDto<ActionData>>;
}
