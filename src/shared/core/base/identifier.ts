/**
 * A base class which can be use to create identifiers
 */
export class Identifier<T> {
  public constructor(private value: T) {
    this.value = value;
  }

  /**
   * Checks if an object is an instance of an identifier
   * @param id The id to check
   * @returns boolean
   */
  private static isIdentifier(id: any): id is Identifier<any> {
    return id instanceof Identifier;
  }

  /**
   * @returns The stringified value of this identifier
   */
  public toString(): string {
    return String(this.value);
  }

  /**
   * @returns The value of this identifier
   */
  public toValue(): T {
    return this.value;
  }

  /**
   * Checks if one id is equal to another
   * @param id The id to compare
   * @returns boolean
   */
  public equals(id?: Identifier<any>): boolean {
    // check if the id is defined and is an instance of an Identifier
    if (!id || !Identifier.isIdentifier(id)) return false;

    return id.toValue() === this.toValue();
  }
}
