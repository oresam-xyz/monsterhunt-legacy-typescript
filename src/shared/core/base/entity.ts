import { UniqueEntityId } from './unique-entity-id';

/**
 * Entities are business objects that are identified with IDs. Their equality is determined
 * by their ids, or the structure of the object
 */
export class Entity<T> {
  /**
   * The unique identifier of this object
   */
  public id: UniqueEntityId;
  /**
   * The properties of this object.
   * E.g., an account would have a username, id etc
   *
   * NB: DO NOT access this property directly. The only
   * reason that this is public is because JS is retarded
   * and child classes cannot access private variables of the
   * super class. Use the getters for each entity instead
   */
  public props: T;
  /**
   * If this entity is being created (ie it does not)
   * already have an id
   */
  public isNew: boolean = false;

  public constructor(props: T, id?: UniqueEntityId) {
    this.props = props;
    this.id = id ?? null;
    if (!id) this.isNew = true;
  }

  /**
   * Checks if the object is an entity
   * @param entity The entity to check
   * @returns boolean
   */
  private static isEntity(entity: any): entity is Entity<any> {
    return entity instanceof Entity;
  }

  /**
   * @returns Stringified properties
   */
  public toString() {
    return JSON.stringify(this.props);
  }

  /**
   * @returns A JSON string of the props
   */
  public toJsonString() {
    return JSON.stringify(this.props);
  }

  /**
   * @returns The properties of this entity
   */
  public toValue(): T {
    return this.props;
  }

  /**
   * Checks if this entity is the same as another
   * @param entity The entity to compare
   * @returns boolean
   */
  public equals(entity: Entity<any>): boolean {
    if (!entity || !entity?.props || !Entity.isEntity(entity)) return false;
    if (this.id && this.id.equals(entity?.id)) return true;

    return entity.toJsonString() === this.toJsonString();
  }

  /**
   * Assign an id to this entity.
   * Will throw an error if there is already an id
   * @param id The id to assign
   * @returns UniqueEntityId
   */
  public assignId(id: string): UniqueEntityId {
    if (this.id)
      throw new Error('Failed to assign id because it already exists');

    this.id = UniqueEntityId.make(id).toValue();
    this.isNew = false;
    return this.id;
  }
}
