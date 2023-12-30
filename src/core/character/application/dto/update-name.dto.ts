export class UpdateCharacterNameDto {
  public constructor(
    public readonly characterId: string,
    public readonly name: string
  ) {}
}
