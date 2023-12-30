import { Guard, Result } from 'src/shared/lib';
import { Identifier } from './identifier';

/**
 * A class to identify entities
 */
export class UniqueEntityId extends Identifier<string> {
  private constructor(id: string) {
    super(id);
  }

  /**
   * Encapsulates this class
   * @param id The string or number id to be turned into an entity id
   * @returns UniqueEntityId
   */
  public static make(id: string): Result<UniqueEntityId> {
    const validProp = Guard.againstInvalidType('id', id, 'string', true);
    // unique ids can be null. this just means they have not been created yet
    if (!validProp.success) return Result.ok(null);

    const value = new UniqueEntityId(id);

    return Result.ok(value);
  }
}
