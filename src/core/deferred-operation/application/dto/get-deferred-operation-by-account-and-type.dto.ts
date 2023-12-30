export class GetDeferredOperationByAccountAndTypeDto {
  public constructor(
    public readonly accountId: string,
    public readonly typeId: number
  ) {}
}
