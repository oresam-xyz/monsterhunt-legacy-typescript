export class DeleteReminderDto {
  public constructor(
    public readonly accountId: string,
    public readonly operationId: string
  ) {}
}
