export class Exception extends Error {
  public constructor(
    public readonly title: string,
    public readonly message: string,
    public readonly type: string
  ) {
    super();
  }

  public toString(): string {
    return this.message;
  }
}
