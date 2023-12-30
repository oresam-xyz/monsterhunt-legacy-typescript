/**
 * A value object is a simple property on an entity whose equality is determined
 * by the structure of the value. It also encapsulates the validation logic
 * to avoid repetition.
 */
export class ValueObject<T> {
  public props: T;

  public constructor(value: T) {
    this.props = value;
  }

  /**
   * Checks if the object is an instance of Value Object
   * @param vo The value object to check
   * @returns boolean
   */
  private static isValueObject(vo: any): vo is ValueObject<any> {
    return vo instanceof ValueObject;
  }

  /**
   * The default toString. This should be overridden for value objects that only have one property
   * @returns JSON string
   */
  public toString(): string {
    return JSON.stringify(this.props);
  }

  /**
   * Compares the stringified value to see if they are equal
   * @param vo The vo to compare
   * @returns boolean
   */
  public equals(vo: ValueObject<any>): boolean {
    if (!vo || !vo.props || !ValueObject.isValueObject(vo)) return false;

    return vo.toString() === this.toString();
  }

  /**
   * @returns a normalized property name
   */
  public static getName(): string {
    // makes the first letter lowercase
    const firstLower = this.name[0].toLowerCase();
    // e.g, DiscordIdVo becomes discordId
    return `${firstLower}${this.name.slice(1, this.name.length - 2)}`;
  }

  /**
   * @returns A JSON string of this value objects props
   */
  public toJsonString(): string {
    return JSON.stringify(this.props);
  }
}
