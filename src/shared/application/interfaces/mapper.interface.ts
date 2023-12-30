import { Result } from '@shared';

/**
 * A generic mapper interface. Use to map dtos
 * to domain, and then to models.
 */
export interface IMapper<Entity> {
  /**
   * Map an entity to a data model
   * @param data The entity to map
   */
  toPersistence(data: Entity): Result<any>;

  /**
   * Converts a model to an entity
   * @param data The model to convert
   */
  fromPersistence?(data: any, id?: string): Result<Entity>;

  /**
   * Map many objects from the database to entities
   */
  fromManyPersistence?(data: any[]): Result<Entity[]>;
}
