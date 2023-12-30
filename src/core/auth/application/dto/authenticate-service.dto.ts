export class AuthenticateServiceDto {
  public constructor(
    public readonly serviceToken: string,
    public readonly serviceName: string
  ) {}
}
