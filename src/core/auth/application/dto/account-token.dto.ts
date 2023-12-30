export class AccountTokenDto {
  public constructor(
    public readonly id: string,
    public readonly username: string,
    public readonly roles: number[]
  ) {}
}
