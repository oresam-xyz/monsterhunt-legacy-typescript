import { IRepository } from '@shared';
import { Result } from '@shared';
import { ActionTypeEntity } from '../../domain';

export interface IActionTypeRepo extends IRepository<ActionTypeEntity> {
  findByNumberId(id: number): Promise<Result<ActionTypeEntity>>;
}
