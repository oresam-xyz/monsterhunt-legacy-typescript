export class UpdateDeferredOperationDataDto<OperationData> {
  public constructor(
    public readonly operationId: string,
    public readonly data: OperationData
  ) {}
}
