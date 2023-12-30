export class AuthenticateAccountDto {
  public constructor(
    public readonly platformId: string,
    public readonly username: string,
    public readonly platform: string
  ) {}
}
