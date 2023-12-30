import {
  ICharacterRepo,
  ICharacterMapper,
  CharacterAggregate,
  FailedToCreateCharacterException,
  CharacterNotExistException,
  FailedToUpdateCharacterException,
} from '@character';
import { containerTokens } from '@container';
import { InvalidEntityIdException } from '@shared';
import { Result } from '@shared';
import { injectable, inject } from 'inversify';
import { Types, isValidObjectId } from 'mongoose';
import { CharacterModel } from '../models';

@injectable()
export class MongoCharacterRepo implements ICharacterRepo {
  public constructor(
    @inject(containerTokens.mongoCharacterMapper)
    private readonly _characterMapper: ICharacterMapper
  ) {}

  public async save(
    data: CharacterAggregate
  ): Promise<Result<CharacterAggregate>> {
    if (!data.isNew)
      return Result.fail(
        new FailedToCreateCharacterException('Entity already exists')
      );
    const mapped = this._characterMapper.toPersistence(data);
    if (!mapped.success) return Result.fail(mapped.error);

    const result = await Result.tryAsync<any>(async () =>
      CharacterModel.create(mapped.toValue())
    );
    if (!result.success)
      return Result.fail(new FailedToCreateCharacterException('Invalid data'));

    data.assignId(result.toValue()._id.toString());

    return Result.ok(data);
  }

  public async findByName(name: string): Promise<Result<CharacterAggregate>> {
    const result = await Result.tryAsync<any>(async () =>
      CharacterModel.findOne({ name: { $regex: name, $options: 'i' } })
    );
    if (!result.success || !result.toValue())
      return Result.fail(
        new CharacterNotExistException('No character with that name exists')
      );
    const value = result.toValue();

    const mapped = this._characterMapper.fromPersistence(
      value,
      value?._id?.toString()
    );
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }

  public async findOne(id: string): Promise<Result<CharacterAggregate>> {
    const result = await Result.tryAsync<any>(async () =>
      CharacterModel.findById(id)
    );
    if (!result.success || !result.toValue())
      return Result.fail(
        new CharacterNotExistException(
          'A character with that ID does not exist'
        )
      );
    const value = result.toValue();

    const mapped = this._characterMapper.fromPersistence(
      value,
      value?._id.toString()
    );
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }

  public async updateOne(
    entity: CharacterAggregate
  ): Promise<Result<CharacterAggregate>> {
    const mapped = this._characterMapper.toPersistence(entity);
    if (!mapped.success) return Result.fail(mapped.error);

    const saved = await Result.tryAsync<any>(async () =>
      CharacterModel.updateOne(
        { _id: new Types.ObjectId(entity.id.toString()) },
        mapped.toValue()
      )
    );
    if (!saved.success)
      return Result.fail(
        new FailedToUpdateCharacterException('Invalid data provided')
      );

    return Result.ok(entity);
  }

  public async listAllByAccount(
    accountId: string
  ): Promise<Result<CharacterAggregate[]>> {
    if (!isValidObjectId(accountId))
      return Result.fail(new InvalidEntityIdException());

    const result = await Result.tryAsync<any[]>(async () =>
      CharacterModel.find({ account_id: new Types.ObjectId(accountId) })
    );
    if (!result.success)
      return Result.fail(
        new CharacterNotExistException(
          'Could not find characters for that account'
        )
      );

    const mapped = this._characterMapper.fromManyPersistence(result.toValue());
    if (!mapped.success) return Result.fail(mapped.error);

    return Result.ok(mapped.toValue());
  }

  public async count(): Promise<number> {
    return CharacterModel.countDocuments();
  }
}
