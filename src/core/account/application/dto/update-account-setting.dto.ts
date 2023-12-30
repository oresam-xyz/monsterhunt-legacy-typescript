export class UpdateAccountSettingDto {
  public constructor(
    public readonly accountId: string,
    public readonly identifier: string,
    public readonly value: any
  ) {}
}
