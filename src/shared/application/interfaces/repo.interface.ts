import { Result } from '@shared';

export interface IRepository<Entity> {
  /**
   * Save an entity
   * @param data The entity to save
   */
  save(data: Entity): Promise<Result<Entity>>;

  /**
   * List all entities
   */
  listAll?(): Promise<Result<Entity[]>>;

  /**
   * Find an entity by its id
   * @param id The id to search with
   */
  findOne?(id: string): Promise<Result<Entity>>;

  /**
   * Update an entity
   * @param entity The entity to update
   */
  updateOne?(entity: Entity): Promise<Result<Entity>>;

  /**
   * Find an entity by its type id
   * @param id The id to search for
   */
  findOneByTypeId?(id: number): Promise<Result<Entity>>;

  /**
   * Delete an entity
   * @param id The id of the entity to delete
   */
  deleteOne?(id: string): Promise<Result<boolean>>;

  /**
   * Delete many of one entity. Usually repos have their
   * own conditions, like deferred operations.
   */
  deleteMany?(): Promise<Result<boolean>>;

  /**
   * List all of the entities by type that belong
   * to the account
   * @param accoundId The account id the entities belong to
   * @param typeId The type of entity
   */
  listByAccountAndType?(
    accoundId: string,
    typeId: number
  ): Promise<Result<Entity[]>>;

  /**
   * List all of the objects assosicated with the account
   * @param accountId The account id to list the objects for
   */
  listAllByAccount?(accountId: string): Promise<Result<Entity[]>>;

  /**
   * Delete many entities belonging to the account
   * @param accountId The account id to delete the entities by
   */
  deleteManyByAccount?(accountId: string): Promise<Result<number>>;

  /**
   * Count the number of records
   */
  count?(): Promise<number>;
}
